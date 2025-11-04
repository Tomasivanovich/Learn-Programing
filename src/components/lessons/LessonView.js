import React, { useState } from 'react';
import CodeEditor from './CodeEditor';
import './Lessons.css';

const LessonView = ({ lesson, userProgress, onCompleteLesson, onBack }) => {
  const [currentSection, setCurrentSection] = useState(0);

  const handleComplete = () => {
    onCompleteLesson(lesson.id);
  };

  const nextSection = () => {
    if (currentSection < lesson.content.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const isCompleted = userProgress[lesson.id]?.completed;

  return (
    <div className="lesson-view">
      <button onClick={onBack} className="back-button">
        ← Volver a lecciones
      </button>
      
      <div className="lesson-header">
        <h1>{lesson.title}</h1>
        <p className="lesson-description">{lesson.description}</p>
        <div className="lesson-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${((currentSection + 1) / lesson.content.length) * 100}%` }}
            ></div>
          </div>
          <span className="progress-text">
            Sección {currentSection + 1} de {lesson.content.length}
          </span>
        </div>
      </div>

      <div className="lesson-content">
        <div className="content-section">
          <h2>{lesson.content[currentSection].title}</h2>
          <div className="content-text">
            {lesson.content[currentSection].text.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {lesson.content[currentSection].codeExample && (
            <div className="code-container">
              <div className="code-header">
                <span>Ejemplo de Código</span>
              </div>
              <pre className="code-example">
                <code>{lesson.content[currentSection].codeExample}</code>
              </pre>
            </div>
          )}

          {lesson.content[currentSection].exercise && (
            <div className="exercise-section">
              <h3>💻 Práctica Interactiva</h3>
              <p className="exercise-description">
                {lesson.content[currentSection].exercise.description}
              </p>
              {lesson.content[currentSection].exercise.hint && (
                <div className="exercise-hint">
                  <strong>💡 Consejo:</strong> {lesson.content[currentSection].exercise.hint}
                </div>
              )}
              <CodeEditor 
                initialCode={lesson.content[currentSection].exercise.initialCode}
              />
            </div>
          )}
        </div>
      </div>

      <div className="lesson-navigation">
        <button 
          onClick={prevSection} 
          disabled={currentSection === 0}
          className="nav-button prev"
        >
          ← Anterior
        </button>
        
        {currentSection === lesson.content.length - 1 ? (
          <button 
            onClick={handleComplete}
            disabled={isCompleted}
            className={`complete-button ${isCompleted ? 'completed' : ''}`}
          >
            {isCompleted ? '✅ Lección Completada' : '🎉 Completar Lección'}
          </button>
        ) : (
          <button onClick={nextSection} className="nav-button next">
            Siguiente →
          </button>
        )}
      </div>
    </div>
  );
};

export default LessonView;