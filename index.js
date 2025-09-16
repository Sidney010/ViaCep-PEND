'use strict'

async function pesquisarCep (cep){
    const url = `https://viacep.com.br/ws/${cep}/json/`
    const response = await fetch(url)
    const data = await response.json()
    return data
}
async function preeencherCampos({target}) {
    const infoCep = await pesquisarCep(target.value)
    console.log(infoCep)
    document.getElementById('endereco').value = infoCep.logradouro
    document.getElementById('bairro').value = infoCep.bairro
    document.getElementById('cidade').value = infoCep.localidade
    document.getElementById('estado').value = infoCep.estado
}
//Registra quando ele mudar de campos
document.getElementById('cep').addEventListener('focusout', preeencherCampos)
