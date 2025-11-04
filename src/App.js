import React, { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import LessonList from "./components/lessons/LessonList";
import LessonView from "./components/lessons/LessonView";
import { authService } from "./components/services/authService";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [userProgress, setUserProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [lessons, setLessons] = useState([]); // ✅ Agregar este estado

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("currentUser");

    if (token && user) {
      setCurrentUser(JSON.parse(user));
      loadLessons();
      loadProgress();
    } else {
      setLoading(false);
    }
  }, []);

  const loadLessons = async () => {
    try {
      // Por ahora, usa las lecciones locales
      setLessons(getLocalLessons());
    } catch (error) {
      console.error("Error loading lessons:", error);
      // Fallback a lecciones locales
      setLessons(getLocalLessons());
    } finally {
      setLoading(false);
    }
  };

  const loadProgress = async () => {
    try {
      // Si tienes backend:
      // const progressData = await progressService.getProgress();
      // const progressMap = {};
      // progressData.forEach(item => {
      //   progressMap[item.lesson_id] = {
      //     completed: item.completed,
      //     completedAt: item.completed_at
      //   };
      // });
      // setUserProgress(progressMap);

      // Por ahora, cargar desde localStorage
      const savedProgress = localStorage.getItem("userProgress");
      if (savedProgress) {
        setUserProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error("Error loading progress:", error);
      const savedProgress = localStorage.getItem("userProgress");
      if (savedProgress) {
        setUserProgress(JSON.parse(savedProgress));
      }
    }
  };

  // ✅ Agregar esta función que falta
  const getLocalLessons = () => {
    return [
      {
        id: 1,
        title: "Introducción a la Programación",
        description:
          "Conceptos fundamentales para empezar en el mundo del código",
        difficulty: "fácil",
        content: [
          {
            title: "¿Qué es la Programación?",
            text: "La programación es el proceso de crear instrucciones para que una computadora realice tareas específicas. Los programas se escriben en lenguajes de programación que las computadoras pueden entender y ejecutar.",
            codeExample:
              '// Esto es un comentario en código\n// Los comentarios ayudan a explicar el código\nconsole.log("¡Hola, Mundo!");',
            exercise: {
              description:
                "Escribe tu primer programa que muestre un mensaje personalizado en la consola.",
              initialCode:
                '// Escribe tu código aquí\n// Usa console.log() para mostrar un mensaje\nconsole.log("¡Hola, Mundo!");',
              hint: "Puedes cambiar el texto dentro de console.log() para personalizar tu mensaje.",
            },
          },
          {
            title: "Variables - Contenedores de Información",
            text: "Las variables son como cajas que almacenan datos. Pueden contener números, texto, valores verdadero/falso y más.",
            codeExample:
              '// Declarando variables\nlet nombre = "María";\nlet edad = 25;\nlet esEstudiante = true;\n\n// Usando las variables\nconsole.log("Hola " + nombre);\nconsole.log("Tienes " + edad + " años");',
            exercise: {
              description:
                "Crea variables para almacenar tu nombre, edad y ciudad. Luego muestra un mensaje que los combine.",
              initialCode:
                '// Crea variables con tus datos\nlet nombre = "TuNombre";\nlet edad = 0; // Cambia por tu edad\nlet ciudad = "TuCiudad";\n\n// Combina las variables en un mensaje\nconsole.log("Hola, me llamo " + nombre + ", tengo " + edad + " años y vivo en " + ciudad);',
              hint: "Usa el operador + para unir texto y variables.",
            },
          },
          {
            title: "Tipos de Datos Básicos",
            text: "En programación, los datos pueden ser de diferentes tipos. Los principales son: String (texto), Number (números), Boolean (verdadero/falso).",
            codeExample:
              '// Diferentes tipos de datos\nlet texto = "Hola Mundo";  // String\nlet numero = 42;           // Number\nlet decimal = 3.14;        // Number\nlet booleano = true;       // Boolean\nlet nulo = null;           // Null\n\nconsole.log(typeof texto);    // "string"\nconsole.log(typeof numero);   // "number"\nconsole.log(typeof booleano); // "boolean"',
            exercise: {
              description:
                "Crea variables de diferentes tipos y verifica sus tipos usando typeof.",
              initialCode:
                '// Crea variables de diferentes tipos\nlet mensaje = "Bienvenido";\nlet cantidad = 100;\nlet esActivo = false;\nlet precio = 19.99;\n\n// Verifica los tipos de cada variable\nconsole.log("Tipo de mensaje:", typeof mensaje);\nconsole.log("Tipo de cantidad:", typeof cantidad);\nconsole.log("Tipo de esActivo:", typeof esActivo);\nconsole.log("Tipo de precio:", typeof precio);',
              hint: "Puedes crear más variables y experimentar con diferentes valores.",
            },
          },
        ],
      },
      {
        id: 2,
        title: "Estructuras de Control",
        description: "Aprende a controlar el flujo de tus programas",
        difficulty: "medio",
        content: [
          {
            title: "Condicionales if/else",
            text: "Los condicionales permiten que tu programa tome decisiones. Si una condición es verdadera, ejecuta un bloque de código; si es falsa, ejecuta otro.",
            codeExample:
              'let edad = 18;\n\nif (edad >= 18) {\n  console.log("Eres mayor de edad");\n} else {\n  console.log("Eres menor de edad");\n}\n\n// Ejemplo con múltiples condiciones\nlet hora = 14;\n\nif (hora < 12) {\n  console.log("Buenos días");\n} else if (hora < 18) {\n  console.log("Buenas tardes");\n} else {\n  console.log("Buenas noches");\n}',
            exercise: {
              description:
                "Crea un programa que determine si un número es positivo, negativo o cero.",
              initialCode:
                'let numero = 5; // Cambia este valor para probar\n\n// Escribe tu condición aquí\nif (numero > 0) {\n  console.log("El número es positivo");\n} else if (numero < 0) {\n  console.log("El número es negativo");\n} else {\n  console.log("El número es cero");\n}',
              hint: 'Prueba con diferentes valores para la variable "numero".',
            },
          },
          {
            title: "Operadores de Comparación",
            text: "Los operadores de comparación se usan para comparar valores y devuelven verdadero o falso.",
            codeExample:
              'let a = 10;\nlet b = 5;\n\nconsole.log(a > b);   // true (mayor que)\nconsole.log(a < b);   // false (menor que)\nconsole.log(a >= 10); // true (mayor o igual)\nconsole.log(a <= 9);  // false (menor o igual)\nconsole.log(a === 10); // true (igual estricto)\nconsole.log(a !== 10); // false (no igual)\n\nlet nombre1 = "Juan";\nlet nombre2 = "juan";\nconsole.log(nombre1 === nombre2); // false (diferente capitalización)',
            exercise: {
              description: "Practica con diferentes operadores de comparación.",
              initialCode:
                'let x = 15;\nlet y = 10;\nlet texto1 = "Hola";\nlet texto2 = "hola";\n\n// Compara x e y usando diferentes operadores\nconsole.log("x > y:", x > y);\nconsole.log("x < y:", x < y);\nconsole.log("x === y:", x === y);\nconsole.log("x !== y:", x !== y);\n\n// Compara los textos\nconsole.log("texto1 === texto2:", texto1 === texto2);\nconsole.log("texto1 !== texto2:", texto1 !== texto2);\n\n// Cambia los valores y prueba otras comparaciones',
              hint: "Experimenta cambiando los valores de las variables y observa cómo cambian los resultados.",
            },
          },
          {
            title: "Operadores Lógicos",
            text: "Los operadores lógicos (AND, OR, NOT) permiten combinar múltiples condiciones.",
            codeExample:
              'let edad = 25;\nlet tieneLicencia = true;\n\n// AND (&&) - ambas condiciones deben ser verdaderas\nif (edad >= 18 && tieneLicencia) {\n  console.log("Puedes conducir");\n}\n\n// OR (||) - al menos una condición debe ser verdadera\nlet esFinDeSemana = true;\nlet esFeriado = false;\n\nif (esFinDeSemana || esFeriado) {\n  console.log("Puedes descansar");\n}\n\n// NOT (!) - invierte el valor booleano\nlet llueve = true;\nif (!llueve) {\n  console.log("Puedes salir sin paraguas");\n} else {\n  console.log("Mejor lleva paraguas");\n}',
            exercise: {
              description:
                "Crea condiciones usando operadores lógicos para diferentes escenarios.",
              initialCode:
                'let edad = 20;\nlet tieneEntrada = true;\nlet esMiembro = false;\n\n// Ejemplo 1: Puede entrar al concierto si es mayor de 18 y tiene entrada\nif (edad >= 18 && tieneEntrada) {\n  console.log("Puede entrar al concierto");\n} else {\n  console.log("No puede entrar al concierto");\n}\n\n// Ejemplo 2: Descuento si es miembro O es menor de 12\nif (esMiembro || edad < 12) {\n  console.log("Tienes descuento");\n} else {\n  console.log("Precio normal");\n}\n\n// Cambia los valores y experimenta',
              hint: "Prueba diferentes combinaciones de valores booleanos para ver cómo cambian los resultados.",
            },
          },
        ],
      },
      {
        id: 3,
        title: "Bucles y Repetición",
        description: "Aprende a repetir tareas automáticamente",
        difficulty: "medio",
        content: [
          {
            title: "Bucle for - Repetición Controlada",
            text: "El bucle for se usa cuando sabes exactamente cuántas veces quieres repetir una acción.",
            codeExample:
              '// Imprimir números del 1 al 5\nfor (let i = 1; i <= 5; i++) {\n  console.log("Número: " + i);\n}\n\n// Contar de 2 en 2\nfor (let i = 0; i <= 10; i += 2) {\n  console.log(i);\n}\n\n// Contar hacia atrás\nfor (let i = 5; i > 0; i--) {\n  console.log("Cuenta regresiva: " + i);\n}',
            exercise: {
              description:
                "Usa un bucle for para crear una tabla de multiplicar.",
              initialCode:
                'let numero = 5; // Cambia este número para diferentes tablas\n\n// Crea la tabla de multiplicar usando un bucle for\nconsole.log("Tabla de multiplicar del " + numero);\nfor (let i = 1; i <= 10; i++) {\n  let resultado = numero * i;\n  console.log(numero + " x " + i + " = " + resultado);\n}',
              hint: "Puedes modificar el rango del bucle (i <= 10) para hacer tablas más largas o cortas.",
            },
          },
          {
            title: "Bucle while - Repetición Condicional",
            text: "El bucle while se ejecuta mientras una condición sea verdadera. Útil cuando no sabes cuántas veces se repetirá.",
            codeExample:
              '// Ejemplo básico\nlet contador = 1;\nwhile (contador <= 3) {\n  console.log("Contador: " + contador);\n  contador++; // incrementar el contador\n}\n\n// Ejemplo práctico: adivinar número\nlet numeroSecreto = 7;\nlet intento = 1;\n\nwhile (intento !== numeroSecreto) {\n  console.log("Intento: " + intento);\n  intento++;\n}\nconsole.log("¡Adivinaste! El número era " + numeroSecreto);',
            exercise: {
              description:
                "Crea un programa que cuente desde un número hasta otro usando while.",
              initialCode:
                'let inicio = 1;\nlet fin = 5;\n\n// Usa while para contar desde inicio hasta fin\nlet contador = inicio;\nwhile (contador <= fin) {\n  console.log("Número: " + contador);\n  contador++; // No olvides incrementar el contador\n}',
              hint: "¡Cuidado con los bucles infinitos! Asegúrate de que la condición eventualmente sea falsa.",
            },
          },
          {
            title: "Arrays y Bucles",
            text: "Los arrays (listas) son colecciones de elementos. Combinados con bucles, son muy poderosos.",
            codeExample:
              '// Crear un array\nlet frutas = ["manzana", "banana", "naranja", "uva"];\n\n// Recorrer el array con for\nfor (let i = 0; i < frutas.length; i++) {\n  console.log("Fruta: " + frutas[i]);\n}\n\n// Método forEach (alternativa)\nfrutas.forEach(function(fruta) {\n  console.log("Me gusta la " + fruta);\n});\n\n// Array de números\nlet numeros = [1, 2, 3, 4, 5];\nlet suma = 0;\n\nfor (let i = 0; i < numeros.length; i++) {\n  suma += numeros[i];\n}\nconsole.log("La suma es: " + suma);',
            exercise: {
              description:
                "Crea un array y usa bucles para trabajar con sus elementos.",
              initialCode:
                '// Crea un array de nombres\nlet nombres = ["Ana", "Carlos", "María", "Pedro"];\n\n// 1. Recorre el array e imprime cada nombre\nconsole.log("Lista de nombres:");\nfor (let i = 0; i < nombres.length; i++) {\n  console.log("- " + nombres[i]);\n}\n\n// 2. Encuentra el nombre más largo\nlet nombreMasLargo = "";\nfor (let i = 0; i < nombres.length; i++) {\n  if (nombres[i].length > nombreMasLargo.length) {\n    nombreMasLargo = nombres[i];\n  }\n}\nconsole.log("El nombre más largo es: " + nombreMasLargo);',
              hint: "Puedes agregar más elementos al array o crear arrays con diferentes tipos de datos.",
            },
          },
        ],
      },
      {
        id: 4,
        title: "Funciones",
        description: "Organiza tu código en bloques reutilizables",
        difficulty: "medio",
        content: [
          {
            title: "¿Qué son las Funciones?",
            text: "Las funciones son bloques de código que realizan una tarea específica. Pueden recibir datos (parámetros) y devolver resultados.",
            codeExample:
              '// Definir una función\nfunction saludar() {\n  console.log("¡Hola! Bienvenido/a");\n}\n\n// Llamar (ejecutar) la función\nsaludar(); // ¡Hola! Bienvenido/a\nsaludar(); // ¡Hola! Bienvenido/a\n\n// Función con parámetros\nfunction saludarPersona(nombre) {\n  console.log("Hola " + nombre + "!");\n}\n\nsaludarPersona("Ana");     // Hola Ana!\nsaludarPersona("Carlos");  // Hola Carlos!',
            exercise: {
              description:
                "Crea funciones básicas para saludar de diferentes maneras.",
              initialCode:
                '// Función sin parámetros\nfunction saludar() {\n  console.log("¡Hola! ¿Cómo estás?");\n}\n\n// Función con parámetro\nfunction saludarPorNombre(nombre) {\n  console.log("¡Hola " + nombre + "! Es un placer verte.");\n}\n\n// Llama a las funciones\nsaludar();\nsaludarPorNombre("Laura");\nsaludarPorNombre("Miguel");\n\n// Crea tu propia función aquí\nfunction despedir(nombre) {\n  console.log("¡Adiós " + nombre + "! Hasta pronto.");\n}\n\n// Llama a tu función\ndespedir("Laura");',
              hint: "Puedes crear funciones para diferentes situaciones: despedir, felicitar, etc.",
            },
          },
          {
            title: "Funciones con Retorno",
            text: "Las funciones pueden devolver valores usando la palabra clave return.",
            codeExample:
              '// Función que suma dos números\nfunction sumar(a, b) {\n  return a + b;\n}\n\nlet resultado = sumar(5, 3);\nconsole.log(resultado); // 8\n\n// Función que verifica si es mayor de edad\nfunction esMayorDeEdad(edad) {\n  return edad >= 18;\n}\n\nconsole.log(esMayorDeEdad(20)); // true\nconsole.log(esMayorDeEdad(15)); // false\n\n// Usando el resultado en condicionales\nif (esMayorDeEdad(25)) {\n  console.log("Puede entrar al club");\n}',
            exercise: {
              description:
                "Crea funciones que devuelvan valores y úsalas en tu código.",
              initialCode:
                '// Función que calcula el área de un rectángulo\nfunction calcularArea(largo, ancho) {\n  return largo * ancho;\n}\n\n// Función que verifica si un número es par\nfunction esPar(numero) {\n  return numero % 2 === 0;\n}\n\n// Usa las funciones\nlet area = calcularArea(10, 5);\nconsole.log("El área es: " + area);\n\nlet numero = 7;\nif (esPar(numero)) {\n  console.log(numero + " es par");\n} else {\n  console.log(numero + " es impar");\n}\n\n// Crea una función que convierta grados Celsius a Fahrenheit\nfunction celsiusAFahrenheit(celsius) {\n  return (celsius * 9/5) + 32;\n}\n\nconsole.log("20°C son " + celsiusAFahrenheit(20) + "°F");',
              hint: "Recuerda que las funciones con return deben devolver un valor, no solo imprimirlo.",
            },
          },
          {
            title: "Funciones con Múltiples Parámetros",
            text: "Las funciones pueden recibir múltiples parámetros para realizar tareas más complejas.",
            codeExample:
              '// Función para calcular área de rectángulo\nfunction calcularArea(largo, ancho) {\n  return largo * ancho;\n}\n\nlet area = calcularArea(10, 5);\nconsole.log("El área es: " + area); // El área es: 50\n\n// Función que genera email\nfunction crearEmail(nombre, dominio) {\n  return nombre.toLowerCase() + "@" + dominio + ".com";\n}\n\nlet email = crearEmail("Maria", "empresa");\nconsole.log(email); // maria@empresa.com\n\n// Función con parámetros opcionales\nfunction presentarPersona(nombre, edad, ciudad = "Desconocida") {\n  console.log(nombre + " tiene " + edad + " años y vive en " + ciudad);\n}\n\npresentarPersona("Juan", 30, "Madrid");\npresentarPersona("Ana", 25); // Usa el valor por defecto',
            exercise: {
              description:
                "Crea funciones complejas que usen múltiples parámetros.",
              initialCode:
                '// Función que calcula el precio total\nfunction calcularPrecioTotal(cantidad, precioUnitario, descuento = 0) {\n  let subtotal = cantidad * precioUnitario;\n  let total = subtotal - (subtotal * descuento / 100);\n  return total;\n}\n\n// Ejemplos de uso\nlet precio1 = calcularPrecioTotal(5, 10); // Sin descuento\nlet precio2 = calcularPrecioTotal(5, 10, 20); // Con 20% de descuento\n\nconsole.log("Precio sin descuento: $" + precio1);\nconsole.log("Precio con descuento: $" + precio2);\n\n// Función que crea un perfil de usuario\nfunction crearPerfil(nombre, edad, hobbies = []) {\n  console.log("--- Perfil de " + nombre + " ---");\n  console.log("Edad: " + edad);\n  console.log("Hobbies: " + hobbies.join(", "));\n}\n\n// Crea algunos perfiles\ncrearPerfil("Ana", 25, ["leer", "nadar", "cocinar"]);\ncrearPerfil("Carlos", 30); // Sin hobbies\n\n// Crea tu propia función con múltiples parámetros',
              hint: "Puedes usar parámetros opcionales asignándoles valores por defecto (parametro = valorPorDefecto).",
            },
          },
        ],
      },
    ];
  };

  const handleLogin = async (loginData) => {
    try {
      const response = await authService.login(loginData);
      localStorage.setItem("token", response.token);
      localStorage.setItem("currentUser", JSON.stringify(response.user));
      setCurrentUser(response.user);
      await loadLessons();
      await loadProgress();
    } catch (error) {
      alert(error.response?.data?.error || "Error al iniciar sesión");
    }
  };

  const handleRegister = async (registerData) => {
    try {
      const response = await authService.register(registerData);
      localStorage.setItem("token", response.token);
      localStorage.setItem("currentUser", JSON.stringify(response.user));
      setCurrentUser(response.user);
      await loadLessons();
      await loadProgress();
    } catch (error) {
      alert(error.response?.data?.error || "Error al registrarse");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedLesson(null);
    setUserProgress({});
    setLessons([]);
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userProgress");
  };

  const handleCompleteLesson = async (lessonId) => {
    try {
      // Si tienes backend:
      // await progressService.updateProgress(lessonId, true);

      const newProgress = {
        ...userProgress,
        [lessonId]: { completed: true, completedAt: new Date().toISOString() },
      };
      setUserProgress(newProgress);
      localStorage.setItem("userProgress", JSON.stringify(newProgress));
    } catch (error) {
      console.error("Error updating progress:", error);
      // Fallback a localStorage
      const newProgress = {
        ...userProgress,
        [lessonId]: { completed: true, completedAt: new Date().toISOString() },
      };
      setUserProgress(newProgress);
      localStorage.setItem("userProgress", JSON.stringify(newProgress));
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando...</p>
      </div>
    );
  }

  if (!currentUser) {
    return showRegister ? (
      <Register
        onRegister={handleRegister}
        onSwitchToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login
        onLogin={handleLogin}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🚀 Aprende Programación</h1>
          <div className="user-info">
            <span>Hola, {currentUser.name}</span>
            <button onClick={handleLogout} className="logout-button">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {selectedLesson ? (
          <LessonView
            lesson={selectedLesson}
            userProgress={userProgress}
            onCompleteLesson={handleCompleteLesson}
            onBack={() => setSelectedLesson(null)}
          />
        ) : (
          <LessonList
            lessons={lessons}
            onLessonSelect={setSelectedLesson}
            userProgress={userProgress}
          />
        )}
      </main>
    </div>
  );
}

export default App;
