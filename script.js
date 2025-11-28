let pantallaActual = 0;
const pantallas = document.querySelectorAll('.pantalla');
const mensajes = [
  "¡Hola [nombre]! Prepárate para una aventura espacial 🚀",
  "Ahora veremos algunas de las fotografias que logre recuperar, van a ser tus fotografias hermanita porque quiero recordarte siempre lo hermosha que eres. 🌌",
  "Unas palabras del corazón para mi hermanita💖",
  "Enserio no me quieres, solo por eso el boton se escapa de ti, si se escapa ya no queda más, solo presiona que no me quieres💔😓",
  "¡Gracias por acompañarme en este viaje estelar! 🌠"
];

function siguientePantalla() {
    // detener video musical si existe
  if (videoMusicalElemento && !videoMusicalElemento.paused) {
    videoMusicalElemento.pause();
    videoMusicalElemento.currentTime = 0; // opcional: reinicia al inicio
  }
    if (pantallaActual === 0) {
      const astro = document.getElementById('astronauta');
      const mensaje = document.getElementById('mensaje-astronauta');
  
      // Oculta mensaje inicial
      mensaje.style.display = 'none';
  
      // Cambia imagen al modo vuelo
      astro.src = "assets/astronauta2.png";
  
      // Preparar vuelo circular (usa top/left)
      astro.classList.remove('en-centro');
      astro.style.bottom = ''; // desactiva bottom
      astro.style.top = '60%';
      astro.style.left = '110%';
      astro.style.transform = 'translate(-50%, -50%)';
  
      // Inicia vuelo circular
      astro.classList.add('volando-circular');
  
      // Al terminar el vuelo
      astro.addEventListener('animationend', () => {
        astro.classList.remove('volando-circular');
      
        // 🚀 Mantener astronauta en el centro (fijar coordenadas)
        astro.classList.add('en-centro');
        astro.src = "assets/astronauta1.png";
        astro.style.display = 'block';
        astro.style.position = 'fixed';
        astro.style.top = '70%';              // astronauta más abajo
        astro.style.left = '50%';
        astro.style.transform = 'translate(-50%, -50%)';
        astro.style.bottom = 'auto';          // limpiar bottom
        astro.style.width = '120px';
      
        // 💬 Mostrar mensaje arriba del astronauta
        mensaje.innerText = "Como sabes perdi mi cel lo cual tambien se perdio algunas de nuestras fotos :( Asi que solo pondre las que recupere.\n¡Ahora estamos listos para ver tus recuerdos! 🌌";
        mensaje.classList.add('centrado');
        mensaje.style.display = 'block';
        mensaje.style.position = 'fixed';
        mensaje.style.top = '35%';            // mensaje arriba
        mensaje.style.left = '50%';
        mensaje.style.transform = 'translateX(-50%)';
        mensaje.style.bottom = 'auto';        // limpiar bottom
        mensaje.style.maxWidth = '300px';
      
        // 👉 Mini botón definitivo
        let miniBtn = document.getElementById('mini-next');
        if (!miniBtn) {
          miniBtn = document.createElement('button');
          miniBtn.id = "mini-next";
          miniBtn.innerText = "¡¡¡Vamos!!!";
          mensaje.appendChild(miniBtn);
        }
        miniBtn.style.display = 'inline-block';
      
        miniBtn.onclick = () => {
          // Avanzar a pantalla 2
          pantallas[pantallaActual].classList.remove('visible');
          pantallaActual++;
          pantallas[pantallaActual].classList.add('visible');
      
          // Restaurar mensaje estilo base
          const msgEl = document.getElementById('mensaje-astronauta');
          msgEl.innerText = mensajes[pantallaActual];
          msgEl.classList.remove('centrado');
          msgEl.style.display = 'block';
          msgEl.style.top = '';
          msgEl.style.left = '';
          msgEl.style.bottom = '120px';
          msgEl.style.transform = '';
      
          // 🔧 Restaurar astronauta a esquina inferior izquierda
          astro.classList.remove('en-centro');
          astro.style.top = '';
          astro.style.left = '';
          astro.style.transform = '';
          astro.style.bottom = '20px';
          astro.style.width = '80px';
          astro.src = "assets/astronauta1.png";
          astro.style.display = 'block';
      
          miniBtn.style.display = 'none';
        };
      }, { once: true });      
  
    } else {
      // Comportamiento normal para pantallas posteriores
      pantallas[pantallaActual].classList.remove('visible');
      pantallaActual++;
      if (pantallaActual < pantallas.length) {
        pantallas[pantallaActual].classList.add('visible');
        const msgEl = document.getElementById('mensaje-astronauta');
        msgEl.innerText = mensajes[pantallaActual];
        msgEl.classList.remove('centrado');
        msgEl.style.display = 'block';
      }
    }
  }
   
  
  let indiceTarjeta = 0;
  let videoMusicalElemento = null;
