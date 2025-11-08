// Script para adicionar o Combo 4 - RODIZIO EM CASA
(function() {
  let attempts = 0;
  const maxAttempts = 30;
  
  function injectCombo4() {
    attempts++;
    console.log('Tentando injetar Combo 4, tentativa:', attempts);
    
    const alreadyExists = document.querySelector('[data-testid="product-combo-4"]');
    if (alreadyExists) {
      console.log('Combo 4 já existe');
      return;
    }
    
    let existingCombos = document.querySelectorAll('[data-testid^="product-combo-"]');
    
    if (existingCombos.length === 0) {
      const allImages = document.querySelectorAll('img[src*="combo"]');
      console.log('Imagens de combo encontradas:', allImages.length);
      
      if (allImages.length > 0) {
        existingCombos = [];
        allImages.forEach(img => {
          const card = img.closest('div[class*="relative"]')?.closest('div[class*="bg-white"]');
          if (card && card.querySelector('button')) {
            existingCombos.push(card);
          }
        });
      }
    }
    
    console.log('Combos encontrados:', existingCombos.length);
    
    if (existingCombos.length === 0) {
      if (attempts < maxAttempts) {
        console.log('Nenhum combo encontrado, tentando novamente...');
        setTimeout(injectCombo4, 300);
      }
      return;
    }
    
    const existingCombo = existingCombos[0];
    const combosContainer = existingCombo.parentElement;
    
    if (!combosContainer) {
      if (attempts < maxAttempts) {
        setTimeout(injectCombo4, 300);
      }
      return;
    }
    
    const newCombo = existingCombo.cloneNode(true);
    
    newCombo.setAttribute('data-testid', 'product-combo-4');
    
    const img = newCombo.querySelector('img');
    if (img) {
      img.src = '/attached_assets/combo4_rodizio.png';
      img.alt = 'RODIZIO EM CASA';
    }
    
    const badges = newCombo.querySelectorAll('span[class*="absolute"]');
    badges.forEach(badge => {
      if (badge.textContent.includes('%') || badge.textContent.includes('Vendido')) {
        badge.remove();
      }
    });
    
    const badgeContainer = newCombo.querySelector('div[class*="absolute"][class*="top-"]');
    if (badgeContainer && !badgeContainer.querySelector('.entrega-gratis-badge')) {
      const entregaGratisBadge = document.createElement('span');
      entregaGratisBadge.className = 'entrega-gratis-badge bg-green-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg';
      entregaGratisBadge.textContent = 'Entrega Grátis';
      badgeContainer.appendChild(entregaGratisBadge);
    }
    
    const title = newCombo.querySelector('h3');
    if (title) {
      title.textContent = 'RODIZIO EM CASA';
    }
    
    const description = newCombo.querySelector('p[class*="text-gray"]');
    if (description) {
      description.textContent = '6x Hamburgueres + 500g de Fritas + 500g Nuggets + 2x Coca-Cola 2 Litros + 4 Molhos Especiais';
    }
    
    const priceContainer = newCombo.querySelector('div[class*="items-center"]');
    if (priceContainer) {
      const oldPrice = priceContainer.querySelector('span[class*="line-through"]');
      if (oldPrice) {
        oldPrice.textContent = 'R$ 169,90';
      }
      
      const currentPrice = priceContainer.querySelector('span[class*="text-lg"]:not([class*="line-through"])');
      if (currentPrice) {
        currentPrice.textContent = 'R$ 64,90';
      }
    }
    
    const addButton = newCombo.querySelector('button');
    if (addButton) {
      addButton.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = '/produto/?id=product-combo-4&name=RODIZIO+EM+CASA&price=64.90&originalPrice=169.90&description=6x+Hamburgueres+%2B+500g+de+Fritas+%2B+500g+Nuggets+%2B+2x+Coca-Cola+2+Litros+%2B+4+Molhos+Especiais&image=/attached_assets/combo4_rodizio.png';
        return false;
      };
    }
    
    combosContainer.appendChild(newCombo);
    
    console.log('Combo 4 - RODIZIO EM CASA adicionado com sucesso!');
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(injectCombo4, 500));
  } else {
    setTimeout(injectCombo4, 500);
  }
})();
