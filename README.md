Olesya Martin Interior Design — Backend REST API

A Node.js & Express backend service powering the Olesya Martin Interior Design portfolio platform. Built from scratch to replace a legacy server, featuring modern stateless JWT security, cloud media optimization, resilient data persistence, and OpenAPI/Swagger documentation.
🔗 Live API: https://designer-backend-3.onrender.com
🎨 Frontend App: https://designer-olesya-martin.netlify.app/
📄 Frontend Repo: Designer-frontend

🌟 Key Architecture & Features

• Modular Domain Structure: Organized by business domains (portfolio, services, reviews, about, contacts, auth, file) for clean separation of concerns and scalability.
• Modern JWT Security (jose): Migrated authentication to asynchronous HS256 JWT tokens stored strictly in HttpOnly, SameSite cookies, protecting admin endpoints against XSS and CSRF attacks.
• Media Pipeline (Cloudinary + multipart/form-data): Handles multi-image uploads, automated cloud optimization, and asset management via Cloudinary.
• High-Availability Storage: Primary persistence in MongoDB paired with a local JSON/file fallback mechanism to ensure data availability during database downtime.
• Interactive API Documentation: Includes a complete swagger.json specification for testing and inspecting endpoints.

🛠 Tech Stack

• Runtime & Framework: Node.js, Express.js
• Database: MongoDB
• Media & File Handling: Cloudinary, multipart/form-data
• Security & Validation: jose (JWT), HttpOnly Cookies, CORS, Zod
• Documentation: Swagger / OpenAPI (swagger.json)

📂 Project Structure

Показать код
Скачать диаграмму в формате SVG

🚀 Getting Started

1. Clone the repository:bash
git clone https://github.com/pusliaMary/Designer-backend.git
cd Designer-backend
2. Install dependencies:bash
npm install
3. Configure environment variables:
Create a .env file in the root directory based on .env.example:env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
4. Start the server:bash
npm start
