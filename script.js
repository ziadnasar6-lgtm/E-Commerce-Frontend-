document.addEventListener('DOMContentLoaded', () => {

    // --- Cart Counter Logic ---
    let cartCount = 0;
    const cartCountElement = document.getElementById('cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Increment cart count
            cartCount++;
            cartCountElement.textContent = cartCount;
            
            // Visual feedback on button
            const originalText = btn.textContent;
            btn.textContent = 'Added to Cart!';
            btn.style.background = 'linear-gradient(to bottom, #d6ebd9, #a3d9a5)';
            btn.style.borderColor = '#88c28a';
            
            // Revert button after 2 seconds
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.borderColor = '';
            }, 2000);
        });
    });

    // --- Back to Top Logic ---
    const backToTopBtn = document.getElementById('back-to-top');
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});
