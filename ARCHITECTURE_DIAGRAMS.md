# System Architecture & Data Flow Diagrams

## 1. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    PASSTIME CAFÉ SYSTEM                         │
└─────────────────────────────────────────────────────────────────┘

                          ┌─────────────────┐
                          │  MySQL Database │
                          │  (admin_db)     │
                          └────────┬────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │                             │
            ┌───────▼────────┐          ┌────────▼────────┐
            │  AdminBackend  │          │ AdminFrontend   │
            │  Spring Boot   │          │    React        │
            │  Port: 8080    │          │   Port: 5173    │
            └────────────────┘          └─────────────────┘
                    │                           │
                    │  REST API                 │
                    │  /admin/category          │
                    │  /admin/food              │
                    │                           │ HTTP Requests
                    │                           │ (Add/Edit/Delete)
                    │                           │
                    └──────────┬────────────────┘
                               │
                    ┌──────────▼────────────┐
                    │ UserInterface - React │
                    │ Real-Time Menu Sync   │
                    │ Port: 5174            │
                    │                       │
                    │ • Browse Menu         │
                    │ • Add to Cart         │
                    │ • View Bill           │
                    └───────────────────────┘
```

## 2. Data Flow: Admin Makes Change

```
Admin User
    │
    └─▶ AdminFrontend (5173)
           │
           ├─ Input: New Pizza "Margherita" ₹150
           │
           └─▶ HTTP POST /admin/food
                   │
                   ▼
            AdminBackend (8080)
                   │
                   ├─ Validate data
                   ├─ Set price in FoodItem entity
                   ├─ Save to JPA repository
                   │
                   └─▶ MySQL Database
                           │
                           └─▶ INSERT INTO food_items
                               (id, food_name, price, ...)
                                   │
                                   ▼
                              Data Saved
                                   │
                                   ├─ Returns 200 OK
                                   │
                                   └─▶ AdminFrontend
                                       (Shows success message)


Customer User (Meanwhile in UserInterface)
    │
    └─▶ UserInterface (5174)
           │
           ├─ Auto-refresh every 5 seconds (default)
           │
           └─▶ GET /admin/food
                   │
                   ▼
            AdminBackend (8080)
                   │
                   ├─ Query JPA repository
                   ├─ Find all food items
                   │
                   └─▶ MySQL Database
                           │
                           └─▶ SELECT * FROM food_items
                                   │
                                   ▼
                              Returns: 
                              [{id:1, foodName:"Margherita", 
                                price:150, ...}]
                                   │
                                   └─▶ AdminBackend (HTTP Response)
                                       │
                                       └─▶ UserInterface (5174)
                                           │
                                           ├─ Update state: foodItems
                                           ├─ Update: priceDatabase
                                           ├─ Render new items
                                           │
                                           ▼
                                       ✅ NEW ITEM APPEARS!
```

## 3. Component Structure

```
┌─────────────────────────────────────┐
│           App.jsx                   │
│  (Main Container Component)         │
├─────────────────────────────────────┤
│ State:                              │
│ • categories[]                      │
│ • foodItems[]                       │
│ • order{}                           │
│ • priceDatabase{}                   │
│ • tempOrder{}                       │
├─────────────────────────────────────┤
│ useEffect:                          │
│ • loadMenuData() - on mount         │
│ • auto-refresh - every 5 seconds    │
└────────────────┬────────────────────┘
                 │
        ┌────────┼────────┐
        │        │        │
        ▼        ▼        ▼
    ┌─────┐ ┌──────────┐ ┌────────┐
    │Header│ │Category │ │CartBtn │
    │      │ │Grid     │ │        │
    └──────┘ └────┬─────┘ └────┬───┘
                  │            │
            Card Click      Cart Click
                  │            │
                  ▼            ▼
            ┌──────────────┐ ┌─────────┐
            │MenuModal     │ │BillModal│
            │(Add Items)   │ │(Checkout)
            └──────────────┘ └─────────┘

    ┌──────────────────────┐
    │ Footer               │
    └──────────────────────┘
