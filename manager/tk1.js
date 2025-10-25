  let currentRating = 0;

        // Toggle mobile menu
        function toggleMenu() {
            const nav = document.getElementById('nav');
            nav.classList.toggle('active');
        }

        // Change main product image
        function changeImage(emoji) {
            document.getElementById('mainImage').innerHTML = emoji + '<div class="product-badge">Mới</div>';
            
            // Update active thumbnail
            document.querySelectorAll('.thumbnail').forEach(thumb => {
                thumb.classList.remove('active');
            });
            event.target.classList.add('active');
        }

        // Select size option
        function selectSize(element) {
            document.querySelectorAll('.size-option').forEach(option => {
                option.classList.remove('active');
            });
            element.classList.add('active');
        }

        // Change quantity
        function changeQuantity(change) {
            const quantityInput = document.getElementById('quantity');
            let currentValue = parseInt(quantityInput.value);
            let newValue = currentValue + change;
            
            if (newValue >= 1 && newValue <= 99) {
                quantityInput.value = newValue;
            }
        }

        // Add to cart
        function addToCart() {
            const quantity = document.getElementById('quantity').value;
            const size = document.querySelector('.size-option.active').textContent;
            
            // Simulate adding to cart
            alert(`Đã thêm ${quantity} sản phẩm (${size}) vào giỏ hàng!`);
        }

        // Buy now
        function buyNow() {
            const quantity = document.getElementById('quantity').value;
            const size = document.querySelector('.size-option.active').textContent;
            
            // Simulate buy now
            alert(`Mua ngay ${quantity} sản phẩm (${size})! Chuyển đến trang thanh toán...`);
        }

        // Toggle wishlist
        function toggleWishlist(button) {
            if (button.textContent === '♡') {
                button.textContent = '♥';
                button.style.color = '#f44336';
                alert('Đã thêm vào danh sách yêu thích!');
            } else {
                button.textContent = '♡';
                button.style.color = '';
                alert('Đã xóa khỏi danh sách yêu thích!');
            }
        }

        // Switch tabs
        function switchTab(button, tabId) {
            // Remove active class from all buttons and contents
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        }

        // Set rating
        function setRating(rating) {
            currentRating = rating;
            const stars = document.querySelectorAll('#ratingInput .rating-star');
            
            stars.forEach((star, index) => {
                if (index < rating) {
                    star.classList.add('active');
                } else {
                    star.classList.remove('active');
                }
            });
        }

        // Submit review
        function submitReview(event) {
            event.preventDefault();
            
            if (currentRating === 0) {
                alert('Vui lòng chọn số sao đánh giá!');
                return;
            }
            
            const name = document.getElementById('reviewerName').value;
            const text = document.getElementById('reviewText').value;
            
            // Simulate review submission
            alert(`Cảm ơn ${name} đã đánh giá ${currentRating} sao! Đánh giá của bạn sẽ được duyệt trong 24h.`);
            
            // Reset form
            event.target.reset();
            currentRating = 0;
            document.querySelectorAll('#ratingInput .rating-star').forEach(star => {
                star.classList.remove('active');
            });
        }

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                const nav = document.getElementById('nav');
                nav.classList.remove('active');
            });
        });

        // Update quantity input when typing
        document.getElementById('quantity').addEventListener('input', function() {
            let value = parseInt(this.value);
            if (value < 1) this.value = 1;
            if (value > 99) this.value = 99;
        });