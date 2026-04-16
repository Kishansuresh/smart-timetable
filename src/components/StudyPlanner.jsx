import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export default function StudyPlanner() {
  const [weekly, setWeekly] = useState(() => JSON.parse(localStorage.getItem("weekly")) || {});
  const [currentCell, setCurrentCell] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [mode, setMode] = useState("study");
  const [targetEnd, setTargetEnd] = useState(null);

  // 🔧 Custom durations (minutes)
  const [studyMin, setStudyMin] = useState(60);
  const [breakMin, setBreakMin] = useState(15);
  const [lunchMin, setLunchMin] = useState(60);

  useEffect(() => {
    localStorage.setItem("weekly", JSON.stringify(weekly));
  }, [weekly]);

  // ⏱ ticking
  useEffect(() => {
    const t = setInterval(() => {
      if (!targetEnd) return;
      const left = Math.max(0, Math.floor((targetEnd - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        if (!currentCell) return;
        const { row } = currentCell;
        const endHour = 10 + row;
        if (mode === "study") {
          if (endHour >= 13) {
            setMode("break");
            const mins = lunchMin;
            setTargetEnd(Date.now() + mins * 60 * 1000);
          } else {
            setMode("break");
            const mins = breakMin;
            setTargetEnd(Date.now() + mins * 60 * 1000);
          }
        } else {
          const { day, row } = currentCell;
          const dayIndex = DAYS.indexOf(day);
          let nextRow = row + 1;
          let nextDayIndex = dayIndex;
          if (nextRow >= 6) {
            nextRow = 0;
            nextDayIndex++;
          }
          if (nextDayIndex >= DAYS.length) {
            setCurrentCell(null);
            return;
          }
          const nextDay = DAYS[nextDayIndex];
          setCurrentCell({ day: nextDay, row: nextRow });
          setMode("study");
          setTargetEnd(Date.now() + studyMin * 60 * 1000);
        }
      }
    }, 1000);
    return () => clearInterval(t);
  }, [targetEnd, currentCell, mode, studyMin, breakMin, lunchMin]);

  const notify = (msg) => {
    if (Notification.permission === "granted") new Notification(msg);
    // Play sound using Web Audio API instead of external file
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (err) {
      console.log("Audio notification not available");
    }
  };

  const setWeeklyCell = (day, row, value) => {
    setWeekly({
      ...weekly,
      [day]: { ...(weekly[day] || {}), [row]: value }
    });
  };

  const startStudy = (day, row) => {
    setCurrentCell({ day, row });
    setMode("study");
    setTargetEnd(Date.now() + studyMin * 60 * 1000);
    notify(`Started ${day} slot ${row + 1}`);
  };

  const startBreak = (isLunch = false) => {
    setMode("break");
    const mins = isLunch ? lunchMin : breakMin;
    setTargetEnd(Date.now() + mins * 60 * 1000);
    notify(isLunch ? "Lunch Break" : `${breakMin} min Break`);
  };

  const handleAutoFlow = () => {
    if (!currentCell) return;
    const { row } = currentCell;
    const endHour = 10 + row;
    if (mode === "study") {
      if (endHour >= 13) startBreak(true);
      else startBreak(false);
    } else {
      moveToNextCell();
    }
  };

  const moveToNextCell = () => {
    const { day, row } = currentCell;
    const dayIndex = DAYS.indexOf(day);
    let nextRow = row + 1;
    let nextDayIndex = dayIndex;
    if (nextRow >= 6) {
      nextRow = 0;
      nextDayIndex++;
    }
    if (nextDayIndex >= DAYS.length) {
      setCurrentCell(null);
      notify("Schedule Complete");
      return;
    }
    const nextDay = DAYS[nextDayIndex];
    startStudy(nextDay, nextRow);
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${("0" + (s % 60)).slice(-2)}`;

  // � Request notification permission
  const requestNotificationPermission = () => {
    if (!("Notification" in window)) {
      alert("This browser does not support notifications");
      return;
    }
    
    if (Notification.permission === "granted") {
      alert("Notifications already enabled!");
      return;
    }
    
    if (Notification.permission !== "denied") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification("Smart Timetable", {
            body: "Notifications enabled! You'll get alerts for study sessions.",
            icon: "/favicon.svg"
          });
        }
      });
    }
  };

  // �🔀 Randomize subjects across grid
  const shuffleSubjects = () => {
    const all = [];
    DAYS.slice(1).forEach(day => {
      for (let r = 0; r < 6; r++) {
        const v = weekly?.[day]?.[r];
        if (v) all.push(v);
      }
    });
    // Fisher-Yates
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    let k = 0;
    const newWeekly = {};
    DAYS.slice(1).forEach(day => {
      newWeekly[day] = {};
      for (let r = 0; r < 6; r++) {
        newWeekly[day][r] = all[k++] || "";
      }
    });
    setWeekly(newWeekly);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Smart Timetable (Custom + Random)</h1>

      <div className="flex gap-2 mb-4 flex-wrap">
        <Input type="number" value={studyMin} onChange={e=>setStudyMin(+e.target.value)} placeholder="Study (min)" />
        <Input type="number" value={breakMin} onChange={e=>setBreakMin(+e.target.value)} placeholder="Break (min)" />
        <Input type="number" value={lunchMin} onChange={e=>setLunchMin(+e.target.value)} placeholder="Lunch (min)" />
        <Button onClick={shuffleSubjects}>Randomize</Button>
      </div>

      <Button className="mb-4" onClick={requestNotificationPermission}>
        Enable Notifications
      </Button>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border p-2">Time</th>
              {DAYS.slice(1).map(day => (
                <th key={day} className="border p-2">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }).map((_, row) => {
              // 🧠 Dynamic time calculation (includes breaks)
              let totalMinutes = 0;

              for (let i = 0; i < row; i++) {
                // after 12–1 slot (row 3) → lunch instead of short break
                if (i === 3) {
                  totalMinutes += studyMin + lunchMin;
                } else {
                  totalMinutes += studyMin + breakMin;
                }
              }

              const startTotal = 9 * 60 + totalMinutes;
              const endTotal = startTotal + studyMin;

              const startHour = Math.floor(startTotal / 60);
              const startMin = startTotal % 60;
              const endHour = Math.floor(endTotal / 60);
              const endMin = endTotal % 60;

              const format = (h, m) => `${h}:${("0" + m).slice(-2)}`;
              const timeLabel = `${format(startHour, startMin)} - ${format(endHour, endMin)}`;

              const isLunchRow = row === 3;

              return (
                <React.Fragment key={row}>
                  <tr>
                    <td className="border p-2 font-medium">{timeLabel}</td>
                    {DAYS.slice(1).map(day => {
                      const isActive = currentCell?.day === day && currentCell?.row === row && mode === "study";
                      return (
                        <td key={day} className={`border p-2 ${isActive ? "bg-green-200" : ""}`}>
                          <Input
                            placeholder="Subject"
                            value={weekly?.[day]?.[row] || ""}
                            onChange={(e) => setWeeklyCell(day, row, e.target.value)}
                          />
                          <div className="mt-2 text-xs">{isActive && "🟢 Live"}</div>
                          <Button size="sm" className="mt-1" onClick={() => startStudy(day, row)}>Start</Button>
                        </td>
                      );
                    })}
                  </tr>

                  {!isLunchRow && (
                    <tr className="bg-blue-50 text-center">
                      <td className="border p-2 text-sm">Break ({breakMin} min)</td>
                      {DAYS.slice(1).map(day => {
                        const isBreakActive = currentCell?.day === day && currentCell?.row === row && mode === "break";
                        return (
                          <td key={day} className={`border p-2 text-xs ${isBreakActive ? "bg-blue-200" : ""}`}>
                            {isBreakActive ? "⏸ Live Break" : "Break"}
                          </td>
                        );
                      })}
                    </tr>
                  )}

                  {isLunchRow && (
                    <tr className="bg-yellow-100 text-center">
                      <td className="border p-2 font-semibold">{lunchMin} min Break</td>
                      <td colSpan={7} className="border p-2">Lunch Break</td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {currentCell && (
        <Card className="mt-6">
          <CardContent className="text-center p-6">
            <h2 className="text-xl">
              {mode === "study" ? "Study" : "Break"} - {currentCell.day} Slot {currentCell.row + 1}
            </h2>
            <p className="text-3xl">{formatTime(secondsLeft)}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
