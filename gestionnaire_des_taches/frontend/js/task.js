// Récupérer le formulaire
let formulaire = document.getElementById("form-tache");

// Récupérer le champ de saisie
let champTache = document.getElementById("titre-tache");

// Récupérer la liste des tâches
let listeTaches = document.getElementById("liste-taches");
// recuperation du champ date 
let champDate = document.getElementById("date-tache");
// Récupérer le champ de priorité
let champPriorite = document.getElementById("priorite-tache");


formulaire.addEventListener("submit",function(event){
    event.preventDefault();
    let titre  = champTache.value.trim();
    let date = champDate.value;
    // Récupérer la priorité choisie
    let priorite = champPriorite.value;
    console.log(priorite)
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
         //transformer le champs en un champs date juste pour la selection direct des dates afin d'eviter les erreurs de date  malformer 

       nouveauChampDate.type = "date";
          //  notre  nouveau  champs input de date  recupere la valeur ou le contenu present dans le champs date de la nouvelle tache 

       nouveauChampDate.value =dateTache.textContent;
            //ici c'est  un ecouteur evenement   de changement   sur le  champs input date  nouvellement creer 

        nouveauChampDate.addEventListener("change",function(){
                // l'orsque l'utilisateut clique sur modifier  et apres avoir valide le prompte du nom de la tache 
                // et  bah la , le nouveau champs  notre datetache qui n'est rien d'autre que non element  d'affichage de la date 
                // va maintenant contenir notre input date 
            dateTache.textContent = nouveauChampDate.value;
                // ici c'est juste  un affichage ou je dirai un remplacement  de nouveauchampdate pas datetache 
                // ici  c'est enfaite apres la modif 
            
            informationsTache.replaceChild(dateTache , nouveauChampDate);
           
        })
        //nous permet  en faite le  remplacer  notre champs  d'affichage de la date pas le  champs de saisir 
        // afin de modifier la date 
        informationsTache.replaceChild(nouveauChampDate, dateTache);
      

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