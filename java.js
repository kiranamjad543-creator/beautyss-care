
        // LocalStorage se data uthana
        let cart = JSON.parse(localStorage.getItem('simplon_cart')) || [];
        
        window.onload = () => { updateCartUI(); };

        document.addEventListener('click', function(e) {
            if (e.target && e.target.classList.contains('add-to-cart')) {
                const name = e.target.getAttribute('data-name');
                const price = parseInt(e.target.getAttribute('data-price'));
                
                cart.push({ name, price });
                saveAndUI();
                
                // Sidebar open karein
                document.getElementById('cart-sidebar').classList.add('active');
            }
        });

        function saveAndUI() {
            localStorage.setItem('simplon_cart', JSON.stringify(cart));
            updateCartUI();
        }

        function updateCartUI() {
            const container = document.getElementById('cart-items-container');
            const totalDisplay = document.getElementById('cart-total');
            const countDisplay = document.getElementById('cart-count');
            
            if(!container) return;
            container.innerHTML = ''; 
            let total = 0;

            cart.forEach((item, index) => {
                total += item.price;
                container.innerHTML += `
                    <div class="cart-item" style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid #eee;">
                        <div>
                            <p style="margin:0; font-weight:bold;">${item.name}</p>
                            <span style="color:#c6ac73;">Rs. ${item.price}</span>
                        </div>
                        <i class="fas fa-trash" onclick="removeItem(${index})" style="color:red; cursor:pointer;"></i>
                    </div>`;
            });

            totalDisplay.innerText = total.toLocaleString();
            countDisplay.innerText = cart.length;
        }

        function removeItem(index) {
            cart.splice(index, 1);
            saveAndUI();
        }

        function toggleCart() {
            document.getElementById('cart-sidebar').classList.toggle('active');
        }
   