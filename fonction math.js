// CALCUL DU FACTORIEL D'UN NOMBRE

function factorielle(n) {
  var resultat = 1;

  for (var i = 1; i <= n; i++) {
    resultat = resultat * i;
  }

  return resultat;
}
console.log (factorielle(4))

// VERIFICATION SI UN NOMBRE EST PREMIER 

function Premier(n) {
  if (n <= 1) {
    return false;
  }

  for (var i = 2; i < n; i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(Premier(8))

// SUITE  DE FIBONACCI
function fibonacci(n) {
  var suite = [0, 1];

  for (var i = 2; i < n; i++) {
    suite[i] = suite[i - 1] + suite[i - 2];
  }

  return suite;
}
console.log(fibonacci(8))
