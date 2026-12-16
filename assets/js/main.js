
/* =========================================
   URBAN BURGER — INTERACTIONS
   VEX Digital Solutions
========================================= */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    // RESET SCROLL ON PAGE RELOAD
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
    });
    const menuToggle = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('#primary-navigation');
    const languageSelect = document.querySelector('#language-select');
    const mobileBreakpoint = window.matchMedia('(max-width: 760px)');

    /* =====================================
   HEADER — SCROLL EFFECT
===================================== */

    const siteHeader = document.querySelector('.site-header');

    if (siteHeader) {
        const updateHeader = () => {
            siteHeader.classList.toggle(
                'is-scrolled',
                window.scrollY > 40
            );
        };

        window.addEventListener('scroll', updateHeader, {
            passive: true
        });

        updateHeader();
    }

    /* =====================================
       01. MOBILE NAVIGATION
    ===================================== */

    if (menuToggle && navigation) {
        const navigationLinks = navigation.querySelectorAll('a');

        const setMenuState = (isOpen) => {
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Fechar menu' : 'Abrir menu'
            );

            navigation.classList.toggle('is-open', isOpen);
        };

        menuToggle.addEventListener('click', () => {
            setMenuState(
                menuToggle.getAttribute('aria-expanded') !== 'true'
            );
        });

        navigationLinks.forEach((link) => {
            link.addEventListener('click', () => setMenuState(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') setMenuState(false);
        });

        document.addEventListener('click', (event) => {
            const clickedInsideHeader = event.target.closest('.site-header');
            const isOpen =
                menuToggle.getAttribute('aria-expanded') === 'true';

            if (!clickedInsideHeader && isOpen) {
                setMenuState(false);
            }
        });

        mobileBreakpoint.addEventListener('change', (event) => {
            if (!event.matches) setMenuState(false);
        });
    }

    /* =====================================
       02. TRANSLATIONS — PT / EN / FR
    ===================================== */

    const translations = {
        'pt-PT': {
            skip: 'Saltar para o conteúdo',
            navLabel: 'Navegação principal',
            languageLabel: 'Selecionar idioma',
            navHome: 'Início',
            navMenu: 'Menu',
            navAbout: 'Sobre',
            navContact: 'Contactos',
            navCta: 'Contactar',

            heroEyebrow: 'SABOR URBANO. IDENTIDADE ÚNICA.',
            heroLine1: 'O sabor da cidade,',
            heroLine2: 'sem limites.',
            heroDescription: 'Hambúrgueres artesanais, ingredientes selecionados e uma experiência feita para quem aprecia o verdadeiro sabor.',
            heroMenu: 'Explorar menu',
            heroContact: 'Falar connosco',

            menuEyebrow: 'O NOSSO SABOR, A TUA ESCOLHA',
            menuTitle: 'Descobre o nosso menu',
            menuDescription: 'Preparados para surpreender. Sabores intensos, combinações irresistíveis e ingredientes cuidadosamente selecionados.',
            discover: 'Descobrir produto',
            menuDisclaimer: 'Os preços apresentados são meramente demonstrativos.',
            talkToUs: 'Falar connosco',

            aboutEyebrow: 'A NOSSA IDENTIDADE',
            aboutTitle: 'Mais do que um hambúrguer.',
            aboutTitleAccent: 'Uma experiência urbana.',
            aboutLead: 'Acreditamos que um grande hambúrguer começa muito antes da primeira dentada.',
            aboutDescription1: 'Na Urban Burger, cada detalhe faz parte da experiência: a seleção dos ingredientes, a combinação dos sabores e o cuidado em cada preparação. Criámos um conceito inspirado na energia da cidade, para quem procura sabor, qualidade e personalidade.',
            aboutDescription2: 'Não seguimos fórmulas sem identidade. Valorizamos combinações marcantes, apresentação cuidada e uma experiência que merece ser repetida.',

            value1: 'Ingredientes selecionados',
            value1Text: 'Qualidade em cada combinação.',
            value2: 'Preparação cuidada',
            value2Text: 'Atenção ao detalhe em cada pedido.',
            value3: 'Paixão pelo sabor',
            value3Text: 'Uma identidade feita para marcar.',
            aboutCta: 'Descobrir o nosso menu',

            contactEyebrow: 'ESTAMOS À TUA DISPOSIÇÃO',
            contactTitle: 'Vamos conversar?',
            contactDescription: 'Tens alguma questão ou queres saber mais? Entra em contacto connosco.',
            location: 'Localização',
            addressPlaceholder: 'Adicionar endereço do restaurante',
            phone: 'Telefone',
            phonePlaceholder: 'Adicionar número de contacto',
            hours: 'Horário',
            hoursPlaceholder: 'Adicionar horário de funcionamento',
            contactCtaTitle: 'O próximo hambúrguer pode ser teu.',
            contactCtaText: 'Estamos prontos para te receber.',

            footerTagline: 'O SABOR DA CIDADE.',
            footerDescription: 'Sabor urbano, ingredientes selecionados e uma experiência com identidade própria.',
            footerHome: 'Início',
            footerMenu: 'Menu',
            footerAbout: 'Sobre',
            footerContact: 'Contactos',
            copyright: '© 2026 Urban Burger. Todos os direitos reservados.',
            backTop: 'Voltar ao topo'
        },

        en: {
            skip: 'Skip to content',
            navLabel: 'Main navigation',
            languageLabel: 'Select language',
            navHome: 'Home',
            navMenu: 'Menu',
            navAbout: 'About',
            navContact: 'Contact',
            navCta: 'Contact us',

            heroEyebrow: 'URBAN FLAVOUR. UNIQUE IDENTITY.',
            heroLine1: 'The taste of the city,',
            heroLine2: 'without limits.',
            heroDescription: 'Handcrafted burgers, carefully selected ingredients and an experience for those who appreciate real flavour.',
            heroMenu: 'Explore menu',
            heroContact: 'Get in touch',

            menuEyebrow: 'OUR FLAVOUR, YOUR CHOICE',
            menuTitle: 'Discover our menu',
            menuDescription: 'Made to surprise. Bold flavours, irresistible combinations and carefully selected ingredients.',
            discover: 'Discover product',
            menuDisclaimer: 'Displayed prices are for demonstration purposes only.',
            talkToUs: 'Get in touch',

            aboutEyebrow: 'OUR IDENTITY',
            aboutTitle: 'More than a burger.',
            aboutTitleAccent: 'An urban experience.',
            aboutLead: 'We believe a great burger begins long before the first bite.',
            aboutDescription1: 'At Urban Burger, every detail is part of the experience: ingredient selection, flavour combinations and care in every preparation. We created a concept inspired by the energy of the city for those who seek flavour, quality and personality.',
            aboutDescription2: 'We do not follow formulas without identity. We value bold combinations, thoughtful presentation and an experience worth repeating.',

            value1: 'Selected ingredients',
            value1Text: 'Quality in every combination.',
            value2: 'Careful preparation',
            value2Text: 'Attention to detail in every order.',
            value3: 'Passion for flavour',
            value3Text: 'An identity made to stand out.',
            aboutCta: 'Explore our menu',

            contactEyebrow: 'WE ARE HERE FOR YOU',
            contactTitle: 'Let’s talk?',
            contactDescription: 'Have a question or want to know more? Get in touch with us.',
            location: 'Location',
            addressPlaceholder: 'Add restaurant address',
            phone: 'Phone',
            phonePlaceholder: 'Add contact number',
            hours: 'Opening hours',
            hoursPlaceholder: 'Add opening hours',
            contactCtaTitle: 'Your next burger is waiting.',
            contactCtaText: 'We are ready to welcome you.',

            footerTagline: 'THE TASTE OF THE CITY.',
            footerDescription: 'Urban flavour, selected ingredients and an experience with its own identity.',
            footerHome: 'Home',
            footerMenu: 'Menu',
            footerAbout: 'About',
            footerContact: 'Contact',
            copyright: '© 2026 Urban Burger. All rights reserved.',
            backTop: 'Back to top'
        },

        fr: {
            skip: 'Aller au contenu',
            navLabel: 'Navigation principale',
            languageLabel: 'Choisir la langue',
            navHome: 'Accueil',
            navMenu: 'Menu',
            navAbout: 'À propos',
            navContact: 'Contacts',
            navCta: 'Nous contacter',

            heroEyebrow: 'SAVEUR URBAINE. IDENTITÉ UNIQUE.',
            heroLine1: 'Le goût de la ville,',
            heroLine2: 'sans limites.',
            heroDescription: 'Des burgers artisanaux, des ingrédients soigneusement sélectionnés et une expérience pour les amateurs de vrai goût.',
            heroMenu: 'Voir le menu',
            heroContact: 'Nous contacter',

            menuEyebrow: 'NOTRE SAVEUR, VOTRE CHOIX',
            menuTitle: 'Découvrez notre menu',
            menuDescription: 'Conçu pour surprendre. Des saveurs intenses, des associations irrésistibles et des ingrédients soigneusement sélectionnés.',
            discover: 'Découvrir le produit',
            menuDisclaimer: 'Les prix affichés sont donnés à titre indicatif.',
            talkToUs: 'Nous contacter',

            aboutEyebrow: 'NOTRE IDENTITÉ',
            aboutTitle: 'Bien plus qu’un burger.',
            aboutTitleAccent: 'Une expérience urbaine.',
            aboutLead: 'Nous croyons qu’un excellent burger commence bien avant la première bouchée.',
            aboutDescription1: 'Chez Urban Burger, chaque détail fait partie de l’expérience : le choix des ingrédients, les associations de saveurs et le soin apporté à chaque préparation. Un concept inspiré par l’énergie de la ville, pour ceux qui recherchent goût, qualité et personnalité.',
            aboutDescription2: 'Nous ne suivons pas de formules sans identité. Nous privilégions les associations marquantes, une présentation soignée et une expérience que l’on a envie de renouveler.',

            value1: 'Ingrédients sélectionnés',
            value1Text: 'La qualité dans chaque association.',
            value2: 'Préparation soignée',
            value2Text: 'Le souci du détail à chaque commande.',
            value3: 'Passion du goût',
            value3Text: 'Une identité qui se démarque.',
            aboutCta: 'Découvrir notre menu',

            contactEyebrow: 'NOUS SOMMES À VOTRE ÉCOUTE',
            contactTitle: 'Parlons ensemble ?',
            contactDescription: 'Une question ou envie d’en savoir plus ? Contactez-nous.',
            location: 'Adresse',
            addressPlaceholder: 'Ajouter l’adresse du restaurant',
            phone: 'Téléphone',
            phonePlaceholder: 'Ajouter le numéro de contact',
            hours: 'Horaires',
            hoursPlaceholder: 'Ajouter les horaires d’ouverture',
            contactCtaTitle: 'Votre prochain burger vous attend.',
            contactCtaText: 'Nous sommes prêts à vous accueillir.',

            footerTagline: 'LE GOÛT DE LA VILLE.',
            footerDescription: 'Saveur urbaine, ingrédients sélectionnés et une expérience avec sa propre identité.',
            footerHome: 'Accueil',
            footerMenu: 'Menu',
            footerAbout: 'À propos',
            footerContact: 'Contacts',
            copyright: '© 2026 Urban Burger. Tous droits réservés.',
            backTop: 'Retour en haut'
        }
    };

    const setText = (selector, value, index = 0) => {
        const element = document.querySelectorAll(selector)[index];
        if (element) element.textContent = value;
    };

    const setLastTextNode = (selector, value) => {
        const element = document.querySelector(selector);
        if (!element) return;

        const textNode = [...element.childNodes]
            .reverse()
            .find(node =>
                node.nodeType === Node.TEXT_NODE &&
                node.textContent.trim()
            );

        if (textNode) textNode.textContent = ` ${value}`;
    };

    const applyTranslations = (language) => {
        const t = translations[language] || translations['pt-PT'];

        document.documentElement.lang = language;

        document.querySelector('.skip-link')?.replaceChildren(
            document.createTextNode(t.skip)
        );

        document.querySelector('.primary-navigation')
            ?.setAttribute('aria-label', t.navLabel);

        languageSelect?.setAttribute('aria-label', t.languageLabel);

        const simple = [
            ['.nav-list li:nth-child(1) a span', 'navHome'],
            ['.nav-list li:nth-child(2) a span', 'navMenu'],
            ['.nav-list li:nth-child(3) a span', 'navAbout'],
            ['.nav-list li:nth-child(4) a span', 'navContact'],
            ['.header-actions > .btn span', 'navCta'],

            ['.hero__eyebrow', 'heroEyebrow'],
            ['.hero__title > span:first-child', 'heroLine1'],
            ['.hero__title-highlight', 'heroLine2'],
            ['.hero__description', 'heroDescription'],
            ['.hero__actions .btn-primary span', 'heroMenu'],
            ['.hero__actions .btn-secondary span', 'heroContact'],

            ['.menu-eyebrow', 'menuEyebrow'],
            ['.menu-title', 'menuTitle'],
            ['.menu-description', 'menuDescription'],
            ['.menu-footer > p', 'menuDisclaimer'],
            ['.menu-footer .btn span', 'talkToUs'],

            ['.about-lead', 'aboutLead'],
            ['.about-values .about-value:nth-child(1) h3', 'value1'],
            ['.about-values .about-value:nth-child(1) p', 'value1Text'],
            ['.about-values .about-value:nth-child(2) h3', 'value2'],
            ['.about-values .about-value:nth-child(2) p', 'value2Text'],
            ['.about-values .about-value:nth-child(3) h3', 'value3'],
            ['.about-values .about-value:nth-child(3) p', 'value3Text'],
            ['.about-cta span', 'aboutCta'],

            ['.contact-title', 'contactTitle'],
            ['.contact-description', 'contactDescription'],
            ['.contact-card:nth-child(1) h3', 'location'],
            ['.contact-card:nth-child(1) p', 'addressPlaceholder'],
            ['.contact-card:nth-child(2) h3', 'phone'],
            ['.contact-card:nth-child(2) p', 'phonePlaceholder'],
            ['.contact-card:nth-child(3) h3', 'hours'],
            ['.contact-card:nth-child(3) p', 'hoursPlaceholder'],
            ['.contact-cta h3', 'contactCtaTitle'],
            ['.contact-cta p', 'contactCtaText'],
            ['.contact-cta .btn span', 'heroMenu'],

            ['.footer-brand small', 'footerTagline'],
            ['.footer-description', 'footerDescription'],
            ['.footer-navigation a:nth-child(1)', 'footerHome'],
            ['.footer-navigation a:nth-child(2)', 'footerMenu'],
            ['.footer-navigation a:nth-child(3)', 'footerAbout'],
            ['.footer-navigation a:nth-child(4)', 'footerContact'],
            ['.back-to-top span', 'backTop']
        ];

        simple.forEach(([selector, key]) => setText(selector, t[key]));

        setLastTextNode('.about-eyebrow', t.aboutEyebrow);
        setLastTextNode('.contact-eyebrow', t.contactEyebrow);

        const aboutTitle = document.querySelector('.about-title');

        if (aboutTitle) {
            const firstText = [...aboutTitle.childNodes].find(
                node =>
                    node.nodeType === Node.TEXT_NODE &&
                    node.textContent.trim()
            );

            if (firstText) firstText.textContent = `${t.aboutTitle} `;

            const accent = aboutTitle.querySelector('span');
            if (accent) accent.textContent = t.aboutTitleAccent;
        }

        const descriptions = document.querySelectorAll('.about-description');

        if (descriptions[0]) {
            descriptions[0].textContent = t.aboutDescription1;
        }

        if (descriptions[1]) {
            descriptions[1].textContent = t.aboutDescription2;
        }

        const productDescriptions = {
            'pt-PT': [
                'Carne suculenta, queijo cheddar, alface fresca, tomate e molho especial da casa.',
                'Duas camadas de carne grelhada, queijo cheddar, cebola caramelizada e molho especial.',
                'Carne grelhada, bacon crocante, queijo, cebola e molho barbecue de sabor intenso.',
                'Frango crocante, alface, tomate e molho cremoso num pão macio e tostado.'
            ],
            en: [
                'Juicy beef, cheddar cheese, fresh lettuce, tomato and our signature house sauce.',
                'Two layers of grilled beef, cheddar cheese, caramelised onions and our special sauce.',
                'Grilled beef, crispy bacon, cheese, onions and rich barbecue sauce.',
                'Crispy chicken, lettuce, tomato and creamy sauce in a soft toasted bun.'
            ],
            fr: [
                'Bœuf juteux, cheddar, laitue fraîche, tomate et sauce spéciale maison.',
                'Deux steaks grillés, cheddar, oignons caramélisés et sauce spéciale.',
                'Bœuf grillé, bacon croustillant, fromage, oignons et sauce barbecue.',
                'Poulet croustillant, laitue, tomate et sauce crémeuse dans un pain moelleux toasté.'
            ]
        };

        document.querySelectorAll('.menu-card__description')
            .forEach((element, index) => {
                element.textContent =
                    productDescriptions[language]?.[index] ||
                    productDescriptions['pt-PT'][index];
            });

        document.querySelectorAll('.menu-card__link span')
            .forEach(element => {
                element.textContent = t.discover;
            });

        const productNames = [
            'Urban Classic',
            'Double Street',
            'Smokehouse',
            'Crispy Chicken'
        ];

        document.querySelectorAll('.menu-card__link')
            .forEach((element, index) => {
                element.setAttribute(
                    'aria-label',
                    `${t.discover}: ${productNames[index]}`
                );
            });

        const menuToggleButton = document.querySelector('.menu-toggle');

        if (menuToggleButton) {
            const isOpen =
                menuToggleButton.getAttribute('aria-expanded') === 'true';

            const labels = {
                'pt-PT': isOpen ? 'Fechar menu' : 'Abrir menu',
                en: isOpen ? 'Close menu' : 'Open menu',
                fr: isOpen ? 'Fermer le menu' : 'Ouvrir le menu'
            };

            menuToggleButton.setAttribute('aria-label', labels[language]);
        }

        const stamp = document.querySelector('.about-stamp small');

        if (stamp) {
            stamp.textContent = {
                'pt-PT': 'SABOR URBANO',
                en: 'URBAN FLAVOUR',
                fr: 'SAVEUR URBAINE'
            }[language];
        }

        const imageAlts = {
            'pt-PT': [
                'Hambúrguer artesanal com queijo e ingredientes frescos',
                'Hambúrguer clássico com queijo e vegetais',
                'Hambúrguer artesanal Double Street',
                'Hambúrguer artesanal com bacon',
                'Hambúrguer de frango crocante',
                'Hambúrguer artesanal preparado com ingredientes frescos'
            ],
            en: [
                'Handcrafted burger with cheese and fresh ingredients',
                'Classic burger with cheese and vegetables',
                'Double Street handcrafted burger',
                'Handcrafted burger with bacon',
                'Crispy chicken burger',
                'Handcrafted burger prepared with fresh ingredients'
            ],
            fr: [
                'Burger artisanal au fromage et ingrédients frais',
                'Burger classique au fromage et légumes',
                'Burger artisanal Double Street',
                'Burger artisanal au bacon',
                'Burger au poulet croustillant',
                'Burger artisanal préparé avec des ingrédients frais'
            ]
        };

        document.querySelectorAll('img').forEach((img, index) => {
            if (imageAlts[language]?.[index]) {
                img.alt = imageAlts[language][index];
            }
        });

        const copyright = document.querySelector('.footer-bottom > p');
        if (copyright) copyright.textContent = t.copyright;
    };

    if (languageSelect) {
        languageSelect.addEventListener('change', () => {
            applyTranslations(languageSelect.value);
        });

        applyTranslations(languageSelect.value || 'pt-PT');
    }

    /* =====================================
       03. SCROLL REVEAL
    ===================================== */

    const revealTargets = [
        '.menu-header',
        '.menu-card',
        '.menu-footer',
        '.about-visual',
        '.about-content',
        '.contact-heading',
        '.contact-card',
        '.contact-cta',
        '.footer-main'
    ];

    revealTargets.forEach(selector => {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.setAttribute('data-reveal', '');

            if (
                selector === '.menu-card' ||
                selector === '.contact-card'
            ) {
                element.style.setProperty(
                    '--reveal-delay',
                    `${index * 90}ms`
                );
            }
        });
    });

    const revealElements = document.querySelectorAll('[data-reveal]');

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if ('IntersectionObserver' in window && !reduceMotion) {
        document.documentElement.classList.add('js-reveal-enabled');

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -45px 0px'
            }
        );

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => {
            element.classList.add('is-revealed');
        });
    }

    /* =====================================
       04. LUCIDE ICONS
    ===================================== */

    if (window.lucide?.createIcons) {
        window.lucide.createIcons();
    }
});
