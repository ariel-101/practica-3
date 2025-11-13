// BLOQUE 1: Ejercicios con Objetos Individuale
console.log("BLOQUE 1: Ejercicios con Objetos Individuale");
console.log("1. -----Serie de Fibonacci de un objeto número------");

function generarFibonacci(objeto) {
	const n = objeto.numero;

	// Validación del número
	if (!Number.isInteger(n) || n <= 0) {
		return "Error: El número debe ser un entero positivo";
	}

	let a = 0;
	let b = 1;
	let resultado = "Serie de Fibonacci (" + n + " términos): ";

	if (n === 1) {
		resultado += a;
		return resultado;
	}

	// n >= 2
	resultado += a + ", " + b;

	for (let i = 3; i <= n; i++) {
		const c = a + b;
		resultado += ", " + c;
		a = b;
		b = c;
	}

	return resultado;
}

// Ejemplo de uso
const objeto = { numero: 8 };
console.log(generarFibonacci(objeto));

debugger;
generarFibonacci(objeto);

// ejercicio 2
console.log("2. ---- Divisores de un número (objeto) -----");

function divisores(objeto) {
	const n = objeto.numero;

	// Validación básica
	if (!Number.isInteger(n) || n <= 0) {
		return "Error: El número debe ser un entero positivo";
	}

	let resultado = "Divisores de " + n + ": ";
	let primero = true;

	for (let i = 1; i <= n; i++) {
		if (n % i === 0) {
			if (!primero) {
				resultado += ", ";
			}
			resultado += i;
			primero = false;
		}
	}

	return resultado;
}

// Ejemplo de uso
const objeto2 = { numero: 12 };
console.log(divisores(objeto2));

debugger;
divisores(objeto2);

// ejejrcicio 3
console.log("3. ---- Suma de los divisores de un número -----");

function sumaDivisores(objeto) {
    const n = objeto.numero;

    if (!Number.isInteger(n) || n <= 0) {
        return "Error: El número debe ser un entero positivo";
    }

    let suma = 0;
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            suma += i;
        }
    }

    return "Suma de divisores: " + suma;
}
// Ejemplo de uso

console.log(divisores(objeto2));
console.log(sumaDivisores({ numero: 12 }));
debugger;
sumaDivisores({ numero: 12 });

//ejercicio 4
console.log("4. ---- Verificar si el número de un objeto es perfecto ----");
function esPerfecto(objeto) {
    const n = objeto.numero;

    if (!Number.isInteger(n) || n <= 0) {
        return "Error: El número debe ser un entero positivo";
    }

    let suma = 0;
    // solo necesitamos comprobar hasta n/2
    for (let i = 1; i <= n / 2; i++) {
        if (n % i === 0) {
            suma += i;
        }
    }

    if (suma === n) {
        return "El número " + n + " es perfecto.";
    }

    return "El número " + n + " no es perfecto.";
}

// Ejemplo de uso
console.log(esPerfecto({ numero: 6 }));
debugger;
esPerfecto({ numero: 6 });

// ejercicio 5
console.log("5. ---- Verificar si el número es primo ----");
function esPrimo(objeto) {
    const n = objeto.numero;

    if (!Number.isInteger(n) || n <= 1) {
        return "Error: El número debe ser un entero mayor que 1";
    }

    for (let i = 2; i <= n - 1; i++) {
        if (n % i === 0) {
            return "El número " + n + " no es primo.";
        }
    }

    return "El número " + n + " es primo.";
}

// Ejemplo de uso
console.log(esPrimo({ numero: 11 }));
debugger;
esPrimo({ numero: 11 });

// ejercicio 6
console.log("6. ---- Invertir los dígitos de un número -----");
function invertirNumero(objeto) {
    const n0 = objeto.numero;
    if (!Number.isInteger(n0)) return "Error: El número debe ser un entero";

    let negativo = false;
    let num = n0;
    
    if (num < 0) {
        negativo = true;
        num = -num;
    }

    let invertido = 0;
    for (; num > 0; num = num / 10) {
        invertido = invertido * 10 + (num % 10);
    }

    if (negativo) {
        invertido = -invertido;
    }

    return "Número invertido: " + invertido;
}
// Ejemplo sencillo
console.log(invertirNumero({ numero: 1234 }));
debugger;
invertirNumero({ numero: 1234 });

