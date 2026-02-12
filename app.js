// Mostrar instrucciones al usuario
window.alert("A continuación deberá ingresar 3 notas por alumno para calcular el promedio final del curso. Las ponderaciones para la Nota 1, Nota 2 y Nota 3 son respectivamente 25%, 35% y 40%.");

// Pedir cantidad de alumnos
var cantidad = parseFloat(prompt("Ingrese cantidad de alumnos:"));

// Inicializar acumulador
var notasCurso = 0;

// Iterar por cada alumno
for (let i = 0; i < cantidad; i++) {
  var contadorAlumno = i + 1;

  var nota1 = parseFloat(prompt("Para Alumno " + contadorAlumno + ", Ingrese Nota1:"));
  var nota2 = parseFloat(prompt("Para Alumno " + contadorAlumno + ", Ingrese Nota2:"));
  var nota3 = parseFloat(prompt("Para Alumno " + contadorAlumno + ", Ingrese Nota3:"));

  // Calcular promedio ponderado
  var PromedioAlumno = nota1 * 0.25 + nota2 * 0.35 + nota3 * 0.40;

  // Sumar al acumulador
  notasCurso += PromedioAlumno;
}

// Calcular promedio del curso
var promedioCurso = notasCurso / cantidad;

// Mostrar resultado en pantalla
document.write("El promedio del grupo curso es de " + promedioCurso);