class Cardnews extends HTMLElement {
    constructor() {
        super();

        const shadow = this.attachShadow({mode: "open"});
        shadow.appendChild(this.build());//Pendurando Tudo do Build
        shadow.appendChild(this.styles());//Pendurando Tudo do Styles
    };

    //Contruir os Elementos
    build() {
        //div.card
        const componentRoot = document.createElement("div");//Criando uma div.card
        componentRoot.setAttribute("class" , "card");//Setando a class card
        

        //Card Left///////////////////////
        const cardLeft = document.createElement("div");//Criando uma div.card-leftt
        cardLeft.setAttribute("class" , "card-left");//Setando a class card-left
        const autor = document.createElement("span")//Criando um span 
        autor.textContent = "By " + (this.getAttribute("autor") || "Anonymous");//Criando o Atributo autor
        const linkTitle = document.createElement("a");//Criando um span 
        linkTitle.textContent = this.getAttribute("title");//Criando o Atributo Titulo
        linkTitle.href = "#";//Adicionando Atributo href com URL
        const newsContent = document.createElement("p");//Criando um span
        newsContent.textContent = this.getAttribute("content");//Criando o Atributo Content
        //Pendurando os Componentes
        cardLeft.appendChild(autor);
        cardLeft.appendChild(linkTitle);
        cardLeft.appendChild(newsContent);
        ///////////////////////////////////



        //Card Right///////////////////////
        const cardRight = document.createElement("div");//Criando uma div.card-right
        cardRight.setAttribute("class" , "card-right");//Setando a class card-right
        const newsImage = document.createElement("img");//Criando uma tag img
        newsImage.src = this.getAttribute("photo") || "./assets/foto-default.jpg";//Setando o atributo src na img
        newsImage.alt = "Darte Vaider";//Setando o atributo alt na text
        //Pendurando os Componentes
        cardRight.appendChild(newsImage);
        ///////////////////////////////////



        //Pendurando os Componentes
        componentRoot.appendChild(cardLeft);
        componentRoot.appendChild(cardRight);

        //fecha
        return componentRoot;
    };




    //Estilizar os Elementos
    styles() {
        const style = document.createElement("style");
        style.textContent = `
        .card {
            width: 80%;
            max-width: 1200px;
            box-shadow: 5px 10px 5px rgba(0, 0, 0, 0.2);
            display: flex;
            flex-direction: row;
            justify-content: space-between;
        } 
    
        .card-left {
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding-left: 10px;
        }
        
        .card-left span {
            font-weight: 400;
            opacity: 0.5;
        }
        
        .card-left a {
            margin-top: 15px;
            font-size: 25px;
            font-weight: 600;
            text-decoration: none;
            color: #000;
        }
    
        .card-left p {
            opacity: 0.5;
        }
        `;

        return style;
    };
};

customElements.define("card-news", Cardnews)