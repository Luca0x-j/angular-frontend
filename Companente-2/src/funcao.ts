/**
 * Funções
 */
//Retornando Numero
function addNumber (x:number, y:number) :number {
    return x + y;
};

let soma:number = addNumber(4, 7);
console.log(soma);

//Retornando String
function addToHello (name:string) :string {
    return `Hello ${name}`;
};

console.log(addToHello("Lucas J"));


/**
 * Funções Multi Types
 */

//Retornando Multi types
function callToPhone (phone:number | string) : number |string {
    return phone;
};
console.log(callToPhone("55 81-98325-2910"));


/**
 * Funções Async
 */

//Retornando uma Promise
async function getDatabase(id:number) :Promise<string> {
    return "Frede";
};

console.log(getDatabase);
