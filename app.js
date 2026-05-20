// Menu Items
const menuCategories = {
    "Coffee Selection": [
        { id: "americano", name: "Americano", img: "https://assets.beanbox.com/blog_images/AB7ud4YSE6nmOX0iGlgA.jpeg", pricing: { "12oz": 105, "16oz": 120 } },
        { id: "sunrise-espresso", name: "Sunrise Espresso", img: "https://scontent.fmnl37-1.fna.fbcdn.net/v/t51.82787-15/532877146_18521589553063511_939620430972391932_n.jpg?stp=dst-jpegr_p526x296_tt6&_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHsekQknz4Ri-3B5TvFUdj-PCPKxlLAfzI8I8rGUsB_MkX-P1dlH5hgvSpoOUspkKNOclGH5edzMaeEQHurfr42&_nc_ohc=35eWkz51YLUQ7kNvwHTpkBF&_nc_oc=Adpo9HhaDnfJw31h-YuzbTG11ttpfu1Igo47NQnT7hQdMzG4v1EgEUR0aSnrvMVDwLgI7xR1PcBQNGizpVXdEa81&_nc_zt=23&se=-1&_nc_ht=scontent.fmnl37-1.fna&_nc_gid=Sos-kIbc-RoKir2J0oXc6Q&_nc_ss=7b2a8&oh=00_Af6h6tcvIDoyHPlELfewQQ0wR1qIxCrccSCVga41ZpowNA&oe=6A13C65F", pricing: { "12oz": 135, "16oz": 150 } },
        { id: "latte", name: "Latte", img: "https://myeverydaytable.com/wp-content/uploads/2025/04/Latte_0_7.jpg", pricing: { "12oz": 125, "16oz": 140 } },
        { id: "spanish-latte", name: "Spanish Latte", img: "https://miro.medium.com/v2/resize:fit:1400/1*ZO7AoQIo9jFTGGUeSsFxuQ.jpeg", pricing: { "12oz": 145, "16oz": 160 } },
        { id: "mocha-latte", name: "Mocha Latte", img: "https://hoxtoncoffee.com/cdn/shop/articles/latte-art-on-mocha_1200x1200.jpg?v=1660069726", pricing: { "12oz": 140, "16oz": 165 } },
        { id: "white-mocha", name: "White Mocha", img: "https://www.siftandsimmer.com/wp-content/uploads/2021/10/white-chocolate-peppermint-mocha2.jpg", pricing: { "12oz": 140, "16oz": 165 } },
        { id: "ube-latte", name: "Ube Latte", img: "https://cafejoanna.com/wp-content/uploads/2025/05/Ube-Latte-01.jpg", pricing: { "12oz": 140, "16oz": 160 } },
        { id: "spicy-mex-mocha", name: "Spicy-Mex Mocha", img: "https://www.cocktails-road.com/images/recipe/2023/08/spiced-mexican-mocha.jpg", pricing: { "12oz": 165, "16oz (Cold Only)": 180 } },
        { id: "matcha-cloud", name: "Matcha Cloud", img: "https://moyamatcha.com/wp-content/uploads/2025/07/Matcha-coco-cloud-small-21.jpg", pricing: { "12oz": 155, "16oz": 180 } },
        { id: "ube-matcha", name: "Ube Matcha", img: "https://images.getrecipekit.com/20260214113625-ube_matcha_latte.webp?aspect_ratio=4:3&quality=90&", pricing: { "12oz": 165, "16oz": 185 } },
        { id: "babyccino", name: "Babyccino", img: "https://www.baristahustle.com/wp-content/uploads/2024/03/The-ultimate-babyccino.jpg", pricing: { "12oz": 140, "16oz": 150 } }
    ],
    "Blended Options": [
        { id: "berry-choco-creme", name: "Berry Choco Creme", img: "https://www.thefoodkooky.com/wp-content/uploads/2026/02/IMG_1338-1024x681.jpg", pricing: { "12oz": 165, "16oz": 185 } },
        { id: "speculoos-creme-latte", name: "Speculoos Creme Latte", img: "https://zhangcatherine.com/wp-content/uploads/2021/06/12001200.png", pricing: { "12oz": 165, "16oz": 180 } },
        { id: "maca-ubebe", name: "Maca Ubebe", img: "https://cdn.shopify.com/s/files/1/2141/9909/files/UbeLiqueurRecipe_480x480.png?v=1693548992", pricing: { "12oz": 165, "16oz": 185 } },
        { id: "choco-chip-frappe", name: "Choco Chip Frappe", img: "https://nomlee.com/wp-content/uploads/2025/09/Copycat-McDonalds-Chocolate-Chip-Frappe-Recipe-2-1-1024x573.jpg", pricing: { "12oz": 170, "16oz": 180 } }
    ],
    "Non-Coffee Alternatives": [
        { id: "ube-creme", name: "Ube Creme", img: "https://s.soyrice.com/media/20241111021906/Creamy-Purple-Ube-Latte_post3-768x482.jpg", pricing: { "12oz": 165, "16oz": 185 } },
        { id: "strawberry-milk", name: "Strawberry Milk", img: "https://streetsmartnutrition.com/wp-content/uploads/2022/07/IMG_6612.jpg", pricing: { "12oz": 175, "16oz": 190 } },
        { id: "matcha-latte", name: "Matcha Latte", img: "https://www.acozykitchen.com/wp-content/uploads/2017/04/IcedMatchaLatte-1.jpg", pricing: { "12oz": 165, "16oz": 185 } },
        { id: "chocolate-bliss", name: "Chocolate Bliss", img: "https://www.sisterlydrinkware.com/cdn/shop/articles/magical-mocha-bliss-668869_520x500_520x500_57366886-7a8f-4adc-96b8-fcfac5cdaaf5.jpg?v=1750050972", pricing: { "12oz (Hot Only)": 145, "16oz (Hot Only)": 160 } }
    ],
    "Eats & Comfort Foods": [
        { id: "pesto-pasta", name: "Pesto Pasta", img: "https://cdn.loveandlemons.com/wp-content/uploads/2025/07/pesto-pasta.jpg", pricing: { "Standard": 185 } },
        { id: "carbonara", name: "Carbonara", img: "https://leitesculinaria.com/wp-content/uploads/2024/04/spaghetti-carbonara-1200.jpg", pricing: { "Standard": 180 } },
        { id: "truffle-pasta", name: "Truffle Pasta", img: "https://ameliarecipes.com/wp-content/uploads/2025/08/homemade-Truffle-Pasta-Recipe-500x500.jpg", pricing: { "Standard": 195 } },
        { id: "nachos-chili", name: "Nacho Con Chili Carne", img: "https://nachoking.com/cdn/shop/articles/S-NCC_02.jpg?v=1630929504", pricing: { "Standard": 225 } },
        { id: "cheesy-fries", name: "Cheesy Bucket of Fries", img: "https://www.acouplecooks.com/wp-content/uploads/2022/06/Cheese-Fries-005.jpg", pricing: { "Standard": 150 } },
        { id: "kiddie-spaghetti", name: "Kiddie Spaghetti", img: "https://www.allrecipes.com/thmb/DZLFEwAZT2vRyo9-XjzUoALJFyI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/19356-spaghetti-italian-VAT-Beauty-4x3-af05b7565e014c16b1c5f86d45a18738.jpg", pricing: { "Standard": 145 } }
    ]
};

