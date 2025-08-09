// =>
// ><
// ``

// 1. Crear una función que reciba por parámetro un número e indicar en la consola si el número es par o impar
const funcionParImpar = (numero) => {
    (numero % 2) == 0 ? console.log("Número par") : console.log("Número impar")
}
funcionParImpar(21)

// 2. Crear una función que reciba dos números por parámetro e indique en consola que número es mayor, y si ninguno lo es, indicar que son iguales
const mayorMenorIgual = (numero1,numero2) => {
    if (numero1 > numero2){
        console.log(`${numero1} es mayor`)
    }else if (numero1 < numero2){
        console.log(`${numero1} es menor`)
    }else{
        console.log("Ambos números son iguales")
    }
}
mayorMenorIgual(2,5)

// 3. Crear una función que reciba un número por parámetro e indique en consola si el número es múltiplo de 5
const multiploCinco = (numero) => {
    (numero % 5) == 0 ? console.log(`El número ${numero} es múltiplo de 5`) : console.log(`El número ${numero} no es múltiplo de 5`)
}

multiploCinco(14)

// 4. Crear una función que reciba un número por parámetro e imprima por consola todos los número partiendo desde el 0 hasta llegar a ese número
const secuencia = (numero) => {
    for (let i = 0; i <= numero; i++){
        console.log(i)
    }
}

secuencia(10)

// 5. Crear una función que reciba una palabra y un número por parámetro e imprima por consola esa palabra la cantidad correspondiente al número 
// indicado

const imprimirPalabra = (palabra, numero) => {
    for (let i = 0; i < numero; i++){
        console.log(palabra)
    }
}

imprimirPalabra("hola",5)

// 6. Crear una función que reciba un array por parámetro e imprima por consola todos los valores de ese array
const imprimirArray = (array) => {
    for (let i = 0; i < array.length; i++){
        console.log(array[i])
    }
}

imprimirArray([1,2,3])

// 7. Crear una función que reciba un array con 10 números e imprima por consola todos los valores de ese array, menos el que se encuentre
// en la 5ta posicion del mismo

const imprimirArrayMenosCinco = (array) => {
    for (let i = 0; i < array.length; i++){
        if (i != 4){
            console.log(array[i])
        }
    }
}

imprimirArrayMenosCinco([1,2,3,4,5,6,7,8,9,10])

// 8. Crea una función que reciba un array de números y un número por parámetro e imprima por consola cada número del array multiplicado 
// por el número pasado por parámetro

const imprimirArrayMultiplicado = (array, numero) => {
    for (let i = 0; i < array.length; i++){
        console.log(array[i] * numero)
    }
}

imprimirArrayMultiplicado([1,2,3,4,5], 2)