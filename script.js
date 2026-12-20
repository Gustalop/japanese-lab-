const cartaoA = document.getElementById("cartao-a");

const informacaoA = document.getElementById("informacao-a");

cartaoA.addEventListener("click", function() {

    cartaoA.classList.toggle("selecionado");

    informacaoA.classList.toggle("oculto");

    console.log(informacaoA.className);

});

const cartaoB = document.getElementById("cartao-b");

const informacaoB = document.getElementById("informacao-b");

cartaoB.addEventListener("click", function() {

    cartaoB.classList.toggle("selecionado");

    informacaoB.classList.toggle("oculto");

    console.log(informacaoB.className);

});

const cartaoC = document.getElementById("cartao-c");

const informacaoC = document.getElementById("informacao-c");

cartaoC.addEventListener("click", function() {

    cartaoC.classList.toggle("selecionado");

    informacaoC.classList.toggle("oculto");

    console.log(informacaoC.className);

});
