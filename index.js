// Lamborghini Website Interactive Features
function start() {
    // Initialize all components
    initializeSliders();
    initializeNavigation();
    initializeOverlays();
    initializeMobileMenu();
    initializeCreateConfigurator();
    
    console.log('Lamborghini website initialized successfully');
}

// Main slider functionality (hero slider)
function initializeSliders() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const radioButtons = document.querySelectorAll('input[name="radio-btn"]');
    const autoButtons = document.querySelectorAll('.auto-btn');
    
    // Set initial state
    if (radioButtons.length > 0) {
        radioButtons[0].checked = true;
    }
    
    // Auto-play slider
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        if (radioButtons[currentSlide]) {
            radioButtons[currentSlide].checked = true;
        }
    }, 5000);
    
    // Manual navigation
    autoButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            currentSlide = index;
            radioButtons[index].checked = true;
        });
    });
    
    initializeSlider2();
}

// Second slider functionality (models slider)
function initializeSlider2() {
    const slides = document.querySelectorAll('.slide2');
    const leftBtn = document.querySelector('.btn-left');
    const rightBtn = document.querySelector('.btn-right');
    const textContainers = document.querySelectorAll('.text-container');
    let currentIndex = 2; // Start with middle slide active
    
    function updateSlider(newIndex) {
        // Remove active class from all slides and text containers
        slides.forEach(slide => slide.classList.remove('active'));
        textContainers.forEach(container => container.classList.remove('active'));
        
        // Add active class to current slide and corresponding text
        if (slides[newIndex]) {
            slides[newIndex].classList.add('active');
        }
        if (textContainers[newIndex]) {
            textContainers[newIndex].classList.add('active');
        }
        
        currentIndex = newIndex;
    }
    
    if (leftBtn) {
        leftBtn.addEventListener('click', () => {
            const newIndex = currentIndex > 0 ? currentIndex - 1 : slides.length - 1;
            updateSlider(newIndex);
        });
    }
    
    if (rightBtn) {
        rightBtn.addEventListener('click', () => {
            const newIndex = currentIndex < slides.length - 1 ? currentIndex + 1 : 0;
            updateSlider(newIndex);
        });
    }
    
    // Auto-play for slider2
    setInterval(() => {
        const newIndex = currentIndex < slides.length - 1 ? currentIndex + 1 : 0;
        updateSlider(newIndex);
    }, 4000);
}

// Navigation menu functionality
function initializeNavigation() {
    // Main navigation hover effects
    const navItems = document.querySelectorAll('.header-nav-left__item a');
    const menuItems = document.querySelectorAll('.header-menu-item');
    
    navItems.forEach(navItem => {
        const targetClass = navItem.className;
        const targetMenu = document.getElementById(targetClass);
        
        if (targetMenu) {
            navItem.addEventListener('mouseenter', () => {
                // Hide all menus first
                menuItems.forEach(menu => menu.style.display = 'none');
                // Show target menu
                targetMenu.style.display = 'flex';
            });
        }
    });
    
    // Hide menus when not hovering
    const headerNav = document.querySelector('.header-nav');
    const headerMenu = document.querySelector('.header-menu');
    
    if (headerNav && headerMenu) {
        document.addEventListener('mouseover', (e) => {
            if (!headerNav.contains(e.target) && !headerMenu.contains(e.target)) {
                menuItems.forEach(menu => menu.style.display = 'none');
            }
        });
    }
    
    // Submenu functionality
    initializeSubmenus();
}

// Submenu hover effects
function initializeSubmenus() {
    const menuLinks = document.querySelectorAll('.header-menu-item__list a');
    
    menuLinks.forEach(link => {
        const targetId = link.className;
        const targetSubmenu = document.getElementById(targetId);
        
        if (targetSubmenu) {
            link.addEventListener('mouseenter', () => {
                // Hide all submenus in this menu first
                const parentMenu = link.closest('.header-menu-item');
                const allSubmenus = parentMenu.querySelectorAll('.menu-sub-item');
                allSubmenus.forEach(submenu => submenu.style.display = 'none');
                
                // Show target submenu
                targetSubmenu.style.display = 'block';
            });
        }
    });
}

