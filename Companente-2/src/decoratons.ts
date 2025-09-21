/**
 * Decorators
 */
/*function ExibirNome (target:any) {
    console.log(target);
}

@ExibirNome
class Funcionario {}

@ExibirNome
class Quincas {}*/


//Class Decorators
/*function apiVersion (version:string, name:string) {
    return (target:any) => {
        Object.assign(target.prototype, { __version: version, __name: name});
    };
};

@apiVersion("1.10", "Lucas")
class Api {};

const api = new Api();
console.log(api.__name);*/



// Atrribute Decorator

function minLength (length:number) {
    return (target:any, key:string) => {
        let _value = target[key];

        const getter = () => "[Arise]\n" + _value;
        const setter = (value:string) => {
            if (value.length < length) {
                throw new Error(`Tamanho Menor do Que ${length}`);
            } else {
                _value = value;
            }
        };

        Object.defineProperty(target, key, {
            get: getter,
            set: setter,
        });
    };
};

class Api {
    @minLength(10)
    name: string;

    constructor (name:string) {
        this.name = name;
    };
};

const valueApi = new Api("luccadev011.gmail.com");
console.log(valueApi.name);