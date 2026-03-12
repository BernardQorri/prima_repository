window.alert("Ciao");

let container = document.getElementById("container");

const monumentiFirenze = [
  {
    nome: "Duomo di Firenze (Cattedrale di Santa Maria del Fiore)",
    latitudine: 43.7731,
    longitudine: 11.2560
  },
  {
    nome: "Galleria degli Uffizi",
    latitudine: 43.7687,
    longitudine: 11.2550
  },
  {
    nome: "Ponte Vecchio",
    latitudine: 43.7679,
    longitudine: 11.2531
  },
  {
    nome: "Palazzo Pitti",
    latitudine: 43.7649,
    longitudine: 11.2506
  },
  {
    nome: "Basilica di Santa Croce",
    latitudine: 43.7689,
    longitudine: 11.2620
  }
];

for(let i = 0; i < monumentiFirenze.length; i++){
   let div = document.createElement("div");

   let testo1 = document.createElement("h1");
   let testo2 = document.createElement("h2");
   let testo3 = document.createElement("h3");

   testo1.textContent = monumentiFirenze[i].nome;
   testo2.textContent = monumentiFirenze[i].latitudine;
   testo3.textContent = monumentiFirenze[i].longitudine;

   div.appendChild(testo1);
   div.appendChild(testo2);
   div.appendChild(testo3);

   div.classList.add("styleDiv");
   container.appendChild(div);
}
console.log(monumentiFirenze);

var map = L.map('map').setView([43.770, 11.255], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