// Overlay functionality (search, message, hamburger menu)
function initializeOverlays() {
    // Message icon overlay
    const msgIcon = document.querySelector('.msg-icon-header');
    const msgOverlay = document.getElementById('msg-icon-header');
    const maskHeader = document.querySelector('.maskHeader');
    
    if (msgIcon && msgOverlay) {
        msgIcon.addEventListener('click', (e) => {
            e.preventDefault();
            msgOverlay.classList.add('active');
            if (maskHeader) maskHeader.style.display = 'block';
        });
    }
    
    // Search icon overlay
    const searchIcon = document.querySelector('.search-icon-header');
    const searchOverlay = document.getElementById('search-icon-header');
    
    if (searchIcon && searchOverlay) {
        searchIcon.addEventListener('click', (e) => {
            e.preventDefault();
            searchOverlay.classList.add('active');
        });
    }
    
    // Hamburger menu overlay
    const barsIcon = document.querySelector('.bars-icon-header');
    const barsOverlay = document.getElementById('bars-icon-header');
    
    if (barsIcon && barsOverlay) {
        barsIcon.addEventListener('click', (e) => {
            e.preventDefault();
            barsOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close overlays
    const exitIcons = document.querySelectorAll('.exit-icon-header');
    
    exitIcons.forEach(exitIcon => {
        exitIcon.addEventListener('click', (e) => {
            e.preventDefault();
            closeAllOverlays();
        });
    });
    
    // Close overlays when clicking on mask
    if (maskHeader) {
        maskHeader.addEventListener('click', () => {
            closeAllOverlays();
        });
    }
    
    // Message form functionality
    initializeMessageForm();
}

function closeAllOverlays() {
    const overlays = [
        document.getElementById('msg-icon-header'),
        document.getElementById('search-icon-header'),
        document.getElementById('bars-icon-header')
    ];
    
    overlays.forEach(overlay => {
        if (overlay) overlay.classList.remove('active');
    });
    
    const maskHeader = document.querySelector('.maskHeader');
    if (maskHeader) maskHeader.style.display = 'none';
    
    document.body.style.overflow = 'auto';
}

// Message form functionality
function initializeMessageForm() {
    const sendButton = document.querySelector('.side-bar-msg__input button');
    const textarea = document.getElementById('input-text');
    const chooseItems = document.querySelectorAll('.side-bar-msg__des-choose-item');
    
    if (sendButton && textarea) {
        sendButton.addEventListener('click', (e) => {
            e.preventDefault();
            const message = textarea.value.trim();
            if (message) {
                // Simulate AI response
                showAIResponse(message);
                textarea.value = '';
            }
        });
        
        textarea.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendButton.click();
            }
        });
    }
    
    // Quick choice buttons
    chooseItems.forEach(item => {
        item.addEventListener('click', () => {
            const choice = item.textContent.trim();
            if (textarea) {
                textarea.value = `Tell me about ${choice.toLowerCase()}`;
                sendButton.click();
            }
        });
    });
}

