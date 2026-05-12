function convertToRoman(num) {
  	let toRoman = '';

    const numerosRomanos = [1000, 500, 100, 50, 10, 5, 1];
    const simbolos =       ['M',  'D', 'C', 'L', 'X', 'V', 'I'];

    // Subtractive forms: 900, 400, 90, 40, 9, 4
    const subtractivos = {
        900: 'CM', 400: 'CD',
        90: 'XC',  40: 'XL',
        9: 'IX',   4: 'IV'
    };

    // Descomponer número: 3749 -> [3000, 700, 40, 9]
    const descompuesto = [];
    let pos = 1;
    while (num > 0) {
        const digito = num % 10;
        if (digito > 0) {
            descompuesto.unshift(digito * pos);
        }
        num = Math.floor(num / 10);
        pos *= 10;
    }

    for (let i = 0; i < descompuesto.length; i++) {
        let valor = descompuesto[i];
        const primerDigito = parseInt(valor.toString()[0]);

        if (primerDigito === 4 || primerDigito === 9) {
            // Forma subtractiva — buscar directamente en la tabla
            toRoman += subtractivos[valor];
        } else {
            // Restar el mayor símbolo posible hasta agotar el valor
            while (valor > 0) {
                for (let j = 0; j < numerosRomanos.length; j++) {
                    if (valor >= numerosRomanos[j]) {
                        toRoman += simbolos[j];
                        valor -= numerosRomanos[j];
                        break;
                    }
                }
            }
        }
    }

    return toRoman;
  //your code here

}
// You can test your code by running the above function and printing it to console by pressing the run button at the top. To run it with input 36, uncomment the following line

console.log(convertToRoman(36));




// do not edit below this line
module.exports = convertToRoman
