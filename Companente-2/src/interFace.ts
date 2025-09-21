/**
 * Interfaces (Type x Interfaces)
 */

//Para Variaveis const ou let mais Usado o Type
type robot1 = {
    readonly id: number | string;//Multi Types
    name: string;
};

const bot1:robot1 = {
    id: "1",
    name: "Megaman",
};

// console.log((bot1.id = 2)); //Quando Usando o Readonly


//----------------------------------------------------------------


//Interface mais Usado Quando usamos Classe
interface robot2 {
    id: number;
    name: string;
    sayHello(): string;
};

const bot2:robot2 = {
    id: 2,
    name: "Homem de Ferro",
    sayHello: function (): string {
        throw new Error("Function not implemented.");
    }
};

console.log((bot2.id = 1)); //Sem Usar da Para Fazer Alteração

//Interface EX:

class Pessoa implements robot2 {
    id: number;
    name: string;

    constructor(id:number, name:string) {
        this.id = id;
        this.name = name;
    };

    sayHello():string {
        return `Hello I'm ${this.name}`;
    };
}

const p = new Pessoa(1, "Lucas");
console.log(p.sayHello());
