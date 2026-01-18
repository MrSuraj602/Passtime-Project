# Complete Project Structure

## Overview
```
d:\spring\AdminBackend\
├── AdminBackend/                              # Spring Boot Backend
├── AdminFrontend/                             # Admin React App
├── UserInterface/                             # Customer React App (NEW)
└── Documentation Files
```

## Detailed Structure

### AdminBackend (Spring Boot)
```
AdminBackend/
├── src/
│   ├── main/
│   │   ├── java/com/MrEngineer/AdminBackend/
│   │   │   ├── AdminBackendApplication.java       # Main application class
│   │   │   ├── config/
│   │   │   │   └── CorsConfig.java               # CORS configuration (updated)
│   │   │   ├── controller/
│   │   │   │   ├── CategoryController.java        # Category endpoints
│   │   │   │   └── FoodItemController.java        # Food item endpoints (updated)
│   │   │   ├── entity/
│   │   │   │   ├── Category.java                  # Category model
│   │   │   │   └── FoodItem.java                  # Food item model
│   │   │   ├── repository/
│   │   │   │   ├── CategoryRepository.java        # Category repository
│   │   │   │   └── FoodItemRepository.java        # Food item repository (updated)
│   │   │   └── service/
│   │   │       ├── CategoryService.java           # Category service
│   │   │       └── FoodItemService.java           # Food item service (updated)
│   │   └── resources/
│   │       └── application.properties            # DB configuration
│   └── test/
│       └── java/.../AdminBackendApplicationTests.java
├── target/                                      # Build output
├── pom.xml                                      # Maven dependencies
├── mvnw                                         # Maven wrapper (Linux/Mac)
└── mvnw.cmd                                     # Maven wrapper (Windows)
```

### AdminFrontend (React - Vite)
```
AdminFrontend/
└── cafe-admin-ui/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx                        # Navigation bar
    │   │   ├── CategoryForm.jsx                  # Add/Edit category
    │   │   ├── FoodItemForm.jsx                  # Add/Edit food item
    │   │   └── FoodItemList.jsx                  # List of food items
    │   ├── pages/
    │   │   ├── Dashboard.jsx                     # Dashboard page
    │   │   ├── Categories.jsx                    # Categories management
    │   │   └── FoodItems.jsx                     # Food items management
    │   ├── api/
    │   │   └── api.js                            # Axios configuration
    │   ├── App.jsx                               # Main component
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx                              # Entry point
    ├── public/                                   # Static assets
    ├── index.html
    ├── vite.config.js                           # Vite configuration
    ├── package.json
    └── README.md
```

### UserInterface (React - Vite - NEW!)
```
UserInterface/
├── src/
│   ├── components/
│   │   ├── Header.jsx                          # Café header with logo
│   │   ├── CategoryGrid.jsx                    # Category cards grid
│   │   ├── MenuModal.jsx                       # Menu items modal
│   │   ├── CartButton.jsx                      # Floating cart button
│   │   ├── BillModal.jsx                       # Final bill/checkout
│   │   └── Footer.jsx                          # Footer with links
│   ├── styles/
│   │   ├── Header.css                          # Header styling
│   │   ├── CategoryGrid.css                    # Category grid styling
│   │   ├── MenuModal.css                       # Menu modal styling
│   │   ├── CartButton.css                      # Cart button styling
│   │   ├── BillModal.css                       # Bill modal styling
│   │   └── Footer.css                          # Footer styling
│   ├── api/
│   │   └── api.js                              # AdminBackend API service
│   ├── App.jsx                                 # Main application component
│   ├── App.css                                 # App-level styles
│   ├── main.jsx                                # React entry point
│   └── index.css                               # Global styles
├── index.html                                  # HTML template
├── vite.config.js                              # Vite configuration
├── package.json                                # NPM dependencies
└── README.md                                   # Documentation
```

### Documentation Files (Root)
```
d:\spring\AdminBackend\
├── INTEGRATION_SETUP.md                        # Initial setup guide
├── INTEGRATION_GUIDE.md                        # Detailed integration guide
├── SETUP_GUIDE.md                              # Complete setup instructions
├── REACT_USERINTERFACE_SUMMARY.md              # React UI implementation
└── (This file structure document)
```

## Key Configuration Files

### Backend
- `AdminBackend/pom.xml` - Maven dependencies
- `AdminBackend/src/main/resources/application.properties` - DB config

### AdminFrontend
- `AdminFrontend/cafe-admin-ui/package.json` - NPM dependencies
- `AdminFrontend/cafe-admin-ui/vite.config.js` - Build config

