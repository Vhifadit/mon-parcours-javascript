let nombre = 0 ; 
const button = document.getElementById("ajouter");// recuperer le boutton d'ajout 
const affichage = document.getElementById("compteur")// recuperer  le paragraph d'affichage 
const dimunier = document.getElementById("diminuer")
const renitialiser = document.getElementById("renitialiser")


button.addEventListener("click",function(){//ecouter l'evenement click sur le  boutton d'ajout 
    nombre= nombre+1; // incrementation   du nombre d'affichage 
    affichage.textContent = nombre ;// afficher le nombre actuelle  
})


dimunier.addEventListener("click",function(){
  if(nombre >0 ){nombre-- }
   affichage.textContent=nombre ;
})

renitialiser.addEventListener("click",function(){
    nombre = 0 ;
    affichage.textContent=nombre ;
})