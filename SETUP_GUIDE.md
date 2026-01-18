# Complete Project Setup Guide

## Project Overview

Your PassTime Café project now consists of three integrated applications:

```
AdminBackend (Spring Boot)  →  Database (MySQL)
     ↑                              ↑
     └─→ AdminFrontend (React)     │
     └─→ UserInterface (React)  ←──┘
```

## System Requirements

- **Java**: 11+ (Check with `java -version`)
- **Maven**: 3.6+ (Check with `mvn --version`)
- **Node.js**: 14+ (Check with `node --version`)
- **npm**: 6+ (Check with `npm --version`)
- **MySQL**: 5.7+ (running with database `admin_db`)

## Services & Ports

| Service | Port | Technology |
|---------|------|-----------|
| AdminBackend | 8080 | Spring Boot |
| AdminFrontend | 5173 | React + Vite |
| UserInterface | 5174 | React + Vite |
| MySQL | 3306 | Database |

## Quick Start

### 1. Ensure MySQL is Running

```bash
# Check if MySQL service is running
# On Windows, go to Services or use:
net start MySQL80
```

Database configuration in `AdminBackend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/admin_db
spring.datasource.username=root
spring.datasource.password=2005
```

### 2. Start AdminBackend

```bash
cd AdminBackend
mvn spring-boot:run
```

✅ Backend runs on `http://localhost:8080`

### 3. Start AdminFrontend

```bash
cd AdminFrontend/cafe-admin-ui
npm install  # First time only
npm run dev
```

✅ Admin panel runs on `http://localhost:5173`

### 4. Start React UserInterface

```bash
cd UserInterface
npm install  # First time only
npm run dev
```

✅ Customer interface runs on `http://localhost:5174`

## Integration Demo

### Step 1: Open All Three
- AdminBackend: `http://localhost:8080` (backend API, no UI)
- AdminFrontend: `http://localhost:5173`
- UserInterface: `http://localhost:5174`

### Step 2: Add Items via AdminFrontend
1. Click "Categories" tab
2. Add a new category (e.g., "Burgers", "Pizza")
3. Click "Food Items" tab
4. Add items for that category with prices

### Step 3: Watch UserInterface Update
- Go to UserInterface window
- Items appear automatically!
- Prices sync in real-time
- Changes every 5 seconds

## Architecture

### AdminBackend (Spring Boot)
**Purpose**: RESTful API server

**Components**:
- Controllers: Handle HTTP requests
- Services: Business logic
- Repositories: Database access
- Entities: Data models (Category, FoodItem)

**Key Files**:
- `controller/CategoryController.java`
- `controller/FoodItemController.java`
- `service/CategoryService.java`
- `service/FoodItemService.java`
- `entity/Category.java`
- `entity/FoodItem.java`

**API Endpoints**:
```
POST   /admin/category                      # Add category
GET    /admin/category                      # Get all categories
POST   /admin/food/category/{categoryId}    # Add food item
GET    /admin/food                          # Get all items
GET    /admin/food/category/{categoryId}    # Get items by category
PUT    /admin/food/{itemId}                 # Update item
DELETE /admin/food/{itemId}                 # Delete item
```

### AdminFrontend (React)
**Purpose**: Admin panel for managing menu

**Components**:
- Dashboard: Overview statistics
- Categories: Manage categories
- FoodItems: Manage food items
- Navigation: Top navbar

**Features**:
- Add/Edit/Delete categories
- Add/Edit/Delete food items
- Real-time backend updates

**Key Files**:
- `src/pages/Dashboard.jsx`
- `src/pages/Categories.jsx`
- `src/pages/FoodItems.jsx`
- `src/components/CategoryForm.jsx`
- `src/components/FoodItemForm.jsx`
- `src/api/api.js`

### UserInterface (React - NEW!)
**Purpose**: Customer-facing menu and ordering

**Components**:
- Header: Café branding
- CategoryGrid: Browse categories
- MenuModal: Select items
- CartButton: Floating cart indicator
- BillModal: Final order summary
- Footer: Info and links

**Features**:
- Browse menu by category
- Add items to cart
- Real-time sync with AdminBackend
- Responsive design

**Key Files**:
- `src/components/Header.jsx`
- `src/components/CategoryGrid.jsx`
- `src/components/MenuModal.jsx`
- `src/components/CartButton.jsx`
- `src/components/BillModal.jsx`
- `src/api/api.js`
- `src/App.jsx`

