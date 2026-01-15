🛍️ E-commerce API

An enterprise-grade, scalable REST API for a cosmetics e-commerce platform, built with Node.js, Express, TypeScript, and MySQL.

Designed with clean architecture, separation of concerns, and future scalability in mind.

✨ Features

🧴 Product management (categories, products, images, swatches)

🎨 Multiple product images & color swatches

🗂️ Hierarchical categories

🚀 Clean Controller → Service → Repository architecture

📦 Pagination support

🔒 Secure & production-ready middleware

⚡ Fast MySQL access (no ORM)

🔄 Easily extensible to microservices

🏗️ Tech Stack

Layer Technology

Runtime Node.js

Framework Express.js

Language TypeScript

Database MySQL / MariaDB

Security Helmet, Rate-limit

Logging Winston

Validation Zod

Dev Tooling ts-node-dev

📁 Project Structure

src/

├── app.ts

├── server.ts

├── routes.ts

├── config/

│ └── database.ts

├── modules/

│ └── product/

│ ├── product.controller.ts

│ ├── product.service.ts

│ ├── product.repository.ts

│ ├── product.routes.ts

│ └── product.types.ts

├── middlewares/

│ └── error.middleware.ts

🚀 Getting Started

1️⃣ Clone the repository

git clone https://github.com/Ashok-chauhan/e-commerce-API.git

cd e-commerce-API

2️⃣ Install dependencies

npm install

3️⃣ Configure environment variables

Create .env file:

PORT=3000

NODE_ENV=development

DB_HOST=localhost

DB_USER=root

DB_PASSWORD=your_password

DB_NAME=cosmetics_db

JWT_SECRET=change_me

4️⃣ Run in development mode

npm run dev

Server will start at:

http://localhost:3000

5️⃣ Build & run for production

npm run build

npm start

📡 API Endpoints (Sample)

Products

GET /api/v1/products

GET /api/v1/products/:slug

POST /api/v1/products

Example Response

{

"success": true,

"data": {

"id": 1,

"name": "Matte Red Lipstick",

"price": 499,

"images": [],

"swatches": []

}

}

🧠 Architecture Principles

Controller → HTTP handling only

Service → Business logic

Repository → Database queries

No ORM (pure SQL for performance & control)

Easily testable & maintainable

🔒 Security

Helmet (secure headers)

Rate limiting

Centralized error handling

Environment-based configs

🤝 Contributing
Contributions are welcome!

Fork the repo

Create your feature branch

Commit your changes

Open a Pull Request

📄 License

This project is licensed under the MIT License.

⭐ Support

If you find this project useful, please ⭐ star the repository.

🎯 Final Note

This project follows real-world backend engineering practices, not tutorial shortcuts.

It’s built to scale, extend, and survive production traffic.
