// on recupere les elements du html 

let temp = document.getElementById("temps")
let demarrer = document.getElementById("Demarrer")
let pause = document.getElementById("Pause")
let renitialiser = document.getElementById("renitialiser")

// on prepare nos variables 

let secondes  = 0 ;
let minutes  = 0 ; 
let heures  = 0 ; 
let interval = null ; 

// creeons maintenant la fonction pour fait avancer le chrono
 
function compter (){
// setInterval permet de repeter des intruction  au nombre de fois mentionner 
secondes++
if ( secondes === 60 ){
    secondes = 0 ; 
    minutes++ 
}
if (minutes === 60 ){
    minutes = 0 ; 
    heures++ ; 
}
    temp.textContent = heures + ":"+minutes+":"+secondes;
}
// action a effectuer l'orsqu'on clique sur demarrer 
demarrer.addEventListener("click", function(){
    if ( interval === null){
        interval = setInterval(compter,1000);//interval ici conserve l'identifiant de chaque repetition 
    }
    
})

// fonctionnalite du bouton  pause 

pause.addEventListener("click",function(){
    clearInterval(interval);
    interval = null ; 
})

// fonctionnalite de renitialiser 

renitialiser.addEventListener("click", function(){
    clearInterval(interval);
    interval = null ; 
     secondes = 0 ; 
     minutes = 0 ; 
     heures = 0 ; 
     temps.textContent = "00:00:00";
})
