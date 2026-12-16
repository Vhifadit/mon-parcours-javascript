
let addition = document.getElementById("addition");//ligne 2 a 6 recuperation des elements du dom : buttom
let soustraire = document.getElementById("soustraction")
let multiplier = document.getElementById("multiplication")
let division = document.getElementById("division")
let resultats = document.getElementById("resultat");
let number11 = document.getElementById("nombre1");
let number22 = document.getElementById("nombre2");
function verifierResult(){
    if (number11.value.trim() === "" || number22.value.trim() === ""){
        resultats.textContent = " Veuillez remplir tout les champs ";
        return false ; 
    }else{
        return true ; 
    }
}
let result ; // declaration de la variable 
function afficher(){
     resultats.textContent ="Resultat : "+ result;//simplification de l'affichage 
}
addition.addEventListener("click",function(){
    if(!verifierResult()){return}
    let number1 = Number(document.getElementById("nombre1").value);/* en faite ici  on recupere les valeurs des  nombres
    entrer pas l'utilisateur  au moment  du clique sur les boutons d'operation c'est pour cela qu'il ne faut pas les 
    recuperer  toute en haute comme les bouttons d'opperation cas au debut elles sont vide */
    let number2 = Number(document.getElementById("nombre2").value);
    
    result =  number1 + number2 ;
   afficher();// appele de la fonction afficher 


})
soustraire.addEventListener("click",function(){
     if(!verifierResult()){return}
    let number1 = Number(document.getElementById("nombre1").value);
    let number2 = Number(document.getElementById("nombre2").value);
    
    result =  number1 - number2 ;
   afficher();

})
multiplier.addEventListener("click",function(){
     if(!verifierResult()){return}
    let number1 = Number(document.getElementById("nombre1").value);
    let number2 = Number(document.getElementById("nombre2").value);
    
    result =  number1 * number2 ;
   afficher();

})
division.addEventListener("click",function(){
     if(!verifierResult()){return}
    let number1 = Number(document.getElementById("nombre1").value);
    let number2 = Number(document.getElementById("nombre2").value);
    if(number2 === 0 ){
         resultats.textContent = " division pas zero impossible " 
    }else {
        result = number1 / number2
        afficher();
    }
   
  

})