// 2. Application Cart State Model
let cart = {};

// 3. UI Element References
const menuBoardWrapper = document.getElementById('menu-board-wrapper');
const orderedItemsList = document.getElementById('ordered-items-list');
const totalDisplay = document.getElementById('total-display');
const paymentInput = document.getElementById('payment-amount');
const payBtn = document.getElementById('pay-btn');
const searchInput = document.getElementById('menu-search');

// 4. Categorized Item Grid Component Builder
function generateMenuGrid(searchTerm = "") {
    let htmlOutput = "";

    Object.keys(menuCategories).forEach(category => {
        const items = menuCategories[category].filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (items.length === 0) return;

        htmlOutput += `<div class="category-header fw-bold">${category}</div>`;
        htmlOutput += `<div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4 g-3">`;

        items.forEach(item => {
            const variantSizes = Object.keys(item.pricing);
            let optionsHTML = variantSizes.map(size => 
                `<option value="${size}">${size} — ${item.pricing[size]} PHP</option>`
            ).join('');

            // Safe fallback image handler if img property string path is left empty
            const imageSource = item.img && item.img.trim() !== "" ? item.img : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100%' height='100%' fill='%232C1A11'/><text x='50%' y='50%' font-family='sans-serif' font-size='10' fill='%238c826e' dominant-baseline='middle' text-anchor='middle'>No Image Address</text></svg>";

            htmlOutput += `
                <div class="col">
                    <div class="card menu-card h-100 d-flex flex-column justify-content-between">
                        <div>
                            <img src="${imageSource}" class="menu-item-image" alt="${item.name}">
                            <div class="p-3 pb-0">
                                <h4 class="fs-6 mb-2 text-truncate" title="${item.name}">${item.name}</h4>
                                <select id="size-${item.id}" class="form-select form-select-sm mb-2">
                                    ${optionsHTML}
                                </select>
                            </div>
                        </div>
                        <div class="p-3 pt-0">
                            <input type="number" id="qty-${item.id}" class="form-control form-control-sm mb-2" placeholder="How many?" min="1">
                            <button class="btn btn-add-order btn-sm w-100" onclick="addItemToCart('${category}', '${item.id}')">Add to order</button>
                        </div>
                    </div>
                </div>
            `;
        });

        htmlOutput += `</div>`;
    });

    if(htmlOutput === "") {
        htmlOutput = `<div class="text-center text-muted py-5">No items match your search.</div>`;
    }

    menuBoardWrapper.innerHTML = htmlOutput;
}

