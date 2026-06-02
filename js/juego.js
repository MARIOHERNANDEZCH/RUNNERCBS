class Entidad{

    constructor(x,y){

        this.x=x;
        this.y=y;

    }

}
class Jugador extends Entidad{

    constructor(x,y){

        super(x,y);

        this.puntos=0;
    }

    sumarPuntos(){

        this.puntos+=10;
    }

}
class Residuo extends Entidad{

    constructor(x,y,tipo){

        super(x,y);

        this.tipo=tipo;
    }

}
const jugador =
new Jugador(200,200);

const jugadorDiv =
document.getElementById("jugador");

let residuos = [];

function actualizarJugador(){

    jugadorDiv.style.left =
    jugador.x + "px";

    jugadorDiv.style.top =
    jugador.y + "px";

}
actualizarJugador();

document.addEventListener(
"keydown",
(e)=>{

    if(e.key==="ArrowRight")
        jugador.x+=20;

    if(e.key==="ArrowLeft")
        jugador.x-=20;

    if(e.key==="ArrowUp")
        jugador.y-=20;

    if(e.key==="ArrowDown")
        jugador.y+=20;

    actualizarJugador();

    verificarColisiones();

});

function crearResiduo(){

    let x =
    Math.random()*750;

    let y =
    Math.random()*450;

    const residuo =
    new Residuo(
        x,
        y,
        "Plástico"
    );

    residuos.push(residuo);

    const div =
    document.createElement("div");

    div.classList.add("residuo");

    div.style.left =
    x + "px";

    div.style.top =
    y + "px";

    document
    .getElementById("juego")
    .appendChild(div);

    residuo.elemento = div;

}

for(let i=0;i<5;i++){

    crearResiduo();

}

function verificarColisiones(){

    residuos.forEach(
    (residuo,index)=>{

        if(

            jugador.x < residuo.x + 30 &&
            jugador.x + 40 > residuo.x &&
            jugador.y < residuo.y + 30 &&
            jugador.y + 40 > residuo.y

        ){

            jugador.sumarPuntos();

            document
            .getElementById("puntos")
            .textContent =
            jugador.puntos;

            residuo.elemento.remove();

            residuos.splice(index,1);

            crearResiduo();

        }

    });

}

