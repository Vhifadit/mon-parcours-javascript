// Récupérer le formulaire
let formulaire = document.getElementById("form-tache");

// Récupérer le champ de saisie
let champTache = document.getElementById("titre-tache");

// Récupérer la liste des tâches
let listeTaches = document.getElementById("liste-taches");
// recuperation du champ date 
let champDate = document.getElementById("date-tache");
console.log(formulaire);
console.log(champTache);
console.log(listeTaches);

formulaire.addEventListener("submit",function(event){
    event.preventDefault();
    let titre  = champTache.value.trim();
    let date = champDate.value;
    console.log(date);
    if ( titre === ""){
        alert("veuillez renseigner une tache ")
        return; 
    }
    let nouvelletache = document.createElement("li");

    let boutonsupprimer = document.createElement("button");
    // Créer un élément pour contenir le titre
    let texteTache = document.createElement("span");

    // Ajouter le titre dans cet élément
    texteTache.textContent = titre;
    // Créer un élément pour afficher la date
    let dateTache = document.createElement("small");

    // Ajouter la date choisie
    dateTache.textContent = date;

    // Créer le bouton Modifier
    let boutonModifier = document.createElement("button");

    // Définir son texte
    boutonModifier.textContent = "Modifier";

        boutonModifier.addEventListener("click", function() {

        let nouveauTitre = prompt("Modifier votre tâche :", texteTache.textContent);

        if (nouveauTitre !== null && nouveauTitre.trim() !== "") {
            texteTache.textContent = nouveauTitre.trim();
        }
        // demande de  modification de  la date
       let  nouveauChampDate = document.createElement("input")
       
        let nouvelleDate = prompt("Modofier la date (AAA-MM-JJ) : ",dateTache.textContent);
        if (nouvelleDate !== null) {
            dateTache.textContent =nouvelleDate.trim();
        }

    });


    boutonsupprimer.textContent = "Supprimer";

    boutonsupprimer.addEventListener("click" , function(){
        nouvelletache.remove();
    })
    // Créer un conteneur pour le titre et la date
    let informationsTache = document.createElement("div");

    // Ajouter le titre et la date dans le conteneur
    informationsTache.appendChild(texteTache);
    informationsTache.appendChild(dateTache);
    
    nouvelletache.appendChild(informationsTache)
    nouvelletache.appendChild(boutonsupprimer)
    nouvelletache.appendChild(boutonModifier)
   


    nouvelletache.addEventListener("click", function(){

        nouvelletache.classList.toggle("terminee");
    })

    

    listeTaches.appendChild(nouvelletache)

    champTache.value = "";
    champDate.value = "";

    console.log(titre)


})