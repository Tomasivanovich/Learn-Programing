import React from 'react';
import './Lessons.css';

const LessonList = ({ lessons, onLessonSelect, userProgress }) => {
  const getCompletedCount = () => {
    return Object.values(userProgress).filter(progress => progress.completed).length;
  };

  return (
    <div className="lesson-list">
      <div className="lesson-header">
        <h1>Lecciones de Programación</h1>
        <p className="progress-indicator">
          {getCompletedCount()} de {lessons.length} lecciones completadas
        </p>
      </div>
      
      <div className="lessons-grid">
        {lessons.map(lesson => (
          <div 
            key={lesson.id} 
            className={`lesson-card ${userProgress[lesson.id]?.completed ? 'completed' : ''}`}
            onClick={() => onLessonSelect(lesson)}
          >
            <div className="lesson-icon">
              {userProgress[lesson.id]?.completed ? '✅' : '📚'}
            </div>
            <h3>{lesson.title}</h3>
            <p>{lesson.description}</p>
            <div className="lesson-meta">
              <span className={`difficulty ${lesson.difficulty}`}>
                {lesson.difficulty}
              </span>
              <span className="sections">
                {lesson.content.length} secciones
              </span>
            </div>
            <div className="lesson-status">
              {userProgress[lesson.id]?.completed ? (
                <span className="completed-badge">Completado</span>
              ) : (
                <span className="pending-badge">Comenzar</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonList;