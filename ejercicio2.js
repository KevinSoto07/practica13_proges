import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function contarVocales(texto){
    let contar = 0;
    let vocales = "aeiou";

    texto = texto.toLowerCase();

    for (let i = 0; i < texto.length; i++){
        if (vocales.includes(texto[i])){
            contar++;
        }
    }

    return contar;
}

rl.question("Escribe una cadena de texto: ", function(cadena){
    let total = contarVocales(cadena);
    console.log("La cantidad de vocales es:", total);
    rl.close();
});
