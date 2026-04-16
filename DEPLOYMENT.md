# Deployment Guide - Smart Timetable

## Quick Start for Local Development

Your project is set up and ready to use! Here's how to get started:

### 1. Start Development Server
```bash
cd smart-timetable
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Build for Production
```bash
npm run build
```
This creates an optimized build in the `dist/` folder.

### 3. Preview Production Build Locally
```bash
npm run preview
```

---

## Deploying to Vercel

### Method 1: Vercel CLI (Fastest)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy from project directory:**
   ```bash
   cd smart-timetable
   vercel
   ```

3. **Follow the prompts:**
   - Link to Vercel account
   - Select/create project
   - Accept build defaults
   - Done! Your site will be live

### Method 2: GitHub + Vercel (Recommended)

1. **Initialize Git and push to GitHub:**
   ```bash
   cd smart-timetable
   git init
   git add .
   git commit -m "Initial commit: Smart Timetable"
   git remote add origin https://github.com/YOUR_USERNAME/smart-timetable.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose your GitHub repo
   - Vercel will auto-detect settings (Framework: Vite)
   - Click "Deploy"

3. **Your app will be live at:** `https://your-project.vercel.app`

### Method 3: Drag & Drop

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Go to [vercel.com/new](https://vercel.com/new)**
3. **Drag and drop the `dist` folder**
4. **Done!**

---

## Environment Variables (if needed)

Create a `.env` file in `smart-timetable/`:
```
VITE_API_URL=https://api.example.com
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

For Vercel deployment, add these in project settings → Environment Variables.

---

## Features Included

✅ React 19 with modern hooks
✅ Vite for fast development
✅ Tailwind CSS for styling
✅ Shadcn/ui components (Button, Input, Card)
✅ Web Audio API for notifications (no external audio files needed)
✅ localStorage for schedule persistence
✅ Responsive design
✅ Ready for production

---

## Troubleshooting

### "Module not found" errors
```bash
npm install
```

### Port 5173 already in use
```bash
npm run dev -- --port 5174
```

### Build fails
```bash
rm -rf node_modules
npm install
npm run build
```

### Vercel deployment fails
- Check `vercel.json` exists
- Ensure `dist` folder is created on build
- Check build logs in Vercel dashboard

---

## What's Next?

- Customize colors in [tailwind.config.js](tailwind.config.js)
- Add more features to [StudyPlanner.jsx](src/components/StudyPlanner.jsx)
- Connect to a backend API
- Add authentication
- Deploy database integration

Good luck! 🚀