### UserInterface
- `UserInterface/package.json` - NPM dependencies
- `UserInterface/vite.config.js` - Build config (port 5174)

## File Purposes

### Backend Controllers
| File | Purpose |
|------|---------|
| `CategoryController.java` | Handles category CRUD operations |
| `FoodItemController.java` | Handles food item CRUD + new GET endpoints |

### Backend Services
| File | Purpose |
|------|---------|
| `CategoryService.java` | Category business logic |
| `FoodItemService.java` | Food item business logic + new query methods |

### Backend Repositories
| File | Purpose |
|------|---------|
| `CategoryRepository.java` | Category database queries |
| `FoodItemRepository.java` | Food item queries + `findByCategoryId()` |

### Frontend Components (AdminFrontend)
| Component | Purpose |
|-----------|---------|
| `Navbar.jsx` | Navigation between pages |
| `CategoryForm.jsx` | Add/Edit category form |
| `FoodItemForm.jsx` | Add/Edit food item form |
| `FoodItemList.jsx` | Display list of items |

### Frontend Pages (AdminFrontend)
| Page | Purpose |
|------|---------|
| `Dashboard.jsx` | Admin dashboard |
| `Categories.jsx` | Category management |
| `FoodItems.jsx` | Food item management |

### Frontend Components (UserInterface)
| Component | Purpose |
|-----------|---------|
| `Header.jsx` | Display café logo/info |
| `CategoryGrid.jsx` | Show category cards |
| `MenuModal.jsx` | Show items in category |
| `CartButton.jsx` | Floating cart indicator |
| `BillModal.jsx` | Show final bill |
| `Footer.jsx` | Footer info |

### API Services
| File | Location | Purpose |
|------|----------|---------|
| `api.js` | `AdminFrontend/cafe-admin-ui/src/api/` | Admin API client |
| `api.js` | `UserInterface/src/api/` | Customer API client |

## Database Schema

### Categories Table
```
CREATE TABLE category (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL
);
```

### Food Items Table
```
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

## Port Allocation

```
5174  ← UserInterface (React - NEW)
5173  ← AdminFrontend (React)
8080  ← AdminBackend (Spring Boot)
3306  ← MySQL Database
```

## File Sizes (Approximate)

| Component | Files | Size |
|-----------|-------|------|
| AdminBackend | 15+ Java files | ~500KB |
| AdminFrontend | 10+ JSX files | ~200KB (uncompressed) |
| UserInterface | 8 components | ~150KB (uncompressed) |
| Total (compiled) | - | ~2-3MB |

## Git Ignore Patterns

Common ignored directories:
- `node_modules/` - NPM packages
- `dist/` - Build output
- `target/` - Maven build output
- `.mvn/` - Maven wrapper cache
- `*.log` - Log files

## Running Services Command Summary

```bash
# Terminal 1: Backend
cd AdminBackend
mvn spring-boot:run

# Terminal 2: Admin Frontend
cd AdminFrontend/cafe-admin-ui
npm run dev

# Terminal 3: User Interface
cd UserInterface
npm run dev
```

## Build Output Locations

```
AdminBackend/
└── target/
    └── AdminBackend-0.0.1-SNAPSHOT.jar    ← Deployable JAR

AdminFrontend/cafe-admin-ui/
└── dist/                                   ← Vite build output

UserInterface/
└── dist/                                   ← Vite build output
```

## Dependencies Overview

### Backend (Maven)
- Spring Boot 4.0.1
- Spring Data JPA
- MySQL Connector
- Lombok (annotations)
- Tomcat (embedded)

### AdminFrontend (npm)
- React 18.2
- React Router
- Axios
- Vite

### UserInterface (npm)
- React 18.2
- Axios
- Vite

## API Endpoint Summary

```
AdminBackend:
├── GET    /admin/category                 ← Get all categories
├── POST   /admin/category                 ← Create category
├── GET    /admin/food                     ← Get all items
├── GET    /admin/food/category/{id}       ← Get items by category
├── POST   /admin/food/category/{id}       ← Create food item
├── PUT    /admin/food/{id}                ← Update item
└── DELETE /admin/food/{id}                ← Delete item
```

## Project Statistics

```
Total Files:         ~50+
Total Components:    14 (6 Backend + 4 Admin + 6 Customer)
Total Lines of Code: ~3000+
Documentation Pages: 4+
```

---

**Last Updated**: January 17, 2026  
**Version**: 1.0  
**Status**: Complete & Running ✅
