# Smart Timetable - Study Planner

A smart study planning application built with React, Vite, and Tailwind CSS.

## Features

- 📅 Weekly study schedule grid
- ⏱️ Customizable study, break, and lunch durations
- 🔀 Randomize subject placement
- 📱 Responsive design with Tailwind CSS
- 💾 Auto-save schedule to localStorage
- 🔔 Desktop notifications
- 🎯 Smart time tracking with automatic flow between study/break periods

## Setup

### Local Development

1. **Install dependencies:**
   ```bash
   cd smart-timetable
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

3. **Build for production:**
   ```bash
   npm run build
   ```

### Environment Requirements

- Node.js 16+
- npm or yarn

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

### Option 2: Using GitHub Integration

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the Vite configuration
   - Click "Deploy"

## Project Structure

```
smart-timetable/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.jsx
│   │   │   ├── input.jsx
│   │   │   └── card.jsx
│   │   └── StudyPlanner.jsx
│   ├── lib/
│   │   └── utils.js
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── public/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── package.json
```

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Radix UI primitives** - Accessible component building

## Usage

1. **Set Study Duration:** Enter desired study time in minutes
2. **Set Break Duration:** Enter break time (between study sessions)
3. **Set Lunch Duration:** Enter lunch break time
4. **Add Subjects:** Enter subject names in the grid
5. **Randomize:** Shuffle subjects across the week
6. **Start Study:** Click "Start" button to begin a study session
7. **Notifications:** Enable desktop notifications for session alerts

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT
