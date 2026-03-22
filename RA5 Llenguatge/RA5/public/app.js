
const btn = document.getElementById("btn");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btnToXML = document.getElementById("btnToXML");
const pokeboton = document.getElementById("pokeboton");
const pokehabilidad = document.getElementById("pokeabilidad");
const xmlpokemon = document.getElementById("xmlpokemon");
btn.addEventListener("click", async () => {

  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/convert", {
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });

  // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
  const json = await res.json();
  
  // Mostrem el resultat a la textarea de sortida
  document.getElementById("output").value = json.result;
});


btn2.addEventListener("click", async () => {

  const text = document.getElementById("input").value;
console.log("btn2");
  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/convertJSONtoXML", {
    // Tipus de petició0
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });

  // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
  const json = await res.json();
  
  // Mostrem el resultat a la textarea de sortida
  document.getElementById("output").value = json.result;
});
pokehabilidad.addEventListener("click", async () => {

  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/pokemonImage", {
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON

  });


  // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
 
   const json = await res.json();
   console.log(json.results );
   console.log(json);

  document.getElementById("output").value = JSON.stringify(json.result.moves);
  // Mostrem el resultat a la textarea de sortida
});

xmlpokemon.addEventListener("click", async () => {

  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/pokemonXML", {
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON

  });
 // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
 
   const json = await res.json();
   console.log(json.results );
   console.log(json);
document.getElementById("output").value = JSON.stringify(json.result);
  // Mostrem el resultat a la textarea de sortida
});


pokeboton.addEventListener("click", async () => {

  const text = document.getElementById("input").value;

  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/pokemonImage", {
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON

  });

  // El servidor respon amb JSON
  // Convertim la resposta a objecte JavaScript
 
   const json = await res.json();

   let imatge = document.createElement("img");
   document.body.appendChild(imatge);
   console.log(json.results );
   console.log(json);

   imatge.src = json.result.sprites.front_shiny;
    document.getElementById("output").value = JSON.stringify(json.result);
  // Mostrem el resultat a la textarea de sortida
});