function showAIResponse(message) {
    const responseArea = document.querySelector('.side-bar-msg__des-text');
    if (responseArea) {
        const userMessage = document.createElement('div');
        userMessage.className = 'side-bar-msg__des-text-item user';
        userMessage.innerHTML = `
            <span class="logo">U</span>
            <span class="text">${message}</span>
        `;
        responseArea.appendChild(userMessage);
        
        // Simulate AI typing delay
        setTimeout(() => {
            const aiResponse = document.createElement('div');
            aiResponse.className = 'side-bar-msg__des-text-item';
            aiResponse.innerHTML = `
                <span class="logo">L</span>
                <span class="text">Thank you for your question about "${message}". Our team will provide you with detailed information about this topic.</span>
            `;
            responseArea.appendChild(aiResponse);
            
            // Scroll to bottom
            responseArea.scrollTop = responseArea.scrollHeight;
        }, 1000);
    }
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileNavItems = document.querySelectorAll('.nav-item');
    const mobileMenus = document.querySelectorAll('.header-menu-sdevice-item');
    const backButtons = document.querySelectorAll('.menu-sdevice-back');
    const socialItems = document.querySelectorAll('.social-item');
    
    // Mobile navigation
    mobileNavItems.forEach(item => {
        const chevron = item.querySelector('.fas.fa-chevron-right');
        if (chevron) {
            item.addEventListener('click', () => {
                const className = item.querySelector('span').className;
                const targetMenu = document.getElementById(className);
                
                if (targetMenu) {
                    // Hide main nav
                    document.querySelector('.nav-list').style.transform = 'translateX(-100%)';
                    // Show target menu
                    targetMenu.style.transform = 'translateX(0)';
                }
            });
        }
    });
    
    // Back buttons
    backButtons.forEach(backBtn => {
        backBtn.addEventListener('click', () => {
            // Hide all submenus
            mobileMenus.forEach(menu => {
                menu.style.transform = 'translateX(100%)';
            });
            // Show main nav
            document.querySelector('.nav-list').style.transform = 'translateX(0)';
        });
    });
    
    // Mobile submenu functionality
    initializeMobileSubmenus();
    
    // Social items toggle
    socialItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
}

function initializeMobileSubmenus() {
    const mobileSubLinks = document.querySelectorAll('.menu-sdevice-box a');
    
    mobileSubLinks.forEach(link => {
        const chevron = link.parentElement.querySelector('.fas.fa-chevron-right');
        if (chevron) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.className;
                const targetSubmenu = document.getElementById(targetId);
                
                if (targetSubmenu) {
                    // Toggle submenu visibility
                    const isVisible = targetSubmenu.style.display === 'block';
                    targetSubmenu.style.display = isVisible ? 'none' : 'block';
                    
                    // Rotate chevron
                    chevron.style.transform = isVisible ? 'rotate(0deg)' : 'rotate(90deg)';
                }
            });
        }
    });
}

// Create/Configurator functionality
function initializeCreateConfigurator() {
    const radioButtons = document.querySelectorAll('input[name="radio-btn-create"]');
    const navLabels = document.querySelectorAll('.content-create-nav__choose-name');
    const containers = document.querySelectorAll('.content-create-container');
    
    // Navigation labels click handlers
    navLabels.forEach((label, index) => {
        label.addEventListener('click', () => {
            // Remove active class from all labels
            navLabels.forEach(l => l.classList.remove('active'));
            // Add active class to clicked label
            label.classList.add('active');
            
            // Check corresponding radio button
            if (radioButtons[index]) {
                radioButtons[index].checked = true;
            }
            
            updateConfiguratorDisplay(index);
        });
    });
    
    // Radio button change handlers
    radioButtons.forEach((radio, index) => {
        radio.addEventListener('change', () => {
            if (radio.checked) {
                updateConfiguratorDisplay(index);
                
                // Update nav labels
                navLabels.forEach(l => l.classList.remove('active'));
                if (navLabels[index]) {
                    navLabels[index].classList.add('active');
                }
            }
        });
    });
    
    function updateConfiguratorDisplay(activeIndex) {
        containers.forEach((container, index) => {
            if (index === activeIndex) {
                container.style.opacity = '1';
                container.style.visibility = 'visible';
            } else {
                container.style.opacity = '0';
                container.style.visibility = 'hidden';
            }
        });
    }
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-icon-header-input input');
    const searchButton = document.querySelector('.search-icon-heade-input-btn');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                // Simulate search
                console.log('Searching for:', query);
                alert(`Searching for: ${query}`);
            }
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchButton.click();
            }
        });
    }
}

