let nombreSecret = Math.floor(Math.random() *  100) +1 ; // permet de generer des nombres aleatoire de 1 a 100 
console.log(nombreSecret)

let input = document.getElementById("nombre");// recuperation des elements du doom 
let bouton = document.getElementById("verification");
let resultat = document.getElementById("resultat")

bouton.addEventListener("click",function(){
     let  valeursaisir = input.value.trim();
     if (valeursaisir === ""){
        resultat.textContent = "veuillez entrer un nombre ! "
     } else if (isNaN(Number(valeursaisir))){
        resultat.textContent = " ce n'est pas un nombre !"
     }else{
        let essai = Number(valeursaisir)
        if (essai === nombreSecret){
        resultat.textContent ="Bravo , trouve!"// la logique metier 
        
        }else if (essai < nombreSecret){
        resultat.textContent = "c'est plus!"
        }else {
            resultat.textContent = "C'est moins!"
        }
    }

   
 

});