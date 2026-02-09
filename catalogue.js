const readline = require("readline");
const Produit=[{id:1,nom:"Produit 1",categorie:"Electronique",prix:100,stock:10},{id:2,nom:"Produit 2",categorie:"Vêtements",prix:50,stock:20},{id:3,nom:"Produit 3",categorie:"Alimentation",prix:20,stock:0},{id:4,nom:"Produit 4",categorie:"Maison",prix:80,stock:15},{id:5,nom:"Produit 5",categorie:"Sports",prix:600,stock:25}];
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question(
 "\nEntrez une catégorie (Electronique, Vêtements, Alimentation, Maison, Sports) : ",
  (catalogue) => {

    const resultats = Produit.filter(
      p => p.categorie.toLowerCase() === catalogue.toLowerCase()
    );

    if (resultats.length > 0) {
      console.log(`\n✅ Produits trouvés dans "${catalogue}" :`);
      resultats.forEach(p => console.log(p));
    } else {
      console.log(`\n❌ Aucun produit trouvé dans "${catalogue}"`);
    }
});
Produit.forEach(produit => console.log(produit));
const produitEpuise = Produit.find(produit => produit.stock == 0);
console.log("Produit épuisé:", produitEpuise);
const produitCher = Produit.find(produit => produit.prix > 500);
console.log("Produit cher:", produitCher);

