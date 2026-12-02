


/* const arrCatalogo = ["Boxbraids", "Cornrows", "Coronas", "Ponytails"];

for (let i = 0; i < arrCatalogo.length; i++) {
    console.log("Vuelta:", i);

    console.log(arrCatalogo[i]);

    if (arrCatalogo[i] === "Coronas") {
     console.log("Gracias por agendarnos");
    }
}

console.log("Primer peinado:", arrCatalogo[0]);
console.log("Segundo peinado:", arrCatalogo[1]);
console.log("Tercer peinado:", arrCatalogo[2]);
console.log("Cuarto peinado:", arrCatalogo[3]);

console.log("Cant. peinados del catálogo:", arrCatalogo.length);*/








const servicios = [
    {
        id: 1,
        nombre: "Diseño esencial",
        categoria: "Trenzas frontales",
        descripcion: "Elegancia natural para el día a día. Un toque sutil que resalta tu mirada con líneas limpias y acabados precisos.",
        precio: 20000,
        imagen: "img/frontales-esencial.jpg"
    },
    {
        id: 2,
        nombre: "Diseño de autor",
        categoria: "Trenzas frontales",
        descripcion: "Arte en cada trazo. Patrones exclusivos y detalles elaborados que convierten tu peinado en una declaración de estilo única.",
        precio: 25000,
        imagen: "img/frontales-autor.jpg"
    },
    {
        id: 3,
        nombre: "Boxbraids médium",
        categoria: "Boxbraids",
        descripcion: "El equilibrio perfecto. Un grosor intermedio que ofrece el volumen ideal y una caída fluida.",
        precio: 120000,
        imagen: "img/boxbraids-medium.jpg"
    },
    {
        id: 4,
        nombre: "Boxbraids jumbo",
        categoria: "Boxbraids",
        descripcion: "Audacia en cada trazo. Trenzas de gran grosor para un look de alto impacto visual.",
        precio: 100000,
        imagen: "img/boxbraids-jumbo.jpg"
    },
    {
        id: 5,
        nombre: "Diseño esencial (simple)",
        categoria: "Coronas",
        descripcion: "Un tejido circular clásico que destaca por su pulcritud y romanticismo. Look despejado, elegante y sutil.",
        precio: 35000,
        imagen: "img/coronas-esencial.jpg"
    },
    {
        id: 6,
        nombre: "Trenzas en hilo",
        categoria: "Trenzas en hilo",
        descripcion: "Personalizá tu estilo con el tono que más te guste. Un diseño artesanal con terminaciones únicas hechas a mano.",
        precio: 10500,
        imagen: "img/trenzas-hilo.jpg"
    }
];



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

const contenedor = document.getElementById("lista-servicios");

servicios.forEach((servicio) => {
    contenedor.innerHTML += crearTarjeta(servicio);
});