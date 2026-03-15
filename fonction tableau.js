// TROUVER LE MAX D'UN TABLEAU
function trouverMax(tableau) {
  var max = tableau[0];

  for (var i = 1; i < tableau.length; i++) {
    if (tableau[i] > max) {
      max = tableau[i];
    }
  }
  return max;
}
console.log(trouverMax([ 6 , 8, 90 , 12 , 0]))

// trouver le minimum dans le tableau

function trouverMIN(tableau) {
      var min = tableau [0];

      for ( var i = 1; i < tableau.length; i++ ) {
      if (tableau [i] < min) {
        min = tableau[i];
      }
    }
    return min;
}
console.log(trouverMIN([ 6 , 8, 90 , 12 , 0]))

// SOMME DES ELEMENTS D'UN TABLEAU 

function sommeTableau(tableau) {
  var somme = 0;

  for (var i = 0; i < tableau.length; i++) {
    somme = somme + tableau[i];
  }

  return somme;
}
console.log(sommeTableau([ 6 , 8, 90 , 12 , 0]))

// FILTRER LES ELEMENTS D'UN TABLEAU

function filtrerTableau(tableau) {
  var resultat = [];

  for (var  i = 0; i < tableau.length; i++) {
    if (tableau[i] > 8) {
      resultat.push(tableau[i]);
    }
  }

  return resultat;
}
console.log(filtrerTableau([ 6 , 8, 90 , 12 , 0]));
