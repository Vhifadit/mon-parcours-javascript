let temp = document.getElementById("temps")
let demarrer = document.getElementById("Demarrer")
let pause = document.getElementById("Pause")
let renitialiser = document.getElementById("renitialiser")

let  secondes = 0 ; 
let minutes = 0; 
let heures = 0 ; 
let interval = null;

function  horloge(){
    secondes++
    if(secondes === 60){
        secondes = 0 ; 
        minutes++
    }
    if(minutes == 60 ){
        minutes = 0 ; 
        heures++; 
    }
    temp.textContent = heures +":"+minutes +":"+secondes ;
}

demarrer.addEventListener("click",function(){
    if(interval === null){
        interval = setInterval(horloge,1000)
    }
})

pause.addEventListener("click",function(){
    clearInterval(interval);
    interval = null ;

})

renitialiser.addEventListener("click",function(){
    clearInterval(interval)
    interval = null; 
    secondes = 0; 
    minutes = 0 ; 
    heures = 0 ; 
    temp.textContent = heures +":"+minutes +":"+secondes ;

})