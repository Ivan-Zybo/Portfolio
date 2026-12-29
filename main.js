const mobileButton = document.querySelector('.mobile-button');
const mobileCloseBtn = document.querySelector('.mobile-close-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileIcons = document.querySelectorAll('.mobile-btn');
const body = document.body;

function setMobileMenuState(isOpen) {
    if (!mobileMenu || !mobileButton) return;
    mobileMenu.classList.toggle('hide', !isOpen);
    body.classList.toggle('off-scroll', isOpen);
    mobileButton.setAttribute('aria-expanded', String(isOpen));

    mobileIcons.forEach((icon, index) => {
        icon.classList.toggle('btn-hide', isOpen ? index === 0 : index === 1);
    });
}

mobileButton?.addEventListener('click', () => {
    const isOpen = mobileMenu?.classList.contains('hide');
    setMobileMenuState(Boolean(isOpen));
});

mobileCloseBtn?.addEventListener('click', () => {
    setMobileMenuState(false);
});

mobileMenu?.addEventListener('click', (event) => {
    if (event.target === mobileMenu || event.target === document.querySelector('.mobile-nav')) {
        setMobileMenuState(false);
    }
});

