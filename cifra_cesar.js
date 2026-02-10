/* Cifra de Cesar
A B C D E F G H I J  K   L  M
0 1 2 3 4 5 6 7 8 9 1 0 11 12

 N  O  P  Q  R  S  T  U  V  W  X  Y  Z
13 14 15 16 17 18 19 20 21 22 23 24 25
*/


let string = "GOIABA";
let descolamento = 7;

//Recebe os parâmetros, percorre a lista e mostra a string codificada.
function codificar(string,descolamento){
    let amazenaLetra = [];
    for(let indice = 0; indice < string.length; indice++){
        let pegaCaractere = ((string.charCodeAt(indice) - 65 + descolamento) % 26 + 65)
            amazenaLetra.push(String.fromCharCode(pegaCaractere));
    }
    return amazenaLetra.join("");
}

console.log(codificar(string,descolamento));


//Recebe os parâmetros, percorre a lista e mostra a string decodificada.
function decodificar(string,descolamento){
    let amazenaLetra= [];
    for(let indice = 0; indice < string.length; indice++){
        let pegaCaractere = ((string.charCodeAt(indice) - 65 - descolamento ) % 26 + 65)
            amazenaLetra.push(String.fromCharCode(pegaCaractere));
    }
    return amazenaLetra.join("");
}

console.log(decodificar(codificar(string,descolamento),descolamento));
