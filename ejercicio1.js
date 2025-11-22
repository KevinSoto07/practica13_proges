import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function generarPascal(n){
    let triangulo = [];

    for (let i = 0; i < n; i++){
        triangulo[i] = [];
        for (let j = 0; j <= i; j++){
            if (j === 0 || j === i){
                triangulo[i][j] = 1;
            } else{
                triangulo[i][j] = triangulo[i - 1][j - 1] + triangulo[i - 1][j];
            }
        }
    }

    return triangulo;
}

rl.question("Ingresa el nivel del triángulo de Pascal: ", function(n){
    let resultado = generarPascal(parseInt(n));
    console.log("Triángulo de Pascal:");
    for (let fila of resultado){
        console.log(fila);
    }
    rl.close();
})
