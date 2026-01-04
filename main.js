document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    function handleSearch() {
        if (!searchInput) return;

        const searchTerm = searchInput.value.toLowerCase().trim();
        
        // --- CHỨC NĂNG CHUYỂN TRANG THEO TỪ KHÓA ---
        if (searchTerm === "bep dien" || searchTerm === "bếp điện") {
            window.location.href = "bep-dien.html";
            return;
        } 
        else if (searchTerm === "gia dung nhat" || searchTerm === "gia dụng nhật") {
            window.location.href = "gia-dung-nhat.html";
            return;
        }
        else if (searchTerm === "may hut mui" || searchTerm === "máy hút mùi") {
            window.location.href = "may-hut-mui.html";
            return;
        }

        // --- CHỨC NĂNG LỌC SẢN PHẨM TẠI CHỖ (Nếu không chuyển trang) ---
        const cards = document.querySelectorAll('.product-card');
        cards.forEach(card => {
            const productName = card.querySelector('h6').innerText.toLowerCase();
            const column = card.closest('[class*="col-"]');
            if (column) {
                if (productName.includes(searchTerm)) {
                    column.style.setProperty("display", "block", "important");
                } else {
                    column.style.setProperty("display", "none", "important");
                }
            }
        });
    }

    //  nút Tìm kiếm
    if (searchBtn) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleSearch();
        });
    }

    // nút Enter trong ô nhập liệu
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
});

let cart = JSON.parse(localStorage.getItem("cart")) || [];
// thêm sản phẩm vào giỏ hàng
function addToCart(id, name, price, image) {
    const product = cart.find(item => item.id === id);

    if (product) {
        product.quantity++;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price, // Giá dạng số
            image: image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Đã thêm " + name + " vào giỏ hàng!");
}

// Cập nhật số lượng hiển thị trên giỏ hàng
function updateCartCount() {
    const cartCountEl = document.getElementById("cartCount");
    if (cartCountEl) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.innerText = totalItems;
    }
}


document.addEventListener("DOMContentLoaded", updateCartCount);


function viewDetail(id, name, price, image) {
    const product = { id, name, price, image };
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    window.location.href = "chi-tiet.html";
}

function viewDetail(id, name, price, image, description) {
    const product = { 
        id: id, 
        name: name, 
        price: price, 
        image: image,
        description: description 
    };
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    window.location.href = "chi-tiet.html";
}

updateCartCount();