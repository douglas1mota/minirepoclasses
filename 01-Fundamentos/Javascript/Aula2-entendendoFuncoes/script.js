
var area = document.getElementById('area')

function entrar() {
    var nome = prompt("informe seu nome")

    if (nome === '' || nome === null) {
        alert("Algo deu errado")
        area.innerHTML = "É obrigatório informar um nome"
    }

    else {

        area.innerHTML = "bem vindo, " + nome + " ";

        let botaoSair = document.createElement("button");
        botaoSair.innerText = "Fazer LogOut";
        area.appendChild(botaoSair);
        botaoSair.onclick = logout;
    }

    function logout(){
        area.innerHTML = "Você saiu. Clique em Acessar para entrar novamente"
    }
}

function media(nota1, nota2){
    var media = (nota1 + nota2) / 2;

    if(media >= 7){
        console.log("aluno aprovado com média " + media)
        
    } else {
        console.log("aluno reprovado com média " + media)
    }
}

function aluno (name, curso){
    console.log ("seja bem vindo, " + name + ", ao curso de " + curso + "!")

}

var valor = 20;

if(valor >= 30){
    console.log("é 30")

}else{
    console.log("Não eh 30")
}


var numero = 80;

numero === 10 ? console.log("numero") : console.log('não numero')