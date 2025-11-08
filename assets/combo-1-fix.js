// Script para atualizar o Combo 1
(function() {
  let attempts = 0;
  const maxAttempts = 30;
  
  function updateCombo1() {
    attempts++;
    console.log('Tentando atualizar Combo 1, tentativa:', attempts);
    
    // Procurar pela imagem específica do combo 1
    let combo1Card = null;
    const combo1Image = document.querySelector('img[src*="combo1"]');
    
    if (combo1Image) {
      combo1Card = combo1Image.closest('div[class*="relative"]')?.closest('div[class*="bg-white"]') ||
                   combo1Image.closest('div[class*="rounded"]') ||
                   combo1Image.closest('article') ||
                   combo1Image.closest('div[class*="shadow"]');
      console.log('Combo 1 encontrado pela imagem!');
    }
    
    // Fallback: procurar por data-testid
    if (!combo1Card) {
      combo1Card = document.querySelector('[data-testid="product-combo-1"]');
      if (combo1Card) {
        console.log('Combo 1 encontrado pelo data-testid!');
      }
    }
    
    if (!combo1Card) {
      if (attempts < maxAttempts) {
        console.log('Combo 1 não encontrado, tentando novamente...');
        setTimeout(updateCombo1, 300);
      }
      return;
    }
    
    // Atualizar todos os textos que contêm "Brutus" para "Toca"
    const allTextElements = combo1Card.querySelectorAll('h3, p, div, span');
    allTextElements.forEach((el) => {
      if (el.textContent.includes('Brutus')) {
        el.textContent = el.textContent.replace(/Brutus/g, 'Toca');
        console.log('Texto atualizado: Brutus → Toca');
      }
    });
    
    console.log('Combo 1 atualizado com sucesso!');
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(updateCombo1, 500));
  } else {
    setTimeout(updateCombo1, 500);
  }
})();
