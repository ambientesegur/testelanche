// Script para atualizar o Combo 3 - RODIZIO TOCA EM CASA
(function() {
  let attempts = 0;
  const maxAttempts = 30;
  
  function updateCombo3() {
    attempts++;
    console.log('Tentando atualizar Combo 3, tentativa:', attempts);
    
    // Procurar pela imagem específica do combo 3
    let combo3Card = null;
    const combo3Image = document.querySelector('img[src*="1ea2b235DSC_0051_1762574655112.jpg"]');
    
    if (combo3Image) {
      combo3Card = combo3Image.closest('div[class*="relative"]')?.closest('div[class*="bg-white"]') ||
                   combo3Image.closest('div[class*="rounded"]') ||
                   combo3Image.closest('article') ||
                   combo3Image.closest('div[class*="shadow"]');
      console.log('Combo 3 encontrado pela imagem!');
    }
    
    // Fallback: procurar por data-testid
    if (!combo3Card) {
      combo3Card = document.querySelector('[data-testid="product-combo-3"]');
      if (combo3Card) {
        console.log('Combo 3 encontrado pelo data-testid!');
      }
    }
    
    // Fallback: procurar todas as imagens de combo
    if (!combo3Card) {
      const allImages = document.querySelectorAll('img[src*="combo"]');
      console.log('Total de imagens de combo encontradas:', allImages.length);
      
      // Procurar especificamente pela imagem do combo 3 antigo
      for (let img of allImages) {
        if (img.src.includes('1ea2b235DSC_0051')) {
          combo3Card = img.closest('div[class*="relative"]')?.closest('div[class*="bg-white"]') ||
                       img.closest('div[class*="rounded"]') ||
                       img.closest('article');
          if (combo3Card) {
            console.log('Combo 3 encontrado pela busca de imagens!');
            break;
          }
        }
      }
    }
    
    if (!combo3Card) {
      if (attempts < maxAttempts) {
        console.log('Combo 3 não encontrado, tentando novamente...');
        setTimeout(updateCombo3, 300);
      }
      return;
    }
    
    // 1. Atualizar a imagem
    const img = combo3Card.querySelector('img');
    if (img) {
      console.log('Imagem atual do Combo 3:', img.src);
      img.src = '/attached_assets/Design sem nome (6)_1762608603362.png';
      img.alt = 'RODIZIO TOCA EM CASA';
      console.log('Imagem do Combo 3 atualizada');
    }
    
    // 2. Atualizar o título
    const title = combo3Card.querySelector('h3');
    if (title) {
      title.textContent = 'Toca Rodizio em Casa';
      console.log('Título atualizado');
    }
    
    // 3. Atualizar a descrição
    console.log('Procurando descrição...');
    
    // Primero, cambiar "Brutus" por "Toca" en todos los textos del card
    const allTextElements = combo3Card.querySelectorAll('h3, p, div, span');
    allTextElements.forEach((el) => {
      if (el.textContent.includes('Brutus')) {
        el.textContent = el.textContent.replace(/Brutus/g, 'Toca');
        console.log('Texto atualizado: Brutus → Toca no Combo 3');
      }
    });
    
    // Ahora crear/actualizar la descripción
    const cardContent = combo3Card.querySelector('div[class*="p-"]');
    if (cardContent) {
      // Procurar onde insertar a descripción (depois do título)
      const title = combo3Card.querySelector('h3');
      if (title && title.parentNode) {
        // Criar elemento de descripción
        let descriptionEl = document.createElement('p');
        descriptionEl.className = 'text-gray-600 dark:text-gray-300 text-sm mt-2';
        descriptionEl.textContent = '6x Hamburgueres + 500g de Fritas + 500g Nuggets + 2 Refrigerantes 2L + 4 Molhos Especiais';
        
        // Insertar después del título
        title.parentNode.insertBefore(descriptionEl, title.nextSibling);
        console.log('Descrição CRIADA e inserida');
      }
    }
    
    // 4. Atualizar os preços
    const priceContainer = combo3Card.querySelector('div[class*="items-center"]');
    if (priceContainer) {
      const oldPrice = priceContainer.querySelector('span[class*="line-through"]');
      if (oldPrice) {
        oldPrice.textContent = 'R$ 169,90';
      }
      
      const currentPrice = priceContainer.querySelector('span[class*="text-lg"]:not([class*="line-through"])');
      if (currentPrice) {
        currentPrice.textContent = 'R$ 64,90';
      }
      console.log('Preços atualizados');
    }
    
    console.log('Combo 3 atualizado com sucesso!');
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(updateCombo3, 500));
  } else {
    setTimeout(updateCombo3, 500);
  }
})();
