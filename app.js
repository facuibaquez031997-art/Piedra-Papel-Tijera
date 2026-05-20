const opciones = ["piedra", "papel", "tijera"]; // declaro las opciones a utilizar en el juego.

let puntosJugador = 0; //las variables para contar puntos del jugador, de la maquina y los puntos en el empate.
let puntosComputadora = 0;
let puntosEmpate = 0;

function jugar(opcionJugador) {
    const computadora = opciones[Math.floor(Math.random() * opciones.length)];

    if (opcionJugador === computadora) {
        mensaje (`Empate, re triste! Vos: ${mostrarEmoji(opcionJugador)} PC: ${mostrarEmoji(computadora)} `);
        mostrarEmoji();
        puntosEmpate++;
        puntajeEmpate(puntosEmpate);
    } 
    else if (opcionJugador === "piedra" && computadora === "tijera"
        ||opcionJugador === "tijera" && computadora === "papel"
        || opcionJugador === "papel" && computadora === "piedra") {
            mensaje(`Ganaste Crack ${mostrarEmoji(opcionJugador)}! 🎊`);
            puntosJugador++;
            puntajeJugador(puntosJugador);
        } 
    else if (opcionJugador === "tijera" && computadora === "piedra" ||
            opcionJugador === "papel" && computadora === "tijera" ||
            opcionJugador === "piedra" && computadora === "papel") {
                mensaje(`JAJAJA como vas a perder contra ${mostrarEmoji(computadora)} CAT 😹!`);
                puntosComputadora++;
                puntajeComputadora(puntosComputadora);
        };
        
        document.getElementById("eleccionJugador").textContent = mostrarEmoji(opcionJugador);
        document.getElementById("eleccionPC").textContent = mostrarEmoji(computadora);    
        
    if (puntosJugador === 3) {
        mensaje(`¡Ganaste Genio Total: ${puntosJugador} a ${puntosComputadora}!\nTe ganaste una Birrita 🍻 andá a festejar Champion!!!`);  
        setTimeout(reiniciar, 4000);
        } 
    else if (puntosComputadora === 3) {
        mensaje(`JAJAJA re triste lo tuyo.\nPerdiste el juego contra la PC 😄: ${puntosComputadora} a ${puntosJugador}`);
        setTimeout(reiniciar, 4000);
        };
            
    };


function mostrarEmoji(opciones) { //muestra el emoji correspondiente a cada opción elegida.
    const emojis = {
        piedra : '🪨',
        papel : '📄',
        tijera : '✂️'
    }
    return emojis[opciones] || "";
};

function mensaje(texto) { //permite mostrar un mensaje cuando se llama la funcion 
// y se le agrega el texto que sea necesario para una victoria,
//  un empate, una derrota o reinicia el juego
document.getElementById("resultado").textContent=texto;
   
};

function puntajeJugador(numero) { //actualiza el puntaje del jugador en la UI.
   document.getElementById("puntajeJugador").textContent = numero;
};


function puntajeComputadora(numero) { // actualiza el puntaje de la computadora en la UI.
    document.getElementById("puntajePC").textContent = numero;
};


function puntajeEmpate(numero){ // actualiza el puntaje de los empates en la UI.
   document.getElementById("puntajeEmpate").textContent = numero;
};

function reiniciar() {// permite riniciar el juego con todos los valores a 0 y muestra un mensaje de juego reiniciado. 
    puntosJugador = 0;
    puntosComputadora = 0;
    puntosEmpate = 0;
    mensaje("Juego reiniciado exitosamente. Buena Suerte!");
    puntajeComputadora(0);
    puntajeEmpate(0);
    puntajeJugador(0);
};