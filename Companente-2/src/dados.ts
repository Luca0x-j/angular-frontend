// type hero = {
//     name: string;
//     vulgo: string;
// };

// function printaObjetos(pessoa: hero) {
//     console.log(pessoa);
// };

// printaObjetos ({
//     name: "Bruce Wayne",
//     vulgo: "Batman",
// });

/***
 * Variaveis
 */

//Tipos primitivos: Bollean, Number, String
let ligado:boolean = false;
let nome:string = "Lucas Juliano";
let idade:number = 19;
let altura:number = 1.69;


//Tipos Especiais: Null, Undefined
let nulo:null = null;
let indefinido:undefined = undefined;


//Tipos Abragentes: Any, Void
let retorno:void;
let retornoView:any = 1;//"Lucas", Falso, null, 1.34;


//Objeto - Sem Previsibilidade
let produto:object = {
    mantega: "Deline",
    carne: "Picanha",
    suco: "Itambé"
};


//Objeto Tipado - Com Previsibilidade
type ProdutoLoja = {
    nome: string;
    preco: number;
    unidade: number;
};

let meuProdutos:ProdutoLoja = {
    nome: "Tênis",
    preco: 119.99,
    unidade: 5,
};

/**
 * Arrays
 */

let dados:string[] = ["Lucas", "Pedro", "Julio"];
let dados2:Array<string> = ["Lucas", "Samuel", "Manu", "Roberto"];

//Arrays Multi Types
let infos: (String | Number)[] = ["Lucas", 18];


/**
 * Tuplas
 */

let boleto:[string, number, boolean] = ["Recibo", 1, true];


/**
 * Arrays Métodos
 */

//dados.map;//Mapea os Elementos
//dados.reduce;//
//dados.pop;//Remove o Ultimo Elemento
//dados.filter//Filtra a Arrays


/**
 * Datas
 */

let aniversario:Date = new Date("2005-11-18 18:30");
console.log(aniversario.toDateString());


