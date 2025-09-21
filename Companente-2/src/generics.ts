/**
 * Generics
 */

//Juntando Varios Arrays
function concatArray <T> (...itens:T[]):T [] {//A Utilização do <T> deixa Dinamico
    return new Array().concat(...itens);//Os ... Aceita Diversos Itens
};

const numArray = concatArray <number[]>([1, 5], [3]);
const stgArray = concatArray <string[]>(["Lucas", "Sung"], ["Luffy"]);

console.log(numArray);
console.log(stgArray);