// INVERSION DE CHAINE DE CARACTERE
function inverserChaine(texte) {
  return texte.split("").reverse().join("");
}
console.log(inverserChaine("bonjour ,je suis à gomycode"));

// COMPTER LE NOMBRE DE CARACTERE

function compterCaracteres(texte) {
  return texte.length;
}
console.log(compterCaracteres("bonjour , je suis à gomycode"));

// METTRE LA PREMIERE LETTRE DE CHAQUE MOT EN MAJUSCULE

function majusculePhrase(phrase) {
  var mots = phrase.split(" ");
  var resultat = [];

  for (var i = 0; i < mots.length; i++) {
    var mot = mots[i];
    var nouveauMot = mot.charAt(0).toUpperCase() + mot.slice(1);
    resultat.push(nouveauMot);
  }

  return resultat.join(" ");
}

console.log(majusculePhrase("bonjour , je suis à gomycode"));