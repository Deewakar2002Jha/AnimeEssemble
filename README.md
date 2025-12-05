# 🛍️ AnimeEssemble

A comprehensive e-commerce platform for anime merchandise, featuring product management, user authentication, shopping cart functionality, and admin panel for inventory control.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-18.0-green)
![Express](https://img.shields.io/badge/Express-4.19.1-black)
![MongoDB](https://img.shields.io/badge/MongoDB-8.2.2-green)
![JWT](https://img.shields.io/badge/JWT-9.0.2-red)
![Vite](https://img.shields.io/badge/Vite-5.2.0-purple)

## 🌟 Features

- **Product Catalog**: Browse anime merchandise with categories (men, women, kids)
- **User Authentication**: Secure signup/login with JWT tokens
- **Shopping Cart**: Add, remove, and manage cart items with persistence
- **Admin Panel**: Manage products, view orders, and handle inventory
- **Image Upload**: Multer-powered image uploads for product images
- **Responsive Design**: Optimized for desktop and mobile devices
- **Real-time Data**: Live data fetching from backend APIs
- **Secure Payments**: Integrated payment processing (future enhancement)
- **Order Management**: Track orders and manage user purchases
- **Search & Filter**: Find products by category and price range

## 🏗️ Architecture

```
Frontend (React) ──── HTTP/JSON ──── Backend (Node.js + Express)
       │                                   │
       ├─ Customer Portal                  ├─ REST APIs
       └─ Admin Panel (Vite)               ├─ Authentication (JWT)
                                           ├─ File Upload (Multer)
                                           └─ Database (MongoDB)
```

## 🛠️ Tech Stack

### Frontend (Customer Portal)

- **React 18** - Modern JavaScript library for building user interfaces
- **React Router** - Client-side routing for navigation
- **Context API** - State management for cart and user data
- **CSS Modules** - Scoped styling for components

### Admin Panel

- **React 18** - Component-based UI development
- **Vite** - Fast build tool and development server
- **React Router** - Navigation between admin sections
- **CSS** - Custom styling for admin interface

### Backend

- **Node.js** - JavaScript runtime for server-side development
- **Express.js** - Web framework for building REST APIs
- **MongoDB** - NoSQL database for data storage
- **Mongoose** - ODM for MongoDB data modeling
- **JWT** - JSON Web Tokens for authentication
- **Multer** - Middleware for handling file uploads
- **CORS** - Cross-origin resource sharing
- **Bcrypt** - Password hashing

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- MongoDB Atlas account or local MongoDB instance
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/anime-essemble.git
   cd anime-essemble
   ```

2. **Backend Setup**

   ```bash
   # Navigate to backend directory
   cd backend

   # Install dependencies
   npm install

   # Create .env file
   echo "MONGODB_URI=mongodb+srv://your-connection-string
   JWT_SECRET=your-secret-key
   PORT=4000" > .env
   ```

3. **Frontend Setup**

   ```bash
   # Navigate to frontend directory
   cd ../frontend

   # Install dependencies
   npm install
   ```

4. **Admin Panel Setup**

   ```bash
   # Navigate to admin directory
   cd ../admin/vite-project

   # Install dependencies
   npm install
   ```

### Database Setup

1. **MongoDB Connection**
   - Update the `MONGODB_URI` in `backend/.env` with your MongoDB connection string
   - The app will automatically create collections for products and users

### Running the Application

1. **Start Backend Server**

   ```bash
   # From backend directory
   npm start
   ```

   Server will start on `http://localhost:4000`

2. **Start Frontend Server**

   ```bash
   # From frontend directory
   npm start
   ```

   Frontend will be available on `http://localhost:3000`

3. **Start Admin Panel**

   ```bash
   # From admin/vite-project directory
   npm run dev
   ```

   Admin panel will be available on `http://localhost:5173`

4. **Access the Application**
   - Customer Portal: `http://localhost:3000`
   - Admin Panel: `http://localhost:5173`

## 📖 API Documentation

### Base URL

```
http://localhost:4000
```

### Authentication Endpoints

#### User Signup

```http
POST /signup
```

**Request Body:**

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "token": "jwt-token-here"
}
```

#### User Login

```http
POST /login
```

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Product Endpoints

#### Get All Products

```http
GET /allproducts
```

**Response:**

```json
[
  {
    "id": 1,
    "name": "Naruto Action Figure",
    "image": "http://localhost:4000/images/product_1234567890.png",
    "category": "men",
    "new_price": 29.99,
    "old_price": 39.99,
    "date": "2024-01-15T10:30:00.000Z",
    "available": true
  }
]
```

#### Add Product (Admin)

```http
POST /addproduct
```

**Request Body:**

```json
{
  "name": "One Piece Mug",
  "image": "image-url",
  "category": "kids",
  "new_price": 15.99,
  "old_price": 19.99
}
```

#### Remove Product (Admin)

```http
POST /removeproduct
```

**Request Body:**

```json
{
  "id": 1
}
```

### Cart Endpoints

#### Add to Cart

```http
POST /addtocart
```

**Headers:**

```
auth-token: jwt-token-here
```

**Request Body:**

```json
{
  "itemId": 1
}
```

#### Remove from Cart

```http
POST /removefromcart
```

**Headers:**

```
auth-token: jwt-token-here
```

**Request Body:**

```json
{
  "itemId": 1
}
```

#### Get Cart Data

```http
POST /getcart
```

**Headers:**

```
auth-token: jwt-token-here
```

### File Upload

#### Upload Product Image

```http
POST /upload
```

**Content-Type:** `multipart/form-data`

**Form Data:**

- `product`: image file

**Response:**

```json
{
  "success": 1,
  "image_url": "http://localhost:4000/images/product_1234567890.png"
}
```

## 📁 Project Structure

```
anime-essemble/
├── admin/                          # Admin panel application
│   └── vite-project/
│       ├── src/
│       │   ├── Components/         # Admin components
│       │   │   ├── AddProduct/     # Product addition form
│       │   │   ├── ListProduct/    # Product listing
│       │   │   ├── Navbar/         # Admin navigation
│       │   │   └── Sidebar/        # Admin sidebar
│       │   ├── Pages/
│       │   │   └── Admin/          # Main admin page
│       │   ├── App.jsx            # Main admin app
│       │   └── main.jsx           # Admin entry point
│       ├── package.json
│       └── vite.config.js
├── backend/                        # Node.js backend API
│   ├── index.js                    # Main server file
│   ├── package.json
│   ├── upload/                     # Uploaded images
│   │   └── images/
│   └── .env                        # Environment variables
├── frontend/                       # React customer portal
│   ├── src/
│   │   ├── Components/             # React components
│   │   │   ├── Assets/             # Static assets
│   │   │   ├── Breadcrums/         # Breadcrumb navigation
│   │   │   ├── CartItems/          # Cart item display
│   │   │   ├── DescriptionBox/     # Product description
│   │   │   ├── Footer/             # Site footer
│   │   │   ├── Hero/               # Hero section
│   │   │   ├── Item/               # Product item card
│   │   │   ├── Navbar/             # Navigation bar
│   │   │   ├── NewCollections/     # New products section
│   │   │   ├── NewsLetter/         # Newsletter signup
│   │   │   ├── Offers/             # Special offers
│   │   │   ├── Popular/            # Popular products
│   │   │   ├── ProductDisplay/     # Product detail view
│   │   │   └── RelatedProducts/    # Related products
│   │   ├── Context/                # React context
│   │   │   └── ShopContext.jsx     # Shopping context
│   │   ├── Pages/                  # Page components
│   │   │   ├── Cart.jsx            # Shopping cart page
│   │   │   ├── LoginSignup.jsx     # Auth page
│   │   │   ├── Product.jsx         # Product detail page
│   │   │   ├── Shop.jsx            # Main shop page
│   │   │   ├── ShopCategory.jsx    # Category page
│   │   │   └── CSS/                # Page-specific styles
│   │   ├── App.js                  # Main app component
│   │   └── index.js                # App entry point
│   ├── public/                     # Public assets
│   └── package.json
├── .gitignore                      # Git ignore rules
├── LICENSE                         # License file
└── README.md                       # This file
```

## 🎯 Usage

1. **Customer Portal**: Browse products, add to cart, and checkout
2. **User Registration**: Create account or login to access cart persistence
3. **Product Categories**: Filter products by men, women, or kids categories
4. **Admin Panel**: Add/remove products, manage inventory
5. **Image Management**: Upload product images through admin interface

## 🔧 Development

### Available Scripts

#### Backend

```bash
cd backend
npm start          # Start production server
npm run dev        # Start development server (if configured)
```

#### Frontend

```bash
cd frontend
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

#### Admin Panel

```bash
cd admin/vite-project
npm run dev        # Start development server
npm run build      # Build for production
npm run lint       # Run ESLint
npm run preview    # Preview production build
```

### Environment Variables

Create `.env` file in backend directory:

```env
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-jwt-secret-key
PORT=4000
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration and login
- [ ] Product browsing and filtering
- [ ] Add/remove items from cart
- [ ] Admin product management
- [ ] Image upload functionality
- [ ] Responsive design on mobile/desktop
- [ ] Error handling for invalid requests

### API Testing

```bash
# Test product listing
curl http://localhost:4000/allproducts

# Test user signup
curl -X POST http://localhost:4000/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password"}'
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow React and Node.js best practices
- Write clear, documented code
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React and Node.js communities for excellent documentation
- MongoDB for reliable database solutions
- Express.js for robust API framework
- Anime community for inspiration

## 📞 Support

For support, create an issue in this repository or contact the maintainers.

## 🔄 Recent Updates

### v1.0.0 - Initial Release

- ✅ Complete e-commerce functionality
- ✅ User authentication with JWT
- ✅ Product management system
- ✅ Shopping cart with persistence
- ✅ Admin panel for inventory control
- ✅ Responsive design for all devices
- ✅ Image upload capabilities

---

**Made with ❤️ for anime fans worldwide**

⭐ Star this repo if you find it helpful!