// Settings functionality
function initializeSettings() {
    const textSizeButtons = document.querySelectorAll('.bars-overplay-set__item .icon');
    const transitionButtons = document.querySelectorAll('.bars-overplay-set__item:last-child .icon');
    
    // Text size controls
    textSizeButtons.forEach(btn => {
        if (btn.classList.contains('fa-plus') || btn.classList.contains('fa-minus')) {
            btn.addEventListener('click', () => {
                const isPlus = btn.classList.contains('fa-plus');
                const currentSize = parseFloat(getComputedStyle(document.body).fontSize);
                const newSize = isPlus ? currentSize + 1 : Math.max(currentSize - 1, 12);
                document.body.style.fontSize = newSize + 'px';
                
                // Update active state
                const parent = btn.parentElement;
                parent.querySelectorAll('.icon').forEach(i => i.classList.remove('active'));
                btn.classList.add('active');
            });
        }
    });
    
    // Transition controls
    transitionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const isCheck = btn.classList.contains('fa-check');
            
            // Toggle transitions
            if (isCheck) {
                document.body.classList.add('no-transitions');
            } else {
                document.body.classList.remove('no-transitions');
            }
            
            // Update active state
            const parent = btn.parentElement;
            parent.querySelectorAll('.icon').forEach(i => i.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// Language switcher
function initializeLanguage() {
    const languageLinks = document.querySelectorAll('.bars-overplay-lan a');
    
    languageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active from all
            languageLinks.forEach(l => l.classList.remove('active'));
            // Add active to clicked
            link.classList.add('active');
            
            const language = link.textContent.trim();
            console.log('Language changed to:', language);
            
            // Here you could implement actual language switching
            // For now, just show an alert
            alert(`Language changed to: ${language}`);
        });
    });
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Lamborghini Website Interactive Features
function start() {
    // Initialize all components
    initializeSliders();
    initializeNavigation();
    initializeOverlays();
    initializeMobileMenu();
    initializeCreateConfigurator();
    
    console.log('Lamborghini website initialized successfully');
}

// Main slider functionality (hero slider)
function initializeSliders() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const radioButtons = document.querySelectorAll('input[name="radio-btn"]');
    const autoButtons = document.querySelectorAll('.auto-btn');
    
    // Set initial state
    if (radioButtons.length > 0) {
        radioButtons[0].checked = true;
    }
    
    // Auto-play slider
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        if (radioButtons[currentSlide]) {
            radioButtons[currentSlide].checked = true;
        }
    }, 5000);
    
    // Manual navigation
    autoButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            currentSlide = index;
            radioButtons[index].checked = true;
        });
    });
    
    initializeSlider2();
}

// Second slider functionality (models slider)
function initializeSlider2() {
    const slides = document.querySelectorAll('.slide2');
    const leftBtn = document.querySelector('.btn-left');
    const rightBtn = document.querySelector('.btn-right');
    const textContainers = document.querySelectorAll('.text-container');
    let currentIndex = 2; // Start with middle slide active
    
    function updateSlider(newIndex) {
        // Remove active class from all slides and text containers
        slides.forEach(slide => slide.classList.remove('active'));
        textContainers.forEach(container => container.classList.remove('active'));
        
        // Add active class to current slide and corresponding text
        if (slides[newIndex]) {
            slides[newIndex].classList.add('active');
        }
        if (textContainers[newIndex]) {
            textContainers[newIndex].classList.add('active');
        }
        
        currentIndex = newIndex;
    }
    
    if (leftBtn) {
        leftBtn.addEventListener('click', () => {
            const newIndex = currentIndex > 0 ? currentIndex - 1 : slides.length - 1;
            updateSlider(newIndex);
        });
    }
    
    if (rightBtn) {
        rightBtn.addEventListener('click', () => {
            const newIndex = currentIndex < slides.length - 1 ? currentIndex + 1 : 0;
            updateSlider(newIndex);
        });
    }
    
    // Auto-play for slider2
    setInterval(() => {
        const newIndex = currentIndex < slides.length - 1 ? currentIndex + 1 : 0;
        updateSlider(newIndex);
    }, 4000);
}

