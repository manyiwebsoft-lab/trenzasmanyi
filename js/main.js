// 1. Datos del catálogo 
const servicios = [
    {
        id: 1,
        nombre: "Diseño esencial",
        categoria: "Trenzas frontales",
        descripcion: "Elegancia natural para el día a día. Un toque sutil que resalta tu mirada con líneas limpias y acabados precisos.",
        precio: 20000,
        imagen: "img/catalogo/frontales-esencial.webp"
    },
    {
        id: 2,
        nombre: "Diseño de autor",
        categoria: "Trenzas frontales",
        descripcion: "Arte en cada trazo. Patrones exclusivos y detalles elaborados que convierten tu peinado en una declaración de estilo única.",
        precio: 25000,
        imagen: "img/catalogo/trenzas-frontales.webp"
    },
    {
        id: 3,
        nombre: "Boxbraids médium",
        categoria: "Boxbraids",
        descripcion: "El equilibrio perfecto. Un grosor intermedio que ofrece el volumen ideal y una caída fluida.",
        precio: 120000,
        imagen: "img/catalogo/boxbraids-medium.webp"
    },
    {
        id: 4,
        nombre: "Boxbraids jumbo",
        categoria: "Boxbraids",
        descripcion: "Audacia en cada trazo. Trenzas de gran grosor para un look de alto impacto visual.",
        precio: 100000,
        imagen: "img/catalogo/boxbraids-jumbo.webp"
    },
    {
        id: 5,
        nombre: "Diseño esencial (simple)",
        categoria: "Coronas",
        descripcion: "Un tejido circular clásico que destaca por su pulcritud y romanticismo. Look despejado, elegante y sutil.",
        precio: 35000,
        imagen: "img/catalogo/coronas-esencial.webp"
    },
    {
        id: 6,
        nombre: "Trenzas en hilo",
        categoria: "Trenzas en hilo",
        descripcion: "Personalizá tu estilo con el tono que más te guste. Un diseño artesanal con terminaciones únicas hechas a mano.",
        precio: 10500,
        imagen: "img/catalogo/trenzas-hilo.webp"
    }
];

// Número de WhatsApp del negocio (con código de país, sin + ni espacios)
const WHATSAPP = "5491171048640";

// 2. Funciones para crear tarjetas y cargar el selector 
function crearTarjeta(servicio) {
    return `
        <article class="tarjeta">
            <img src="${servicio.imagen}" alt="${servicio.nombre}">
            <h3>${servicio.nombre}</h3>
            <p class="categoria">${servicio.categoria}</p>
            <p>${servicio.descripcion}</p>
            <p class="precio">$${servicio.precio.toLocaleString("es-AR")}</p>
            <a href="#turno">Reservar</a>
        </article>
    `;
}

function mostrarServicios() {
    const contenedor = document.getElementById("lista-servicios");
    const selectServicio = document.getElementById("servicio");

    if (!contenedor) {
        return;
    }

    let htmlTarjetas = "";

    servicios.forEach(function(servicio) {
        htmlTarjetas += crearTarjeta(servicio);

        if (selectServicio) {
            selectServicio.innerHTML += `<option value="${servicio.nombre}">${servicio.nombre}</option>`;
        }
    });

    contenedor.innerHTML = htmlTarjetas;
}

// 3. Año automático en el footer 
function actualizarAnio() {
    const spanAnio = document.getElementById("anio");
    if (spanAnio) {
        spanAnio.textContent = new Date().getFullYear();
    }
}

// 4. Menú desplegable en pantallas chicas 
function configurarMenu() {
    const btnMenu = document.getElementById("btn-menu");
    const menuNav = document.getElementById("menu-nav");

    if (!btnMenu || !menuNav) {
        return;
    }

    btnMenu.addEventListener("click", function() {
        const estaAbierto = menuNav.classList.toggle("activo");
        btnMenu.setAttribute("aria-expanded", String(estaAbierto));
    });

    const enlaces = menuNav.querySelectorAll("a");
    enlaces.forEach(function(enlace) {
        enlace.addEventListener("click", function() {
            menuNav.classList.remove("activo");
            btnMenu.setAttribute("aria-expanded", "false");
        });
    });
}

// 5. Validación del formulario con condicionales y envío por WhatsApp
// Nota: indexOf, lastIndexOf y encodeURIComponent son métodos nuevos: conviene repasarlos.
function validarCorreo(correo) {
    const posArroba = correo.indexOf("@");
    const posPunto = correo.lastIndexOf(".");

    // La @ no puede ser el primer carácter, tiene que haber un punto después
    // de la @ con letras en el medio, y el punto no puede ser el último.
    return (
        correo.indexOf(" ") === -1 &&
        posArroba > 0 &&
        posPunto > posArroba + 1 &&
        posPunto < correo.length - 1
    );
}

