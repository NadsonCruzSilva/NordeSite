document.addEventListener('DOMContentLoaded', () => {
    // 1. CARREGAR DADOS DE CONFIGURAÇÃO (dados.js)
    if (typeof configuracao === 'undefined') {
        console.error("Arquivo dados.js não encontrado ou com erro.");
        return;
    }

    const { empresa, estilo, categorias, produtos, galeria } = configuracao;

    // 2. APLICAR ESTILOS DINÂMICOS
    document.documentElement.style.setProperty('--primary', estilo.corPrimaria);
    document.documentElement.style.setProperty('--secondary', estilo.corSecundaria);
    document.documentElement.style.setProperty('--bg-color', estilo.corFundo);
    document.documentElement.style.setProperty('--text-color', estilo.corTexto);

    // INJECT GOOGLE ANALYTICS
    if (empresa.googleAnalyticsId) {
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${empresa.googleAnalyticsId}`;
        document.head.appendChild(gaScript);

        const inlineScript = document.createElement('script');
        inlineScript.innerHTML = `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${empresa.googleAnalyticsId}');
        `;
        document.head.appendChild(inlineScript);
    }

    // 3. PREENCHER DADOS DA EMPRESA
    document.title = `${empresa.nome} | Loja Virtual`;
    
    const elementsToUpdate = {
        'site-logo': empresa.logo ? `<img src="${empresa.logo}" alt="${empresa.nome}">` : empresa.nome,
        'footer-logo': empresa.nome,
        'hero-title': empresa.nome,
        'hero-slogan': empresa.slogan,
        'hero-sobre-curto': empresa.sobreCurto,
        'about-title': empresa.sobre?.titulo,
        'about-text': empresa.sobre?.texto,
        'contact-address': empresa.endereco,
        'current-year': new Date().getFullYear().toString(),
        'footer-slogan': empresa.slogan,
        'footer-address': empresa.endereco,
        'footer-phone': empresa.telefoneWhatsApp.length >= 12 ? `(${empresa.telefoneWhatsApp.substring(2,4)}) ${empresa.telefoneWhatsApp.substring(4,9)}-${empresa.telefoneWhatsApp.substring(9)}` : empresa.telefoneWhatsApp,
        'footer-copyright-name': empresa.nome
    };

    for (const [id, content] of Object.entries(elementsToUpdate)) {
        const el = document.getElementById(id);
        if (el) {
            if (content && typeof content === 'string' && content.includes('<img')) el.innerHTML = content;
            else el.innerText = content; // use innerText to respect \n from json text
        }
    }

    // MOBILE MENU
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const icon = mainNav.classList.contains('active') 
                ? '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>' 
                : '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
            mobileMenuBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`;
        });

        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                mobileMenuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            });
        });
    }

    // Update Map
    const mapIframe = document.getElementById('map-iframe');
    if (mapIframe && empresa.googleMapsEmbedUrl) {
        mapIframe.src = empresa.googleMapsEmbedUrl;
    }

    // Update About Image
    const aboutImg = document.getElementById('about-img');
    if (aboutImg && empresa.sobre?.imagem) {
        aboutImg.src = empresa.sobre.imagem;
    }

    // Render Social Proof (Google Meu Negócio)
    const socialProof = document.getElementById('social-proof');
    if (socialProof && empresa.googleMeuNegocio?.ativo) {
        socialProof.style.display = 'inline-block';
        document.getElementById('sp-nota').textContent = empresa.googleMeuNegocio.nota;
        document.getElementById('sp-total').textContent = empresa.googleMeuNegocio.totalAvaliacoes;
        document.getElementById('sp-link').href = empresa.googleMeuNegocio.link;
    }

    // Render Benefits
    const benefitsGrid = document.getElementById('benefits-grid');
    if (benefitsGrid && empresa.diferenciais) {
        const icons = {
            'heart': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
            'map-pin': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
            'truck': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>'
        };

        empresa.diferenciais.forEach((dif, index) => {
            const card = document.createElement('div');
            card.className = `benefit-card animate-up delay-${(index % 3) + 1}`;
            card.innerHTML = `
                <div class="benefit-icon">${icons[dif.icone] || ''}</div>
                <h3>${dif.titulo}</h3>
                <p>${dif.texto}</p>
            `;
            benefitsGrid.appendChild(card);
        });
    }

    // Update Socials
    const socialLinksContainer = document.getElementById('social-links');
    if (socialLinksContainer) {
        if (empresa.redesSociais.instagram) {
            socialLinksContainer.innerHTML += `<a href="${empresa.redesSociais.instagram}" target="_blank" class="social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>`;
        }
        if (empresa.redesSociais.facebook) {
            socialLinksContainer.innerHTML += `<a href="${empresa.redesSociais.facebook}" target="_blank" class="social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>`;
        }
    }

    // 4. RENDERIZAR PRODUTOS E FILTROS
    const productGrid = document.getElementById('product-grid');
    const filterContainer = document.getElementById('category-filters');
    const searchInput = document.getElementById('search-input');
    
    let activeCategory = 'Todos';
    let searchQuery = '';

    // Render Filters
    if (filterContainer && categorias) {
        categorias.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `filter-btn ${cat === 'Todos' ? 'active' : ''}`;
            btn.textContent = cat;
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeCategory = cat;
                renderProducts();
            });
            filterContainer.appendChild(btn);
        });
    }

    // Format Currency
    const formatMoney = (value) => {
        return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    // Render Products
    function renderProducts() {
        if (!productGrid) return;
        productGrid.innerHTML = '';

        const filtered = produtos.filter(p => {
            const matchCategory = activeCategory === 'Todos' || p.categoria === activeCategory;
            const matchSearch = p.nome.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                p.descricao.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCategory && matchSearch;
        });

        if (filtered.length === 0) {
            productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Nenhum produto encontrado.</p>';
            return;
        }

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card animate-up';
            card.innerHTML = `
                <div class="product-img-container">
                    <img src="${p.imagem}" alt="${p.nome}" class="product-img" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${p.categoria}</span>
                    <h3 class="product-title">${p.nome}</h3>
                    <p class="product-desc">${p.descricao}</p>
                    <div class="product-footer">
                        <span class="product-price">${formatMoney(p.preco)}</span>
                        <button class="add-to-cart" data-id="${p.id}" aria-label="Adicionar ao carrinho">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });

        // Add event listeners to new buttons
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                addToCart(id);
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderProducts();
        });
    }

    renderProducts();

    // 5. CARRINHO DE COMPRAS
    let cart = [];
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total-value');
    const cartCountElement = document.getElementById('cart-count');

    document.getElementById('open-cart-btn')?.addEventListener('click', () => {
        cartOverlay.classList.add('active');
        renderCart();
    });

    document.getElementById('close-cart-btn')?.addEventListener('click', () => {
        cartOverlay.classList.remove('active');
    });

    cartOverlay?.addEventListener('click', (e) => {
        if (e.target === cartOverlay) cartOverlay.classList.remove('active');
    });

    function addToCart(productId) {
        const product = produtos.find(p => p.id === productId);
        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantidade += 1;
        } else {
            cart.push({ ...product, quantidade: 1 });
        }

        updateCartCount();
        
        // Optional visual feedback
        const btn = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
        if(btn) {
            btn.style.backgroundColor = 'var(--primary)';
            btn.style.color = 'white';
            setTimeout(() => {
                btn.style.backgroundColor = 'transparent';
                btn.style.color = 'var(--primary)';
            }, 300);
        }
    }

    function updateCartItemQuantity(productId, delta) {
        const item = cart.find(i => i.id === productId);
        if (!item) return;

        item.quantidade += delta;
        if (item.quantidade <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        
        updateCartCount();
        renderCart();
    }

    function updateCartCount() {
        const totalItems = cart.reduce((acc, item) => acc + item.quantidade, 0);
        if(cartCountElement) cartCountElement.textContent = totalItems;
    }

    function renderCart() {
        if (!cartItemsContainer) return;
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Seu carrinho está vazio.</p>';
            cartTotalElement.textContent = 'R$ 0,00';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach(item => {
            total += item.preco * item.quantidade;
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.imagem}" alt="${item.nome}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.nome}</div>
                    <div class="cart-item-price">${formatMoney(item.preco)}</div>
                    <div class="cart-item-actions">
                        <button class="qty-btn minus" data-id="${item.id}">-</button>
                        <span>${item.quantidade}</span>
                        <button class="qty-btn plus" data-id="${item.id}">+</button>
                        <button class="remove-item" data-id="${item.id}">Remover</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(el);
        });

        cartTotalElement.textContent = formatMoney(total);

        // Events for cart actions
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => updateCartItemQuantity(parseInt(e.currentTarget.dataset.id), -1));
        });
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => updateCartItemQuantity(parseInt(e.currentTarget.dataset.id), 1));
        });
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                cart = cart.filter(i => i.id !== id);
                updateCartCount();
                renderCart();
            });
        });
    }

    // 6. WHATSAPP CHECKOUT
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Adicione produtos ao carrinho primeiro!');
            return;
        }

        let mensagem = `Olá, Seu José! Vim pelo seu novo site e gostaria de fazer o seguinte pedido:\n`;
        let total = 0;

        cart.forEach(item => {
            mensagem += `- ${item.quantidade}x ${item.nome} (${formatMoney(item.preco * item.quantidade)})\n`;
            total += item.preco * item.quantidade;
        });

        mensagem += `Total do Pedido: ${formatMoney(total)}\n`;
        mensagem += `Como faço para combinar o pagamento (Pix) e a entrega?`;
        
        const encodedMsg = encodeURIComponent(mensagem);
        const waUrl = `https://wa.me/${empresa.telefoneWhatsApp}?text=${encodedMsg}`;
        
        window.open(waUrl, '_blank');
    });

    // 7. WHATSAPP FLUTUANTE
    const waFloat = document.getElementById('whatsapp-float');
    if (waFloat && empresa.telefoneWhatsApp) {
        const msg = encodeURIComponent(empresa.mensagemWhatsApp || "Olá! Vim pelo site e gostaria de falar com vocês.");
        waFloat.href = `https://wa.me/${empresa.telefoneWhatsApp}?text=${msg}`;
    } else if (waFloat) {
        waFloat.style.display = 'none';
    }

    // 8. GALERIA LIGHTBOX
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    if (galleryGrid && galeria) {
        galeria.forEach(url => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.innerHTML = `<img src="${url}" alt="Foto da galeria" loading="lazy">`;
            item.addEventListener('click', () => {
                lightboxImg.src = url;
                lightbox.classList.add('active');
            });
            galleryGrid.appendChild(item);
        });
    }

    lightboxClose?.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.classList.remove('active');
    });

    // 8. FORMSPREE SUBMIT
    const form = document.getElementById('contact-form');
    if (form) {
        if(empresa.formspreeId) {
            form.action = `https://formspree.io/f/${empresa.formspreeId}`;
        }
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const status = document.getElementById('form-status');
            
            if(!empresa.formspreeId || empresa.formspreeId === "SEU_ID_AQUI") {
                status.textContent = "O formulário ainda não foi configurado pelo lojista.";
                status.className = "form-status error";
                return;
            }

            status.textContent = "Enviando...";
            status.className = "form-status";
            
            const formData = new FormData(form);
            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });
                
                if (response.ok) {
                    status.textContent = "Mensagem enviada com sucesso!";
                    status.className = "form-status success";
                    form.reset();
                } else {
                    status.textContent = "Ocorreu um erro ao enviar. Tente novamente.";
                    status.className = "form-status error";
                }
            } catch (error) {
                status.textContent = "Ocorreu um erro ao enviar. Verifique sua conexão.";
                status.className = "form-status error";
            }
        });
    }
});
