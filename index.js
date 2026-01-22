const products = [
    { id: 1, name: "Camisa Oficial I", price: 249.90, category: "Uniformes", image: "produto1.png", description: "Manto sagrado titular 24/25." },
    { id: 2, name: "Camisa Oficial II", price: 249.90, category: "Uniformes", image: "produto2.png", description: "Manto reserva branco clássico." },
    { id: 3, name: "Agasalho Treino", price: 299.90, category: "Treino", image: "produto3.png", description: "Conjunto oficial de treino." },
    { id: 4, name: "Boné New Era", price: 99.90, category: "Acessórios", image: "produto4.png", description: "Boné ajustável oficial." },
    { id: 5, name: "Caneca Fiel", price: 45.00, category: "Casa", image: "produto5.png", description: "Caneca de cerâmica premium." },
    { id: 6, name: "Camisa Retrô 1990", price: 199.90, category: "Retrô", image: "produto6.png", description: "Réplica do primeiro título brasileiro." },
    { id: 7, name: "Mochila Personalizada", price: 299.90, category: "Acessórios", image: "produto7.png", description: "Mochila Personalizada do Corinthians Tamanho Médio." },
    { id: 8, name: "Garrafa Fiel", price: 59.90, category: "Acessórios", image: "produto8.png", description: "Garrafa Térmica da Fiel 500ML" },
];

function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function renderProducts(cat = 'all') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    const list = cat === 'all' ? products : products.filter(p => p.category === cat);
    
    list.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x400?text=Produto'">
            </div>
            <div class="product-info">
                <div style="font-size:0.8rem; font-weight:900; opacity:0.7;">${p.category}</div>
                <div class="product-name">${p.name}</div>
                <div style="font-size:0.9rem; color:rgba(255,255,255,0.6); margin-bottom:15px;">${p.description}</div>
                <div class="product-price">R$ ${p.price.toFixed(2)}</div>
                <button class="btn-buy" onclick="buy('${p.name}')">🛒 Comprar</button>
            </div>`;
        grid.appendChild(card);
    });
}

function filterProducts(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(cat);
}

function openLoginModal() { 
    document.getElementById('loginModal').classList.add('active'); 
}

function closeLoginModal() { 
    document.getElementById('loginModal').classList.remove('active'); 
}

function handleLogin(e) { 
    e.preventDefault(); 
    showNotification("🦅 Bem-vindo, Fiel!"); 
    closeLoginModal(); 
}

function buy(name) { 
    showNotification(`✅ ${name} no carrinho!`); 
}

function showNotification(msg) {
    const n = document.getElementById('notification');
    n.textContent = msg; 
    n.classList.add('show');
    setTimeout(() => n.classList.remove('show'), 3000);
}

function handleAddProduct(e) {
    e.preventDefault();
    products.push({
        id: Date.now(),
        name: document.getElementById('pName').value,
        price: parseFloat(document.getElementById('pPrice').value),
        category: document.getElementById('pCat').value,
        image: document.getElementById('pImage').value || 'https://via.placeholder.com/400',
        description: document.getElementById('pDesc').value
    });
    showNotification("✅ Produto cadastrado!");
    e.target.reset(); 
    renderProducts(); 
    showSection('products');
}

document.addEventListener('DOMContentLoaded', () => renderProducts());
