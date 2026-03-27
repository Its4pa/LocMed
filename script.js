//Cabeçalho
document.addEventListener("DOMContentLoaded", function() {
  const navbar = document.getElementById("navbar");
  const body = document.body;

  //Efeito do cabeçalho
  window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
      body.classList.add("scrolled-active");
    } else {
      navbar.classList.remove("scrolled");
      body.classList.remove("scrolled-active");
    }
  });

  //Efeito do carrosel de marcas parceiras
  const slider = document.querySelector(".logos-slide");
  if(slider) {
    const copy = slider.cloneNode(true);
    document.querySelector(".logos").appendChild(copy);
  }
});

const slider = document.querySelector(".logos-slide");
if (slider) {
  const copy = slider.cloneNode(true);
  document.querySelector(".logos").appendChild(copy);
}

//Carrosel de imagens dos produtos
setInterval(() => {
  document.querySelectorAll('.card.produto').forEach(card => {
    if (!card.matches(':hover')) {
      const images = card.querySelectorAll('.carousel-images img');
      if (images.length > 1) {
        let activeIndex = Array.from(images).findIndex(img => img.classList.contains('active'));
        if(activeIndex === -1) activeIndex = 0; 

        images[activeIndex].classList.remove('active');
        let nextIndex = (activeIndex + 1) % images.length;
        images[nextIndex].classList.add('active');
      }
    }
  });
}, 4000);

//Botão de avançar e voltar quando der zoom na imagem
document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("imageModal");
    const zoomedImage = document.getElementById("zoomedImage");
    const closeModal = document.querySelector(".close-modal");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    
    // Elementos de nome e descrição do produto
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");

    let currentImagesArray = [];
    let currentImageIndex = 0;

    //Botão de ver detalhes no card
    document.querySelectorAll('.btn-detalhes').forEach(botao => {
        botao.addEventListener('click', function() {
            const card = this.closest('.card.produto');
            const imagensDoCard = card.querySelectorAll('.carousel-images img');
            
            // Captura os dados do botão
            const tituloInfo = this.getAttribute('data-title');
            const textoInfo = this.getAttribute('data-info');
            
            // Atualiza os textos no Modal
            modalTitle.innerText = tituloInfo;
            modalDescription.innerText = textoInfo;

            currentImagesArray = Array.from(imagensDoCard).map(img => img.src);
            currentImageIndex = Array.from(imagensDoCard).findIndex(img => img.classList.contains('active'));
            if (currentImageIndex === -1) currentImageIndex = 0;

            updateModal();
            modal.classList.add("active");
            document.body.style.overflow = "hidden"; // Previne rolagem da página atrás do modal
        });
    });

    function updateModal() {
        zoomedImage.src = currentImagesArray[currentImageIndex];
    }

    //Botão de avançar imagem no card
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex + 1) % currentImagesArray.length;
        updateModal();
    });

    //Botão de voltar imagem no card
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex - 1 + currentImagesArray.length) % currentImagesArray.length;
        updateModal();
    });

    //Botão para fechar o card
    const fechar = () => {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    };

    closeModal.addEventListener('click', fechar);
    
    // Fechar ao clicar fora do card (apenas na área escura)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            fechar();
        }
    });

    //Usar teclas do teclado
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === "Escape") fechar();
        if (e.key === "ArrowRight") nextBtn.click();
        if (e.key === "ArrowLeft") prevBtn.click();
    });
});

// Previne mudanças que o Google Tradutor tenta inserir
const observer = new MutationObserver(() => {
    if (document.body.style.top !== "0px") {
        document.body.style.top = "0px";
    }
});

observer.observe(document.body, { 
    attributes: true, 
    attributeFilter: ['style'] 
});

// Garante que ao fechar o menu lateral, o scroll do body volte ao normal
document.getElementById('menuLateral').addEventListener('hidden.bs.offcanvas', function () {
    document.body.style.overflow = 'auto';
});