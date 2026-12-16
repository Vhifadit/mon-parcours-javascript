// recuperation des elements du doom 
let motdepasse = document.getElementById("motdepasse")
let generer = document.getElementById("generer")
let copier = document.getElementById("copier")
let longueur = document.getElementById("longueur")
let majuscules = document.getElementById("majuscules")
let minuscules = document.getElementById("minuscules")
let chiffres = document.getElementById("chiffres")
let symboles = document.getElementById("symboles")

//fonction  permettant de creer  une variable caracteres respectant les critere de l'utilisateur 


function genererMotDePasse(){
    let caracteres = "";// declarer a l'interieur de la fonction pour pourvoir revenir a vide 
    // si jamais l'utilisateur dois  changer de choix  et encore appuyer sur le boutton generer 
   
    if(minuscules.checked){//ajouter les caracteres concernee a la variable  caractere 
        caracteres += "abcdefghijklmnopqrstuvwxyz";
    }
    if(majuscules.checked){
        caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if(chiffres.checked){
        caracteres += "0123456789";
    }
    if(symboles.checked){
        caracteres += "!@#$%^&*()_+-=";
    }
    let taille = Number(longueur.value);
    let motdepasses = "";
    for(let i = 0 ; i < taille ; i++){
        let index = Math.floor(Math.random()*caracteres.length);//generetion  du mot de passe aleatoire 
        // a rapeller que ici math.random et bien retourne la position  du caractere choisir de facon aleatoire 

        let caractereAleatoire = caracteres[index];//c'est ici qu'on recupere  le caractere proprement dit 
        motdepasses += caractereAleatoire;//et ici on l'ajoute au mot de passe  initial 

    }
    motdepasse.value=motdepasses;// l'affichage au niveau du html 
}
generer.addEventListener("click",genererMotDePasse);
copier.addEventListener("click",function(){// la fonctionnalitee de copie 
    navigator.clipboard.writeText(motdepasse.value);
    alert("Mot de passe copier")
})