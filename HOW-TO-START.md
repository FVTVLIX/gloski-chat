# 🚀 How to Start GlowSkin AI Chat

This is a simple, step-by-step guide to get the GlowSkin AI Chat application running on your computer.

## ⚡ The Fastest Way (Recommended)

### For Windows Users:

1. **Open Command Prompt or PowerShell** in the `gloski-chat` folder

2. **Install everything:**
   ```bash
   node package-scripts.js install-all
   ```
   Wait for it to finish (may take 2-5 minutes)

3. **Start the application:**
   ```bash
   start-dev.bat
   ```

4. **Open your browser** to: http://localhost:3000

That's it! 🎉

### For Mac/Linux Users:

1. **Open Terminal** in the `gloski-chat` folder

2. **Install everything:**
   ```bash
   node package-scripts.js install-all
   ```
   Wait for it to finish (may take 2-5 minutes)

3. **Make the start script executable:**
   ```bash
   chmod +x start-dev.sh
   ```

4. **Start the application:**
   ```bash
   ./start-dev.sh
   ```

5. **Open your browser** to: http://localhost:3000

That's it! 🎉

---

## 🔧 Manual Method (If automatic method doesn't work)

### Step 1: Install Frontend Dependencies

```bash
npm install
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### Step 3: Start Backend Server

**Open a new terminal window** and run:

```bash
cd backend
npm run dev
```

Keep this terminal open. You should see:
```
🚀 GlowSkin AI Server running on port 3001
```

### Step 4: Start Frontend Server

**Open another terminal window** and run:

```bash
npm start
```

Keep this terminal open. Your browser should automatically open to http://localhost:3000

---

## ✅ What You Should See

### Backend Terminal:
```
🚀 GlowSkin AI Server running on port 3001
📊 Health check: http://localhost:3001/api/health
🤖 Chat endpoint: http://localhost:3001/api/chat
📈 Analytics: http://localhost:3001/api/analytics
🌟 Environment: development
```

### Frontend Terminal:
```
Compiled successfully!

You can now view gloski-chat in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### Browser:
You should see a beautiful purple/pink gradient interface with:
- "GlowSkin AI Specialist" header
- A welcome message from the AI
- Quick suggestion buttons
- A text input area at the bottom

---

## 🧪 Testing the Application

Try these example questions:

1. **Basic Skincare:**
   ```
   I have oily skin and acne, what should I use?
   ```

2. **Ingredient Questions:**
   ```
   Can I use retinol with vitamin C?
   ```

3. **Product Recommendations:**
   ```
   Recommend products for sensitive skin
   ```

4. **Dry Skin:**
   ```
   My skin is very dry and tight
   ```

The AI should respond with detailed recommendations including:
- Product suggestions with prices
- Ingredient explanations
- Application instructions
- Expected timelines

---

## 🛑 How to Stop the Application

### Windows:
- Press `Ctrl + C` in each terminal window
- Or simply close the terminal windows

### Mac/Linux:
- Press `Ctrl + C` in the terminal
- The script will automatically stop both servers

---

## ❗ Common Issues and Solutions

### Issue: "Port 3000 is already in use"

**Solution:**

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

Then restart the application.

---

### Issue: "Port 3001 is already in use"

**Solution:**

**Windows:**
```bash
netstat -ano | findstr :3001
taskkill /PID [PID_NUMBER] /F
```

**Mac/Linux:**
```bash
lsof -ti:3001 | xargs kill -9
```

Then restart the application.

---

### Issue: "Module not found" or "Cannot find module"

**Solution:**
```bash
# Delete everything and reinstall
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json

# Or on Windows:
# Delete node_modules folders manually, then:

node package-scripts.js install-all
```

---

### Issue: Frontend can't connect to backend

**Check these:**

1. Is the backend running? Check terminal for port 3001 message
2. Check the `.env` file in the root folder:
   ```
   REACT_APP_API_URL=http://localhost:3001
   ```
3. Restart the frontend after checking

---

### Issue: Styles look broken

**Solution:**
```bash
# Stop the frontend (Ctrl+C)
# Restart it
npm start
```

If still broken:
```bash
npm run build
npm start
```

---

## 📱 Accessing from Other Devices

If you want to access the chat from your phone or tablet on the same WiFi network:

1. Find your computer's IP address:
   
   **Windows:**
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address"

   **Mac/Linux:**
   ```bash
   ifconfig
   ```
   Look for "inet" address

2. On your phone/tablet, open browser to:
   ```
   http://YOUR_IP_ADDRESS:3000
   ```

---

## 🎓 Next Steps

- **Explore the Settings** - Click the gear icon in the top right
- **Try Different Response Modes** - Expert, Quick, or Detailed
- **Build Your Profile** - The AI learns about your skin type and concerns
- **Check the Analytics** - Visit http://localhost:3001/api/analytics

---

## 🆘 Still Having Problems?

1. Make sure you have Node.js installed:
   ```bash
   node --version
   ```
   Should show v16.0.0 or higher

2. Make sure you have npm installed:
   ```bash
   npm --version
   ```
   Should show v8.0.0 or higher

3. Check the [SETUP.md](./SETUP.md) file for more detailed troubleshooting

4. Check both terminal windows for error messages

5. Try restarting your computer and starting fresh

---

## 📖 Additional Resources

- **Full Setup Guide**: See [SETUP.md](./SETUP.md)
- **Project Documentation**: See [README.md](./README.md)

---

**Happy Skincare Consulting! ✨**

