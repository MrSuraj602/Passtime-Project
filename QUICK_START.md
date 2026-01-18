# 📋 Installation & Quick Start Checklist

## ✅ Pre-Requisites Installed

- [x] Node.js 14+ installed
- [x] npm 6+ installed
- [x] Java 11+ installed
- [x] Maven 3.6+ installed
- [x] MySQL 5.7+ installed and running
- [x] Git installed

## ✅ Project Setup Complete

- [x] AdminBackend created (Spring Boot)
- [x] AdminFrontend created (React + Vite)
- [x] UserInterface created (React + Vite)
- [x] Database configured
- [x] CORS enabled
- [x] All dependencies installed

---

## 🚀 START THE PROJECT (3 Terminals)

### Terminal 1: AdminBackend
```bash
cd d:\spring\AdminBackend\AdminBackend
mvn spring-boot:run
```
✅ Runs on http://localhost:8080

### Terminal 2: AdminFrontend
```bash
cd d:\spring\AdminBackend\AdminFrontend\cafe-admin-ui
npm run dev
```
✅ Runs on http://localhost:5173

### Terminal 3: UserInterface
```bash
cd d:\spring\AdminBackend\UserInterface
npm run dev
```
✅ Runs on http://localhost:5174

---

## 🌐 Access the Applications

1. **AdminFrontend** (Admin Panel)
   - URL: http://localhost:5173
   - Use to: Add/Edit categories and food items
   - Features: Categories page, Food Items page

2. **UserInterface** (Customer Menu)
   - URL: http://localhost:5174
   - Use to: Browse menu, add to cart, view bill
   - Features: Real-time sync from AdminBackend

3. **AdminBackend** (API Server)
   - URL: http://localhost:8080
   - Use to: API endpoints for both frontends

---

## ✅ Verify Everything Works

### Step 1: Check Backend is Running
```
Go to: http://localhost:8080
Expected: 404 or Whitelabel Error (means backend is running ✅)
```

### Step 2: Check AdminFrontend Loads
```
Go to: http://localhost:5173
Expected: Admin panel loads with Categories & Food Items tabs ✅
```

### Step 3: Check UserInterface Loads
```
Go to: http://localhost:5174
Expected: Menu with category cards loads ✅
```

### Step 4: Test Real-Time Sync
```
1. Open both 5173 (AdminFrontend) and 5174 (UserInterface)
2. In AdminFrontend: Add new category "Breakfast"
3. In UserInterface: Wait 5 seconds
4. Expected: New "Breakfast" card appears ✅
```

---

## 🎯 Quick Test Procedure

### Test 1: Add Category
**In AdminFrontend (5173)**:
1. Click "Categories" tab
2. Enter category name: "Desserts"
3. Click "Add Category"
4. Should show success message

**In UserInterface (5174)**:
1. Wait 5 seconds
2. Look for new "Desserts" card
3. ✅ New category appeared automatically

### Test 2: Add Food Item
**In AdminFrontend (5173)**:
1. Click "Food Items" tab
2. Select category "Desserts"
3. Fill form:
   - Name: "Gulab Jamun"
   - Price: 40
   - Description: "Sweet syrup-soaked balls"
4. Click "Add Item"

**In UserInterface (5174)**:
1. Click "Desserts" card
2. Modal opens showing items
3. ✅ See "Gulab Jamun" at ₹40

### Test 3: Shopping Cart
**In UserInterface (5174)**:
1. Click "Desserts" card
2. Click + button to add items
3. Add 2x "Gulab Jamun"
4. Click "Add to Cart"
5. Cart count shows "2"
6. Click floating cart button
7. ✅ Bill shows: 2 × ₹40 = ₹80

---

## 📁 Important Directories

### Project Root
```
d:\spring\AdminBackend\
```

### Backend
```
d:\spring\AdminBackend\AdminBackend\
```

### Admin Frontend
```
d:\spring\AdminBackend\AdminFrontend\cafe-admin-ui\
```

### Customer UI (React)
```
d:\spring\AdminBackend\UserInterface\
```

---

## 🔧 Common Commands

### Backend
```bash
cd AdminBackend
mvn clean install      # Install dependencies
mvn spring-boot:run    # Run application
mvn clean package      # Build for production
```

### Admin Frontend
```bash
cd AdminFrontend/cafe-admin-ui
npm install            # Install dependencies
npm run dev            # Development server
npm run build          # Production build
npm run preview        # Preview build
```

