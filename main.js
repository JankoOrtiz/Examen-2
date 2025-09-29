const nombre = "Janko"; 
const apellido = "Ortiz"; 

const resultadoDiv = document.getElementById("resultado");

let salida = "";

for (let i = 0; i < 25; i++) {
  salida += nombre + "<br>";
}
salida += "<br>";

for (let i = 0; i < 10; i++) {
  salida += apellido + (i < 9 ? " " : "");
}
salida += "<br><br>";

let pares = [];
for (let i = 1; i <= 20; i++) {
  pares.push(i * 2);
}
salida += pares.join(" – ") + " –<br><br>";


let mult5 = [];
for (let i = 5; i <= 50; i += 5) {
  mult5.push(i);
}
salida += mult5.join(", ") + ".<br><br>";


for (let i = 1; i <= 10; i++) {
  salida += `7 x ${i} = ${7 * i}<br>`;
}
salida += "<br>";


let limInf = parseInt(prompt("Ingresa límite inferior:"));
let limSup = parseInt(prompt("Ingresa límite superior:"));

if (!isNaN(limInf) && !isNaN(limSup) && limInf <= limSup) {
  salida += `Lista desde ${limInf} hasta ${limSup}:<br>`;
  for (let i = limInf; i <= limSup; i++) {
    salida += i + "<br>";
  }
} else {
  salida += "Límites inválidos o no ingresados correctamente.";
}

resultadoDiv.innerHTML = salida;

limInf
= prompt ("ingrese un numero entero"
)
limSup = prompt ("ingrese otro numero entero mas alto"
)    
for (i=liminf; i<=limisup; i++){
    if(1% multiplo == 0){
        document.writeln(i);
    }
}