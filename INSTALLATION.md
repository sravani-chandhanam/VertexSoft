# 🚀 VertexSoft - Installation Guide

## ⚠️ Prerequisites

Your system is missing **Node.js**, which is required to run this project.

## 📥 Step 1: Install Node.js (REQUIRED)

### ⚡ Quick Install (Recommended)
1. **Download Node.js LTS**: https://nodejs.org/ (Click the green LTS button)
2. **Run the installer** (.msi file)
3. **Follow the wizard** - Keep all default settings
4. **Click "Install"** at the end
5. **Very Important**: Close ALL PowerShell/CMD windows and VS Code

### 📌 Direct Download Links
- **Windows 64-bit (Recommended)**: https://nodejs.org/download/release/v20.10.0/node-v20.10.0-x64.msi
- **Windows 32-bit**: https://nodejs.org/download/release/v20.10.0/node-v20.10.0-x86.msi

⚠️ **IMPORTANT**: After installing Node.js, you MUST close ALL open terminals and VS Code, then reopen them!

## ✅ Verify Installation

After installing, open **PowerShell** or **Command Prompt** and run:

```bash
node --version
npm --version
```

You should see version numbers like:
```
v18.17.0
9.6.7
```

## 🎯 Step 2: Install Project Dependencies

Open PowerShell in the VertexSoft folder and run:

```bash
npm install
```

This will download and install all required packages (React, Vite, Tailwind CSS, etc.).
Takes about 2-3 minutes depending on your internet speed.

## 🚀 Step 3: Start Development Server

```bash
npm run dev
```

You'll see output like:
```
  VITE v5.0.0  ready in 150 ms

  ➜  Local:   http://localhost:5173/
  ➜  Press q to quit
```

## 🌐 Step 4: Open in Browser

Click the link or visit: **http://localhost:5173/**

## 📊 Troubleshooting

### "npm command not found"
- Node.js installation didn't complete properly
- **Solution**: Reinstall Node.js and restart your terminal

### Port already in use
- Another app is using port 5173
- **Solution**: Press `Ctrl+C` to stop the dev server, then run `npm run dev` again

### Dependencies installation fails
- Network connection issue
- **Solution**: Run `npm install` again or check your internet connection

### Page shows blank white screen
- Assets still loading
- **Solution**: Wait 10-15 seconds and refresh (F5)

## 💾 Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized `dist/` folder that can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any web server

## 📝 Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build locally
```

## ❓ Still Having Issues?

1. Make sure Node.js is installed: `node --version`
2. Clear npm cache: `npm cache clean --force`
3. Delete node_modules: `Remove-Item node_modules -Recurse -Force`
4. Reinstall: `npm install`

---

**Once Node.js is installed, the setup is as simple as:**
```bash
npm install
npm run dev
```

The site will be live at http://localhost:5173/ ✨