// Navigation menu functionality
function initializeNavigation() {
    // Main navigation hover effects
    const navItems = document.querySelectorAll('.header-nav-left__item a');
    const menuItems = document.querySelectorAll('.header-menu-item');
    const headerMenu = document.querySelector('.header-menu');
    
    // Show header menu on any nav item hover
    navItems.forEach(navItem => {
        const targetClass = navItem.className;
        const targetMenu = document.getElementById(targetClass);
        
        navItem.addEventListener('mouseenter', () => {
            // Show the entire header menu container
            if (headerMenu) {
                headerMenu.style.display = 'flex';
                headerMenu.style.opacity = '1';
                headerMenu.style.visibility = 'visible';
            }
            
            // Hide all menu items first
            menuItems.forEach(menu => {
                menu.style.display = 'none';
                menu.style.opacity = '0';
            });
            
            // Show target menu item
            if (targetMenu) {
                targetMenu.style.display = 'flex';
                targetMenu.style.opacity = '1';
            }
        });
        
        // Also handle click events for better mobile support
        navItem.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (headerMenu) {
                headerMenu.style.display = 'flex';
                headerMenu.style.opacity = '1';
                headerMenu.style.visibility = 'visible';
            }
            
            menuItems.forEach(menu => {
                menu.style.display = 'none';
                menu.style.opacity = '0';
            });
            
            if (targetMenu) {
                targetMenu.style.display = 'flex';
                targetMenu.style.opacity = '1';
            }
        });
    });
    
    // Hide menus when not hovering over nav or menu area
    const headerNav = document.querySelector('.header-nav');
    
    document.addEventListener('mouseover', (e) => {
        if (headerNav && headerMenu) {
            if (!headerNav.contains(e.target) && !headerMenu.contains(e.target)) {
                headerMenu.style.display = 'none';
                headerMenu.style.opacity = '0';
                headerMenu.style.visibility = 'hidden';
                
                menuItems.forEach(menu => {
                    menu.style.display = 'none';
                    menu.style.opacity = '0';
                });
            }
        }
    });
    
    // Keep menu visible when hovering over it
    if (headerMenu) {
        headerMenu.addEventListener('mouseenter', () => {
            headerMenu.style.display = 'flex';
            headerMenu.style.opacity = '1';
            headerMenu.style.visibility = 'visible';
        });
        
        headerMenu.addEventListener('mouseleave', () => {
            headerMenu.style.display = 'none';
            headerMenu.style.opacity = '0';
            headerMenu.style.visibility = 'hidden';
            
            menuItems.forEach(menu => {
                menu.style.display = 'none';
                menu.style.opacity = '0';
            });
        });
    }
    
    // Submenu functionality
    initializeSubmenus();
}

// Submenu hover effects
function initializeSubmenus() {
    const menuLinks = document.querySelectorAll('.header-menu-item__list a');
    
    menuLinks.forEach(link => {
        const targetId = link.className;
        const targetSubmenu = document.getElementById(targetId);
        
        if (targetSubmenu) {
            link.addEventListener('mouseenter', () => {
                // Hide all submenus in this parent menu first
                const parentMenu = link.closest('.header-menu-item');
                if (parentMenu) {
                    const allSubmenus = parentMenu.querySelectorAll('.menu-sub-item');
                    allSubmenus.forEach(submenu => {
                        submenu.style.display = 'none';
                        submenu.style.opacity = '0';
                    });
                    
                    // Show target submenu
                    targetSubmenu.style.display = 'block';
                    targetSubmenu.style.opacity = '1';
                }
            });
            
            // Also handle click for mobile
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const parentMenu = link.closest('.header-menu-item');
                if (parentMenu) {
                    const allSubmenus = parentMenu.querySelectorAll('.menu-sub-item');
                    allSubmenus.forEach(submenu => {
                        submenu.style.display = 'none';
                        submenu.style.opacity = '0';
                    });
                    
                    targetSubmenu.style.display = 'block';
                    targetSubmenu.style.opacity = '1';
                }
            });
        }
        
        // Handle links without submenus
        if (!targetSubmenu) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Navigating to:', link.textContent);
                // Here you can add actual navigation logic
                alert('Navigating to: ' + link.textContent);
            });
        }
    });
    
    // Handle submenu links
    const submenuLinks = document.querySelectorAll('.menu-sub-item a');
    submenuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Navigating to submenu item:', link.textContent);
            alert('Navigating to: ' + link.textContent);
        });
    });
}

