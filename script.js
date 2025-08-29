// Dados dos produtos
const products = [
    {
        name: "Buquê P 6 rosas",
        price: "R$ 65,00",
        description: "Buquê perfeito para declarações de amor. Cada rosa é cuidadosamente selecionada para garantir durabilidade e beleza.",
        details: "Contém 6 rosas frescas\nEmbalagem com papel premium\nInclui cartão personalizado\nTamanho aproximado: 30cm de altura",
        image: "./assets/buque_6_rosas.jpg", 
        modalImage: "./assets/buque_6_rosas_modal.jpg",
        alt: "Buquê romântico de 6 rosas vermelhas e brancas"
    },
    {
        name: "Buquê M 16 rosas",
        price: "R$ 95,00",
        description: "Energia e alegria em forma de flores, ideal para dias especiais, aniversários ou para iluminar o dia de alguém querido.",
        details: "Contém 16 rosas frescas\nFolhagem complementar\nEmbalagem rústica com papel kraft\nTamanho aproximado: 45cm de altura",
        image: "/assets/buque_vermelho.jpg",
        modalImage: "./assets/buque_modal_grande.jpg",
        alt: "Buquê de girassóis amarelos vibrantes"
    },
    {
        name: "Buquê G 25 rosas",
        price: "R$ 125,00",
        description: "Elegância e sofisticação em um buquê minimalista e atemporal, perfeito para casamentos, formaturas ou eventos especiais que exigem um toque de classe.",
        details: "Contém 25 rosas\nFlores complementares\nEmbalagem luxuosa com papel acetinado\nTamanho aproximado: 60cm de altura",
        image: "./assets/buque_25.jpg",
        modalImage: "./assets/buque_25_modal.jpg",
        alt: "Buquê sofisticado de orquídeas"
    },
    {
        name: "Rosa Individual",
        price: "R$ 9,00",
        description: "Uma única rosa, perfeita para um gesto de carinho rápido e significativo.",
        details: "Rosa fresca de alta qualidade\nEmbalagem com papel e laço simples\nInclui cartão pequeno",
        image: "./assets/rosa_individual.jpg",
        modalImage: "./assets/rosa_individual_modal.jpg",
        alt: "Rosa individual em uma embalagem elegante"
    },
    {
        name: "Rosa Realista",
        price: "R$ 12,00",
        description: "Nossa rosa mais vendida, com aparência e toque incrivelmente realistas, ideal para quem busca durabilidade sem perder a beleza.",
        details: "Feita com material de alta qualidade\nSem necessidade de água ou cuidados especiais\nDurabilidade garantida",
        image: "./assets/rosas_realistas.png",
        modalImage: "./assets/rosas_realistas_modal.png",
        alt: "Rosa realista de alta qualidade"
    },
    {
        name: "Girassol",
        price: "R$ 15,00",
        description: "Energia pura! Um girassol individual para iluminar o dia de qualquer pessoa.",
        details: "Girassol de tamanho grande\nHaste com folhagem\nEmbalagem com papel protetor",
        image: "/assets/girassol.png",
        modalImage: "./assets/girassol_modal.png",
        alt: "Girassol individual vibrante"
    }
];

// Mova a função closeModal para fora do DOMContentLoaded
window.closeModal = () => {
    const modal = document.getElementById('productModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
};

document.addEventListener('DOMContentLoaded', () => {
    // Carrega o ano atual no rodapé
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Renderiza os cards de produto
    const productsContainer = document.querySelector('.products-container');
    if (productsContainer) {
        products.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.setAttribute('data-index', index);
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.alt}" />
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <span class="price">${product.price}</span>
                    <a href="#" class="btn open-modal-btn">Ver Detalhes</a>
                </div>
            `;
            productsContainer.appendChild(productCard);
        });

        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const index = card.getAttribute('data-index');
                openModal(index);
            });
        });
    }

    // Modal
    const modal = document.getElementById('productModal');
    const modalBody = modal.querySelector('.modal-body');
    const closeModalBtn = modal.querySelector('.close-modal');

    function openModal(index) {
        const product = products[index];
        modalBody.innerHTML = `
            <div class="modal-img">
                <img src="${product.modalImage}" alt="${product.alt}" />
            </div>
            <div class="modal-info">
                <h3>${product.name}</h3>
                <span class="price">${product.price}</span>
                <p>${product.description}</p>
                <p>${product.details.replace(/\n/g, '<br>')}</p>
                <div class="modal-btns">
                    <a href="#contato" class="btn" onclick="closeModal()">Encomendar</a>
                    <button class="btn" style="background-color: transparent; color: var(--accent); border-color: var(--accent);" onclick="closeModal()">Fechar</button>
                </div>
            </div>
        `;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeModalBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Menu Mobile
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Alternar Modo Claro/Escuro
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const isDarkMode = localStorage.getItem('darkMode') === 'true';

    // Aplica o tema salvo no localStorage ao carregar a página
    if (isDarkMode) {
        body.classList.add('dark-mode');
        themeToggle.querySelector('i').classList.remove('fa-moon');
        themeToggle.querySelector('i').classList.add('fa-sun');
    }

    // Evento de clique no botão de alternância
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isCurrentlyDarkMode = body.classList.contains('dark-mode');
        
        // Salva a preferência do usuário no localStorage
        localStorage.setItem('darkMode', isCurrentlyDarkMode);

        // Altera o ícone do botão
        const icon = themeToggle.querySelector('i');
        if (isCurrentlyDarkMode) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

});