// 5. Cart Mutation Injector Engine
window.addItemToCart = function(category, itemId) {
    const qtyInput = document.getElementById(`qty-${itemId}`);
    const sizeSelect = document.getElementById(`size-${itemId}`);
    
    const quantity = parseInt(qtyInput.value);
    const selectedSize = sizeSelect.value;

    if (isNaN(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity selection.");
        return;
    }

    const itemData = menuCategories[category].find(p => p.id === itemId);
    const selectedPrice = itemData.pricing[selectedSize];
    
    const cartUniqueKey = `${itemId}_${selectedSize.replace(/\s+/g, '-')}`;

    if (cart[cartUniqueKey]) {
        cart[cartUniqueKey].qty += quantity;
    } else {
        cart[cartUniqueKey] = {
            name: `${itemData.name} (${selectedSize})`,
            price: selectedPrice,
            qty: quantity
        };
    }

    qtyInput.value = '';
    updatePOSInterface();
};

// 6. UI Refresher Interface Mapper
function updatePOSInterface() {
    orderedItemsList.innerHTML = '';
    let grandTotalAccumulator = 0;

    Object.keys(cart).forEach(key => {
        const item = cart[key];
        grandTotalAccumulator += item.price * item.qty;

        const orderedCard = document.createElement('div');
        orderedCard.className = 'ordered-item-card d-flex justify-content-between align-items-center';
        orderedCard.innerHTML = `
            <div>
                <h3 class="fs-6 mb-0 text-truncate" style="max-width: 170px;">${item.name}</h3>
                <small class="text-muted">${item.price} PHP each</small>
            </div>
            <span class="text-success fw-bold">Qty: ${item.qty}</span>
        `;
        orderedItemsList.appendChild(orderedCard);
    });

    if (grandTotalAccumulator === 0) {
        totalDisplay.innerText = 'Total:';
    } else {
        totalDisplay.innerText = `Total: ${grandTotalAccumulator} PHP`;
    }
}

// 7. Transaction Alert Engine
payBtn.addEventListener('click', () => {
    let absoluteTotal = 0;
    Object.keys(cart).forEach(key => {
        absoluteTotal += cart[key].price * cart[key].qty;
    });

    if (absoluteTotal === 0) {
        alert("Your order summary is empty.");
        return;
    }

    const amountPaid = parseFloat(paymentInput.value);

    if (isNaN(amountPaid) || amountPaid <= 0) {
        alert("Please enter a valid payment amount.");
        return;
    }

    if (amountPaid >= absoluteTotal) {
        const netChange = amountPaid - absoluteTotal;
        alert(`Thanks for ordering! Here's your ${netChange} pesos change`);
        
        cart = {};
        paymentInput.value = '';
        updatePOSInterface();
    } else {
        alert("Not enough balance. Please try again");
    }
});

// 8. Event Listener for Live Real-Time Menu Search
searchInput.addEventListener('input', (e) => {
    generateMenuGrid(e.target.value);
});

// Run Setup Matrix Initialization
generateMenuGrid();
updatePOSInterface();