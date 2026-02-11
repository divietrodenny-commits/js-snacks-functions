/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];


// Dichiara la funzione qui.
function filtraNomiPerIniziale(arrayNomi, lettera) {

    /* array vyoto per nomi filtrati */
    const nomiFiltrati = [];

    // Invoca la funzione qui e stampa il risultato in console

    /* ciclo while per controllare ogni nome */
    let i = 0;
    while (i < arrayNomi.length) {

        /* controllo se la prima lettera del nome corrisponde */
        if (arrayNomi[i][0] === lettera) {

            /* se corrisponde, lo aggiungo al nuovo array */
            nomiFiltrati.push(arrayNomi[i]);
        }
        i++; // Passo al nome successivo
    }

    return nomiFiltrati;
}
/* stampa in console */
console.log(filtraNomiPerIniziale(names, "A"));
//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]