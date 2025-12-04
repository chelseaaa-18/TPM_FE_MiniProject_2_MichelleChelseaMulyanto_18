let products = [
    {
        id: 1,
        name: "Wireless Earbuds",
        category: "Electronics",
        price: "108",
        desc: "Compact wireless earbuds delivering crisp audio and seamless Bluetooth connectivity. With long-lasting battery life and noise-isolating design.",
        iconClass: "fa-headphones-alt" // Icon khusus
    },
    {
        id: 2,
        name: "Yoga Mat",
        category: "Fitness",
        price: "30",
        desc: "A durable, non-slip yoga mat designed for stability and comfort. Its cushioned surface supports your joints during stretching and workouts.",
        iconClass: "fa-laptop" // Mengikuti gambar referensi (walau yoga mat, icon di gambar adalah laptop/box)
    },
    {
        id: 3,
        name: "Leather Backpack",
        category: "Accessories",
        price: "64",
        desc: "A stylish genuine-leather backpack crafted for everyday use. Featuring multiple compartments for organized storage, it combines durability and elegance.",
        iconClass: "fa-suitcase"
    }
];

function renderProducts() {
    const container = document.getElementById('product-container');
    container.innerHTML = ''; 

    products.forEach(product => {
        const icon = product.iconClass ? product.iconClass : 'fa-box';

        const cardHTML = `
            <div class="product-card">
                <div class="card-header-blue">
                    <i class="fas ${icon}"></i> ${product.name}
                </div>
                <div class="card-body">
                    <p class="card-meta"><strong>Category:</strong> ${product.category}</p>
                    <p class="card-meta"><strong>Price:</strong> $ ${product.price}</p>
                    <p class="card-desc">${product.desc}</p>
                </div>
                <div class="card-actions">
                    <button class="icon-btn" onclick="openEditPage(${product.id})">
                        <i class="fas fa-pen"></i>
                    </button>
                    <button class="icon-btn delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none'; 
    });
    
    const activeSection = document.getElementById(sectionId);
    activeSection.classList.add('active');
    activeSection.style.display = 'block';

    updateSidebarActiveState(sectionId);

    if(sectionId === 'product-list') {
        renderProducts();
    }
}

function updateSidebarActiveState(sectionId) {
    const menuItems = document.querySelectorAll('.nav-item');
    menuItems.forEach(item => item.classList.remove('active'));

    if (sectionId === 'product-list' || sectionId === 'add-product' || sectionId === 'update-product') {
        const productLink = document.querySelector("a[onclick*='product-list']");
        if(productLink) productLink.classList.add('active');
    }
}

function handleAddSubmit(event) {
    event.preventDefault(); 

    const nameVal = document.getElementById('add-name').value;
    const catVal = document.getElementById('add-category').value;
    const priceVal = document.getElementById('add-price').value;
    const descVal = document.getElementById('add-desc').value;

    const newProduct = {
        id: Date.now(), 
        name: nameVal,
        category: catVal,
        price: priceVal,
        desc: descVal,
        iconClass: "fa-box" 
    };

    products.push(newProduct);

    event.target.reset();

    alert("Produk berhasil ditambahkan!");
    showSection('product-list');
}

function deleteProduct(id) {
    if(confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
        products = products.filter(p => p.id !== id);
        renderProducts(); 
    }
}

function openEditPage(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('edit-id').value = product.id;
    document.getElementById('edit-name').value = product.name;
    document.getElementById('edit-category').value = product.category;
    document.getElementById('edit-price').value = product.price;
    document.getElementById('edit-desc').value = product.desc;

    showSection('update-product');
}

function handleUpdateSubmit(event) {
    event.preventDefault();

    const id = parseInt(document.getElementById('edit-id').value);
    
    const index = products.findIndex(p => p.id === id);

    if (index !== -1) {
        products[index].name = document.getElementById('edit-name').value;
        products[index].category = document.getElementById('edit-category').value;
        products[index].price = document.getElementById('edit-price').value;
        products[index].desc = document.getElementById('edit-desc').value;
        
        alert("Produk berhasil diperbarui!");
        showSection('product-list');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
}); 