/*
Cria um novo array, a partir do array percorrido(array Original)
 - Cria um novo array Apenas com os elementos Filtrados
 - Aceita 3 parãmetros
 - Item do array - index, array completo

*/
/*
const list = [20, 3, 234, 12, 17, 541, 6, 87, 275, 100]
const newList = list.filter(number => {
    if (number < 100 && number % 3 === 0){

    
        return true
    }else{
        return false
    }

})
console.log(newList)
*/
function falarTexto() {
    const texto = document.getElementById('textInput').value;
    if (texto.trim() !== "") {
        const utterance = new SpeechSynthesisUtterance(texto);
        speechSynthesis.speak(utterance);
    } else {
        alert("Por favor, insira um texto para falar!");
    }
}