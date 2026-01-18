# UserInterface & AdminBackend Integration Guide

## Overview
The UserInterface is now fully integrated with the AdminBackend. This means every action performed in the AdminFrontend is automatically reflected in the UserInterface in real-time.

## How It Works

### Architecture
```
AdminFrontend (React)
    ↓ (Admin makes changes)
AdminBackend (Spring Boot REST APIs)
    ↓ (Data stored in MySQL)
UserInterface (HTML/JS)
    ↓ (Fetches and displays live data)
```

### Key Components Updated

#### 1. **AdminBackend - CORS Configuration**
- **File**: [src/main/java/com/MrEngineer/AdminBackend/config/CorsConfig.java](AdminBackend/src/main/java/com/MrEngineer/AdminBackend/config/CorsConfig.java)
- **Change**: Added support for UserInterface origins
- **Allowed Origins**:
  - `http://localhost:5173` (AdminFrontend)
  - `http://localhost:3000` (AdminFrontend alternative)
  - `http://localhost:5000` (AdminFrontend alternative)
  - `http://localhost:8000` (UserInterface)
  - `file://` (Local file access)

#### 2. **AdminBackend - API Endpoints**
- **FoodItemController**: Added new endpoints:
  - `GET /admin/food` - Get all food items
  - `GET /admin/food/{itemId}` - Get specific food item
  - `GET /admin/food/category/{categoryId}` - Get items by category
  
- **CategoryController**: Existing endpoints support UserInterface:
  - `GET /admin/category` - Get all categories

#### 3. **AdminBackend - Service & Repository**
- **FoodItemService**: Added methods:
  - `getItemsByCategory(Long categoryId)`
  - `getItemById(Long itemId)`
  
- **FoodItemRepository**: Added custom query:
  - `findByCategoryId(Long categoryId)`

#### 4. **UserInterface - Script Enhancement**
- **File**: [UserInterface/script.js](UserInterface/script.js)
- **New Features**:
  - Fetches menu data from AdminBackend API on page load
  - Auto-refresh every 5 seconds to reflect admin changes
  - Falls back to hardcoded data if API is unavailable
  - Real-time price updates
  - Real-time menu item updates

## Running the Integration

### Prerequisites
1. **MySQL Server** running with database `admin_db`
2. **AdminBackend** running on `http://localhost:8080`
3. **UserInterface** running on `http://localhost:8000` or opened as local file

### Step-by-Step Guide

#### 1. Start MySQL Database
```bash
# Make sure MySQL is running with the admin_db database
# Verify connection in AdminBackend/src/main/resources/application.properties
```

#### 2. Start AdminBackend
```bash
cd AdminBackend
./mvnw spring-boot:run
# or
mvn spring-boot:run
```
Backend will be available at `http://localhost:8080`

#### 3. Start AdminFrontend
```bash
cd AdminFrontend/cafe-admin-ui
npm install
npm run dev
```
Frontend will be available at `http://localhost:5173`

#### 4. Open UserInterface
```bash
# Open in browser
http://localhost:8000
# or open the file directly
AdminBackend/UserInterface/index.html
```

### Adding Menu Items from AdminFrontend

1. Go to `http://localhost:5173`
2. Navigate to "Categories" → Add a new category (e.g., "Burger")
3. Navigate to "Food Items" → Add items for that category
4. Switch to UserInterface → Changes appear automatically!

## Real-Time Sync Features

### Auto-Refresh Mechanism
- **Interval**: 5 seconds (configurable in script.js line 21)
- **Scope**: When menu modal is open
- **Trigger**: Automatically detects and refreshes when category data changes

### What Updates in Real-Time
✅ Food item names  
✅ Prices  
✅ Descriptions  
✅ Item availability (add/remove items)  
✅ Categories  

### What Doesn't Auto-Update
- Category card images (statically set)
- Cart contents (persists across refreshes intentionally)

## API Endpoints Reference

### Categories
```
GET  /admin/category
GET  /admin/category/{categoryId}
POST /admin/category
```

### Food Items
```
GET    /admin/food
GET    /admin/food/{itemId}
GET    /admin/food/category/{categoryId}
POST   /admin/food/category/{categoryId}
PUT    /admin/food/{itemId}
DELETE /admin/food/{itemId}
```

## Troubleshooting

### UserInterface Shows Fallback Data
**Issue**: Menu items are hardcoded instead of from API

**Solutions**:
1. Check if AdminBackend is running on `http://localhost:8080`
2. Open browser DevTools (F12) → Console tab to see error messages
3. Check CORS settings in AdminBackend

### Prices Don't Match
**Issue**: Prices in UserInterface different from AdminBackend

**Solutions**:
1. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
2. Clear browser cache
3. Verify prices in AdminFrontend match database values

### Auto-Refresh Not Working
**Issue**: Changes in AdminFrontend not visible in UserInterface

**Solutions**:
1. Keep UserInterface browser tab active
2. Check browser console for fetch errors
3. Verify both applications are running
4. Check network tab in DevTools (F12) for failed requests

## Customization

### Change Refresh Interval
Edit [UserInterface/script.js](UserInterface/script.js) line 21:
```javascript
const REFRESH_INTERVAL = 5000; // Change to desired milliseconds
```

### Add New Categories
1. Create category in AdminFrontend
2. Update category mapping in [UserInterface/script.js](UserInterface/script.js) lines 25-34:
```javascript
const categoryMapping = {
    'newcategory': 'New Category Name',
    // ... other categories
};
```
3. Add corresponding HTML structure in [UserInterface/index.html](UserInterface/index.html)

## Security Features

### Price Database
- Prices are validated server-side using a price database
- Prevents tampering with prices in the browser
- Only authentic prices from database are used for billing

### CORS Protection
- Only whitelisted origins can access the API
- Prevents unauthorized API access

## Files Modified

### Backend Files
- [CorsConfig.java](AdminBackend/src/main/java/com/MrEngineer/AdminBackend/config/CorsConfig.java)
- [FoodItemController.java](AdminBackend/src/main/java/com/MrEngineer/AdminBackend/controller/FoodItemController.java)
- [FoodItemService.java](AdminBackend/src/main/java/com/MrEngineer/AdminBackend/service/FoodItemService.java)
- [FoodItemRepository.java](AdminBackend/src/main/java/com/MrEngineer/AdminBackend/repository/FoodItemRepository.java)

### Frontend Files
- [UserInterface/script.js](UserInterface/script.js)

## Next Steps (Optional Enhancements)

1. **WebSocket Integration**: Replace polling with real-time WebSocket updates
2. **Server-Sent Events (SSE)**: More efficient than polling for one-way updates
3. **Image Upload**: Allow admins to upload images for items
4. **Category Images**: Dynamic category card images from database
5. **Notifications**: Toast notifications when prices change
6. **Caching**: Implement browser caching for offline support

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review browser console logs (F12)
3. Check backend logs for SQL/API errors
4. Verify all services are running correctly

---

**Integration Status**: ✅ Complete  
**Last Updated**: January 17, 2026