// ejercicio 7
console.log("7. ---- Contar dígitos de un número -----");
function contarDigitos(objeto) {
    const n0 = objeto.numero;
    if (!Number.isInteger(n0)) return "Error: El número debe ser un entero";

    let num = n0;
    if (num < 0) {
        num = -num;
    }

    let contador = 0;
    for (; num > 0; num = num / 10) {
        contador = contador + 1;
    }

    return "El número " + n0 + " tiene " + contador + " dígitos.";
}

// Ejemplo sencillo
console.log(contarDigitos({ numero: 9182 }));
debugger;
contarDigitos({ numero: 9182 });

// ejercicio 8
console.log("8. ---- Factorial de un número -----");
function factorial(objeto) {
    const n = objeto.numero;
    if (!Number.isInteger(n) || n < 0) return "Error: El número debe ser un entero no negativo";

    let fact = 1;
    for (let i = 1; i <= n; i++) {
        fact = fact * i;
    }

    return "Factorial de " + n + " = " + fact;
}

// Ejemplo sencillo
console.log(factorial({ numero: 5 }));
debugger;
factorial({ numero: 5 });

// ejercicio 9
console.log("9. ---- Sumas sucesivas -----");
function sumasSucesivas(objeto) {
    const numero = objeto.numero;
    const veces = objeto.veces;
    if (!Number.isInteger(numero) || !Number.isInteger(veces) || veces < 0) return "Error: Los valores deben ser enteros válidos";

    let resultado = 0;
    for (let i = 1; i <= veces; i++) {
        resultado = resultado + numero;
    }

    return "Resultado: " + resultado;
}

// Ejemplo sencillo
console.log(sumasSucesivas({ numero: 3, veces: 4 }));
debugger;
sumasSucesivas({ numero: 3, veces: 4 });

// ejercicio 10
console.log("10. ---- Restas sucesivas -----");
function restaSucesiva(objeto) {
    const numero = objeto.numero;
    const numero2 = objeto.numero2;
    if (!Number.isInteger(numero) || !Number.isInteger(numero2) || numero2 === 0) return "Error: Los valores deben ser enteros válidos y numero2 no puede ser 0";

    let resultado = numero;
    for (; resultado > 0; resultado = resultado - numero2) {
        // Continuar restando hasta llegar a 0 o menos
    }

    return "Resultado final: " + resultado;
}

// Ejemplo sencillo
console.log(restaSucesiva({ numero: 15, numero2: 4 }));
debugger;
restaSucesiva({ numero: 15, numero2: 4 });

// BLOQUE 2: Colección de Objetos (Listas de Números)
console.log("BLOQUE 2: Colección de Objetos (Listas de Números)");

// ejercicio 1
console.log("1. ---- Serie de Fibonacci para varios objetos -----");
function fibonacciVarios(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let resultado = generarFibonacci(numeros[i]);
        console.log(numeros[i].numero + " → " + resultado.split(": ")[1]);
    }
}

// Ejemplo
const numerosBloque2 = [{ numero: 5 }, { numero: 8 }, { numero: 10 }];
debugger;
fibonacciVarios(numerosBloque2);

// ejercicio 2
console.log("2. ---- Divisores de varios objetos -----");
function divisoresVarios(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let resultado = divisores(numeros[i]);
        console.log(numeros[i].numero + " → " + resultado.split(": ")[1]);
    }
}

// Ejemplo
const numerosBloque2b = [{ numero: 6 }, { numero: 10 }, { numero: 15 }];
debugger;
divisoresVarios(numerosBloque2b);

// ejercicio 3
console.log("3. ---- Suma de divisores de varios objetos -----");
function sumaDivisoresVarios(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        const obj = numeros[i];
        const n = obj.numero;
        if (!Number.isInteger(n) || n <= 0) {
            console.log(n + " → Error");
            continue;
        }

        let suma = 0;
        for (let j = 1; j <= n; j++) {
            if (n % j === 0) {
                suma += j;
            }
        }

        console.log(n + " → " + suma);
    }
}

// Ejemplo
const numerosBloque2c = [{ numero: 6 }, { numero: 12 }, { numero: 28 }];
debugger;
sumaDivisoresVarios(numerosBloque2c);

// ejercicio 4
console.log("4. ---- Detectar números perfectos -----");
function perfectosVarios(numeros) {
    let salida = "Números perfectos: ";
    let primero = true;

    for (let i = 0; i < numeros.length; i++) {
        const n = numeros[i].numero;
        if (!Number.isInteger(n) || n <= 0) continue;

        let suma = 0;
        for (let j = 1; j <= n / 2; j++) {
            if (n % j === 0) suma += j;
        }

        if (suma === n) {
            if (!primero) salida += ", ";
            salida += n;
            primero = false;
        }
    }

    console.log(salida);
}

