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

    // Créer le bouton Modifier
    let boutonModifier = document.createElement("button");

    // Définir son texte
    boutonModifier.textContent = "Modifier";

        boutonModifier.addEventListener("click", function() {

        let nouveauTitre = prompt("Modifier votre tâche :", texteTache.textContent);

        if (nouveauTitre !== null && nouveauTitre.trim() !== "") {
            texteTache.textContent = nouveauTitre.trim();
        }

    });


    boutonsupprimer.textContent = "Supprimer";

    boutonsupprimer.addEventListener("click" , function(){
        nouvelletache.remove();
    })

    
    nouvelletache.appendChild(texteTache)
    nouvelletache.appendChild(boutonsupprimer)
    nouvelletache.appendChild(boutonModifier)


    nouvelletache.addEventListener("click", function(){

        nouvelletache.classList.toggle("terminee");
    })

    

    listeTaches.appendChild(nouvelletache)

    champTache.value = "";

    console.log(titre)


})