function configurarFormulario() {
    const formulario = document.getElementById("formulario-contacto");
    const mensajeForm = document.getElementById("mensaje-form");

    if (!formulario || !mensajeForm) {
        return;
    }

    formulario.addEventListener("submit", function(e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const servicio = document.getElementById("servicio").value;
        const mensaje = document.getElementById("mensaje").value.trim();

        if (nombre === "" || correo === "" || servicio === "") {
            mensajeForm.textContent = "Completá nombre, correo y elegí un servicio.";
            return;
        }

        if (!validarCorreo(correo)) {
            mensajeForm.textContent = "Ingresá un correo electrónico válido.";
            return;
        }

        // Armamos el texto y lo mandamos al WhatsApp del negocio
        let texto = `Hola, soy ${nombre}. Quiero reservar: ${servicio}. Mi correo: ${correo}.`;
        if (mensaje !== "") {
            texto += ` Consulta: ${mensaje}`;
        }

        // encodeURIComponent convierte espacios y tildes para que viajen bien en la URL
        const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
        window.open(url, "_blank");

        mensajeForm.textContent = `Gracias ${nombre}. Se abrió WhatsApp para que envíes tu solicitud de "${servicio}".`;
        formulario.reset();
    });
}

// 6. Consumo de API pública con fetch, async/await y try/catch 
function obtenerConsejoClima(humedad, lluvia) {
    if (lluvia > 0) {
        return "Hay lluvia en la zona: protegé tus trenzas con pañuelo o gorro y evitá dejarlas húmedas mucho tiempo.";
    }
    if (humedad >= 70) {
        return "Humedad alta hoy: aplicá un poco de mousse fijador para controlar el frizz y cuidá el cuero cabelludo.";
    }
    return "Clima seco o templado: ideal para hidratar el cuero cabelludo con bruma o aceite ligero como jojoba.";
}

async function cargarClimaTresDeFebrero() {
    const estadoClima = document.getElementById("estado-clima");
    const resultadoClima = document.getElementById("resultado-clima");

    if (!estadoClima || !resultadoClima) {
        return;
    }

    // Coordenadas aproximadas de Tres de Febrero, Buenos Aires (Open-Meteo, sin clave de API)
    const url = "https://api.open-meteo.com/v1/forecast?latitude=-34.6022&longitude=-58.5633&current=temperature_2m,relative_humidity_2m,rain";

    estadoClima.textContent = "Cargando clima de Tres de Febrero...";
    resultadoClima.innerHTML = "";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("No se pudo obtener la respuesta del clima");
        }

        const data = await response.json();
        const temperatura = data.current.temperature_2m;
        const humedad = data.current.relative_humidity_2m;
        const lluvia = data.current.rain;
        const consejo = obtenerConsejoClima(humedad, lluvia);

        estadoClima.textContent = "Clima actual en Tres de Febrero:";
        resultadoClima.innerHTML = `
            <p><strong>Temperatura:</strong> ${temperatura} °C</p>
            <p><strong>Humedad:</strong> ${humedad}%</p>
            <p><strong>Tip para tus trenzas:</strong> ${consejo}</p>
        `;
    } catch (error) {
        console.error(error);
        estadoClima.textContent = "No se pudo cargar el clima en este momento.";
        resultadoClima.innerHTML = "<p>Podés revisar las recomendaciones generales de cuidado más arriba.</p>";
    }
}

// 7. API de Rick and Morty: lista de resultados con tarjetas (fetch, async/await, for)
const ESTADOS = { Alive: "Vivo", Dead: "Muerto", unknown: "Desconocido" };
const MAX_PERSONAJES = 8;

function crearTarjetaPersonaje(personaje) {
    const estado = ESTADOS[personaje.status] || "Desconocido";

    return `
        <article class="tarjeta">
            <img src="${personaje.image}" alt="${personaje.name}" loading="lazy">
            <h3>${personaje.name}</h3>
            <p class="categoria">${personaje.species} · ${estado}</p>
            <p>Origen: ${personaje.origin.name}</p>
        </article>
    `;
}

function mostrarPersonajes(personajes) {
    const contenedor = document.getElementById("lista-personajes");
    let htmlTarjetas = "";

    // Recorremos la lista de la API (máximo 8 tarjetas)
    for (let i = 0; i < personajes.length && i < MAX_PERSONAJES; i++) {
        htmlTarjetas += crearTarjetaPersonaje(personajes[i]);
    }

    contenedor.innerHTML = htmlTarjetas;
}

async function buscarPersonajes(nombre) {
    const estado = document.getElementById("estado-personajes");
    const contenedor = document.getElementById("lista-personajes");

    if (!estado || !contenedor) {
        return;
    }

    let url = "https://rickandmortyapi.com/api/character";
    if (nombre !== "") {
        url += `?name=${encodeURIComponent(nombre)}`;
    }

    estado.textContent = "Cargando personajes...";
    contenedor.innerHTML = "";

    try {
        const response = await fetch(url);

        // La API responde 404 cuando no hay personajes con ese nombre
        if (response.status === 404) {
            estado.textContent = "No encontramos personajes con ese nombre. Probá con otro.";
            return;
        }

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        mostrarPersonajes(data.results);
        estado.textContent = `Se encontraron ${data.info.count} personajes.`;
    } catch (error) {
        console.error(error);
        estado.textContent = "No se pudieron cargar los personajes. Intentá de nuevo en unos minutos.";
    }
}

function configurarBuscador() {
    const form = document.getElementById("form-busqueda");
    const input = document.getElementById("busqueda");

    if (!form || !input) {
        return;
    }

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        buscarPersonajes(input.value.trim());
    });

    // Carga inicial: lista de personajes sin filtro
    buscarPersonajes("");
}

// Inicialización
mostrarServicios();
actualizarAnio();
configurarMenu();
configurarFormulario();
cargarClimaTresDeFebrero();
configurarBuscador();
