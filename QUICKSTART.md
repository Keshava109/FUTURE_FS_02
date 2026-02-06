# 🚀 Quick Start Guide - Mini CRM

This guide will help you get the Mini CRM up and running in just a few minutes!

## Prerequisites Checklist

Before starting, make sure you have:
- [ ] Node.js (v14 or higher) installed
- [ ] MongoDB installed locally OR MongoDB Atlas account
- [ ] Terminal/Command Prompt access
- [ ] A code editor (VS Code recommended)

---

## 🎯 5-Minute Setup

### Step 1: Install Dependencies

Open PowerShell/Terminal in the project folder and run:

```powershell
# Run the automated setup script (Windows PowerShell)
.\setup.ps1
```

OR manually install:

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### Step 2: Start MongoDB

**Option A - Local MongoDB:**
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

**Option B - MongoDB Atlas:**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster (free tier)
3. Get connection string
4. Update `.env` file with your connection string

### Step 3: Run the Application

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

### Step 4: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

---

## 📝 First Steps in the App

### 1. Register an Account
- Click "Register here" on the login page
- Enter your details:
  - Name: `Admin User`
  - Email: `admin@minicrm.com`
  - Password: `password123`
- Click "Create Account"

### 2. Add Your First Lead
- Click "➕ Add New Lead"
- Fill in the form:
  - Name: `John Smith`
  - Email: `john@example.com`
  - Company: `Tech Corp`
  - Source: `Website`
  - Priority: `High`
  - Estimated Value: `5000`
- Click "Create Lead"

### 3. Update Lead Status
- Click the 👁️ icon next to your lead
- Click "✏️ Edit" in the Lead Status section
- Change status to "Contacted"
- Click "Save Changes"

### 4. Add a Follow-up Note
- In the lead details, scroll to "Follow-up Notes"
- Type: `Called client, very interested in our services`
- Click "Add Note"

### 5. Explore the Dashboard
- View statistics at the top
- Use filters to search leads
- Try different status filters
- Check the "Leads by Source" breakdown

---

## 🎨 Customization Tips

### Change Primary Color
Edit `client/src/index.css`:
```css
:root {
  --primary-color: #4f46e5; /* Change to your brand color */
}
```

### Modify Lead Sources
Edit `models/Lead.js`:
```javascript
source: {
  type: String,
  enum: ['Website', 'Referral', 'Your Custom Source', ...],
  default: 'Website'
}
```

### Add Custom Fields
Edit `models/Lead.js` to add new fields:
```javascript
industry: {
  type: String,
  trim: true
}
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
**Problem:** `MongoNetworkError: failed to connect`

**Solution:**
1. Check if MongoDB is running:
   ```bash
   # Windows
   net start MongoDB
   ```
2. Verify connection string in `.env`
3. If using Atlas, check IP whitelist

### Port Already in Use
**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
1. Change port in `.env`:
   ```env
   PORT=5001
   ```
2. Or kill the process using port 5000:
   ```powershell
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <process_id> /F
   ```

### Frontend Not Connecting to Backend
**Problem:** API calls failing with network errors

**Solution:**
1. Check `client/package.json` has:
   ```json
   "proxy": "http://localhost:5000"
   ```
2. Restart both frontend and backend
3. Clear browser cache

### Module Not Found Errors
**Problem:** `Cannot find module 'express'`

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install

# For client
cd client
rm -rf node_modules
npm install
```

---

## 📚 Learning Resources

### MongoDB
- [MongoDB University (Free)](https://university.mongodb.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)

### React
- [Official React Tutorial](https://react.dev/learn)
- [React Router Documentation](https://reactrouter.com/)

### Node.js & Express
- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)

### Authentication
- [JWT Introduction](https://jwt.io/introduction)
- [Password Hashing with bcrypt](https://github.com/kelektiv/node.bcrypt.js)

---

## 🎓 Challenge Yourself

Try adding these features to enhance your learning:

1. **Email Integration**
   - Send email notifications when leads are created
   - Use Nodemailer or SendGrid

2. **Team Management**
   - Add user roles (Admin, Sales Rep)
   - Assign leads to specific team members

3. **Advanced Filters**
   - Date range filters
   - Lead age (created within last 7 days, etc.)

4. **Dashboard Charts**
   - Add Chart.js for visual analytics
   - Lead conversion funnel visualization

5. **Export Functionality**
   - Export leads to CSV
   - Generate PDF reports

---

## 💡 Best Practices

### Security
- ✅ Never commit `.env` file to Git
- ✅ Use strong JWT secrets in production
- ✅ Enable CORS only for trusted origins
- ✅ Implement rate limiting for API endpoints

### Code Quality
- ✅ Use ESLint for code consistency
- ✅ Write meaningful commit messages
- ✅ Comment complex logic
- ✅ Keep components small and reusable

### Performance
- ✅ Implement pagination for large datasets
- ✅ Add database indexes for frequently queried fields
- ✅ Optimize images and assets
- ✅ Use React.memo for expensive components

---

## 📞 Need Help?

1. Check the main [README.md](README.md) for detailed documentation
2. Open an issue on GitHub
3. Review the code comments
4. Check the API documentation section

---

## ✅ Success Checklist

Before considering your setup complete, verify:

- [ ] Backend server runs without errors
- [ ] Frontend loads in browser
- [ ] Can register a new user
- [ ] Can login successfully
- [ ] Can create a new lead
- [ ] Can view lead details
- [ ] Can update lead status
- [ ] Can add notes to leads
- [ ] Statistics display correctly
- [ ] Search and filters work

---

**Congratulations! You're ready to manage leads like a pro! 🎉**

For questions or feedback, please check the main README or open an issue on GitHub.
