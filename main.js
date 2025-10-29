// Función para calcular el promedio de un array de números
function calcularPromedio(notas) {
    let suma = 0
    for (let nota of notas) {
        suma += nota
    }
    return suma / notas.length
}

// Función para pedir las notas de un alumno
function pedirNotas(nombreAlumno) {
    const notas = []
    for (let i = 1; i <= 3; i++) {
        let nota = parseFloat(prompt(`Ingresá la nota ${i} de ${nombreAlumno}:`))
        // Validación simple para evitar NaN
        while (isNaN(nota) || nota < 0 || nota > 10) {
            nota = parseFloat(prompt(`⚠️ Nota inválida. Ingresá una nota entre 0 y 10 para ${nombreAlumno}:`))
        }
        notas.push(nota)
    }
    return notas
}

// Programa principal
alert("Bienvenido al simulador de promedios de notas")

// Pedimos los nombres de los alumnos
const alumno1 = prompt("Ingresá el nombre del primer alumno:")
const alumno2 = prompt("Ingresá el nombre del segundo alumno:")

// Pedimos las notas de ambos alumnos
const notasAlumno1 = pedirNotas(alumno1)
const notasAlumno2 = pedirNotas(alumno2)

// Calculamos los promedios
const promedioAlumno1 = calcularPromedio(notasAlumno1)
const promedioAlumno2 = calcularPromedio(notasAlumno2)

// Mostramos los resultados
alert(`📊 Resultados finales:
  ${alumno1}: promedio ${promedioAlumno1.toFixed(2)}
  ${alumno2}: promedio ${promedioAlumno2.toFixed(2)}`)

console.log(`Notas de ${alumno1}:`, notasAlumno1)
console.log(`Promedio de ${alumno1}:`, promedioAlumno1.toFixed(2))
console.log(`Notas de ${alumno2}:`, notasAlumno2)
console.log(`Promedio de ${alumno2}:`, promedioAlumno2.toFixed(2))