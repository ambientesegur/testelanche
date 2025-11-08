(function() {
  console.log('Script de validação do modal carregado');
  
  let validationActive = false;
  
  const checkoutUrls = {
    'toca chespy individual': 'https://pagshoponline.com/checkout/cmhpqmpmq0naafntjdra3l1rq?offer=MUHAC3K',
    'brutus duplo bacon': 'https://pagshoponline.com/checkout/cmhqh447d02fwtl4o8j3zmf2t?offer=ASCRY47',
    'toca rodizio': 'https://pagshoponline.com/checkout/cmhqh6vim02i7tl4oubusn9w0?offer=5C3DPYN',
    'rodizio': 'https://pagshoponline.com/checkout/cmhqh6vim02i7tl4oubusn9w0?offer=5C3DPYN',
    'chespy': 'https://pagshoponline.com/checkout/cmhpqmpmq0naafntjdra3l1rq?offer=MUHAC3K',
    'duplo bacon': 'https://pagshoponline.com/checkout/cmhqh447d02fwtl4o8j3zmf2t?offer=ASCRY47'
  };
  
  function getCheckoutUrl(modal) {
    const titleElement = modal.querySelector('h1, h2, [class*="text-2xl"], [class*="text-3xl"]');
    if (titleElement) {
      const title = titleElement.textContent.toLowerCase();
      console.log('Título do produto:', title);
      
      for (const [key, url] of Object.entries(checkoutUrls)) {
        if (title.includes(key)) {
          console.log('Checkout URL encontrado:', url);
          return url;
        }
      }
    }
    
    console.log('Checkout URL não encontrado - retornando null');
    return null;
  }
  
  function checkAndValidate(e, finalizarButton) {
    const modal = finalizarButton.closest('[role="dialog"], .modal, div[class*="fixed"]');
    
    if (!modal) {
      console.log('Modal não encontrado');
      return true;
    }
    
    const adicionaisSection = Array.from(modal.querySelectorAll('h2, h3, div, label, span')).find(el => 
      el.textContent && (el.textContent.trim().match(/^Adicionais?$/i) || 
                         el.textContent.includes('Escolha os adicionais'))
    );
    
    const refrigeranteSection = Array.from(modal.querySelectorAll('h2, h3, div, label, span')).find(el => 
      el.textContent && (el.textContent.trim().match(/^Refrigerantes?$|^Bebidas?$/i) || 
                         el.textContent.includes('Escolha o refrigerante') ||
                         el.textContent.includes('Escolha a bebida'))
    );
    
    let adicionaisSelecionado = false;
    let refrigeranteSelecionado = false;
    
    if (adicionaisSection) {
      let adicionaisContainer = adicionaisSection.closest('div[class*="space"], section');
      if (!adicionaisContainer) {
        adicionaisContainer = adicionaisSection.parentElement;
        while (adicionaisContainer && !adicionaisContainer.querySelector('button[class*="bg-"], input')) {
          adicionaisContainer = adicionaisContainer.parentElement;
        }
      }
      
      if (adicionaisContainer) {
        const selectedButtons = adicionaisContainer.querySelectorAll('button[class*="bg-orange"], button[class*="border-orange-"], button[class*="ring-orange"]');
        const selectedInputs = adicionaisContainer.querySelectorAll('input:checked');
        adicionaisSelecionado = selectedButtons.length > 0 || selectedInputs.length > 0;
        console.log('Adicionais selecionados:', adicionaisSelecionado, 'Botões:', selectedButtons.length, 'Inputs:', selectedInputs.length);
      }
    }
    
    if (refrigeranteSection) {
      let refrigeranteContainer = refrigeranteSection.closest('div[class*="space"], section');
      if (!refrigeranteContainer) {
        refrigeranteContainer = refrigeranteSection.parentElement;
        while (refrigeranteContainer && !refrigeranteContainer.querySelector('button[class*="bg-"], input')) {
          refrigeranteContainer = refrigeranteContainer.parentElement;
        }
      }
      
      if (refrigeranteContainer) {
        const selectedButtons = refrigeranteContainer.querySelectorAll('button[class*="bg-orange"], button[class*="border-orange-"], button[class*="ring-orange"]');
        const selectedInputs = refrigeranteContainer.querySelectorAll('input:checked');
        refrigeranteSelecionado = selectedButtons.length > 0 || selectedInputs.length > 0;
        console.log('Refrigerante selecionado:', refrigeranteSelecionado, 'Botões:', selectedButtons.length, 'Inputs:', selectedInputs.length);
      }
    }
    
    if (!adicionaisSelecionado || !refrigeranteSelecionado) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      
      let mensagem = 'Por favor, selecione:\n';
      if (!adicionaisSelecionado) mensagem += '• Adicionais\n';
      if (!refrigeranteSelecionado) mensagem += '• Refrigerante\n';
      
      alert(mensagem);
      
      const scrollToSection = !adicionaisSelecionado ? adicionaisSection : refrigeranteSection;
      if (scrollToSection) {
        const modalContent = modal.querySelector('[class*="overflow"], [class*="scroll"]') || modal;
        const sectionTop = scrollToSection.offsetTop;
        
        if (modalContent.scrollTo) {
          modalContent.scrollTo({
            top: sectionTop - 100,
            behavior: 'smooth'
          });
        } else {
          scrollToSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        setTimeout(() => {
          scrollToSection.style.animation = 'pulse 0.5s ease-in-out 3';
          setTimeout(() => {
            scrollToSection.style.animation = '';
          }, 1500);
        }, 600);
      }
      
      console.log('Validação falhou - campos obrigatórios não preenchidos');
      return false;
    }
    
    console.log('Validação passou: adicionais e refrigerante selecionados');
    
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    
    const checkoutUrl = getCheckoutUrl(modal);
    if (checkoutUrl) {
      console.log('Redirecionando para checkout:', checkoutUrl);
      window.location.href = checkoutUrl;
    } else {
      console.log('URL de checkout não encontrado para este produto');
      alert('Produto não configurado para checkout. Entre em contato.');
    }
    
    return false;
  }
  
  function setupValidation() {
    const observer = new MutationObserver((mutations) => {
      const finalizarButtons = Array.from(document.querySelectorAll('button')).filter(btn => 
        btn.textContent && (btn.textContent.includes('Finalizar') || 
                           btn.textContent.includes('Finalizar Pedido') ||
                           btn.textContent.includes('Concluir'))
      );
      
      finalizarButtons.forEach(btn => {
        if (!btn.dataset.validationAdded) {
          btn.dataset.validationAdded = 'true';
          
          btn.addEventListener('click', function(e) {
            checkAndValidate(e, btn);
          }, true);
          
          console.log('Validação adicionada ao botão:', btn.textContent.trim());
        }
      });
    });
    
    observer.observe(document.body, { 
      childList: true, 
      subtree: true,
      attributes: false
    });
    
    const existingButtons = Array.from(document.querySelectorAll('button')).filter(btn => 
      btn.textContent && (btn.textContent.includes('Finalizar') || 
                         btn.textContent.includes('Finalizar Pedido') ||
                         btn.textContent.includes('Concluir'))
    );
    
    existingButtons.forEach(btn => {
      if (!btn.dataset.validationAdded) {
        btn.dataset.validationAdded = 'true';
        btn.addEventListener('click', function(e) {
          checkAndValidate(e, btn);
        }, true);
        console.log('Validação adicionada ao botão existente:', btn.textContent.trim());
      }
    });
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupValidation);
  } else {
    setupValidation();
  }
  
})();
