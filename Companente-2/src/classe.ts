/**
 * Classes
 */

//SuperClasse ou Classe Pai
class Character {
    private name?: string;
    stregth: number;
    skill: number;
    protected element: String;
    
    constructor(name:string, stregth:number, skill:number, element:string) {
        this.name = name;
        this.stregth = stregth;
        this.skill = skill;
        this.element = element;
    };

    attack():void {
        console.log(`Attack with Element ${this.element} the suffered ${this.stregth} points`);
    };

};
const personagem1 = new Character("Sung", 10, 98, "Shadow");
personagem1.attack();



//Classe Filha ou SubClasse
class Magicos extends Character{

    magicPoints: number;

    constructor(name:string, stregth:number, skill:number, element:string, magicPoints:number) {
        super(name, stregth, skill, element);
        this.magicPoints = magicPoints;
    };
};
const personagem2 = new Magicos("Gojo", 10, 90, "Vazio", 100)



/**
 * Date Modifiers
 */

//Public
//Private
//Protected

//Usado Dentro de [Methods e Variaveis]

// EX:

class Lugar {
    private name: string;
    protected local: string;
    tipo: string;

    constructor(name:string, local:string, tipo:string) {
        this.name = name;
        this.local = local;
        this.tipo = tipo;
    };
};

const map = new Lugar("Tokyo", "Centro", "Futirista");

console.log(map.tipo);

// OBS:

// readonly
// ?
// private name() { 
// }
//private tipo: string;