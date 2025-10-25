// --- Giá sản phẩm ---
const unitPrice = 24000; // Giá gốc

// --- Hàm định dạng tiền tệ ---
function formatCurrency(value) {
  return value.toLocaleString("vi-VN") + " ₫";
}

// --- Hàm thay đổi số lượng ---
function changeQuantity(change) {
  const quantityInput = document.getElementById("quantity");
  if (!quantityInput) return;

  let quantity = parseInt(quantityInput.value) || 1;
  quantity += change;
  if (quantity < 1) quantity = 1;

  quantityInput.value = quantity;
  updateTotal(quantity);
}

// --- Hàm cập nhật tổng tiền ---
function updateTotal(quantity) {
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("total");
  if (!subtotalEl || !totalEl) return;

  const subtotal = unitPrice * quantity;
  subtotalEl.innerText = formatCurrency(subtotal);
  totalEl.innerText = formatCurrency(subtotal);
}

// --- Khi trang được tải ---
document.addEventListener("DOMContentLoaded", () => {
  updateTotal(1); // Hiển thị tổng tiền mặc định

  // Nút "Đặt hàng"
  const orderBtn = document.querySelector(".place-order");
  if (orderBtn) {
    orderBtn.addEventListener("click", (e) => {
      e.preventDefault();

      alert("🎉 Cảm ơn bạn đã đặt hàng tại MILKSTORE!\nĐơn hàng của bạn đang được xử lý.");

      // Chuyển về trang chủ
      window.location.href = "login.html"; 
      // Nếu trang chủ của bạn là index.html → đổi lại dòng trên
    });
  }

  // Logo quay về trang chủ
  const logo = document.querySelector(".logo");
  if (logo) {
    logo.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "login.html";
    });
  }

  // Nút "TÀI KHOẢN CỦA TÔI"
  const openBtn = document.getElementById("openLoginBtn");
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      window.location.href = "account/account.html";
    });
  }
});