// Overlay functionality (search, message, hamburger menu)
function initializeOverlays() {
    // Message icon overlay
    const msgIcon = document.querySelector('.msg-icon-header');
    const msgOverlay = document.getElementById('msg-icon-header');
    const maskHeader = document.querySelector('.maskHeader');
    
    if (msgIcon && msgOverlay) {
        msgIcon.addEventListener('click', (e) => {
            e.preventDefault();
            msgOverlay.classList.add('active');
            if (maskHeader) maskHeader.style.display = 'block';
        });
    }
    
    // Search icon overlay
    const searchIcon = document.querySelector('.search-icon-header');
    const searchOverlay = document.getElementById('search-icon-header');
    
    if (searchIcon && searchOverlay) {
        searchIcon.addEventListener('click', (e) => {
            e.preventDefault();
            searchOverlay.classList.add('active');
        });
    }
    
    // Hamburger menu overlay
    const barsIcon = document.querySelector('.bars-icon-header');
    const barsOverlay = document.getElementById('bars-icon-header');
    
    if (barsIcon && barsOverlay) {
        barsIcon.addEventListener('click', (e) => {
            e.preventDefault();
            barsOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close overlays
    const exitIcons = document.querySelectorAll('.exit-icon-header');
    
    exitIcons.forEach(exitIcon => {
        exitIcon.addEventListener('click', (e) => {
            e.preventDefault();
            closeAllOverlays();
        });
    });
    
    // Close overlays when clicking on mask
    if (maskHeader) {
        maskHeader.addEventListener('click', () => {
            closeAllOverlays();
        });
    }
    
    // Message form functionality
    initializeMessageForm();
}

function closeAllOverlays() {
    const overlays = [
        document.getElementById('msg-icon-header'),
        document.getElementById('search-icon-header'),
        document.getElementById('bars-icon-header')
    ];
    
    overlays.forEach(overlay => {
        if (overlay) overlay.classList.remove('active');
    });
    
    const maskHeader = document.querySelector('.maskHeader');
    if (maskHeader) maskHeader.style.display = 'none';
    
    document.body.style.overflow = 'auto';
}

// Message form functionality
function initializeMessageForm() {
    const sendButton = document.querySelector('.side-bar-msg__input button');
    const textarea = document.getElementById('input-text');
    const chooseItems = document.querySelectorAll('.side-bar-msg__des-choose-item');
    
    if (sendButton && textarea) {
        sendButton.addEventListener('click', (e) => {
            e.preventDefault();
            const message = textarea.value.trim();
            if (message) {
                // Simulate AI response
                showAIResponse(message);
                textarea.value = '';
            }
        });
        
        textarea.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendButton.click();
            }
        });
    }
    
    // Quick choice buttons
    chooseItems.forEach(item => {
        item.addEventListener('click', () => {
            const choice = item.textContent.trim();
            if (textarea) {
                textarea.value = `Tell me about ${choice.toLowerCase()}`;
                sendButton.click();
            }
        });
    });
}

