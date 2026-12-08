let prompt = require('prompt-sync') ();

function dot_product(v1 , v2) {
    let ps = v1[0] * v2[0] + v1[1] * v2[1];
    return ps;
}

const D1 = prompt("Entrez les coordonnées du premier vecteur(séparé d'une virgule) : ");
const D2 = prompt("Entrez les coordonnées du deuxième vecteur(séparé d'une virgule) : ");

let v1 = D1.split(",").map(Number);
let v2 = D2.split(",").map(Number);

if (dot_product(v1,v2) < 0) {
    console.log("L'angle formé par les vecteurs est obtus, il ne sont pas orthogonaux.");
} else if(dot_product(v1 , v2) === 0 ){
    console.log("Les deux vecteurs sont orthogonaux.")
} else {
    console.log("L'angle formé par les vecteurs est aigu, il ne sont pas orthogonaux.");
}

