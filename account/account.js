 function showTab(tabName) {
            // Hide all tab contents
            const contents = document.querySelectorAll('.tab-content');
            contents.forEach(content => content.classList.add('hidden'));
            
            // Remove active class from all tabs
            const tabs = document.querySelectorAll('.tab-button');
            tabs.forEach(tab => {
                tab.classList.remove('bg-blue-600', 'text-white');
                tab.classList.add('text-gray-600', 'hover:text-gray-900');
            });
            
            // Show selected tab content
            document.getElementById(tabName + '-content').classList.remove('hidden');
            
            // Add active class to selected tab
            const activeTab = document.getElementById(tabName + '-tab');
            activeTab.classList.add('bg-blue-600', 'text-white');
            activeTab.classList.remove('text-gray-600', 'hover:text-gray-900');
        }

        function updateProfile(event) {
            event.preventDefault();
            
            // Create success message
            const successDiv = document.createElement('div');
            successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
            successDiv.textContent = 'Cập nhật thông tin thành công!';
            document.body.appendChild(successDiv);
            
            // Remove message after 3 seconds
            setTimeout(() => {
                successDiv.remove();
            }, 3000);
        }

        function showAddMilkForm() {
            document.getElementById('add-milk-modal').classList.remove('hidden');
            document.getElementById('add-milk-modal').classList.add('flex');
        }

        function hideAddMilkForm() {
            document.getElementById('add-milk-modal').classList.add('hidden');
            document.getElementById('add-milk-modal').classList.remove('flex');
        }

        function addMilk(event) {
            event.preventDefault();
            
            const name = document.getElementById('milkName').value;
            const quantity = document.getElementById('milkQuantity').value;
            const expiry = document.getElementById('milkExpiry').value;
            const price = document.getElementById('milkPrice').value;
            
            // Format date
            const expiryDate = new Date(expiry);
            const formattedDate = expiryDate.toLocaleDateString('vi-VN');
            
            // Format price
            const formattedPrice = new Intl.NumberFormat('vi-VN').format(price) + ' VNĐ';
            
            // Add new row to table
            const tbody = document.getElementById('milk-inventory');
            const newRow = document.createElement('tr');
            newRow.className = 'border-b border-gray-100 hover:bg-gray-50';
            newRow.innerHTML = `
                <td class="py-3 px-4">${name}</td>
                <td class="py-3 px-4">${quantity}</td>
                <td class="py-3 px-4">${formattedDate}</td>
                <td class="py-3 px-4">${formattedPrice}</td>
                <td class="py-3 px-4">
                    <button class="text-blue-600 hover:text-blue-800 mr-2">Sửa</button>
                    <button class="text-red-600 hover:text-red-800">Xóa</button>
                </td>
            `;
            tbody.appendChild(newRow);
            
            // Clear form and hide modal
            document.getElementById('milkName').value = '';
            document.getElementById('milkQuantity').value = '';
            document.getElementById('milkExpiry').value = '';
            document.getElementById('milkPrice').value = '';
            hideAddMilkForm();
            
            // Show success message
            const successDiv = document.createElement('div');
            successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
            successDiv.textContent = 'Thêm sản phẩm thành công!';
            document.body.appendChild(successDiv);
            
            setTimeout(() => {
                successDiv.remove();
            }, 3000);
        }

        // Order management functions
        function showCreateOrderForm() {
            document.getElementById('create-order-modal').classList.remove('hidden');
            document.getElementById('create-order-modal').classList.add('flex');
        }

        function hideCreateOrderForm() {
            document.getElementById('create-order-modal').classList.add('hidden');
            document.getElementById('create-order-modal').classList.remove('flex');
        }

        function addOrderProduct() {
            const container = document.getElementById('order-products');
            const newProduct = document.createElement('div');
            newProduct.className = 'flex items-center space-x-3 p-3 border border-gray-200 rounded-lg';
            newProduct.innerHTML = `
                <select class="flex-1 px-3 py-2 border border-gray-300 rounded-lg">
                    <option value="">Chọn sản phẩm</option>
                    <option value="sua-tuoi-th">Sữa tươi MILKSTORE Milk - 25,000 VNĐ</option>
                    <option value="sua-dac-ong-tho">Sữa đặc Ông Thọ - 18,000 VNĐ</option>
                    <option value="sua-chua-vinamilk">Sữa chua Vinamilk - 32,000 VNĐ</option>
                </select>
                <input type="number" placeholder="Số lượng" min="1" class="w-24 px-3 py-2 border border-gray-300 rounded-lg">
                <button type="button" onclick="removeOrderProduct(this)" class="text-red-600 hover:text-red-800 px-2">
                    🗑️
                </button>
            `;
            container.appendChild(newProduct);
        }

        function removeOrderProduct(button) {
            button.parentElement.remove();
        }

        function createOrder(event) {
            event.preventDefault();
            
            const customerName = document.getElementById('customerName').value;
            const customerPhone = document.getElementById('customerPhone').value;
            const deliveryAddress = document.getElementById('deliveryAddress').value;
            
            // Generate order ID
            const orderCount = document.querySelectorAll('#orders-list > div').length + 1;
            const orderId = `DH${String(orderCount + 3).padStart(3, '0')}`;
            
            // Get current date and time
            const now = new Date();
            const dateStr = now.toLocaleDateString('vi-VN');
            const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
            
            // Create new order element
            const ordersList = document.getElementById('orders-list');
            const newOrder = document.createElement('div');
            newOrder.className = 'border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow';
            newOrder.innerHTML = `
                <div class="flex justify-between items-start mb-3">
                    <div>
                        <h3 class="font-medium text-gray-900">Đơn hàng #${orderId}</h3>
                        <p class="text-sm text-gray-500">Ngày đặt: ${dateStr} - ${timeStr}</p>
                    </div>
                    <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Đang xử lý</span>
                </div>
                <div class="mb-3">
                    <p class="text-sm text-gray-600 mb-1"><strong>Khách hàng:</strong> ${customerName} - ${customerPhone}</p>
                    <p class="text-sm text-gray-600 mb-1"><strong>Sản phẩm:</strong></p>
                    <ul class="text-sm text-gray-700 ml-4">
                        <li>• Sữa tươi MILKSTORE Milk x2 - 50,000 VNĐ</li>
                    </ul>
                </div>
                <div class="flex justify-between items-center">
                    <div>
                        <p class="text-sm text-gray-600">Tổng tiền: <span class="font-semibold text-green-600">50,000 VNĐ</span></p>
                        <p class="text-sm text-gray-600">Địa chỉ: ${deliveryAddress}</p>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="viewOrderDetail('${orderId}')" class="text-blue-600 hover:text-blue-800 text-sm font-medium">Xem chi tiết</button>
                        <button onclick="cancelOrder('${orderId}')" class="text-red-600 hover:text-red-800 text-sm font-medium">Hủy đơn</button>
                    </div>
                </div>
            `;
            
            ordersList.insertBefore(newOrder, ordersList.firstChild);
            
            // Clear form and hide modal
            document.getElementById('customerName').value = '';
            document.getElementById('customerPhone').value = '';
            document.getElementById('deliveryAddress').value = '';
            hideCreateOrderForm();
            
            // Show success message
            const successDiv = document.createElement('div');
            successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
            successDiv.textContent = 'Tạo đơn hàng thành công!';
            document.body.appendChild(successDiv);
            
            setTimeout(() => {
                successDiv.remove();
            }, 3000);
        }

        function viewOrderDetail(orderId) {
            const orderDetails = {
                'DH001': {
                    id: 'DH001',
                    customer: 'Nguyễn Thị B',
                    phone: '0987654321',
                    address: '123 Đường ABC, Quận 1, TP.HCM',
                    date: '08/12/2024 - 14:30',
                    status: 'Đang xử lý',
                    products: [
                        { name: 'Sữa tươi MILKSTORE Milk', quantity: 3, price: 75000 },
                        { name: 'Sữa chua Vinamilk', quantity: 2, price: 64000 }
                    ],
                    total: 139000
                },
                'DH002': {
                    id: 'DH002',
                    customer: 'Trần Văn C',
                    phone: '0123456789',
                    address: '456 Đường XYZ, Quận 3, TP.HCM',
                    date: '07/12/2024 - 09:15',
                    status: 'Đang giao',
                    products: [
                        { name: 'Sữa đặc Ông Thọ', quantity: 5, price: 90000 }
                    ],
                    total: 90000
                },
                'DH003': {
                    id: 'DH003',
                    customer: 'Lê Thị D',
                    phone: '0369852147',
                    address: '123 Đường ABC, Quận 1, TP.HCM',
                    date: '05/12/2024 - 16:45',
                    status: 'Hoàn thành',
                    products: [
                        { name: 'Sữa tươi MILKSTORE Milk', quantity: 5, price: 125000 },
                        { name: 'Sữa chua Vinamilk', quantity: 2, price: 64000 },
                        { name: 'Sữa đặc Ông Thọ', quantity: 3, price: 54000 }
                    ],
                    total: 243000
                }
            };
            
            const order = orderDetails[orderId];
            if (!order) return;
            
            const content = document.getElementById('order-detail-content');
            content.innerHTML = `
                <div class="space-y-4">
                    <div>
                        <h4 class="font-medium text-gray-900 mb-2">Thông tin đơn hàng</h4>
                        <p class="text-sm text-gray-600">Mã đơn: <span class="font-medium">${order.id}</span></p>
                        <p class="text-sm text-gray-600">Ngày đặt: <span class="font-medium">${order.date}</span></p>
                        <p class="text-sm text-gray-600">Trạng thái: <span class="font-medium text-blue-600">${order.status}</span></p>
                    </div>
                    
                    <div>
                        <h4 class="font-medium text-gray-900 mb-2">Thông tin khách hàng</h4>
                        <p class="text-sm text-gray-600">Tên: <span class="font-medium">${order.customer}</span></p>
                        <p class="text-sm text-gray-600">SĐT: <span class="font-medium">${order.phone}</span></p>
                        <p class="text-sm text-gray-600">Địa chỉ: <span class="font-medium">${order.address}</span></p>
                    </div>
                    
                    <div>
                        <h4 class="font-medium text-gray-900 mb-2">Sản phẩm</h4>
                        ${order.products.map(product => `
                            <div class="flex justify-between items-center py-2 border-b border-gray-100">
                                <div>
                                    <p class="text-sm font-medium">${product.name}</p>
                                    <p class="text-xs text-gray-500">Số lượng: ${product.quantity}</p>
                                </div>
                                <p class="text-sm font-medium">${new Intl.NumberFormat('vi-VN').format(product.price)} VNĐ</p>
                            </div>
                        `).join('')}
                        <div class="flex justify-between items-center pt-3 font-semibold">
                            <span>Tổng cộng:</span>
                            <span class="text-green-600">${new Intl.NumberFormat('vi-VN').format(order.total)} VNĐ</span>
                        </div>
                    </div>
                </div>
            `;
            
            document.getElementById('order-detail-modal').classList.remove('hidden');
            document.getElementById('order-detail-modal').classList.add('flex');
        }

        function hideOrderDetail() {
            document.getElementById('order-detail-modal').classList.add('hidden');
            document.getElementById('order-detail-modal').classList.remove('flex');
        }

        function cancelOrder(orderId) {
            const confirmDiv = document.createElement('div');
            confirmDiv.className = 'fixed top-4 right-4 bg-yellow-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
            confirmDiv.innerHTML = `
                <div class="flex items-center space-x-3">
                    <span>Bạn có chắc muốn hủy đơn hàng ${orderId}?</span>
                    <button onclick="confirmCancelOrder('${orderId}', this.parentElement.parentElement)" class="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm">Hủy đơn</button>
                    <button onclick="this.parentElement.parentElement.remove()" class="bg-gray-600 hover:bg-gray-700 px-3 py-1 rounded text-sm">Đóng</button>
                </div>
            `;
            document.body.appendChild(confirmDiv);
        }

        function confirmCancelOrder(orderId, confirmDiv) {
            confirmDiv.remove();
            
            const successDiv = document.createElement('div');
            successDiv.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
            successDiv.textContent = `Đã hủy đơn hàng ${orderId}`;
            document.body.appendChild(successDiv);
            
            setTimeout(() => {
                successDiv.remove();
            }, 3000);
        }

        function trackOrder(orderId) {
            const trackDiv = document.createElement('div');
            trackDiv.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
            trackDiv.textContent = `Đơn hàng ${orderId} đang được giao. Dự kiến 30 phút nữa.`;
            document.body.appendChild(trackDiv);
            
            setTimeout(() => {
                trackDiv.remove();
            }, 4000);
        }

        function reorder(orderId) {
            const reorderDiv = document.createElement('div');
            reorderDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
            reorderDiv.textContent = `Đã thêm sản phẩm từ đơn hàng ${orderId} vào giỏ hàng!`;
            document.body.appendChild(reorderDiv);
            
            setTimeout(() => {
                reorderDiv.remove();
            }, 3000);
        }

        // Close modal when clicking outside
        document.getElementById('add-milk-modal').addEventListener('click', function(event) {
            if (event.target === this) {
                hideAddMilkForm();
            }
        });

        document.getElementById('create-order-modal').addEventListener('click', function(event) {
            if (event.target === this) {
                hideCreateOrderForm();
            }
        });

        document.getElementById('order-detail-modal').addEventListener('click', function(event) {
            if (event.target === this) {
                hideOrderDetail();
            }
        });
          function logout() {
    // Hiện thông báo (tùy chọn)
    alert("Bạn đã đăng xuất thành công!");

    // Chuyển hướng về trang chủ sau 1 giây
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 1000);
  }
    function viewOrderDetail(orderId) {
    // Chuyển hướng sang trang chi tiết, truyền mã đơn hàng qua URL
    window.location.href = `../cart.html`;
  }