```

## 4. Real-Time Sync Cycle

```
⏱️  Time: 0s
┌──────────────────────────────────┐
│ UserInterface starts              │
│ • Fetches categories from API     │
│ • Fetches food items from API     │
│ • Renders CategoryGrid            │
│ • Sets interval for auto-refresh  │
└──────────────────────────────────┘
          │
          ▼
⏱️  Time: 5s
┌──────────────────────────────────┐
│ Auto-refresh triggered            │
│ • Calls loadMenuData()            │
│ • Fetches fresh data from API     │
│ • Updates state (if changed)      │
│ • Components re-render            │
└──────────────────────────────────┘
          │
          ▼
⏱️  Time: 10s
┌──────────────────────────────────┐
│ Auto-refresh triggered again      │
│ • Repeats refresh cycle           │
│ • Continues indefinitely          │
└──────────────────────────────────┘
          │
          ▼
        (Loop continues every 5 seconds)
```

## 5. API Request/Response Flow

```
UserInterface
    │
    ├─ GET /admin/category
    │   ├─ AdminBackend receives
    │   ├─ Executes: categoryService.getAllCategories()
    │   ├─ Query: SELECT * FROM category
    │   │
    │   └─ Response: [
    │       { id: 1, categoryName: "Burger" },
    │       { id: 2, categoryName: "Pizza" },
    │       ...
    │     ]
    │
    ├─ GET /admin/food
    │   ├─ AdminBackend receives
    │   ├─ Executes: foodItemService.getAllItems()
    │   ├─ Query: SELECT * FROM food_items
    │   │
    │   └─ Response: [
    │       {
    │         id: 1,
    │         foodName: "Veg Burger",
    │         price: 60.0,
    │         description: "Mixed veg patty",
    │         imageUrl: "...",
    │         category: { id: 1, categoryName: "Burger" }
    │       },
    │       ...
    │     ]
    │
    └─ GET /admin/food/category/{categoryId}
        ├─ Example: /admin/food/category/1
        ├─ AdminBackend receives
        ├─ Executes: foodItemService.getItemsByCategory(1)
        ├─ Query: SELECT * FROM food_items WHERE category_id = 1
        │
        └─ Response: [
            {
              id: 1,
              foodName: "Veg Burger",
              price: 60.0,
              ...
            },
            {
              id: 2,
              foodName: "Aloo Tikki Burger",
              price: 70.0,
              ...
            }
          ]
```

## 6. State Management Flow

```
┌─────────────────────────────────────┐
│     Initial State (Mount)           │
├─────────────────────────────────────┤
│ categories: []                      │
│ foodItems: []                       │
│ filteredItems: []                   │
│ order: {}                           │
│ tempOrder: {}                       │
│ priceDatabase: {}                   │
│ menuModalOpen: false                │
│ billModalOpen: false                │
└────────┬────────────────────────────┘
         │
         └─▶ useEffect runs
            └─▶ loadMenuData()
                ├─ fetchCategories()
                ├─ fetchFoodItems()
                ├─ buildPriceDatabase()
                │
                └─▶ setState()
                    ├─ categories = [...]
                    ├─ foodItems = [...]
                    ├─ priceDatabase = {...}
                    │
                    └─▶ Render CategoryGrid
                        └─▶ Components receive props
```

## 7. User Interaction Flow

```
User clicks Category Card
    │
    └─▶ handleCategoryClick(category)
        ├─ setSelectedCategory(category)
        ├─ Filter items: foodItems by category.id
        ├─ setFilteredItems([...])
        ├─ setTempOrder({})
        ├─ setMenuModalOpen(true)
        │
        └─▶ MenuModal renders with:
            ├─ categoryName
            ├─ filteredItems
            └─ tempOrder state


