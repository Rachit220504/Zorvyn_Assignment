# Finance Data Processing Backend

A robust, logically structured backend system for a finance dashboard. This application handles user role management, secure authentication, financial record tracking, and database-level analytics.

This project was built to demonstrate clean architecture, relational data modeling, and strict role-based access control (RBAC).

---

## 🚀 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **ORM:** Prisma
- **Database:** SQLite (Chosen for seamless local testing and simplicity)
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **Validation:** Zod (Schema-based input validation)

---

## ✨ Core Features

- **Role-Based Access Control (RBAC):** Strict enforcement of `ADMIN`, `ANALYST`, and `VIEWER` roles.
- **Authentication:** Secure JWT-based login with hashed passwords.
- **User Management:** Admin-only APIs to create, activate/deactivate, and manage user roles.
- **Financial Records CRUD:** Full management of financial entries with validation (e.g., preventing negative amounts).
- **Advanced Querying:** Filter records by type, category, and date ranges. Includes built-in pagination.
- **Database-Level Analytics:** Dashboard APIs that use Prisma's aggregate functions to calculate net balance, total income/expenses, and category breakdowns directly in the database.
- **Global Error Handling:** Clean, consistent JSON error responses to prevent server crashes from bad input.

---

## 🛠️ Setup & Installation

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Clone the Repository
Clone the repository and navigate to the project directory:
```bash
git clone <repository-url>
cd <project-directory>
```

### 3. Install Dependencies
Install the required dependencies:
```bash
npm install
```

### 4. Configure Environment Variables
Create a `.env` file in the root of the project and add the following variables:
```env
PORT=3000
JWT_SECRET=your_super_secret_jwt_key_here
DATABASE_URL="file:./dev.db"
```

### 5. Initialize the Database
Use Prisma to sync the schema and automatically generate the SQLite database file:
```bash
npx prisma db push
```

### 6. Start the Development Server
Start the development server using nodemon:
```bash
npm run dev
```

---

## 📂 Project Structure

```
├── prisma/             # Prisma schema and migrations
├── src/
│   ├── controllers/    # API controllers
│   ├── middlewares/    # Middleware functions
│   ├── models/         # Prisma models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── utils/          # Utility functions
│   └── app.js          # Express app setup
├── .env                # Environment variables
├── package.json        # Project metadata and scripts
└── README.md           # Project documentation
```

---

## 🧪 Testing

Run the test suite to ensure everything is working as expected:
```bash
npm test
```

---

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).