const configuracao = {
    empresa: {
        nome: "Cerâmicas do Seu José",
        slogan: "A tradição do Recôncavo Baiano moldada à mão.",
        logo: "", // Deixe vazio para usar texto ou coloque URL da imagem
        telefoneWhatsApp: "5571999990000",
        mensagemWhatsApp: "Olá, Seu José! Vim pelo seu novo site e gostaria de tirar uma dúvida.",
        emailContato: "teste@exemplo.com", // Email para o Formspree (Preencher depois)
        formspreeId: "SEU_ID_AQUI", // Ex: xbjeqowl (apenas o ID do endpoint)
        redesSociais: {
            instagram: "https://instagram.com/ceramicasdoseujose",
            facebook: ""
        },
        endereco: "Rodovia BA-420, Zona Rural, Maragogipe - BA.",
        googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124317.06019553648!2d-38.99120619379899!3d-12.756284643038676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x716616a67f0f625%3A0xe51de563b7c25096!2sMaragogipe%2C%20BA!5e0!3m2!1spt-BR!2sbr!4v1714659102431!5m2!1spt-BR!2sbr",
        googleAnalyticsId: "", // Ex: G-XXXXXXXXXX (Deixe vazio se não for usar)
        googleMeuNegocio: {
            ativo: true,
            nota: "4.9",
            totalAvaliacoes: 45,
            link: "https://maps.google.com/"
        },
        sobreCurto: "Sou José dos Santos. Há mais de 40 anos, transformo a terra da nossa região em peças que levam a cultura da Bahia para a casa das pessoas.",
        sobre: {
            titulo: "Feito à mão com alma nordestina",
            texto: "Sou José dos Santos, nascido e criado no coração do Recôncavo Baiano. Aprendi a amassar o barro e rodar o torno com o meu pai, que aprendeu com o meu avô. Há mais de 40 anos, transformo a terra da nossa região em panelas, potes e vasos que levam a cultura da Bahia para a casa das pessoas.\n\nDurante muito tempo, minhas vendas dependiam apenas da feira da cidade e de quem passava pela estrada. Hoje, com o apoio da rede NordeSite, a minha olaria está na internet. Cada peça que você vê aqui é feita com calma, suor e muito orgulho da nossa tradição. Compre do pequeno artesão e ajude a manter nossa cultura viva.",
            imagem: "assets/img/com_base_nesse_negócio__🏺_202605021152.jpeg"
        },
        diferenciais: [
            { icone: "heart", titulo: "Feito à Mão", texto: "Produtos 100% artesanais, moldados no torno." },
            { icone: "map-pin", titulo: "Do Recôncavo", texto: "Apoio direto à cultura e tradição oleira local." },
            { icone: "truck", titulo: "Entrega Cuidada", texto: "Embalagem reforçada para as peças de barro." }
        ]
    },
    estilo: {
        corPrimaria: "#E65100", // Laranja bem vibrante
        corSecundaria: "#F57C00", 
        corFundo: "#FAFAFA", // Branco/Bege claro
        corTexto: "#333333"
    },
    categorias: ["Todos", "Utilitários", "Decoração", "Kits"],
    produtos: [
        {
            id: 1,
            nome: "Panela de Barro para Moqueca (Média)",
            categoria: "Utilitários",
            preco: 85.00,
            descricao: "Panela tradicional, curada e pronta para uso. Ideal para moquecas e ensopados, mantendo a comida quente por muito mais tempo.",
            imagem: "assets/img/Cerâmicas_do_Seu_José_products_202605021152 (1).jpeg"
        },
        {
            id: 2,
            nome: "Moringa de Barro com Prato",
            categoria: "Utilitários",
            preco: 45.00,
            descricao: "Mantém a água sempre fresca. Acompanha o pratinho de base. Design rústico que decora a sua cozinha ou mesa de cabeceira.",
            imagem: "assets/img/Cerâmicas_do_Seu_José_products_202605021152 (2).jpeg"
        },
        {
            id: 3,
            nome: "Vaso Decorativo 'Maragogipe' (Grande)",
            categoria: "Decoração",
            preco: 120.00,
            descricao: "Peça decorativa de 60cm de altura com grafismos desenhados à mão. Perfeito para salas de estar e varandas.",
            imagem: "assets/img/Cerâmicas_do_Seu_José_products_202605021152 (3).jpeg"
        },
        {
            id: 4,
            nome: "Cumbucas para Caldo (Kit com 4 unidades)",
            categoria: "Kits",
            preco: 60.00,
            descricao: "Kit de tigelas pequenas, perfeitas para servir caldos, feijoadas ou petiscos. Resistentes e charmosas.",
            imagem: "assets/img/Cerâmicas_do_Seu_José_products_202605021152.jpeg"
        },
        {
            id: 5,
            nome: "Filtro de Barro Artesanal (8 Litros)",
            categoria: "Utilitários",
            preco: 150.00,
            descricao: "O clássico brasileiro. Água naturalmente fresca e filtrada. Acompanha duas velas e torneira.",
            imagem: "assets/img/Cerâmicas_do_Seu_José_products_202605021153.jpeg"
        }
    ],
    galeria: [
        "assets/img/Cerâmicas_do_Seu_José_products_202605021153 (1).jpeg",
        "assets/img/com_base_nesse_negócio__🏺_202605021152.jpeg",
        "assets/img/Cerâmicas_do_Seu_José_products_202605021152 (1).jpeg"
    ]
};
