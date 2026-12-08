let prompt = require('prompt-sync')();

let ensemble1 = [] , ensemble2 = [] , somme = 0 , elementsDistinct = [];

const SUITE1 = prompt("Entrez le premier ensemble de nombres (séparez les nombres de virgule):  ");
const SUITE2 = prompt("Entrez le dexième ensemble de nombres (séparez les nombres de virgule):  ");

ensemble1 = SUITE1.split(",").map(Number);
ensemble2 = SUITE2.split(",").map(Number);

for (let i = 0 ; i < ensemble1.length ; i++){
    if (!ensemble2.includes(ensemble1[i])){
        somme += ensemble1[i];
        elementsDistinct.push(ensemble1[i]);
    }
}

for (let i = 0 ; i < ensemble2.length ; i++){
    if (!ensemble1.includes(ensemble2[i])){
        somme += ensemble2[i];
        elementsDistinct.push(ensemble2[i]);
    }
}

console.log(somme + `( éléments distincts ${elementsDistinct.join(",")})`);