// Ejemplo
const numerosBloque2d = [{ numero: 6 }, { numero: 10 }, { numero: 28 }, { numero: 30 }];
debugger;
perfectosVarios(numerosBloque2d);

// ejercicio 5
console.log("5. ---- Números primos en una lista de objetos -----");
function primosVarios(numeros) {
    let salida = "Primos: ";
    let primero = true;

    for (let i = 0; i < numeros.length; i++) {
        const n = numeros[i].numero;
        if (!Number.isInteger(n) || n <= 1) continue;

        let esPrimoFlag = true;
        for (let j = 2; j <= n - 1; j++) {
            if (n % j === 0) {
                esPrimoFlag = false;
                break;
            }
        }

        if (esPrimoFlag) {
            if (!primero) salida += ", ";
            salida += n;
            primero = false;
        }
    }

    console.log(salida);
}

// Ejemplo de uso
const numerosBloque2e = [{ numero: 5 }, { numero: 6 }, { numero: 7 }, { numero: 8 }, { numero: 11 }];
debugger;
primosVarios(numerosBloque2e);

// ejercicio 6
console.log("6. ---- Invertir los números de varios objetos -----");
function invertirVarios(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        const n = numeros[i].numero;
        const inv = invertirNumero(n);
        console.log(n + " → " + inv);
    }
}

// Ejemplo
const numerosBloque2f = [{ numero: 123 }, { numero: 456 }, { numero: 780 }];
debugger;
invertirVarios(numerosBloque2f);

// ejercicio 7
console.log("7. ---- Contar dígitos de varios objetos -----");
function contarDigitosVarios(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        const n0 = numeros[i].numero;
        if (!Number.isInteger(n0)) {
            console.log(n0 + " → Error");
            continue;
        }

        let num = n0;
        if (num < 0) num = -num;

        // caso especial 0
        if (num === 0) {
            console.log("0 → 1 dígito");
            continue;
        }

        let contador = 0;
        for (; num > 0; num = num / 10) {
            contador = contador + 1;
        }

        console.log(n0 + " → " + contador + " dígitos");
    }
}

// Ejemplo
const numerosBloque2g = [{ numero: 45 }, { numero: 678 }, { numero: 12345 }];
debugger;
contarDigitosVarios(numerosBloque2g);

// ejercicio 8
console.log("8. ---- Factorial de varios objetos -----");
function factorialVarios(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        const n = numeros[i].numero;
        if (!Number.isInteger(n) || n < 0) {
            console.log(n + "! = Error");
            continue;
        }

        let fact = 1;
        for (let j = 1; j <= n; j++) {
            fact = fact * j;
        }

        console.log(n + "! = " + fact);
    }
}

// Ejemplo
const numerosBloque2h = [{ numero: 3 }, { numero: 4 }, { numero: 5 }];
debugger;
factorialVarios(numerosBloque2h);

// ejercicio 9
console.log("9. ---- Sumas sucesivas en varios objetos -----");
function sumasSucesivasVarios(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        const obj = numeros[i];
        const numero = obj.numero;
        const veces = obj.veces;

        if (!Number.isInteger(numero) || !Number.isInteger(veces) || veces < 0) {
            console.log((numero === undefined ? "undefined" : numero) + " x " + veces + " = Error");
            continue;
        }

        let resultado = 0;
        for (let j = 1; j <= veces; j++) {
            resultado = resultado + numero;
        }

        console.log(numero + " x " + veces + " = " + resultado);
    }
}

// Ejemplo
const numerosBloque2i = [
    { numero: 2, veces: 4 },
    { numero: 3, veces: 4 },
    { numero: 4, veces: 4 }
];
debugger;
sumasSucesivasVarios(numerosBloque2i);

// ejercicio 10
console.log("10. ---- Restas sucesivas en varios objetos -----");
function restasSucesivasVarios(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        const obj = numeros[i];
        let resultado = obj.numero;
        const numero2 = obj.numero2;

        if (!Number.isInteger(resultado) || !Number.isInteger(numero2) || numero2 <= 0) {
            console.log((resultado === undefined ? "undefined" : resultado) + " → Error");
            continue;
        }

        while (resultado >= numero2) {
            resultado = resultado - numero2;
        }

        console.log(obj.numero + " → " + resultado);
    }
}

// Ejemplo
const numerosBloque2j = [
    { numero: 15, numero2: 4 },
    { numero: 22, numero2: 4 },
    { numero: 30, numero2: 4 }
];
debugger;
restasSucesivasVarios(numerosBloque2j);