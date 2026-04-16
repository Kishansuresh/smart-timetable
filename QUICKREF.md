# 📋 Quick Reference - Smart Timetable

## Development Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (http://localhost:5173) |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check code quality |

## File Structure

```
smart-timetable/
├── src/
│   ├── components/
│   │   ├── StudyPlanner.jsx        ⭐ Main app component
│   │   └── ui/                      UI components
│   │       ├── button.jsx
│   │       ├── input.jsx
│   │       └── card.jsx
│   ├── lib/
│   │   └── utils.js                 Utility functions (cn)
│   ├── App.jsx                      App wrapper
│   ├── main.jsx                     Entry point
│   └── index.css                    Global styles
├── public/                          Static assets
├── vite.config.js                   ✨ Has @ alias configured
├── vercel.json                      ✨ Deployment config
├── tailwind.config.js               Tailwind configuration
├── postcss.config.js                PostCSS config
└── package.json                     Dependencies
```

## Key Dependencies Added

```json
{
  "class-variance-authority": "For component variants",
  "clsx": "Conditional classnames",
  "tailwind-merge": "Merge Tailwind classes"
}
```

## Features

✅ **Study Timer** - Customizable study durations
✅ **Break Tracking** - Auto-transitions between study/break
✅ **Schedule Grid** - 6 study slots × 6 weekdays
✅ **Subject Input** - Enter/manage subjects
✅ **Randomize** - Shuffle subjects for variety
✅ **Notifications** - Desktop alerts + audio feedback
✅ **Persistent** - Auto-saves to localStorage
✅ **Responsive** - Works on desktop, tablet, mobile

## Deploy in 3 Steps

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Smart Timetable"
   git push
   ```

2. **Go to [vercel.com](https://vercel.com) → Import Repository**

3. **Click Deploy** ✅

Your app goes live instantly at `https://your-project.vercel.app`

## Component Usage

```jsx
import StudyPlanner from './components/StudyPlanner';

export default function App() {
  return <StudyPlanner />;
}
```

## Customization

### Change Study Hours
In `StudyPlanner.jsx` line ~10:
```javascript
const startTotal = 9 * 60 + totalMinutes;  // Change 9 to your start hour
```

### Change Default Durations
In `StudyPlanner.jsx` lines ~21-23:
```javascript
const [studyMin, setStudyMin] = useState(60);   // 60 min study
const [breakMin, setBreakMin] = useState(15);   // 15 min break
const [lunchMin, setLunchMin] = useState(60);   // 60 min lunch
```

### Change Colors
Update Tailwind classes in `StudyPlanner.jsx`:
```jsx
<tr className="bg-blue-50">     // Change blue-50 to any Tailwind color
```

## Keyboard Shortcuts (in dev)
- `h + Enter` - Show Vite help
- `r` - Reload
- `u` - Show update details
- `c` - Clear console

## API Aliases

`@/` resolves to `src/` folder:
```javascript
// Instead of:
import Button from '../components/ui/button';

// Use:
import { Button } from '@/components/ui/button';
```

## Next Steps

- [ ] Customize colors in `tailwind.config.js`
- [ ] Add more study modes (Pomodoro, etc.)
- [ ] Connect to cloud database
- [ ] Add user authentication
- [ ] Deploy to Vercel

---

**Status:** ✅ Ready for local development and Vercel deployment

Need help? Check `DEPLOYMENT.md` or `SETUP.md`
