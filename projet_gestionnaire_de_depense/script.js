// recuperation des elements   du doom 
let  formulaire = document.getElementById("formulaire")
let  description = document.getElementById("description")
let  montant = document.getElementById("montant")
let  type = document.getElementById("type")
let  date = document.getElementById("date")
let  solde = document.getElementById("solde")
let  historique= document.getElementById("historique")

//gestion  du formulaire 
formulaire.addEventListener("submit",function(event){// ici on ecoute  la soumission du formulaire  pas le click 
    // et c'est sur le formulaire  pas sur le bouton submit car bah l'utilisateur peut 
    // appuyee sur entrer pour soumettre le formulaire .
  
    event.preventDefault();  // pour empecher le rechargement de la page ou le comportement 
    // pas defaut car ici on veux  gerer nos donnee nous meme avec du js 
    let descriptionValeur = description.value.trim();
    if (descriptionValeur === ""){
        alert ("Veuillez saisir une description "); 
        return ;
    }
    let montantValeur = montant.value;
    let typeValeur = type.value;
    let dateValeur = date.value; 
    montantValeur = Number(montant.value);
    if (montantValeur <= 0 ){
        alert(" le montant doit etre superieur a zero "); 
         return ;
    }
     
    let transaction = {//declaration d'un objet 
        description: descriptionValeur,
        montant: montantValeur,
        type: typeValeur,
        date: dateValeur,
    }
      
    transactions.push(transaction)
    localStorage.setItem("transactions",JSON.stringify(transactions))

    afficherTransaction()
    calculsolde()
    formulaire.reset()// pour vider automatiquement  le formulaire apres  envoie des donneesd

})

let transactions =JSON.parse(localStorage.getItem("transactions"))|| [];// declaration d'un tableau  en js 
let soldeTotal = 0;
// gestion des  transactions 
function afficherTransaction(){
    historique.innerHTML = "";// vider  l'ancien contenus du champs 
    transactions.forEach(function(transaction){//foreach pour parcourir le tableau et elle prends une fonction qui 
        // dis comment parcourir le tableau 
        let element = document.createElement("li"); 

        element.textContent = transaction.description + " - " + transaction.montant + "FCFA - " + transaction.type + " - " +transaction.date;
        let boutonSupprimer = document.createElement("button");
        boutonSupprimer.addEventListener("click", function(){
            // recuperer l'index   de l'element actuel   a supprimer 
            let  index = transactions.indexOf(transaction)
             let confirmation =  confirm("Voulez vous vraiment supprimer cette transaction ? ")
             if (!confirmation){
                return ;
             }
           
            //  la supprimer avec splice 
            transactions.splice(index,1)
             localStorage.setItem("transactions",JSON.stringify(transactions))
            afficherTransaction();
            calculsolde(); 

        })


        boutonSupprimer.textContent = "Supprimer";
        element.appendChild(boutonSupprimer)
        historique.appendChild(element);

    })
    


}

// gestions  des soldes 
function calculsolde(){
    soldeTotal = 0;
    transactions.forEach(function(transaction){
        if(transaction.type === "revenu"){
            soldeTotal += transaction.montant;
        }else{
             soldeTotal -= transaction.montant;
        }
    })
    solde.textContent = soldeTotal
}
afficherTransaction()
calculsolde()