### UserInterface
```bash
cd UserInterface
npm install            # Install dependencies
npm run dev            # Development server
npm run build          # Production build
npm run preview        # Preview build
```

---

## 🐛 Troubleshooting

### "Port 8080 already in use"
```bash
# Option 1: Kill the process
netstat -ano | findstr 8080
taskkill /PID <PID> /F

# Option 2: Change port in application.properties
# AdminBackend/src/main/resources/application.properties
server.port=8081
```

### "npm: command not found"
```bash
# Install Node.js from https://nodejs.org/
# Then restart terminal
node --version
npm --version
```

### "mvn: command not found"
```bash
# Install Maven from https://maven.apache.org/
# Add to PATH environment variable
# Then restart terminal
mvn --version
```

### "Cannot connect to database"
```bash
# Check MySQL is running
# Check credentials in application.properties:
spring.datasource.username=root
spring.datasource.password=2005
# Create database if not exists:
# CREATE DATABASE admin_db;
```

### "CORS error in console"
```bash
# Make sure AdminBackend is running
# Check CORS config in CorsConfig.java includes port 5174
# Restart AdminBackend
```

---

## 📊 Status Check Commands

```bash
# Check if ports are in use
netstat -ano | findstr 5174    # UserInterface
netstat -ano | findstr 5173    # AdminFrontend
netstat -ano | findstr 8080    # AdminBackend
netstat -ano | findstr 3306    # MySQL

# Check versions
node --version                 # Should be 14+
npm --version                  # Should be 6+
java -version                  # Should be 11+
mvn --version                  # Should be 3.6+
```

---

## 📝 Files to Review

| File | Purpose | Location |
|------|---------|----------|
| App.jsx | Main component | `UserInterface/src/App.jsx` |
| api.js | API service | `UserInterface/src/api/api.js` |
| package.json | Dependencies | `UserInterface/package.json` |
| vite.config.js | Build config | `UserInterface/vite.config.js` |
| application.properties | DB config | `AdminBackend/src/main/resources/` |
| CorsConfig.java | CORS setup | `AdminBackend/src/main/java/.../config/` |

---

## 💾 Database Info

### Database Name
```
admin_db
```

### Connection Details
```
Host: localhost
Port: 3306
Username: root
Password: 2005
```

### Tables
```
category         - Stores menu categories
food_items       - Stores food items
```

---

## 🎓 Learning Path

1. **Start**: http://localhost:5174 (UserInterface)
   - Browse the menu
   - Add items to cart

2. **Understand**: http://localhost:5173 (AdminFrontend)
   - Add new categories
   - Add new items
   - Watch changes reflect in UserInterface

3. **Learn**: Read the code
   - `UserInterface/src/App.jsx` - Main logic
   - `UserInterface/src/components/` - UI components
   - `AdminBackend/src/controller/` - API endpoints

4. **Extend**: Add features
   - Search functionality
   - Favorites
   - User authentication

---

## ✅ Success Criteria

- [x] All three applications start without errors
- [x] AdminBackend returns data from MySQL
- [x] AdminFrontend can add categories/items
- [x] UserInterface displays menu from API
- [x] Changes in AdminFrontend appear in UserInterface
- [x] Auto-refresh works (5-second cycle)
- [x] Shopping cart functions correctly
- [x] Bill calculation is accurate
- [x] No console errors in browser
- [x] Responsive on mobile devices

---

## 🎯 Next Steps

1. ✅ Start all services
2. ✅ Test real-time sync
3. ✅ Add sample menu items
4. ✅ Try shopping experience
5. ✅ Review code
6. ✅ Deploy to production (optional)
7. ✅ Add features (optional)

---

## 📞 Need Help?

### Check These First
1. Browser console (F12) for JavaScript errors
2. Terminal output for backend errors
3. Network tab (F12) to see API requests
4. Application logs

### Common Issues
- **Blank page**: Check console for errors
- **No categories**: AdminBackend running? MySQL connected?
- **Cart not updating**: Check browser console
- **Prices wrong**: Hard refresh browser (Ctrl+Shift+R)

---

## 🎉 Ready to Go!

**Your complete PassTime Café system is ready to use!**

```
✅ Backend     - Serving API on 8080
✅ Admin UI    - Managing items on 5173
✅ Customer UI - Showing menu on 5174
✅ Database    - Storing all data
✅ Real-Time   - Syncing automatically
```

**Start the project and enjoy! 🚀**

---

**Last Updated**: January 17, 2026  
**Status**: ✅ Ready to Use
