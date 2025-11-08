// Script para redirecionar para página de produto individual ao clicar em "Adicionar"
(function() {
  // Interceptar todos os clicks em cards de produtos - PRIMEIRA FASE (capture)
  document.addEventListener('click', function(e) {
    const productCard = e.target.closest('[data-testid*="card-"]');
    
    if (productCard) {
      const addButton = e.target.closest('[data-testid*="button-add"]');
      
      // Se NÃO é o botão adicionar, bloqueia TUDO
      if (!addButton) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        return false;
      }
    }
  }, true);
  
  // SEGUNDA FASE - Processar clique no botão adicionar
  document.addEventListener('click', function(e) {
    const addButton = e.target.closest('[data-testid*="button-add"]');
    
    if (addButton) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      
      // Tentar encontrar o card do produto pai
      const productCard = addButton.closest('[data-testid*="card-"]');
      
      if (productCard) {
        // Extrair informações do produto
        const productInfo = extractProductInfo(productCard);
        
        if (productInfo) {
          // Redirecionar para página de produto
          redirectToProductPage(productInfo);
        }
      }
      return false;
    }
  }, true);

  function extractProductInfo(card) {
    try {
      // Extrair título
      const titleElement = card.querySelector('h3, [class*="font-bold"]');
      const name = titleElement ? titleElement.textContent.trim() : '';
      
      // Extrair descrição
      const descElement = card.querySelector('p, [class*="text-sm"]');
      const description = descElement ? descElement.textContent.trim() : '';
      
      // Extrair preço
      const priceElements = card.querySelectorAll('[class*="text"]');
      let price = 0;
      let oldPrice = 0;
      
      priceElements.forEach(el => {
        const text = el.textContent;
        if (text.includes('R$')) {
          const priceMatch = text.match(/R\$\s*(\d+),(\d+)/);
          if (priceMatch) {
            const priceValue = parseFloat(`${priceMatch[1]}.${priceMatch[2]}`);
            if (text.includes('De:') || el.style.textDecoration === 'line-through') {
              oldPrice = priceValue;
            } else {
              price = priceValue;
            }
          }
        }
      });
      
      // Extrair imagem
      const imgElement = card.querySelector('img');
      const image = imgElement ? imgElement.src : '';
      
      // Extrair ID do produto (do data-testid ou criar baseado no nome)
      const testId = card.getAttribute('data-testid') || '';
      const id = testId.replace('card-', '') || name.toLowerCase().replace(/\s+/g, '-');
      
      return {
        id,
        name,
        description,
        price,
        oldPrice,
        image
      };
    } catch (error) {
      console.error('Erro ao extrair informações do produto:', error);
      return null;
    }
  }

  function redirectToProductPage(product) {
    const params = new URLSearchParams({
      id: product.id,
      name: product.name,
      desc: product.description,
      price: product.price,
      oldPrice: product.oldPrice,
      image: product.image
    });
    
    window.location.href = `/produto/?${params.toString()}`;
  }

  console.log('Product redirect script loaded');
})();
