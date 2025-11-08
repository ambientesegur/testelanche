// Reviews data
const reviewsData = {
  rating: 4.8,
  recentCount: 136,
  totalCount: 1007,
  reviews: [
    {
      name: "Cinthia",
      rating: 5.0,
      comment: "Surpreendentemente gostoso.",
      image: "/attached_assets/r1.jpg"
    },
    {
      name: "Lucas",
      rating: 5.0,
      comment: "Sinceramente? Melhor custo-benefício que já vi! Lanche bom, preço sensacional e entrega rápida.",
      image: "/attached_assets/r2.png"
    },
    {
      name: "Luiza",
      rating: 5.0,
      comment: "A batata frita estava maravilhosa, bem sequinha, perfeita, com um molho gostoso de alho, não deixe de experimentar... Os hambúrgueres também estavam muito bons, a carne no ponto perfeito. Pedirei mais vezes",
      image: "/attached_assets/r3.png"
    },
    {
      name: "Ronald",
      rating: 5.0,
      comment: "Quando vi o preço achei q ia ser pequeno, mas me enganei! a qualidade é absurda.",
      image: "/attached_assets/r4.jpg"
    },
    {
      name: "Carlla",
      rating: 5.0,
      comment: "A comida fresquinha, saborosa, chegou rapidamente e estava quentinha!",
      image: "/attached_assets/r5.jpg"
    },
    {
      name: "Gregory",
      rating: 5.0,
      comment: "Uma delícia como sempre a comida, parabéns para o pessoal da cozinha.",
      image: "/attached_assets/r6.png"
    },
    {
      name: "Gustavo",
      rating: 5.0,
      comment: "Bom, barato e entrega rápida. Não tem erro, semana que vem peço de novo",
      image: "/attached_assets/gustavo001.png"
    },
    {
      name: "Julia",
      rating: 5.0,
      comment: "Pedi pela primeira vez e td mundo gostou, vamos pedir mais!",
      image: "/attached_assets/r8.png"
    },
    {
      name: "Jussara",
      rating: 5.0,
      comment: "Burguer top, amei",
      image: "/attached_assets/r9.jpg"
    },
    {
      name: "Isabely",
      rating: 5.0,
      comment: "Gostei muito Sério kkk",
      image: "/attached_assets/Isabely.png"
    },
    {
      name: "Kaue",
      rating: 5.0,
      comment: "Muito bom, esta de parabéns",
      image: "/attached_assets/487236140_18489440980001294_6838037624147660354_n.png"
    },
    {
      name: "Ana",
      rating: 5.0,
      comment: "Comida saborosa, batata sequinha e crocante e boa porção.",
      image: "/attached_assets/r12.jpg"
    }
  ]
};

// Function to create star rating display
function createStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let starsHTML = '';
  
  for (let i = 0; i < fullStars; i++) {
    starsHTML += '⭐';
  }
  
  if (hasHalfStar) {
    starsHTML += '⭐';
  }
  
  return starsHTML;
}

// Function to create reviews section
function createReviewsSection() {
  const section = document.createElement('div');
  section.className = 'reviews-section';
  section.style.cssText = 'background: white; padding: 60px 20px; max-width: 1200px; margin: 0 auto;';
  
  // Header with overall rating and stars
  const header = document.createElement('div');
  header.style.cssText = 'text-align: center; margin-bottom: 50px; border: 2px solid #000; border-radius: 16px; padding: 24px; max-width: 400px; margin: 0 auto 50px auto; background: white;';
  header.innerHTML = `
    <div style="font-size: 42px; font-weight: bold; color: #000; margin-bottom: 8px;">
      ${reviewsData.rating}
    </div>
    <div style="font-size: 28px; margin-bottom: 12px;">
      ${createStars(reviewsData.rating)}
    </div>
    <div style="font-size: 15px; color: #000; margin-bottom: 5px;">
      <strong>${reviewsData.recentCount} avaliações</strong> • últimos 90 dias
    </div>
    <div style="font-size: 14px; color: #666;">
      ${reviewsData.totalCount.toLocaleString('pt-BR')} avaliações no total
    </div>
  `;
  section.appendChild(header);
  
  // Reviews grid
  const grid = document.createElement('div');
  grid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; margin-bottom: 40px;';
  
  reviewsData.reviews.forEach(review => {
    const card = document.createElement('div');
    card.style.cssText = 'background: #f9f9f9; border-radius: 12px; padding: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);';
    
    card.innerHTML = `
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="flex: 1;">
          <div style="font-weight: 600; font-size: 15px; color: #000; margin-bottom: 8px;">${review.name}</div>
          <div style="font-size: 16px; margin-bottom: 8px;">⭐⭐⭐⭐⭐</div>
          <p style="color: #333; font-size: 14px; line-height: 1.5; margin: 0;">${review.comment}</p>
        </div>
        <img src="${review.image}" 
             alt="${review.name}" 
             style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px; flex-shrink: 0;"
             loading="lazy">
      </div>
    `;
    grid.appendChild(card);
  });
  
  section.appendChild(grid);
  return section;
}

// Wait for DOM to be ready and inject reviews
let retryCount = 0;
const maxRetries = 20;

function injectReviews() {
  // Encontrar a seção de hambúrgueres artesanais
  const hamburgueresSection = document.querySelector('[data-testid="section-hamburgueres"]');
  
  if (hamburgueresSection) {
    const reviewsSection = createReviewsSection();
    // Inserir as avaliações logo após a seção de hambúrgueres
    hamburgueresSection.insertAdjacentElement('afterend', reviewsSection);
    console.log('Reviews section added successfully after hamburgueres section');
  } else if (retryCount < maxRetries) {
    retryCount++;
    console.warn(`hamburgueres section not found, trying again in 300ms (attempt ${retryCount}/${maxRetries})`);
    setTimeout(injectReviews, 300);
  } else {
    console.error('Failed to find hamburgueres section after maximum retries');
  }
}

// Run when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectReviews);
} else {
  injectReviews();
}
