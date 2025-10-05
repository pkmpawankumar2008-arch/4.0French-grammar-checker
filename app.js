// Simple French grammar checker, demo style like Aleena's
document.getElementById('grammar-form').onsubmit = function(e) {
  e.preventDefault();
  const text = document.getElementById('inputText').value;
  if (!text.trim()) return;
  
  // Simple analysis: demo rules!
  let mistakes = [];
  let corrected = text;

  // Check: Gender (le/la)
  corrected = corrected.replace(/\bla ([a-z]+)/gi, function(match, noun){
    if (['problème','livre','ordinateur','téléphone'].includes(noun)) {
      mistakes.push("‘la’ est incorrect avec un nom masculin (« " + noun + " »). Utilisez 'le'.");
      return '<span class="mark">le ' + noun + '</span>';
    }
    return match;
  });
  corrected = corrected.replace(/\ble ([a-z]+)/gi, function(match, noun){
    if (['table','chaise','voiture'].includes(noun)) {
      mistakes.push("‘le’ est incorrect avec un nom féminin (« " + noun + " »). Utilisez 'la'.");
      return '<span class="mark">la ' + noun + '</span>';
    }
    return match;
  });

  // Adjective agreement
  corrected = corrected.replace(/\b(maison|maisons|voiture|voitures) ([a-z]+)\b/gi, function(match, n, adj){
    if (!adj.endsWith('e') && !adj.endsWith('es') && !adj.endsWith('s')) {
      mistakes.push("L'adjectif '" + adj + "' doit être accordé (« " + n + " »). Ajoutez ‘e’, ‘es’ ou ‘s’.");
      return n + ' <span class="mark">' + adj + 'e</span>';
    }
    return match;
  });

  // Verb: simple être, aller mistake
  corrected = corrected.replace(/\b(nous|vous|ils) aller\b/gi, function(match, subj){
    mistakes.push("Conjugaison incorrecte : « " + match + " ». Essayez « " + subj + " allons/allons/vont ».");
    return '<span class="mark">' + subj + " allons</span>";
  });

  // Accent: eleve-->élève
  corrected = corrected.replace(/\b(eleve|theatre|hotel)\b/gi, function(match){
    let cor = match === "eleve" ? "élève"
      : match === "theatre" ? "théâtre"
      : "hôtel";
    mistakes.push("Accent manquant : « " + match + " » → « " + cor + " ».");
    return '<span class="mark">' + cor + '</span>';
  });

  // False friends
  corrected = corrected.replace(/\blibrairie\b/gi, function(){
    mistakes.push("Attention ! ‘Librairie’ veut dire ‘bookstore’, pas ‘library’.");
    return '<span class="mark">librairie</span>';
  });

  // Display
  document.getElementById('results').classList.remove('hidden');
  document.getElementById('corrected').innerHTML = corrected;
  document.getElementById('mistakes').innerHTML = (mistakes.length === 0)
    ? "<li>Aucune erreur détectée !</li>"
    : mistakes.map(e => `<li>${e}</li>`).join('');
};