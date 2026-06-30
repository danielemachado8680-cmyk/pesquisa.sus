// ===============================
// Rolagem suave do menu
// ===============================

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        destino.scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ===============================
// Botão Voltar ao Topo
// ===============================

const botaoTopo = document.getElementById("topo");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        botaoTopo.style.display = "block";

    }else{

        botaoTopo.style.display = "none";

    }

});

botaoTopo.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// Esconde o botão ao abrir o site

botaoTopo.style.display = "none";

// ===============================
// Animação dos Cards
// ===============================

const cards = document.querySelectorAll(".card");

const observador = new IntersectionObserver((entradas)=>{

    entradas.forEach((entrada)=>{

        if(entrada.isIntersecting){

            entrada.target.classList.add("mostrar");

        }

    });

},{

    threshold:0.2

});

cards.forEach((card)=>{

    observador.observe(card);

});

// ===============================
// Destacar menu conforme a seção
// ===============================

const secoes = document.querySelectorAll("section");

window.addEventListener("scroll", ()=>{

    let atual = "";

    secoes.forEach(secao=>{

        const topo = secao.offsetTop - 150;

        const altura = secao.clientHeight;

        if(pageYOffset >= topo){

            atual = secao.getAttribute("id");

        }

    });

    links.forEach(link=>{

        link.classList.remove("ativo");

        if(link.getAttribute("href") === "#" + atual){

            link.classList.add("ativo");

        }

    });

});

// ===============================
// Efeito no Header
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        header.style.background="#075985";
        header.style.padding="15px 50px";

    }else{

        header.style.background="#0b6fa4";
        header.style.padding="20px 50px";

    }

});

// ===============================
// Animação do Banner
// ===============================

const titulo = document.querySelector(".banner h1");

let escala = 1;

setInterval(()=>{

    escala = escala === 1 ? 1.03 : 1;

    titulo.style.transform = `scale(${escala})`;

    titulo.style.transition = "0.8s";

},1200);

// ===============================
// Mensagem de boas-vindas
// ===============================

window.onload = function(){

    console.log("Site carregado com sucesso!");

};
