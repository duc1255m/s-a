        const openBtn = document.getElementById("openLoginBtn");
openBtn.addEventListener("click", () => {
    window.location.href = "account/account.html";
});
const ck=document.getElementById("ck");
ck.addEventListener("click",function(){
    alert("Cảm ơn bạn đã đặt hàng! Đơn hàng của bạn sẽ được xử lý trong thời gian sớm nhất.");
    window.location.href="checkout.html";
});