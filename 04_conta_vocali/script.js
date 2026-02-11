/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';


// Dichiara la funzione qui.
function contaVocaliInTesto(testo) {
    let numeroVocali = 0;
    let i= 0
    while (i < testo.length) {
        const carattereCorrente = testo[i];
        if (carattereCorrente === 'a' ||
            carattereCorrente === 'e' ||
            carattereCorrente === 'i' ||
            carattereCorrente === 'o' ||
            carattereCorrente === 'u') {
            numeroVocali++;
        }
        i++;
    }

    return numeroVocali;
}

// Invoca la funzione qui e stampa il risultato in console
console.log(contaVocaliInTesto(word));


//Risultato atteso se si passa 'javascript': 3 (a, a, i)