User clicks + button in MenuModal
    │
    └─▶ handleAddItemToTemp(itemName, 1)
        ├─ tempOrder[itemName]++
        ├─ setTempOrder({...tempOrder})
        │
        └─▶ Component re-renders
            └─▶ Quantity display updates


User clicks "Add to Cart"
    │
    └─▶ Merge tempOrder into main order
        ├─ For each item in tempOrder:
        │   order[itemName] += tempOrder[itemName]
        ├─ setOrder({...order})
        ├─ setMenuModalOpen(false)
        ├─ setTempOrder({})
        │
        └─▶ Components update:
            ├─ CartButton shows new count
            ├─ Emoji changes based on count
            └─▶ User can click cart to view bill


User clicks Cart Button
    │
    └─▶ handleShowBill()
        ├─ Calculate total items and amount
        ├─ setBillModalOpen(true)
        │
        └─▶ BillModal renders with:
            ├─ All order items
            ├─ Prices from priceDatabase
            ├─ Quantities
            └─ Total calculation
```

## 8. Database Entity Relationships

```
┌─────────────────────────┐
│      Category           │
├─────────────────────────┤
│ id (PK)                 │
│ categoryName            │
└──────────┬──────────────┘
           │
           │ 1:N (One-to-Many)
           │
┌──────────▼──────────────┐
│    FoodItem             │
├─────────────────────────┤
│ id (PK)                 │
│ foodName                │
│ price                   │
│ description             │
│ imageUrl                │
│ category_id (FK)        │ ──▶ References Category.id
└─────────────────────────┘
```

## 9. Security & Price Validation

```
Client (UserInterface)
    │
    ├─ User modifies price in HTML (CANNOT)
    │   (No input field to modify)
    │
    └─ Prices shown from priceDatabase
        └─ Prices fetched from AdminBackend API
           └─ Source: Database (trusted)


Server (AdminBackend)
    │
    ├─ Only admins can update prices
    │   (Through AdminFrontend)
    │
    ├─ Price validated at server
    │   if (price < 0 || price == null)
    │      throw ValidationException
    │
    └─ Price stored in database
        └─ Source of truth for all clients
```

## 10. Error Handling Flow

```
API Request from UserInterface
    │
    ├─ Network Error
    │   ├─ Catch in try-catch
    │   ├─ Log error: "Error fetching categories"
    │   ├─ Return fallback: []
    │   └─ UI shows empty or cached data
    │
    ├─ 404 Not Found
    │   └─ Error handling same as network error
    │
    ├─ 500 Server Error
    │   ├─ AdminBackend issue
    │   ├─ Check logs for details
    │   ├─ Try restart backend
    │   └─ UserInterface retries next cycle (5s)
    │
    └─ Success (200)
        ├─ Parse response
        ├─ Update state
        ├─ Re-render components
        └─ Data displayed to user
```

## 11. Deployment Architecture

```
Development (Local):
┌──────────────────────────────────────────┐
│ Developer Machine                        │
├──────────────────────────────────────────┤
│ UserInterface (localhost:5174)           │
│ AdminFrontend (localhost:5173)           │
│ AdminBackend (localhost:8080)            │
│ MySQL (localhost:3306)                   │
└──────────────────────────────────────────┘


Production (Cloud):
┌──────────────────────────────────────────┐
│           Cloud Server                   │
├──────────────────────────────────────────┤
│ Frontend (Vercel/Netlify)                │
│   └─ UserInterface (dist/)               │
│   └─ AdminFrontend (dist/)               │
│                                          │
│ Backend (AWS/Azure/Heroku)               │
│   └─ AdminBackend.jar                    │
│   └─ Spring Boot running                 │
│                                          │
│ Database (AWS RDS/Azure MySQL)           │
│   └─ admin_db (MySQL)                    │
└──────────────────────────────────────────┘
```

---

**Diagrams Version**: 1.0  
**Last Updated**: January 17, 2026  
**Purpose**: System Architecture & Data Flow Documentation
