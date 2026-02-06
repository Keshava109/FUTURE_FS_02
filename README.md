# 🚀 Mini CRM - Client Lead Management System

A full-stack **Client Lead Management System** built with the MERN stack (MongoDB, Express.js, React.js, Node.js). This Mini CRM helps businesses manage leads from contact forms, track their status, add follow-up notes, and convert them into clients.

![CRM Dashboard](https://img.shields.io/badge/Status-Production%20Ready-success)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![React](https://img.shields.io/badge/React-v18.2-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-v6+-brightgreen)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Usage Guide](#-usage-guide)
- [Screenshots](#-screenshots)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Core Features
- ✅ **User Authentication** - Secure login/register with JWT tokens
- ✅ **Lead Management** - Full CRUD operations for leads
- ✅ **Status Tracking** - Track leads through: New → Contacted → Qualified → Converted → Lost
- ✅ **Follow-up Notes** - Add and manage notes for each lead
- ✅ **Search & Filter** - Search leads by name, email, company; filter by status, source, priority
- ✅ **Priority Levels** - Mark leads as Low, Medium, or High priority
- ✅ **Lead Sources** - Track where leads come from (Website, Referral, Social Media, etc.)
- ✅ **Analytics Dashboard** - View key metrics and conversion rates
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile

### Advanced Features
- 📊 **Real-time Statistics** - Total leads, conversion rate, leads by source
- 💰 **Estimated Value Tracking** - Track potential revenue for each lead
- 📅 **Timestamp Tracking** - Created date, last contacted date, converted date
- 🎨 **Modern UI/UX** - Clean, professional interface with smooth animations
- 🔒 **Secure API** - Protected routes with authentication middleware

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Toastify** - Toast notifications
- **CSS3** - Custom styling

### Development Tools
- **Nodemon** - Auto-restart server on changes
- **VS Code** - Code editor
- **Git** - Version control

---

## 📁 Project Structure

```
Mini CRM/
├── client/                    # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   ├── Dashboard.js
│   │   │   ├── LeadDetails.css
│   │   │   ├── LeadDetails.js
│   │   │   ├── LeadForm.css
│   │   │   ├── LeadForm.js
│   │   │   ├── LeadsList.css
│   │   │   ├── LeadsList.js
│   │   │   ├── Login.js
│   │   │   ├── Navbar.css
│   │   │   ├── Navbar.js
│   │   │   ├── Register.js
│   │   │   ├── Statistics.css
│   │   │   └── Statistics.js
│   │   ├── api.js             # API service
│   │   ├── App.js             # Main App component
│   │   ├── AuthContext.js     # Authentication context
│   │   ├── index.css          # Global styles
│   │   └── index.js           # Entry point
│   └── package.json
├── middleware/                # Express middleware
│   └── auth.js                # JWT authentication
├── models/                    # Mongoose models
│   ├── Lead.js                # Lead model
│   └── User.js                # User model
├── routes/                    # API routes
│   ├── auth.js                # Auth endpoints
│   └── leads.js               # Lead endpoints
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── package.json               # Node dependencies
├── README.md                  # This file
└── server.js                  # Express server
```

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
  - OR use **MongoDB Atlas** (cloud database) - [Sign up here](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download here](https://git-scm.com/)
- **VS Code** (recommended) - [Download here](https://code.visualstudio.com/)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/mini-crm.git
cd mini-crm
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

---

## ⚙️ Configuration

### 1. Create Environment File

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

### 2. Configure Environment Variables

Open `.env` and update the following:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/mini-crm
# OR use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mini-crm

# JWT Secret Key (change this to a random secure string)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development
```

### 3. MongoDB Setup

#### Option A: Local MongoDB
1. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB

   # macOS/Linux
   sudo systemctl start mongod
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string and update `MONGODB_URI` in `.env`
4. Whitelist your IP address in Atlas Network Access

---

## 🏃 Running the Application

### Development Mode

#### Run Backend Only
```bash
npm run server
```
Backend will run on `http://localhost:5000`

#### Run Frontend Only
```bash
npm run client
```
Frontend will run on `http://localhost:3000`

#### Run Both Concurrently
For the best development experience, open two terminal windows:

**Terminal 1 (Backend):**
```bash
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm start
```

### Production Mode

#### Build Frontend
```bash
cd client
npm run build
cd ..
```

#### Start Production Server
```bash
npm start
```

The application will be available at `http://localhost:5000`

---

## 📡 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
x-auth-token: <your-jwt-token>
```

### Lead Endpoints

#### Get All Leads
```http
GET /api/leads?status=new&source=Website&search=john
x-auth-token: <your-jwt-token>
```

#### Get Lead Statistics
```http
GET /api/leads/stats
x-auth-token: <your-jwt-token>
```

#### Get Single Lead
```http
GET /api/leads/:id
x-auth-token: <your-jwt-token>
```

#### Create Lead
```http
POST /api/leads
x-auth-token: <your-jwt-token>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "company": "Acme Inc",
  "source": "Website",
  "priority": "high",
  "message": "Interested in our services",
  "estimatedValue": 5000
}
```

#### Update Lead
```http
PUT /api/leads/:id
x-auth-token: <your-jwt-token>
Content-Type: application/json

{
  "status": "contacted",
  "priority": "high"
}
```

#### Delete Lead
```http
DELETE /api/leads/:id
x-auth-token: <your-jwt-token>
```

#### Add Note to Lead
```http
POST /api/leads/:id/notes
x-auth-token: <your-jwt-token>
Content-Type: application/json

{
  "content": "Follow-up scheduled for next week"
}
```

#### Delete Note
```http
DELETE /api/leads/:leadId/notes/:noteId
x-auth-token: <your-jwt-token>
```

---

## 📖 Usage Guide

### 1. First Time Setup

1. **Register an Account**
   - Navigate to `http://localhost:3000/register`
   - Fill in your details (name, email, password)
   - Click "Create Account"

2. **You're Logged In!**
   - You'll be automatically redirected to the dashboard

### 2. Managing Leads

#### Add a New Lead
1. Click the "➕ Add New Lead" button
2. Fill in the lead information:
   - Name (required)
   - Email (required)
   - Phone
   - Company
   - Source (Website, Referral, etc.)
   - Priority (Low, Medium, High)
   - Estimated Value
   - Message/Notes
3. Click "Create Lead"

#### View Lead Details
1. Click the 👁️ (eye) icon next to any lead
2. View all lead information
3. See lead history and notes

#### Update Lead Status
1. Open lead details
2. Click "✏️ Edit" in the Lead Status section
3. Update status (new → contacted → qualified → converted)
4. Update priority if needed
5. Click "Save Changes"

#### Add Follow-up Notes
1. Open lead details
2. Scroll to "Follow-up Notes" section
3. Type your note in the text area
4. Click "Add Note"

#### Delete a Lead
1. Click 🗑️ icon in the leads list, OR
2. Open lead details and click "Delete Lead"
3. Confirm the deletion

### 3. Search and Filter

#### Search Leads
- Type in the search box to find leads by:
  - Name
  - Email
  - Company name

#### Filter by Status
- Select a status from the dropdown:
  - New
  - Contacted
  - Qualified
  - Converted
  - Lost

#### Filter by Source
- Select a source to see where leads came from:
  - Website
  - Referral
  - Social Media
  - Advertisement
  - Cold Call
  - Other

### 4. Understanding Statistics

The dashboard shows:
- **Total Leads** - All leads in the system
- **New Leads** - Uncontacted leads
- **Contacted** - Leads you've reached out to
- **Qualified** - Leads that meet your criteria
- **Converted** - Successfully closed deals
- **Conversion Rate** - Percentage of converted leads
- **Leads by Source** - Breakdown of where leads come from

---

## 🖼️ Screenshots

### Login Page
![Login Page](https://via.placeholder.com/800x450?text=Login+Page)

### Dashboard
![Dashboard](https://via.placeholder.com/800x450?text=Dashboard+with+Statistics)

### Leads List
![Leads List](https://via.placeholder.com/800x450?text=Leads+List+with+Filters)

### Lead Details
![Lead Details](https://via.placeholder.com/800x450?text=Lead+Details+with+Notes)

---

## 🚢 Deployment

### Deploy to Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_atlas_uri
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set NODE_ENV=production
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

6. **Open App**
   ```bash
   heroku open
   ```

### Deploy to Vercel (Frontend) + Render (Backend)

#### Backend (Render)
1. Push code to GitHub
2. Go to [Render](https://render.com)
3. Create new Web Service
4. Connect your repository
5. Set environment variables
6. Deploy

#### Frontend (Vercel)
1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Set root directory to `client`
4. Add environment variable: `REACT_APP_API_URL=your_backend_url`
5. Deploy

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
5. Push to the branch (`git push origin feature/AmazingFeature`)
6. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)
- Portfolio: [yourwebsite.com](https://yourwebsite.com)

---

## 🙏 Acknowledgments

- Inspired by real-world CRM systems used by agencies and startups
- Built as a portfolio project to demonstrate full-stack development skills
- Special thanks to the MERN stack community

---

## 📞 Support

If you have any questions or need help, please:
1. Open an issue on GitHub
2. Contact me at your-email@example.com

---

## 🎯 Future Enhancements

- [ ] Email notifications for new leads
- [ ] Lead assignment to team members
- [ ] Advanced analytics and charts
- [ ] Export leads to CSV/Excel
- [ ] Email integration (send emails directly from CRM)
- [ ] Calendar integration for follow-ups
- [ ] Mobile app (React Native)
- [ ] Bulk operations (import/export)
- [ ] Custom fields for leads
- [ ] Activity timeline for each lead

---

## ⭐ Star This Repo

If you find this project helpful, please give it a ⭐ on GitHub!

---

**Built with ❤️ using the MERN Stack**
