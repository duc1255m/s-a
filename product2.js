const openBtn = document.getElementById("openLoginBtn");
openBtn.addEventListener("click", () => {
    window.location.href = "account/account.html";
});
// =========================
// 🥛 DỮ LIỆU SẢN PHẨM
// =========================
const products = [
  {
    id: 1,
    name: "Sữa Tươi Nguyên Chất MilkStore",
    category: "milk",
    brand: "milkstore",
    price: 25000,
    originalPrice: 30000,
    rating: 5,
    description: "Sữa tươi nguyên chất 100%, giàu dinh dưỡng",
    img: "image/SỮA TƯƠI.jpg",
    badge: "sale"
  },
  {
    id: 2,
    name: "Sữa Chua Vị Dâu Premium",
    category: "yogurt",
    brand: "premium",
    price: 15000,
    rating: 4,
    description: "Sữa chua thơm ngon với vị dâu tự nhiên",
    img: "image/sữa dâu.jpg",
    badge: "new"
  },
  {
    id: 3,
    name: "Sữa Đặc Có Đường Organic",
    category: "condensed",
    brand: "organic",
    price: 35000,
    rating: 5,
    description: "Sữa đặc hữu cơ, không chất bảo quản",
    img: "image/sữa đặc.jpg",
    badge: "organic"
  },
  {
    id: 4,
    name: "Phô Mai Cheddar MilkStore",
    category: "cheese",
    brand: "milkstore",
    price: 45000,
    originalPrice: 50000,
    rating: 4,
    description: "Phô mai cheddar thơm ngon, giàu protein",
    img: "image/phô mai.jpg",
    badge: "sale"
  },
  {
    id: 5,
    name: "Bơ Sữa Tươi Premium",
    category: "butter",
    brand: "premium",
    price: 55000,
    rating: 5,
    description: "Bơ sữa tươi cao cấp, thơm béo tự nhiên",
    img: "image/bơ sữa tươi.jpg"
  },
  {
    id: 6,
    name: "Sữa Tươi Không Đường Organic",
    category: "milk",
    brand: "organic",
    price: 28000,
    rating: 4,
    description: "Sữa tươi hữu cơ không đường, tốt cho sức khỏe",
    img: "image/SỮA TƯƠI.jpg",
    badge: "organic"
  },
  {
    id: 7,
    name: "Sữa Chua Hy Lạp MilkStore",
    category: "yogurt",
    brand: "milkstore",
    price: 20000,
    originalPrice: 25000,
    rating: 5,
    description: "Sữa chua Hy Lạp đậm đà, giàu protein",
    img: "image/hy lạp.jpg",
    badge: "sale"
  },
  {
    id: 8,
    name: "Sữa Đặc Không Đường Premium",
    category: "condensed",
    brand: "premium",
    price: 32000,
    rating: 4,
    description: "Sữa đặc không đường, phù hợp cho người ăn kiêng",
    img: "image/sữa đặc.jpg",
    badge: "new"
  },
  {
    id: 9,
    name: "Phô Mai Mozzarella Organic",
    category: "cheese",
    brand: "organic",
    price: 48000,
    rating: 5,
    description: "Phô mai mozzarella hữu cơ, tươi ngon",
    img: "image/phô mai.jpg",
    badge: "organic"
  },
  {
    id: 10,
    name: "Bơ Sữa Có Muối MilkStore",
    category: "butter",
    brand: "milkstore",
    price: 42000,
    originalPrice: 47000,
    rating: 4,
    description: "Bơ sữa có muối, thích hợp làm bánh",
    img: "image/bơ sữa có muối.jpg",
    badge: "sale"
  }
];


// =========================
// ⚙️ BIẾN TOÀN CỤC
// =========================
let filteredProducts = [...products];
let currentPage = 1;
const productsPerPage = 8;

// =========================
// 🚀 KHỞI TẠO TRANG
// =========================
document.addEventListener("DOMContentLoaded", () => {
  displayProducts();
  updateProductsCount();
});

// =========================
// 🔍 TÌM KIẾM SẢN PHẨM
// =========================
function searchProducts() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm)
  );
  currentPage = 1;
  displayProducts();
  updateProductsCount();
}

// =========================
// 📦 HIỂN THỊ SẢN PHẨM
// =========================
function displayProducts() {
  const grid = document.getElementById("productsGrid");
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const productsToShow = filteredProducts.slice(startIndex, endIndex);

  if (productsToShow.length === 0) {
    grid.innerHTML = `<p style="text-align:center; color:#777;">Không tìm thấy sản phẩm nào.</p>`;
    document.getElementById("pagination").innerHTML = "";
    return;
  }

  grid.innerHTML = productsToShow
    .map(
      (p) => `
      <div class="product-card" onclick="viewDetail(${p.id})">
        <div class="product-image">
          <img src="${p.img}" alt="${p.name}" class="product-img">
          ${p.badge ? `<span class="product-badge ${p.badge}">${getBadgeText(p.badge)}</span>` : ""}
        </div>
        <div class="product-info">
          <h3>${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <p class="product-price">
            <span class="current-price">${formatPrice(p.price)}</span>
            ${p.originalPrice ? `<span class="original-price">${formatPrice(p.originalPrice)}</span>` : ""}
          </p>
          <div class="product-actions">
            <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${p.id})">🛒 Thêm vào giỏ</button>
            <button class="wishlist-btn" onclick="event.stopPropagation(); toggleWishlist(${p.id})">♡</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  displayPagination();
}


// =========================
// 📄 PHÂN TRANG
// =========================
function displayPagination() {
  const pagination = document.getElementById("pagination");
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  let html = `
    <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? "disabled" : ""}>‹</button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    html += `<button onclick="changePage(${i})" class="${i === currentPage ? "active" : ""}">${i}</button>`;
  }

  html += `
    <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? "disabled" : ""}>›</button>
  `;

  pagination.innerHTML = html;
}

function changePage(page) {
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  if (page >= 1 && page <= totalPages) {
    currentPage = page;
    displayProducts();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// =========================
// 💰 ĐỊNH DẠNG GIÁ
// =========================
function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(price);
}

// =========================
// 🎖️ NHÃN SẢN PHẨM
// =========================
function getBadgeText(badge) {
  const badges = { sale: "Giảm giá", new: "Mới", organic: "Hữu cơ" };
  return badges[badge] || "";
}

// =========================
// 🛒 TÁC VỤ SẢN PHẨM
// =========================
function addToCart(id) {
  const p = products.find((p) => p.id === id);
  alert(`Đã thêm "${p.name}" vào giỏ hàng!`);
}

function toggleWishlist(id) {
  const p = products.find((p) => p.id === id);
  alert(`Đã thêm "${p.name}" vào yêu thích!`);
}

// =========================
// 🔢 CẬP NHẬT SỐ LƯỢNG
// =========================
function updateProductsCount() {
  const count = document.getElementById("productsCount");
  count.textContent = `Hiển thị ${filteredProducts.length} sản phẩm`;
}

// =========================
// 🔗 CHUYỂN TRANG CHI TIẾT
// =========================
function viewDetail(id) {
  window.location.href = `manager/${id}.html`;
}

