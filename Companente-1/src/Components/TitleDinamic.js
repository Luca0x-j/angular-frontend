class TitleDinamic extends HTMLElement {
    constructor(){
        super();

        const shadow = this.attachShadow({mode: "open"});

        //Base do component: <h1> Lucas </h1>
        const componentRoot = document.createElement("h1");
        
        //Estilizando Propriedade
        componentRoot.textContent = this.getAttribute("titulo");

        //Estilizar o component
        const style = document.createElement("style");
        style.textContent = `
          h1 {
            color: red;
          }
        `;


        //Enviar para a Shadow
        shadow.appendChild(componentRoot);
        shadow.appendChild(style);
    };
};

customElements.define("title-dinamic", TitleDinamic);