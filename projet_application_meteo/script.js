let ville = document.getElementById("ville")
let rechercher = document.getElementById("rechercher")
let nomVille = document.getElementById("nomVille")
let temperature = document.getElementById("temperature")
let description = document.getElementById("description")
let humidite = document.getElementById("humidite")
let vent = document.getElementById("vent")
let erreur = document.getElementById("erreur")

//ecoute sur le bouton de recherche de ville 
rechercher.addEventListener("click",function(){
    let villeSaisir = ville.value.trim();
     if (villeSaisir === ""){
        erreur.textContent = "Veuillez entrer le nom d'une  ville !";
        return; 
     }
     erreur.textContent = "";
     let url = "https://geocoding-api.open-meteo.com/v1/search?name="
        + encodeURIComponent(villeSaisir)
        + "&count=1&language=fr&format=json";
    fetch(url)
    .then(function(response){
        return response.json();
    })
    .then(function(donnees){
       let  resultat = donnees.results[0];
       let latitude = resultat.latitude;
       let longitude = resultat.longitude;
        let urlMeteo = "https://api.open-meteo.com/v1/forecast?latitude="
        + latitude
        + "&longitude="
        + longitude
        + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code";
        fetch(urlMeteo)
        .then(function(responseMeteo){
            return responseMeteo.json();
        })
        .then(function(donneesMeteo){
            let temperatureActuelle = donneesMeteo.current.temperature_2m;

            let humiditeActuelle = donneesMeteo.current.relative_humidity_2m;

            let ventActuel = donneesMeteo.current.wind_speed_10m;

            let codeMeteo = donneesMeteo.current.weather_code;

            nomVille.textContent = resultat.name;

            temperature.textContent = temperatureActuelle + " °C";

            humidite.textContent = humiditeActuelle;

            vent.textContent = ventActuel;
            
        })
       console.log(latitude);
       console.log(longitude)
    })
    console.log("Recherche de la ville :",villeSaisir);
})

//  zone Api 
// nous  commencons a envoyer des requettes  pour  recuperer  les coordonnees des villes entrer avant de demander 
// a un autre service de l'api meteo de nous  afficher certaines informations voulu 
