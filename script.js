document.getElementById('calc-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const num1 = document.getElementById('number1').value.trim();
  const num2 = document.getElementById('number2').value.trim();
  const resultsDiv = document.getElementById('results');

  // Validation
  if (num1 === '' || num2 === '') {
    resultsDiv.innerHTML = 'Veuillez remplir les deux champs.';
    return;
  }

  if (isNaN(num1) || isNaN(num2)) {
    resultsDiv.innerHTML = 'Les valeurs doivent être numériques.';
    return;
  }

  const a = parseFloat(num1);
  const b = parseFloat(num2);

  // Calculs
  let resultHTML = `
    <p>Somme : ${a + b}</p>
    <p>Différence : ${a - b}</p>
    <p>Produit : ${a * b}</p>
  `;

  if (b === 0) {
    resultHTML += `<p>Quotient : Division par zéro impossible.</p>`;
  } else {
    resultHTML += `<p>Quotient : ${a / b}</p>`;
  }

  resultsDiv.innerHTML = resultHTML;
});