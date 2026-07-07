# E-Commerce Backend API

    A production-ready E-Commerce REST API built using Node.js, Express, and MongoDB/Mongoose following the Model-View-Controller (MVC) architectural design pattern.

## System Features

* **MVC Architecture:**
    Structured code separation across `models/`, `controllers/`, and `routes/`.

* **Dynamic Filtering:**
    Products API supports runtime query parameters (`category`, `minPrice`, `maxPrice`).

* **Data Population:**
    Leverages Mongoose `.populate()` for sub-document resolution.

* **Stock & Checkout Validation:**
    Orders API handles synchronous inventory verification, records historical transaction prices, and updates stock metrics upon checkout.
* **Central Error Infrastructure:**
    Global pipeline utilizing a custom `AppError` subclass to standardize error handling across all operational boundaries.

## Quick Start

1. **Install Dependencies:**
   npm install

2. **Run Seeder Script:**
    npm run seed

3. **Launch Server:**
    npm run dev

### Endpoint Overview
**Categories(/api/categories):** GET /, POST /, GET /:id, PUT /:id, DELETE /:id

**Products (/api/products):** GET /, POST /, GET /:id, PUT /:id, DELETE /:id

**Cart (/api/cart):** GET /, POST /, PUT /, DELETE /, DELETE /:id

**Orders (/api/orders):** GET /, POST /, PUT /:id