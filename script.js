/**
 * ESERCIZI DI ALGORITMI IN JAVASCRIPT — LIVELLO INTERMEDIO-BASE
 * Focus: funzioni, ciclo `for` singolo, `if/else`, array e stringhe.
 * Nessun ciclo annidato richiesto.
 */

// ============================================================================
// 1. FILTRA E TRASFORMA I NUMERI PARI
// Consegna: Scrivi una funzione `raddoppiaPari(numeri)` che riceva un array di
//           numeri e restituisca un nuovo array contenente SOLO i numeri pari,
//           ma moltiplicati per 2.
//           Se non ci sono numeri pari o l'array è vuoto, restituisci `[]`.
// Divieto:  NON usare `.filter()` o `.map()`. Usa un ciclo `for` e `.push()`.
// ============================================================================

function raddoppiaPari(numeri) {

    const numeriRaddoppiati = []

    for (let i = 0; i < numeri.length; i++) {
        if (i % 2 === 0) {
            let moltiplicato = i * 2
            numeriRaddoppiati.push(moltiplicato)
        }
    }

    return numeriRaddoppiati
}

console.log("--- 1. raddoppiaPari ---");
console.log(raddoppiaPari([1, 2, 3, 4, 5, 6])); // Atteso: [4, 8, 12]
console.log(raddoppiaPari([1, 3, 5]));          // Atteso: []
console.log(raddoppiaPari([]));                 // Atteso: []


// ============================================================================
// 2. CENSURA PAROLE VIETATE
// Consegna: Scrivi una funzione `censuraTesto(frase, parolaVietata)` che
//           restituisca una nuova stringa in cui ogni occorrenza esatta di
//           `parolaVietata` (ignorando maiuscole/minuscole) viene sostituita
//           con `"***"`.
//           Suggerimento: puoi dividere la frase in parole usando `.split(" ")`
//           e ricostruirla alla fine con `.join(" ")`.
// Divieto:  NON usare `.replace()` o `.replaceAll()`.
// ============================================================================

function censuraTesto(frase, parolaVietata) {

    const arrayDiFrasi = frase.split(" ") // Scrivi qui la tua soluzione
    for (let i = 0; i < arrayDiFrasi.length; i++) {
        if (arrayDiFrasi[i] === parolaVietata) {
            arrayDiFrasi[i] = `"***"`
        }

    }
    return arrayDiFrasi.join(" ")
}

console.log("\n--- 2. censuraTesto ---");
console.log(censuraTesto("Oggi il codice fa schifo davvero", "schifo"));
// Atteso: "Oggi il codice fa *** davvero"
console.log(censuraTesto("Bug ovunque, odio i BUG", "bug"));
// Atteso: "*** ovunque, odio i ***"


// ============================================================================
// 3. TROVA LA PAROLA PIÙ LUNGA
// Consegna: Scrivi una funzione `parolaPiuLunga(frase)` che restituisca la
//           parola con più caratteri all'interno di una frase (parole separate
//           da spazi). In caso di parità di lunghezza, restituisci la prima
//           incontrata. Se la frase è vuota, restituisci `""`.
// Divieto:  NON usare `.sort()` o `Math.max()`.
// ============================================================================

function parolaPiuLunga(frase) {

    let piuLunga = ""

    const arrayDiFrasi = frase.split(" ")
    for (let i = 0; i < arrayDiFrasi.length; i++) {
        if (arrayDiFrasi[i].length > piuLunga.length) {
            piuLunga = parole[i]
        }

    }

    return piuLunga

}

console.log("\n--- 3. parolaPiuLunga ---");
console.log(parolaPiuLunga("Imparare JavaScript richiede pratica costante"));
// Atteso: "JavaScript"
console.log(parolaPiuLunga("Uno due tre"));
// Atteso: "Uno"
console.log(parolaPiuLunga(""));
// Atteso: ""