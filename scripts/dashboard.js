document.addEventListener('DOMContentLoaded', function () {
            
    const body = document.body;

    // --- Lógica del Menú Móvil (Contenido) ---
    const mobileMenuButton = document.getElementById('mobile-menu-button-dash');
    const mobileMenu = document.getElementById('mobile-menu-dash');
    
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function () {
            if(mobileMenu) mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Lógica del Menú Lateral (Sidebar) ---
    const sidebarContainer = document.getElementById('sidebar-container');
    const sidebar = document.getElementById('sidebar');
    const openSidebarButton = document.getElementById('sidebar-open-button');
    const closeSidebarButton = document.getElementById('sidebar-close-button');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    function showSidebar() {
        if (sidebarContainer) {
            sidebarContainer.classList.remove('hidden');
            body.classList.add('sidebar-open');
            setTimeout(() => {
                if (sidebar) sidebar.classList.remove('-translate-x-full');
                if (sidebarOverlay) sidebarOverlay.classList.remove('opacity-0');
            }, 10);
        }
    }

    function hideSidebar() {
        if (sidebarContainer) {
            body.classList.remove('sidebar-open');
            if (sidebar) sidebar.classList.add('-translate-x-full');
            if (sidebarOverlay) sidebarOverlay.classList.add('opacity-0');
            setTimeout(() => {
                sidebarContainer.classList.add('hidden');
            }, 300); // Esperar a que termine la transición
        }
    }

    if (openSidebarButton) openSidebarButton.addEventListener('click', showSidebar);
    if (closeSidebarButton) closeSidebarButton.addEventListener('click', hideSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', hideSidebar);


    // --- Lógica de Navegación por Pestañas (SPA) ---
    // ¡CORREGIDO! Ahora incluye .nav-link-sidebar
    const allNavLinks = document.querySelectorAll('.nav-link, .nav-link-mobile, .nav-link-sidebar');
    const pageSections = document.querySelectorAll('.page-section');

    function updateActivePage(targetId) {
        if (!targetId) return; 
        
        pageSections.forEach(section => {
            section.classList.remove('active');
        });

        const targetPage = document.getElementById(targetId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Actualizar links de la barra superior
        document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(link => {
            if (link.dataset.target === targetId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Actualizar links del sidebar
        document.querySelectorAll('.nav-link-sidebar').forEach(link => {
            if (link.dataset.target === targetId) {
                link.classList.add('bg-noduv-fondo', 'text-noduv-celeste');
            } else {
                link.classList.remove('bg-noduv-fondo', 'text-noduv-celeste');
            }
        });


        if (mobileMenu) mobileMenu.classList.add('hidden');
        hideSidebar(); // Cierra el sidebar al navegar
        window.scrollTo(0, 0);
    }

    allNavLinks.forEach(link => {
        // Ignorar enlaces de logout o externos
        if(link.id.includes('logout') || (link.href && link.href.includes('.html'))) return;
        
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
            const targetId = this.dataset.target;
            if (!targetId) return;
            
            window.location.hash = targetId.replace('-page', ''); 
            updateActivePage(targetId);
        });
    });

    function checkHash() {
        let targetId = window.location.hash.substring(1);
        if (!targetId) {
            targetId = 'inicio'; 
        }
        const validTargets = Array.from(allNavLinks).map(l => l.dataset.target).filter(Boolean);
        if (validTargets.includes(targetId + '-page')) {
             updateActivePage(targetId + '-page');
        } else {
            updateActivePage('inicio-page');
        }
    }

    checkHash();
    window.addEventListener('hashchange', checkHash);

    // --- Lógica para el Modal de Subida ---
    const uploadModal = document.getElementById('upload-modal');
    const openUploadBtnHeader = document.getElementById('open-upload-button-header');
    const openUploadBtnMobile = document.getElementById('open-upload-button-mobile');
    const openUploadBtnProfile = document.getElementById('open-upload-button-profile');
    const closeUploadBtn = document.getElementById('close-upload-modal');
    const uploadForm = document.getElementById('upload-form');

    function showUploadModal() {
        if(uploadModal) uploadModal.classList.remove('hidden');
    }
    function hideUploadModal() {
        if(uploadModal) uploadModal.classList.add('hidden');
    }

    if (openUploadBtnHeader) openUploadBtnHeader.addEventListener('click', showUploadModal);
    if (openUploadBtnMobile) openUploadBtnMobile.addEventListener('click', showUploadModal);
    if (openUploadBtnProfile) openUploadBtnProfile.addEventListener('click', showUploadModal);
    
    if (closeUploadBtn) closeUploadBtn.addEventListener('click', hideUploadModal);
    if (uploadModal) {
        uploadModal.addEventListener('click', (e) => { if (e.target === uploadModal) hideUploadModal(); });
    }
    if (uploadForm) {
        uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('¡Apunte subido (simulación)!');
            hideUploadModal();
        });
    }

    // --- Lógica para el Modal de Publicación (Comunidad) ---
    const postModal = document.getElementById('post-modal');
    const openPostBtn = document.getElementById('open-post-modal-button');
    const closePostBtn = document.getElementById('close-post-modal');
    const postForm = document.getElementById('post-form');

    function showPostModal() {
        if(postModal) postModal.classList.remove('hidden');
    }
    function hidePostModal() {
        if(postModal) postModal.classList.add('hidden');
    }

    if (openPostBtn) openPostBtn.addEventListener('click', showPostModal);
    if (closePostBtn) closePostBtn.addEventListener('click', hidePostModal);
    
    if (postModal) {
        postModal.addEventListener('click', (e) => { if (e.target === postModal) hidePostModal(); });
    }
    if (postForm) {
        postForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('¡Publicación creada (simulación)!');
            hidePostModal();
        });
    }

    // --- Lógica para el Modal de Cerrar Sesión ---
    const logoutConfirmModal = document.getElementById('logout-confirm-modal');
    const openLogoutModalButton = document.getElementById('sidebar-logout-button');
    const closeLogoutModalButton = document.getElementById('close-logout-modal-button');

    function showLogoutModal() {
        hideSidebar(); // Oculta el sidebar primero
        if (logoutConfirmModal) logoutConfirmModal.classList.remove('hidden');
    }
    function hideLogoutModal() {
        if (logoutConfirmModal) logoutConfirmModal.classList.add('hidden');
    }

    if (openLogoutModalButton) openLogoutModalButton.addEventListener('click', showLogoutModal);
    if (closeLogoutModalButton) closeLogoutModalButton.addEventListener('click', hideLogoutModal);
    if (logoutConfirmModal) {
        logoutConfirmModal.addEventListener('click', (e) => {
            if (e.target === logoutConfirmModal) hideLogoutModal();
        });
    }

    // --- Lógica para el Acordeón de Tips ---
    const tipsAccordion = document.getElementById('tips-accordion');
    if(tipsAccordion){
        tipsAccordion.addEventListener('click', (e) => {
            const item = e.target.closest('.accordion-item');
            if (!item) return;

            const allItems = tipsAccordion.querySelectorAll('.accordion-item');
            allItems.forEach(i => {
                if (i !== item && i.classList.contains('active')) {
                    i.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    }
    
    // --- Lógica para el Acordeón de Soporte ---
    const soporteAccordion = document.getElementById('soporte-accordion');
    if(soporteAccordion){
        soporteAccordion.addEventListener('click', (e) => {
            const item = e.target.closest('.accordion-item');
            if (!item) return;

            const allItems = soporteAccordion.querySelectorAll('.accordion-item');
            allItems.forEach(i => {
                if (i !== item && i.classList.contains('active')) {
                    i.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    }

});