# 🔧 Port Already In Use - Quick Fix

## Error You Saw

```
Error: listen EADDRINUSE: address already in use :::3001
```

This means port 3001 (or 3000) is already being used by another process.

---

## ✅ FIXED - Port 3001 is Now Free!

I've stopped the process that was using port 3001. You can now start the application.

---

## 🚀 How to Start the Application Properly

### Option 1: Use the Startup Script (Recommended)

**Windows:**
```bash
start-dev.bat
```

This will automatically:
1. Start the backend on port 3001
2. Start the frontend on port 3000
3. Open both in separate windows

### Option 2: Manual Start (Two Terminals)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Wait until you see:
```
🚀 GlowSkin AI Server running on port 3001
```

**Terminal 2 - Frontend:**
```bash
npm start
```

Wait until you see:
```
Compiled successfully!
```

---

## 🛑 How to Stop Servers Properly

**Important:** Always stop servers properly to avoid port conflicts!

### If using start-dev.bat:
- Press `Ctrl + C` in BOTH terminal windows
- Or simply close the terminal windows

### If running manually:
- Press `Ctrl + C` in each terminal window
- Wait for the message "server closed" or similar

---

## 🔍 If Port is Still in Use

### Windows - Find and Kill Process

**Step 1: Find the process using the port**
```bash
netstat -ano | findstr :3001
```

Output will show something like:
```
TCP    0.0.0.0:3001    0.0.0.0:0    LISTENING    12345
```

The last number (12345) is the Process ID (PID)

**Step 2: Kill that process**
```bash
taskkill /PID 12345 /F
```

Replace `12345` with the actual PID from step 1.

**For port 3000 (frontend):**
```bash
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

---

## 🔧 Quick Fix Commands

### Kill port 3001 (Backend):
```bash
# Find process
netstat -ano | findstr :3001

# Kill it (replace 12345 with actual PID)
taskkill /PID 12345 /F
```

### Kill port 3000 (Frontend):
```bash
# Find process
netstat -ano | findstr :3000

# Kill it (replace 12345 with actual PID)
taskkill /PID 12345 /F
```

### Kill all Node processes (nuclear option):
```bash
taskkill /IM node.exe /F
```

**⚠️ Warning:** This will stop ALL Node.js processes on your computer!

---

## 🎯 Prevention Tips

1. **Always stop servers properly** - Use Ctrl+C instead of closing terminals abruptly

2. **Check before starting** - Make sure no other instances are running:
   ```bash
   netstat -ano | findstr :3001
   netstat -ano | findstr :3000
   ```

3. **Use the startup scripts** - They handle things better:
   ```bash
   start-dev.bat
   ```

4. **One instance only** - Don't run multiple copies of the app

5. **Check Task Manager** - If stuck, look for Node.js processes in Task Manager

---

## 📋 Common Scenarios

### Scenario 1: Closed terminal without stopping server
**Solution:** Find and kill the process using the commands above

### Scenario 2: Restarted computer, port still in use
**Solution:** Restart your computer (this shouldn't happen, but if it does, restart)

### Scenario 3: Different app using port 3000/3001
**Solution:** 
- Option A: Stop that other app
- Option B: Change ports in the config:
  - Backend: Edit `backend/.env` - change `PORT=3001` to `PORT=3002`
  - Frontend: Edit `.env` - change `REACT_APP_API_URL=http://localhost:3002`

### Scenario 4: Server crashed but port still locked
**Solution:** Kill the zombie process:
```bash
netstat -ano | findstr :3001
taskkill /PID [PID] /F
```

---

## 🖥️ Mac/Linux Users

### Find process:
```bash
lsof -i :3001
```

### Kill process:
```bash
lsof -ti :3001 | xargs kill -9
```

### Or for port 3000:
```bash
lsof -ti :3000 | xargs kill -9
```

---

## ✅ Verification

After killing the process, verify the port is free:

**Windows:**
```bash
netstat -ano | findstr :3001
```

Should return nothing (port is free)

**Mac/Linux:**
```bash
lsof -i :3001
```

Should return nothing (port is free)

---

## 🚀 Now Start the App!

Port is free! You can now start:

```bash
start-dev.bat
```

Or manually:
```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2  
npm start
```

---

## 💡 Pro Tips

1. **Keep terminal windows visible** - So you can see when servers are running

2. **Use Ctrl+C to stop** - Always the proper way to stop Node servers

3. **Check ports before starting** - Quick check saves troubleshooting time

4. **Use the startup scripts** - Less chance of port conflicts

5. **Restart if confused** - Sometimes easiest to just kill all Node processes and start fresh

---

## 🆘 Still Having Issues?

1. **Restart your computer** - Clears all ports and processes

2. **Check firewall** - Make sure ports 3000 and 3001 aren't blocked

3. **Try different ports** - Edit the config files to use different ports

4. **Check antivirus** - Sometimes blocks localhost connections

---

**Status: ✅ Port 3001 is now free and ready to use!**

*You can now start the application successfully.*

