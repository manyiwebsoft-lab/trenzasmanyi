


const arrCatalogo = ["Boxbraids", "Cornrows", "Coronas", "Ponytails"];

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

console.log("Cant. peinados del catálogo:", arrCatalogo.length);
