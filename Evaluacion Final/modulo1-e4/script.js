// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

let grades = [10, 9, 8.5, 6, 8, 9 ];

let teachers = ["Kevin", "AnaLu", "Carlos"];
let subjects = ["Informatica", "Valores", "Ingles"];






// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn

let gradeInput = document.getElementById("gradeInput");
let output = document.getElementById("output");
let showGradesBtn = document.getElementById("showGradesBtn");
let averageBtn = document.getElementById("averageBtn");
let searchGradeBtn = document.getElementById("searchGradeBtn");
let teachersBtn = document.getElementById("teachersBtn");
let bestGradeBtn = document.getElementById("bestGradeBtn");

//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output

output.innerHTML = "";

showGradesBtn.onclick = function() {
    
    for (let i = 0; i < grades.length; i++) {
        output.textContent = grades[i];
       
        
    } 
    
  
       let div = document.createElement("div");
        div.appendChild;
}



//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

output.innerHTML = "";
gradeInput.value;


averageBtn.onclick = function(){
    let total = 0;

    for (let i = 0; i < grades.length; i++) {
        total += grades[i]
        output.textContent = total;
        

        
    }



}



//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"


output.innerHTML = "";
gradeInput.value;

searchGradeBtn.onclick = function() {
    let found = false;

    for (let i = 0; i < grades.length; i++) {
       
        if (gradeInput === grades[i]) {
            found = true
            output.textContent = "Si tienes";
        }else{
            output.textContent = "No tienes esa nota  ";
        }

        
    }
}



//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"

output.innerHTML = "";

teachersBtn.onclick = function() {
    for (let i = 0; i < teachers.length; i++) {
        output.textContent = teachers[0] + "-" + subjects[0];
        output.textContent = teachers[1] + "-" + subjects[1];
        output.textContent = teachers[2] + "-" + subjects[2];

    } let div = document.createElement("div");
    div.appendChild;
  
}


//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta

output.innerHTML = "";

bestGradeBtn.onclick = function() {
    
    let highest = grades[0];

    for (let i = 0; i < grades.length; i++) {
      
        if (highest >= grades[i]) {
            output.textContent = "Tu nota mas alta es " +  highest;



        } else {
            output.textContent = "";
        }
        
    }

}