// Récupérer le formulaire
let formulaire = document.getElementById("form-tache");

// Récupérer le champ de saisie
let champTache = document.getElementById("titre-tache");

// Récupérer la liste des tâches
let listeTaches = document.getElementById("liste-taches");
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

    boutonsupprimer.textContent = "Supprimer";

    boutonsupprimer.addEventListener("click" , function(){
        nouvelletache.remove();
    })

    
    nouvelletache.textContent = titre ;
    nouvelletache.appendChild(boutonsupprimer);


    nouvelletache.addEventListener("click", function(){

        nouvelletache.classList.toggle("terminee");
    })

    

    listeTaches.appendChild(nouvelletache)

    champTache.value = "";

    console.log(titre)


})