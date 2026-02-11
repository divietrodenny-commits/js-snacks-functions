/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito. 
Il saluto deve essere :
buongiorno se è mattina (fino alle 13), 
buon pomeriggio se è pomeriggio (fino alle 17) 
e buonasera se è sera (oltre le 17)
*/

const name = 'Mario';


// Dichiara la funzione qui.
function generaSalutoOrario(name) {
    const oraCorrente = new Date().getHours();
    let salutoBase = "";
    if (oraCorrente < 13) {
        salutoBase = "Buongiorno";
    } else if (oraCorrente < 17) {
        salutoBase = "Buon pomeriggio";
    } else {
        salutoBase = "Buonasera";
    }
    return salutoBase + " " + name + ".";
}
// Invoca la funzione qui e stampa il risultato in console
console.log(generaSalutoOrario(name));


//Risultato atteso se si passa 'Mario' alle 18: // Buonasera Mario.