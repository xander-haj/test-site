import { products } from './products.js';
import { initPetalFall, createRipple } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
    const productsGrid = document.getElementById('products-grid');

    if (productsGrid) {
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card flex flex-col text-white shadow-lg';
            
            card.innerHTML = `
                <div class="relative overflow-hidden">
                    <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
                </div>
                <div class="p-6 flex flex-col flex-grow">
                    <h3 class="text-xl font-semibold tracking-wide">${product.name}</h3>
                    <p class="mt-2 text-sm font-light opacity-80 flex-grow">${product.description}</p>
                    <p class="mt-4 text-lg font-medium">${product.price}</p>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }

    lucide.createIcons();
    
    initPetalFall();

    document.addEventListener('click', (e) => {
        createRipple(e.clientX, e.clientY);
    });
});
