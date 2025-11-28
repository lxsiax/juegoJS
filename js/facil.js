//Declaración de variables

let cartas = [
    'imagenes/corazon.jpg','imagenes/trebol.jpg','imagenes/cuadrado.jpg','imagenes/circulo.jpg',
    'imagenes/corazon.jpg','imagenes/trebol.jpg','imagenes/cuadrado.jpg','imagenes/circulo.jpg',
    'imagenes/perro.jpg','imagenes/diamante.jpg','imagenes/flor.jpg','imagenes/musica.jpg',
    'imagenes/perro.jpg','imagenes/diamante.jpg','imagenes/flor.jpg','imagenes/musica.jpg'
];

var imagenes = barajar(cartas);
var intentos = 0;
var reveladas = [];
var aciertos = 0;
var bloqueado = false;
var acertadas = [];
var segundos = 0;

//Funciones predefinidas

function barajar(cartas){
    //Barajo cartas tomando índices aleatorios en la longitud del array e intercambiándolos
    for (let i = 0; i < cartas.length; i++) {
        let j = Math.floor(Math.random() * (i + 1));
        [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
    }
    return cartas;
}

function revelar(id){
    //Revelar imágemes ciamdp son pulsadas 
    document.getElementById(id).innerHTML = `<img src="${imagenes[id-1]}">`;
}

//Añadir botón y funcionalidades por cada imagen con un bucle
for (let i = 1; i <= 16; i++) {
    document.getElementById(i).addEventListener("click", function(){
        if (bloqueado || reveladas.some(carta => carta[0] == i  || acertadas.includes(i))) return;
        revelar(i);
        reveladas.push([i, imagenes[i-1]]);
        intentos = reveladas.length;

        if(intentos == 2){
            bloqueado = true;
            const [primera, segunda] = reveladas;

            if(primera[1] == segunda[1]){
                reveladas = [];
                intentos = 0;
                bloqueado = false;
                acertadas.push(primera[0], segunda[0]);
                aciertos++;
                if(aciertos == 8){
                    document.getElementById('div1').innerHTML += `<h3>¡Felicidades, has completado el juego!</h3>`;
                }
            } else {
                setTimeout(() => {
                    document.getElementById(primera[0]).innerHTML = `<img src="imagenes/carta.png">`;
                    document.getElementById(segunda[0]).innerHTML = `<img src="imagenes/carta.png">`;
                    reveladas = [];
                    intentos = 0;
                    bloqueado = false;
                }, 600);
            }
        }
    });
}

var cronometro = setInterval(() => {
    segundos++

    let mins = Math.floor(segundos/60);
    let secs = segundos%60;

    mins = mins < 10 ? "0" + mins:mins;
    secs = secs < 10 ? "0" + secs:secs;

    document.getElementById("tiempo").textContent = `${mins}:${secs}`;
}, 1000);