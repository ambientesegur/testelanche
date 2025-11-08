// Script para corrigir descrições dos produtos
(function() {
  const productDescriptions = {
    'product-combo-1': '2x Classic Costela, 2x Classic Cheddar, 1x Classic Salada, 1x Classic Smash, Refrigerante 2L, 500g Nuggets, 500g Batata e Molho da casa',
    'product-combo-2': 'Hambúrguer duplo de 150g com cheddar derretido, molho da casa, bacon crocante, ovo, cebola grelhada e pão brioche. Acompanha 200g de batata frita e refrigerante 350ml.',
    'product-combo-3': 'Pão de hambúrguer, 3x Hambúrguer artesanal 120g, Cebola Crispy, Cheddar, Barbecue, Bacon e Molho da casa.',
    'product-combo-4': '6x Hamburgueres + 500g de Fritas + 500g Nuggets + 2x Coca-Cola 2 Litros + 4 Molhos Especiais. Entrega Grátis.'
  };
  
  // Aguardar o DOM carregar
  function updateProductDescriptions() {
    // Verificar se estamos na página do produto
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId && productDescriptions[productId]) {
      const descElement = document.getElementById('productDescription');
      if (descElement) {
        descElement.textContent = productDescriptions[productId];
        console.log('Descrição do produto atualizada:', productId);
      }
    }
  }
  
  // Executar quando o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateProductDescriptions);
  } else {
    updateProductDescriptions();
  }
  
  console.log('Product descriptions script loaded');
})();
