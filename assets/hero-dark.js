// Script para escurecer o hero section
(function() {
  let attempts = 0;
  const maxAttempts = 30;
  
  function darkenHero() {
    attempts++;
    console.log('Tentando escurecer hero section, tentativa:', attempts);
    
    // Procurar pelo hero section - normalmente é o primeiro elemento grande com imagem de fundo
    const heroSection = document.querySelector('div[style*="background"]') || 
                       document.querySelector('[class*="relative"][class*="min-h"]');
    
    if (!heroSection) {
      if (attempts < maxAttempts) {
        setTimeout(darkenHero, 200);
      }
      return;
    }
    
    // Adicionar a classe hero-section
    heroSection.classList.add('hero-section');
    
    // Procurar pelo overlay (elemento com bg-white/85)
    const overlay = heroSection.querySelector('[class*="bg-white"]');
    if (overlay) {
      // Substituir o fundo branco por um fundo escuro
      overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
      console.log('Overlay escurecido');
    }
    
    // Tornar os textos brancos para contraste
    const textElements = heroSection.querySelectorAll('h1, h2, p, span');
    textElements.forEach(el => {
      if (!el.classList.contains('bg-') && !el.closest('button')) {
        el.style.color = 'white';
        el.style.textShadow = '2px 2px 4px rgba(0, 0, 0, 0.9)';
      }
    });
    
    console.log('Hero section escurecido com sucesso!');
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(darkenHero, 300));
  } else {
    setTimeout(darkenHero, 300);
  }
})();
