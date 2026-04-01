const produtos = [ "apex pro tkl7", "BenjyFysh", "Cloud 3", "Quad Cast 3", "Escrivaninha 120x60", "Manguito pro", "Cadeira Ergonomica", "GPro Superlight", "Monitor Banqz", "WebCam Logitech"]
const preco = [ 1900, 500, 800, 800, 350, 299, 799, 859, 5999, 389]


function contador1(){

    var contador = 0 

    while(contador < 10){
    console.log(produtos[contador] + ( " = ") + preco[contador])
    contador++
   }
}


function contador2(){

    var contador = 0 

    while(contador < 11){
        console.log(produtos[contador] + ( " = ") + preco[contador])
        contador++
    
    }
}

function adicionaritem(nome, valor){
     
    //coloque seu item aqui:
    produtos.push(nome)
    preco.push(valor)

}

function removeritem([]){
    
    //coloque a posição do item que quer ser removido aqui:
    produtos.splice()

}


console.log("Aqui está o estoque: ")
contador1();

adicionaritem("WebCam Logitech", 300);

console.log("------------------------------------------------------------------------------------------")
console.log("Um item foi adicionado.")
contador2();

console.log("------------------------------------------------------------------------------------------")
removeritem([11, 11])
console.log("Um item foi removido.")
contador1();