const fotos = [
  "assets/foto2.jpeg",
  "assets/foto3.jpeg",
  "assets/foto4.jpeg",
  "assets/foto5.jpeg",
  "assets/foto7.jpeg"
];

// Array paralelo de frases para cada foto
const frases = [
  "Aqui esta la primera fotografia que me la pasaste jummm no entiendo como algunas veces te pones a pensar en negativo jumm ejeje. Seran 5 fotos hermanita para ver el otro vuelve hacer clic o precionar el sobre.",
  "Aqui ahora va otra foto la tercera ya que con la foto de la portada son 3 ejeje no te convences ni con esto creo nov, vuelve a precionar el sobre!! 🌌",
  "Otraa fotoo te acuerdas aqui no querias foto te hiciste rogar uff puede que no te guste esta foto pero en las fotos donde sales hermanita o estas linda o tierna. Vamos con la siguiente.✨",
  "Esta foto es la ultima que me pasaste lo pongo porque cada foto que hay de ti hermanita es preciado para mi asi que igual ira en esta tarjeta, debo conseguir mas fotos hasta que ya no tengas esos pensamientos negativos hermanita.✨",
  "Y esta es la foto que pude recuperar si lo recuerdas desde este dia nos veiamos mas seguido hermanita y asi ya te convertiste en una personita muy pero muy especial para mi."
];

// Ruta del video musical
const videoMusical = "assets/video.mp4";

function mostrarTarjeta() {
  const contenedor = document.getElementById('tarjeta-contenedor');

  // Si aún hay fotos
  if (indiceTarjeta < fotos.length) {
    const tarjeta = document.createElement('div');
    tarjeta.className = "tarjeta";

    const imagen = document.createElement('img');
    imagen.src = fotos[indiceTarjeta];

    const frase = document.createElement('div');
    frase.className = "frase";
    frase.innerText = frases[indiceTarjeta];

    tarjeta.appendChild(imagen);
    tarjeta.appendChild(frase);

    contenedor.innerHTML = "";
    contenedor.appendChild(tarjeta);

    setTimeout(() => tarjeta.classList.add('visible'), 50);

    indiceTarjeta++;
  } 
  // Cuando se acaben las fotos, mostrar el video dentro de una tarjeta
  else if (indiceTarjeta === fotos.length) {
    const tarjeta = document.createElement('div');
    tarjeta.className = "tarjeta";

    const video = document.createElement('video');
    video.src = videoMusical;
    video.controls = true;
    video.style.width = "100%";
    video.style.borderBottom = "1px solid #eee";

    // Aseguramos que el video esté pausado al inicio
    video.autoplay = false; 
    video.pause();

    const frase = document.createElement('div');
    frase.className = "frase";
    frase.innerText = "🎶 Esta musica justo la encontre cuando estaba escuchando uno que lo queria poner aqui pero creo que este se verá mejor aqui, el otro te lo dejare para el final sip asi que disfruta y luego de escucharlo puedes precionar el boton de SIGUIENTE para continuar. 🎶";

    tarjeta.appendChild(video);
    tarjeta.appendChild(frase);

    contenedor.innerHTML = "";
    contenedor.appendChild(tarjeta);

    setTimeout(() => tarjeta.classList.add('visible'), 50);

    videoMusicalElemento = video;

    indiceTarjeta++;
  } 
  // Reinicia ciclo
  else {
    indiceTarjeta = 0;
  }
}
   
/*PANTALLA 5*/
let seccionActual = 0;

function cambiarSeccion(direccion) {
  const carrusel = document.getElementById('carrusel');
  const totalSecciones = carrusel.children.length;
  const viewport = carrusel.parentElement; // el div .viewport

  seccionActual += direccion;

  if (seccionActual < 0) seccionActual = 0;
  if (seccionActual >= totalSecciones) seccionActual = totalSecciones - 1;

  const anchoViewport = viewport.offsetWidth;
  const desplazamiento = -(seccionActual * anchoViewport);

  carrusel.style.transform = `translateX(${desplazamiento}px)`;
  // 🔑 detener cualquier video que esté sonando
  document.querySelectorAll('video').forEach(v => {
    v.pause();
    v.currentTime = 0; // opcional: reinicia al inicio
  });
}


// Botón que se escapa
const botonBroma = document.getElementById('boton-broma');
botonBroma.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  botonBroma.style.position = 'absolute';
  botonBroma.style.left = `${x}px`;
  botonBroma.style.top = `${y}px`;
});