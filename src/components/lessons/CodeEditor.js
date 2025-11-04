import React, { useState } from 'react';
import './CodeEditor.css';

const CodeEditor = ({ initialCode }) => {
  const [code, setCode] = useState(initialCode || '// Escribe tu código aquí\n');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleCodeChange = (e) => {
    setCode(e.target.value);
  };

  const executeCode = () => {
    setIsRunning(true);
    setOutput(''); // Limpiar output anterior

    try {
      // Capturar console.log
      const originalConsoleLog = console.log;
      let logs = [];
      
      console.log = (...args) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      };

      // Ejecutar el código
      const result = eval(code);
      
      // Restaurar console.log original
      console.log = originalConsoleLog;

      // Mostrar resultados
      let outputContent = '';
      
      if (logs.length > 0) {
        outputContent += logs.join('\n') + '\n';
      }
      
      if (result !== undefined) {
        outputContent += '→ Resultado: ' + 
          (typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result));
      }

      setOutput(outputContent || '✅ Código ejecutado correctamente (sin output)');
    } catch (error) {
      setOutput(`❌ Error: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const clearCode = () => {
    setCode(initialCode || '// Escribe tu código aquí\n');
    setOutput('');
  };

  const clearOutput = () => {
    setOutput('');
  };

  return (
    <div className="code-editor-container">
      <div className="editor-header">
        <h4>Editor de Código JavaScript</h4>
        <div className="editor-actions">
          <button 
            onClick={executeCode} 
            disabled={isRunning}
            className="run-button"
          >
            {isRunning ? 'Ejecutando...' : '▶ Ejecutar Código'}
          </button>
          <button onClick={clearCode} className="clear-button">
            🔄 Reiniciar
          </button>
          <button onClick={clearOutput} className="clear-button">
            🧹 Limpiar Output
          </button>
        </div>
      </div>

      <div className="editor-area">
        <textarea
          value={code}
          onChange={handleCodeChange}
          className="code-input"
          spellCheck="false"
          placeholder="Escribe tu código JavaScript aquí..."
        />
      </div>

      <div className="output-container">
        <div className="output-header">
          <h5>Consola de Resultados:</h5>
        </div>
        <pre className="output-content">
          {output || 'Ejecuta tu código para ver los resultados aquí...'}
        </pre>
      </div>

      <div className="editor-tips">
        <h5>📝 Tips:</h5>
        <ul>
          <li>Usa <code>console.log()</code> para mostrar información</li>
          <li>Puedes modificar el código y experimentar</li>
          <li>Si hay errores, revisa la sintaxis cuidadosamente</li>
        </ul>
      </div>
    </div>
  );
};

export default CodeEditor;