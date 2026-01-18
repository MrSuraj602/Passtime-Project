# Spring Boot Backend & React Frontend Integration Guide

## Overview
Your application is now fully configured to connect the Spring Boot backend with the React frontend. Here's what has been set up:

## Backend Configuration (Spring Boot)

### Changes Made:
1. **CORS Configuration** - Created `CorsConfig.java` to allow requests from the frontend
   - File: `src/main/java/com/MrEngineer/AdminBackend/config/CorsConfig.java`
   - Allows requests from `http://localhost:5173`, `http://localhost:3000`, `http://localhost:5000`
   - Supports GET, POST, PUT, DELETE methods

2. **Application Properties** - Updated `application.properties`
   - Server running on port: `8080`
   - Database: MySQL on `localhost:3306`
   - Database name: `admin_db`

### Backend Endpoints:

#### Categories
- **POST** `/admin/category` - Add new category
  ```json
  {
    "categoryName": "Beverages"
  }
  ```
- **GET** `/admin/category` - Get all categories

#### Food Items
- **POST** `/admin/food/category/{categoryId}` - Add food item to category
  ```json
  {
    "foodName": "Espresso",
    "description": "Strong black coffee",
    "price": 3.50,
    "imageUrl": "https://example.com/image.jpg"
  }
  ```
- **GET** `/admin/food` - Get all food items
- **PUT** `/admin/food/{itemId}` - Update food item
- **DELETE** `/admin/food/{itemId}` - Delete food item

## Frontend Configuration (React + Vite)

### API Configuration
- Base URL: `http://localhost:8080/admin`
- File: `src/api/api.js`
- Uses Axios for HTTP requests

### Components Created/Updated:

1. **CategoryForm.jsx** - Form to add new categories
   - Form validation
   - Error handling
   - Loading states

2. **FoodItemForm.jsx** - Form to add new food items
   - Dropdown to select category
   - Form fields: name, description, price, image URL
   - Automatic category fetching

3. **FoodItemList.jsx** - Display all food items
   - Grid layout for items
   - Delete functionality
   - Image support

4. **Categories.jsx** (Page) - Category management
   - Add new categories
   - Display existing categories in table

5. **FoodItems.jsx** (Page) - Food item management
   - Add new food items
   - Display all food items in grid

## How to Run

### Step 1: Start the Backend
```bash
cd d:\spring\AdminBackend\AdminBackend
mvn spring-boot:run
```
Backend will start on `http://localhost:8080`

### Step 2: Start the Frontend
```bash
cd d:\spring\AdminBackend\AdminFrontend\cafe-admin-ui
npm install  # (if not already done)
npm run dev
```
Frontend will start on `http://localhost:5173`

### Step 3: Make sure MySQL is running
- Ensure MySQL server is running on `localhost:3306`
- Database `admin_db` should exist
- User: `root`
- Password: `2005`

## Testing the Integration

### Test Flow:
1. Open `http://localhost:5173` in your browser
2. Go to **Categories** page
3. Add a new category (e.g., "Beverages")
4. Go to **Food Items** page
5. Select the category you just created
6. Add a food item with details
7. View all food items in the list
8. Test delete functionality

## Troubleshooting

### CORS Error
- Make sure `CorsConfig.java` is in place
- Restart Spring Boot server
- Check that frontend URL matches the allowed origins

### Connection Refused
- Verify Spring Boot is running on port 8080
- Check MySQL is running
- Check database credentials in `application.properties`

### API Calls Failing
- Open browser DevTools (F12) and check Network tab
- Check Spring Boot console for errors
- Verify endpoint paths match the controllers

## Database Schema
The application automatically creates tables based on JPA entities:
- **categories** table (id, categoryName)
- **food_items** table (id, foodName, description, price, imageUrl, categoryId)

These will be created automatically when Spring Boot starts (with `ddl-auto=update`).

## Environment Variables
If needed, you can externalize configuration in a `.env` file (frontend):
```
VITE_API_BASE_URL=http://localhost:8080/admin
```

Then update `src/api/api.js` to use:
```javascript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/admin",
});
```
