# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended) ⭐

1. **Create a free account:**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for a free account

2. **Create a cluster:**
   - Click "Build a Database"
   - Choose the FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create"

3. **Set up database access:**
   - Go to "Database Access" in the left menu
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and password (save these!)
   - Set privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Set up network access:**
   - Go to "Network Access" in the left menu
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP address
   - Click "Confirm"

5. **Get your connection string:**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
   - Replace `<password>` with your actual password
   - Add database name at the end: `mongodb+srv://username:password@cluster.mongodb.net/urlshortener`

6. **Update your .env file:**
   - Open `backend/.env`
   - Replace `MONGODB_URI` with your Atlas connection string:
     ```
     MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster.mongodb.net/urlshortener
     ```

7. **Restart your backend server:**
   ```powershell
   cd backend
   npm start
   ```

## Option 2: Local MongoDB Installation

### Windows:

1. **Download MongoDB:**
   - Go to https://www.mongodb.com/try/download/community
   - Select Windows, MSI package
   - Download and run the installer

2. **Install MongoDB:**
   - Choose "Complete" installation
   - Install as a Windows Service (recommended)
   - Install MongoDB Compass (GUI tool, optional)

3. **Start MongoDB:**
   - MongoDB should start automatically as a service
   - Or start manually:
     ```powershell
     Start-Service MongoDB
     ```

4. **Verify it's running:**
   ```powershell
   Get-Service MongoDB
   ```
   Status should be "Running"

5. **Your .env file should already be correct:**
   ```
   MONGODB_URI=mongodb://localhost:27017/urlshortener
   ```

6. **Restart your backend server**

## Option 3: Docker (if you have Docker installed)

```powershell
docker run -d -p 27017:27017 --name mongodb mongo
```

Then use the default connection string in your `.env` file.

## Verify Connection

After setting up MongoDB and restarting your backend server, check:

1. **Health endpoint:**
   ```powershell
   Invoke-WebRequest -Uri "http://localhost:5000/health" -UseBasicParsing
   ```
   Should show: `"database":"connected"`

2. **Try shortening a URL in the frontend**
   - Should work without errors now!

## Troubleshooting

- **"Database not connected" error:**
  - Make sure MongoDB is running
  - Check your connection string in `.env`
  - Restart the backend server after changing `.env`

- **Connection timeout:**
  - Check firewall settings
  - For Atlas: Make sure your IP is whitelisted
  - For local: Make sure MongoDB service is running

- **Authentication failed:**
  - Double-check username and password in connection string
  - Make sure special characters in password are URL-encoded

