/*------------------------ Código da página Home ------------------------*/
let buttonAmostra = document.querySelector("#buttonAmostra");
let amostraDesordenada = document.querySelector("#amostraDesordenada");
let amostraOrdenada = document.querySelector("#amostraOrdenada");
let amostraDeClasses = document.querySelector("#amostraClasses");


buttonAmostra.addEventListener("click", function () {
  let tipoDado = document.querySelector("#tipoDado").value;

  if (amostraDesordenada.checked) {
    window.open("../1-paginaDesordenadas/page1.html", "_self");
  } else if (amostraOrdenada.checked) {
    window.open("../2-paginaOrdenadas/page2.html", "_self");
  } else if (amostraDeClasses.checked) {
    window.open("../3-paginaClasses/page3.html", "_self");
  }
});