## Real-Time Sync Mechanism

UserInterface fetches data every 5 seconds:

1. **Initial Load**: `componentDidMount` → Fetches all categories and items
2. **Auto Refresh**: Every 5 seconds → Re-fetches from AdminBackend
3. **Category Click**: Filters items by category ID
4. **Price Database**: Server-validated prices prevent tampering

```javascript
// Auto-refresh mechanism
useEffect(() => {
  const interval = setInterval(() => {
    loadMenuData()
  }, 5000)
  return () => clearInterval(interval)
}, [])
```

## Development Workflow

### Making Changes

1. **Backend Changes**:
   - Edit Java files in `AdminBackend/src`
   - Restart with `mvn spring-boot:run`

2. **AdminFrontend Changes**:
   - Edit React files in `AdminFrontend/cafe-admin-ui/src`
   - Hot reload automatic (Vite)

3. **UserInterface Changes**:
   - Edit React files in `UserInterface/src`
   - Hot reload automatic (Vite)

### Debugging

**Browser DevTools** (F12):
- Console: API errors and logs
- Network: API requests/responses
- Elements: DOM inspection

**Backend Logs**:
- Look at Maven output for SQL errors
- Check application.properties settings

**VS Code**:
- Set breakpoints in React components
- Use debugger for step-through

## CORS Configuration

UserInterface can access AdminBackend because of CORS config:

```java
// AdminBackend/src/main/java/.../CorsConfig.java
registry.addMapping("/admin/**")
    .allowedOrigins(
        "http://localhost:5173",  // AdminFrontend
        "http://localhost:5174",  // UserInterface
        "http://localhost:3000",
        "http://localhost:5000"
    )
    .allowedMethods("GET", "POST", "PUT", "DELETE")
    .allowedHeaders("*")
    .allowCredentials(true)
```

## Database Schema

### Categories Table
```sql
CREATE TABLE category (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL
);
```

### Food Items Table
```sql
CREATE TABLE food_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    food_name VARCHAR(100) NOT NULL,
    price DOUBLE NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    category_id BIGINT,
    FOREIGN KEY (category_id) REFERENCES category(id)
);
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
netstat -ano | findstr 5174

# Kill process (Windows)
taskkill /PID <PID> /F
```

### API Connection Errors
1. Check AdminBackend is running on 8080
2. Check MySQL is running
3. Check CORS configuration
4. Look at browser console (F12) for detailed errors

### Database Connection Failed
1. Verify MySQL is running
2. Check credentials in `application.properties`
3. Ensure database `admin_db` exists
4. Check MySQL port (default 3306)

### Node Modules Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Hot Reload Not Working
1. Check Vite is running correctly
2. Try manual browser refresh
3. Restart Vite dev server

## Performance Tips

1. **Reduce Auto-Refresh**: Change 5000 to higher value if needed
2. **Optimize Images**: Use WebP format for category cards
3. **Lazy Load**: Components load only when needed
4. **Bundle**: Run `npm run build` for production

## Deployment

### Deploy AdminBackend
```bash
mvn clean package
# Deploy target/AdminBackend-0.0.1-SNAPSHOT.jar
```

### Deploy React Apps
```bash
npm run build
# Deploy dist/ folder to static host
```

## File Structure Reference

```
d:/spring/AdminBackend/
├── AdminBackend/                    # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/.../
│   │   │   │   ├── controller/
│   │   │   │   ├── service/
│   │   │   │   ├── entity/
│   │   │   │   ├── repository/
│   │   │   │   ├── config/
│   │   │   │   └── AdminBackendApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── AdminFrontend/                   # Admin React App (Vite)
│   └── cafe-admin-ui/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── api/
│       │   ├── App.jsx
│       │   └── main.jsx
│       ├── package.json
│       └── vite.config.js
│
├── UserInterface/                   # Customer React App (Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── api/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── README files (this file, INTEGRATION_GUIDE.md, etc.)
```

## Next Steps

1. ✅ All services running
2. ✅ Real-time sync working
3. 🔄 Add more items to test
4. 📱 Test on mobile device
5. 🚀 Deploy to production

## Support

For issues:
1. Check browser console (F12)
2. Review application logs
3. Check CORS settings
4. Verify database connection
5. Review this guide

---

**Documentation Version**: 1.0  
**Last Updated**: January 17, 2026  
**Status**: ✅ All Systems Operational
