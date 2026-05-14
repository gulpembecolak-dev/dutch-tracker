import React, { useState, useEffect } from 'react';
import { BookOpen, PenTool, CheckCircle, Circle } from 'lucide-react';
import { trackerData } from './data';
import './index.css';

function App() {
  const [completedDays, setCompletedDays] = useState([]);
  
  // Load from localStorage on initial render
  useEffect(() => {
    const saved = localStorage.getItem('dutchTrackerCompleted');
    if (saved) {
      try {
        setCompletedDays(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing completed days", e);
      }
    }
  }, []);
  
  // Save to localStorage whenever completedDays changes
  useEffect(() => {
    localStorage.setItem('dutchTrackerCompleted', JSON.stringify(completedDays));
  }, [completedDays]);

  const toggleDay = (dayNum) => {
    setCompletedDays(prev => 
      prev.includes(dayNum) 
        ? prev.filter(d => d !== dayNum) 
        : [...prev, dayNum]
    );
  };

  const progressPercentage = Math.round((completedDays.length / trackerData.length) * 100);

  return (
    <div className="container">
      <header>
        <h1>30 Dagen Nederlands</h1>
        <p className="subtitle">Je dagelijkse ochtendroutine om actief Nederlands te trainen via lezen en schrijven. (15 mei → 13 juni 2026)</p>
      </header>

      <div className="progress-container">
        <div className="progress-header">
          <span className="progress-text">Jouw Vooruitgang</span>
          <span className="progress-percentage">{progressPercentage}% ({completedDays.length}/30)</span>
        </div>
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="days-grid">
        {trackerData.map((data) => {
          const isCompleted = completedDays.includes(data.day);
          
          return (
            <div key={data.day} className={`day-card ${isCompleted ? 'completed' : ''}`}>
              <div className="day-header">
                <span className="day-badge">Dag {data.day}</span>
                <span className="day-date">{data.date} (Week {data.week})</span>
              </div>
              
              <div className="day-theme">{data.theme}</div>
              
              <div className="task-section">
                <div className="task-label">
                  <BookOpen size={16} />
                  <span>Lezen (30 min)</span>
                </div>
                <div className="task-content">{data.read}</div>
              </div>
              
              <div className="task-section">
                <div className="task-label">
                  <PenTool size={16} />
                  <span>Schrijven (15 min)</span>
                </div>
                <div className="task-content">{data.write}</div>
              </div>
              
              <button 
                onClick={() => toggleDay(data.day)}
                className={`action-btn ${isCompleted ? 'btn-complete' : 'btn-incomplete'}`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle size={20} />
                    <span>Voltooid</span>
                  </>
                ) : (
                  <>
                    <Circle size={20} />
                    <span>Markeer als Voltooid</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
