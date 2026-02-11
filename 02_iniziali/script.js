/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];


// Dichiara la funzione qui.
function estraiInizialiDaNomi(arrayNomi) {

    // Invoca la funzione qui e stampa il risultato in console

    /* array vuoto per le iniziali */
    const iniziali = [];

    /* Inizio il ciclo */
    let i = 0;
    while (i < arrayNomi.length) {

        /* Prendo la PRIMA lettera di ogni nome (indice 0) */
        const iniziale = arrayNomi[i][0];

        /* aggiungo le iniziale nell'arrey */
        iniziali.push(iniziale);
        i++;
    }
    /* fine ciclo */
    return iniziali;
}
/* risultato */
console.log(estraiInizialiDaNomi(names));
//Risultato atteso: ["A", "L", "M", "A", "G", "A"]