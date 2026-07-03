const senha = document.getElementById("senha");
const tamanho = document.getElementById("tamanho");
const gerar = document.getElementById("gerar");
const copiar = document.getElementById("copiar");
const mensagem = document.getElementById("mensagem");

const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%&*()-_=+[]{}<>?/";

function numeroSeguro(max){
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return array[0] % max;
}

function gerarSenha(){

    let caracteres = "";

    if(document.getElementById("maiusculas").checked)
        caracteres += maiusculas;

    if(document.getElementById("minusculas").checked)
        caracteres += minusculas;

    if(document.getElementById("numeros").checked)
        caracteres += numeros;

    if(document.getElementById("simbolos").checked)
        caracteres += simbolos;

    if(caracteres.length === 0){
        alert("Selecione pelo menos uma opção.");
        return;
    }

    let resultado = "";

    for(let i=0;i<Number(tamanho.value);i++){
        resultado += caracteres[numeroSeguro(caracteres.length)];
    }

    senha.value = resultado;
}

gerar.addEventListener("click", gerarSenha);

copiar.addEventListener("click", async ()=>{

    if(senha.value==="") return;

    await navigator.clipboard.writeText(senha.value);

    mensagem.textContent="Senha copiada!";

    setTimeout(()=>{
        mensagem.textContent="";
    },2000);

});

gerarSenha();