// recuperation des elements mentionner dans le html 
let input = document.getElementById("tache")
let ajouter = document.getElementById("ajoutTache")
let liste = document.getElementById("listache")

//maintenant  s'occupper de ce qui ce passe l'orsque l'on appuis sur ajouter 

ajouter.addEventListener("click",function(){
    // on recupere le texte saisir pas l'utilisateur 
    let texte = input.value.trim()
    // on verifie maintenant si le champs est vide 
    if ( texte === " "){
    alert("veuillez saisir une tache ")
    return ; 
    }

    // sinon on cree un nouvelle element li pour la liste ul 
    let nouvelleTache = document.createElement("li")

    // je mets la tache ecrit pas l'utilisateur la dedans 
    
    nouvelleTache.textContent = texte;

    // creer un bouton supprimer 
    let supprimer = document.createElement("button")
    supprimer.textContent = "  supprimer";

    // supprimer la tache au clic 
    supprimer.addEventListener("click", function(){
        nouvelleTache.remove();

    })
    // ajouter le bouton  de suppression sans li 
     nouvelleTache.appendChild(supprimer)

     //ajoutons maintenant l'ensemble  li dans ul 
     liste.appendChild(nouvelleTache)

     // vider le champs 
     input.value = ""; 

// nouveaute : remove pour la suppression  et  appenchild pour mettre un element dans un autre 


})