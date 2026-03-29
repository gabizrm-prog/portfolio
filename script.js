// TEXTO DIGITANDO
const texto = "Desenvolvimento • Automação • Tecnologia";
let i = 0;

function digitar() {
    if (i < texto.length) {
        document.getElementById("texto").innerHTML += texto.charAt(i);
        i++;
        setTimeout(digitar, 50);
    }
}

digitar();

// SCROLL REVEAL
ScrollReveal().reveal('section', {
    duration: 1000,
    origin: 'bottom',
    distance: '50px'
});