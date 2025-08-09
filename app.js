// let titulo = document.querySelector('h1');
// titulo.textContent = 'Juego número secreto'

// let parrafo = document.querySelector('p');
// parrafo.innerHTML = 'Indica un numero del<strong> 1 al 10</strong>'

let numerSecreto;
let intentos;
let numerosSecretos = [];
let numeroMaximo = 10;

function changeText(element, text) {
  const elementHTML = document.querySelector(element);
  elementHTML.innerHTML = text;
  return;
}

function intentoUsuario() {
  let numUsuario = parseInt(document.getElementById("nusuario").value);
  if (numUsuario === numerSecreto) {
    changeText(
      "p",
      `Muy bien! acertaste en ${intentos} ${
        intentos === 1 ? "intento" : "intentos"
      }`
    );
    document.getElementById("reiniciar").removeAttribute("disabled");
  } else {
    if (numUsuario < numerSecreto) {
      changeText("p", "El número secreto es mayor");
    } else {
      changeText("p", "El número secreto es menor");
    }
    intentos++;
    limpiar();
  }
  return;
}

function reiniciarJuego() {
  limpiar();
  condicionesIniciales();
  document.getElementById("reiniciar").setAttribute("disabled", "true");
}

function generateNumber() {
  let numerGenerado = Math.floor(Math.random() * numeroMaximo + 1);
  console.log(numerGenerado);
  console.log(numerosSecretos);
  //Agregando una condicion de salida
  if (numerosSecretos.length == numeroMaximo) {
    changeText("p", "Ya se han sorteado todos los numeros de la lista");
  } else {
    //si el numero generado esta incluido en la lista, hacemos una operacion, sino, otra
    if (numerosSecretos.includes(numerGenerado)) {
      //Recursividad, podemos volver a llamar la misma funcion dado que ya tiene la logica hasta que salga un nuevo numero
      return generateNumber();
    } else {
      numerosSecretos.push(numerGenerado);
      return numerGenerado;
    }
  }
}

function limpiar() {
  document.getElementById("nusuario").value = "";
}

function condicionesIniciales() {
  changeText("h1", "Juega al número secreto");
  changeText("p", `Escoge un número entre 1 y ${numeroMaximo}`);
  //document.getElementById("reiniciar").setAttribute("disabled");
  numerSecreto = generateNumber();
  intentos = 1;
}

condicionesIniciales();
