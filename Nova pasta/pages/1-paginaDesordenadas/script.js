let buttonAddAmostra = document.querySelector("#buttonAddAmostra");
let buttonVerCalculos = document.querySelector("#buttonVerCalculos");
const tabelaAmostra = document.querySelector("#filhoTabelaAmostra");
let ids = 0;
let unidades = 0;
let listaDeAmostras = [];

function salvarAmostra(amostra){
  let ultimoID = parseFloat(localStorage.getItem('ultimoID')) || 0;
  let novoId = ultimoID + 1;

  localStorage.setItem(`${novoId}`, amostra);
  localStorage.setItem('ultimoId', novoId);
}

buttonAddAmostra.addEventListener("click", function () {
  let amostra = document.querySelector('#amostraAdd').value;
  let linhaTabela = document.createElement("tr");
  let unidadeTabela = document.createElement("td");
  let div = document.createElement("div");

  if(ids === 0){
    salvarAmostra(amostra);

    div.textContent = `${amostra}`;
    unidadeTabela.appendChild(div);
    linhaTabela.id = `${ids+1}`
    linhaTabela.appendChild(unidadeTabela);
    tabelaAmostra.appendChild(linhaTabela);
  
    ids++;
    unidades++;

    listaDeAmostras.push(amostra);
    
  } else if (unidades == 5){
    ids++;

    salvarAmostra(amostra);
    div.textContent = `${amostra}`;
    unidadeTabela.appendChild(div);
    linhaTabela.id = (`${ids}`);
    linhaTabela.appendChild(unidadeTabela);
    tabelaAmostra.appendChild(linhaTabela);
    listaDeAmostras.push(amostra); 

    unidades = 1;

  } else {
    let linhaAtual = document.getElementById(`${ids}`);

    salvarAmostra(amostra);
    div.textContent = `${amostra}`;
    unidadeTabela.appendChild(div);
    linhaAtual.appendChild(unidadeTabela);

    unidades++;
    parseFloat(listaDeAmostras.push(amostra)); 
  };
  
})

buttonVerCalculos.addEventListener('click', function () {
  alert("DEu bom")
});




