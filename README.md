# TM Recipes — Homemade Food Ordering App

TM Recipes is a small MERN-stack food ordering application for a fictional homemade vegetarian cloud kitchen. Customers can browse four menu categories, search dishes, add items to a cart, and submit an order with delivery details.

## Features

- Responsive React interface with a warm, homemade-food visual style.
- Four menu categories: Meals, Snacks, Namkeens and Sweets.
- 40 starter menu items (10 in each category).
- Search and category filters.
- Cart quantity controls and subtotal calculation.
- Checkout form with client-side and server-side validation.
- Express REST API and MongoDB persistence for menu items and orders.
- Order lookup endpoint and basic API error handling.

## Technology

- MongoDB with Mongoose
- Express.js and Node.js
- React 18 with Vite
- CSS, Lucide React icons

## Architecture

```text
tm-recipes-mern/
├── client/
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
├── server/
│   ├── data/menu.js
│   ├── models/
│   │   ├── Order.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── orders.js
│   │   └── products.js
│   └── server.js
├── .env.example
└── package.json
```

The React client calls the Express API. The API reads products from MongoDB and saves customer orders in MongoDB. The first server start inserts the 40 starter menu items if the products collection is empty.

## Run locally

### Requirements

- Node.js 18 or newer
- npm
- MongoDB running locally, or a MongoDB connection string

### 1. Configure the server

From the project root:

```bash
cp .env.example server/.env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example server/.env
```

Edit `server/.env` and set `MONGODB_URI` to your MongoDB connection string.

### 2. Install dependencies

```bash
npm install
npm install --prefix server
npm install --prefix client
```

Or use `npm run install:all` from the root.

### 3. Start both applications

```bash
npm run dev
```

- React frontend: http://localhost:5173
- Express API: http://localhost:5000
- Health check: http://localhost:5000/api/health

You can also start each service separately:

```bash
npm run dev --prefix server
npm run dev --prefix client
```

## Screenshots / demo

Add your own screenshots after running the project:

- `docs/homepage.png`
- `docs/menu-and-cart.png`
- `docs/checkout.png`

Add a short screen recording or hosted demo URL here when available.

## AI Development Experience – Code0

### 1. Project Structure and Application Setup
- **How Code0 helped:** Assisted in organizing the MERN stack project structure and setting up the frontend and backend folders.
- **Independent verification:** Reviewed the generated files and checked that the required project folders and configuration files were present.
- **Final outcome:** Established the basic project structure for the TM Recipes application.

### 2. React Frontend Development
- **How Code0 helped:** Assisted in creating React components for the home page, food categories, food cards, navigation bar, and cart interface.
- **Independent verification:** Ran the frontend locally and checked that the components displayed correctly.
- **Final outcome:** Developed the main user interface for browsing food items.

### 3. UI Styling and Responsive Design
- **How Code0 helped:** Assisted with CSS styling, layout improvements, colors, spacing, and responsive design.
- **Independent verification:** Reviewed the page layout in the browser and checked how the interface appeared at different screen sizes.
- **Final outcome:** Improved the appearance and usability of the TM Recipes website.

### 4. MongoDB and Backend Integration
- **How Code0 helped:** Assisted in understanding the backend setup and configuring the MongoDB connection.
- **Independent verification:** Checked that the MongoDB Windows service was running and reviewed the database connection configuration.
- **Final outcome:** Prepared the project for local MongoDB database integration.

### 5. Debugging and Application Testing
- **How Code0 helped:** Assisted in identifying possible errors, understanding terminal messages, and finding solutions during development.
- **Independent verification:** Reviewed terminal output and tested the relevant application features locally.
- **Final outcome:** Improved the development workflow and addressed issues encountered during setup.