function showAIResponse(message) {
    const responseArea = document.querySelector('.side-bar-msg__des-text');
    if (responseArea) {
        const userMessage = document.createElement('div');
        userMessage.className = 'side-bar-msg__des-text-item user';
        userMessage.innerHTML = `
            <span class="logo">U</span>
            <span class="text">${message}</span>
        `;
        responseArea.appendChild(userMessage);
        
        // Simulate AI typing delay
        setTimeout(() => {
            const aiResponse = document.createElement('div');
            aiResponse.className = 'side-bar-msg__des-text-item';
            aiResponse.innerHTML = `
                <span class="logo">L</span>
                <span class="text">Thank you for your question about "${message}". Our team will provide you with detailed information about this topic.</span>
            `;
            responseArea.appendChild(aiResponse);
            
            // Scroll to bottom
            responseArea.scrollTop = responseArea.scrollHeight;
        }, 1000);
    }
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileNavItems = document.querySelectorAll('.nav-item');
    const mobileMenus = document.querySelectorAll('.header-menu-sdevice-item');
    const backButtons = document.querySelectorAll('.menu-sdevice-back');
    const socialItems = document.querySelectorAll('.social-item');
    
    // Mobile navigation
    mobileNavItems.forEach(item => {
        const chevron = item.querySelector('.fas.fa-chevron-right');
        if (chevron) {
            item.addEventListener('click', () => {
                const className = item.querySelector('span').className;
                const targetMenu = document.getElementById(className);
                
                if (targetMenu) {
                    // Hide main nav
                    document.querySelector('.nav-list').style.transform = 'translateX(-100%)';
                    // Show target menu
                    targetMenu.style.transform = 'translateX(0)';
                }
            });
        }
    });
    
    // Back buttons
    backButtons.forEach(backBtn => {
        backBtn.addEventListener('click', () => {
            // Hide all submenus
            mobileMenus.forEach(menu => {
                menu.style.transform = 'translateX(100%)';
            });
            // Show main nav
            document.querySelector('.nav-list').style.transform = 'translateX(0)';
        });
    });
    
    // Mobile submenu functionality
    initializeMobileSubmenus();
    
    // Social items toggle
    socialItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
}

function initializeMobileSubmenus() {
    const mobileSubLinks = document.querySelectorAll('.menu-sdevice-box a');
    
    mobileSubLinks.forEach(link => {
        const chevron = link.parentElement.querySelector('.fas.fa-chevron-right');
        if (chevron) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.className;
                const targetSubmenu = document.getElementById(targetId);
                
                if (targetSubmenu) {
                    // Toggle submenu visibility
                    const isVisible = targetSubmenu.style.display === 'block';
                    targetSubmenu.style.display = isVisible ? 'none' : 'block';
                    
                    // Rotate chevron
                    chevron.style.transform = isVisible ? 'rotate(0deg)' : 'rotate(90deg)';
                }
            });
        }
    });
}

// Create/Configurator functionality
function initializeCreateConfigurator() {
    const radioButtons = document.querySelectorAll('input[name="radio-btn-create"]');
    const navLabels = document.querySelectorAll('.content-create-nav__choose-name');
    const containers = document.querySelectorAll('.content-create-container');
    
    // Navigation labels click handlers
    navLabels.forEach((label, index) => {
        label.addEventListener('click', () => {
            // Remove active class from all labels
            navLabels.forEach(l => l.classList.remove('active'));
            // Add active class to clicked label
            label.classList.add('active');
            
            // Check corresponding radio button
            if (radioButtons[index]) {
                radioButtons[index].checked = true;
            }
            
            updateConfiguratorDisplay(index);
        });
    });
    
    // Radio button change handlers
    radioButtons.forEach((radio, index) => {
        radio.addEventListener('change', () => {
            if (radio.checked) {
                updateConfiguratorDisplay(index);
                
                // Update nav labels
                navLabels.forEach(l => l.classList.remove('active'));
                if (navLabels[index]) {
                    navLabels[index].classList.add('active');
                }
            }
        });
    });
    
    function updateConfiguratorDisplay(activeIndex) {
        containers.forEach((container, index) => {
            if (index === activeIndex) {
                container.style.opacity = '1';
                container.style.visibility = 'visible';
            } else {
                container.style.opacity = '0';
                container.style.visibility = 'hidden';
            }
        });
    }
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-icon-header-input input');
    const searchButton = document.querySelector('.search-icon-heade-input-btn');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                // Simulate search
                console.log('Searching for:', query);
                alert(`Searching for: ${query}`);
            }
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchButton.click();
            }
        });
    }
}

