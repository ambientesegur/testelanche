// Script para atualizar o Combo 2
(function() {
  let attempts = 0;
  const maxAttempts = 30;
  
  function updateCombo2() {
    attempts++;
    console.log('Tentando atualizar Combo 2, tentativa:', attempts);
    
    // Procurar pela imagem específica do combo 2
    let combo2Card = null;
    const combo2Image = document.querySelector('img[src*="combo2"]');
    
    if (combo2Image) {
      combo2Card = combo2Image.closest('div[class*="relative"]')?.closest('div[class*="bg-white"]') ||
                   combo2Image.closest('div[class*="rounded"]') ||
                   combo2Image.closest('article') ||
                   combo2Image.closest('div[class*="shadow"]');
      console.log('Combo 2 encontrado pela imagem!');
    }
    
    // Fallback: procurar por data-testid
    if (!combo2Card) {
      combo2Card = document.querySelector('[data-testid="product-combo-2"]');
      if (combo2Card) {
        console.log('Combo 2 encontrado pelo data-testid!');
      }
    }
    
    if (!combo2Card) {
      if (attempts < maxAttempts) {
        console.log('Combo 2 não encontrado, tentando novamente...');
        setTimeout(updateCombo2, 300);
      }
      return;
    }
    
    // Atualizar todos os textos
    const allTextElements = combo2Card.querySelectorAll('h3, p, div, span');
    let brutusUpdated = false;
    let batatasUpdated = false;
    
    console.log('Total de elementos no Combo 2:', allTextElements.length);
    
    allTextElements.forEach((el, i) => {
      let text = el.textContent;
      let modified = false;
      
      // Mostrar texto para debug (solo los primeros 5)
      if (i < 5 && text.trim().length > 0 && text.trim().length < 100) {
        console.log(`Combo 2 - Elemento ${i}: "${text.trim()}"`);
      }
      
      // Cambiar "Brutus" por "Toca"
      if (text.includes('Brutus')) {
        text = text.replace(/Brutus/g, 'Toca');
        modified = true;
        brutusUpdated = true;
      }
      
      // Cambiar "2 Batatas" por "1 Batata"
      if (text.includes('2 Batatas')) {
        text = text.replace(/2 Batatas/g, '1 Batata');
        modified = true;
        batatasUpdated = true;
      }
      
      if (modified) {
        el.textContent = text;
      }
    });
    
    if (brutusUpdated) console.log('Texto atualizado: Brutus → Toca');
    if (batatasUpdated) console.log('Texto atualizado: 2 Batatas → 1 Batata');
    if (!brutusUpdated && !batatasUpdated) console.log('Nenhum texto para atualizar no Combo 2');
    
    console.log('Combo 2 atualizado com sucesso!');
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(updateCombo2, 500));
  } else {
    setTimeout(updateCombo2, 500);
  }
})();
