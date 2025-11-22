import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function encontrarMayor(arr){
    let mayor = arr[0];

    for (let i = 1; i < arr.length; i++){
        if (arr[i] > mayor){
            mayor = arr[i];
        }
    }
    return mayor;
}

rl.question("Ingresa números separados por coma: ", function(entrada){
    let partes = entrada.split(",");
    let numeros = [];

    for (let i = 0; i < partes.length; i++){
        numeros.push(parseFloat(partes[i]));
    }

    let maximo = encontrarMayor(numeros);

    console.log("El número mayor es:", maximo);

    rl.close();
});