// Settings functionality
function initializeSettings() {
    const textSizeButtons = document.querySelectorAll('.bars-overplay-set__item .icon');
    const transitionButtons = document.querySelectorAll('.bars-overplay-set__item:last-child .icon');
    
    // Text size controls
    textSizeButtons.forEach(btn => {
        if (btn.classList.contains('fa-plus') || btn.classList.contains('fa-minus')) {
            btn.addEventListener('click', () => {
                const isPlus = btn.classList.contains('fa-plus');
                const currentSize = parseFloat(getComputedStyle(document.body).fontSize);
                const newSize = isPlus ? currentSize + 1 : Math.max(currentSize - 1, 12);
                document.body.style.fontSize = newSize + 'px';
                
                // Update active state
                const parent = btn.parentElement;
                parent.querySelectorAll('.icon').forEach(i => i.classList.remove('active'));
                btn.classList.add('active');
            });
        }
    });
    
    // Transition controls
    transitionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const isCheck = btn.classList.contains('fa-check');
            
            // Toggle transitions
            if (isCheck) {
                document.body.classList.add('no-transitions');
            } else {
                document.body.classList.remove('no-transitions');
            }
            
            // Update active state
            const parent = btn.parentElement;
            parent.querySelectorAll('.icon').forEach(i => i.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// Language switcher
function initializeLanguage() {
    const languageLinks = document.querySelectorAll('.bars-overplay-lan a');
    
    languageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active from all
            languageLinks.forEach(l => l.classList.remove('active'));
            // Add active to clicked
            link.classList.add('active');
            
            const language = link.textContent.trim();
            console.log('Language changed to:', language);
            
            // Here you could implement actual language switching
            // For now, just show an alert
            alert(`Language changed to: ${language}`);
        });
    });
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize additional features on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initializeSearch();
    initializeSettings();
    initializeLanguage();
    initializeSmoothScrolling();
    
    // Add CSS for better transitions
    const style = document.createElement('style');
    style.textContent = `
        .no-transitions * {
            transition: none !important;
            animation: none !important;
        }
        
        .side-bar-msg__des-text {
            max-height: 300px;
            overflow-y: auto;
        }
        
        .side-bar-msg__des-text-item.user {
            background-color: rgba(255, 255, 255, 0.1);
            margin: 5px 0;
            padding: 10px;
            border-radius: 5px;
        }
        
        .header-menu-item {
            display: none;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .header-menu {
            display: none;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .menu-sub-item {
            display: none;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .slide2.active {
            opacity: 1;
            transform: scale(1);
        }
        
        .slide2:not(.active) {
            opacity: 0.7;
            transform: scale(0.8);
        }
        
        .text-container {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        
        .text-container.active {
            opacity: 1;
        }
        
        .header-menu-sdevice-item {
            transform: translateX(100%);
            transition: transform 0.3s ease;
        }
        
        .menu-sub-sdevice-item {
            display: none;
            padding-left: 20px;
            margin-top: 10px;
        }
        
        .content-create-container {
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        
        .bars-overplay.active,
        .search-overplay.active,
        .side-bar-msg.active {
            display: flex;
            opacity: 1;
        }
        
        .maskHeader {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 999;
        }
    `;
    document.head.appendChild(style);
});

// Export for external use if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { start };
}