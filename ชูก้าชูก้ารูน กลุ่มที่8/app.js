document.addEventListener('DOMContentLoaded', () => {
    
    // --- Product Data Initialization ---
    const defaultProducts = [
        { id: 101, title: "หูฟังไร้สาย Premium Sound ตัดเสียงรบกวน", price: 1490, oldPrice: 2980, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop", sold: "120", rating: 4.8 },
        { id: 102, title: "รองเท้าผ้าใบแฟชั่น สไตล์สปอร์ต น้ำหนักเบา ใส่สบาย", price: 850, oldPrice: 1200, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop", sold: "45", rating: 4.5 },
        { id: 103, title: "สมาร์ทวอทช์ วัดอัตราการเต้นหัวใจ กันน้ำ IP68", price: 590, oldPrice: 1490, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop", sold: "350", rating: 4.9 },
        { id: 104, title: "กระเป๋าอเนกประสงค์ พกพาง่าย สีสวย ทรงเกาหลี", price: 390, oldPrice: 650, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&auto=format&fit=crop", sold: "85", rating: 4.6 },
        { id: 1, title: "กระเป๋าเป้สะพายหลัง กันน้ำ สไตล์มินิมอล มีช่องใส่โน๊ตบุ๊ค", price: 450, oldPrice: 990, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop", sold: "1.2k", rating: 4.8 },
        { id: 2, title: "โคมไฟตั้งโต๊ะ LED ถนอมสายตา ปรับแสงได้ 3 ระดับ", price: 199, oldPrice: 450, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop", sold: "3.5k", rating: 4.9 },
        { id: 3, title: "เสื้อเชิ้ตแขนสั้น ผ้า Oxford ทรงเข้ารูป ใส่ทำงานสบาย", price: 250, oldPrice: 490, image: "https://images.unsplash.com/photo-1596755094514-f87e32f85e23?w=500&auto=format&fit=crop", sold: "850", rating: 4.5 },
        { id: 4, title: "แก้วเก็บความเย็น 30oz สีด้าน มินิมอล เก็บน้ำแข็งได้ 24 ชั่วโมง", price: 150, oldPrice: 290, image: "https://images.unsplash.com/photo-1614945864505-1a221f8a8ea8?w=500&auto=format&fit=crop", sold: "12k", rating: 4.9 },
        { id: 5, title: "คีย์บอร์ดไร้สาย Bluetooth เชื่อมต่อได้ 3 อุปกรณ์พร้อมกัน", price: 590, oldPrice: 1290, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&auto=format&fit=crop", sold: "450", rating: 4.7 },
        { id: 6, title: "แว่นตากันแดด ลายนิยม เลนส์ตัดแสง UV400", price: 99, oldPrice: 350, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop", sold: "3.2k", rating: 4.6 }
    ];

    if(!localStorage.getItem('tamaya_products')) {
        localStorage.setItem('tamaya_products', JSON.stringify(defaultProducts));
    }

    // --- State Management ---
    const state = {
        cart: [],
        isLoggedIn: false,
        userName: '',
        wishlist: [],
        products: JSON.parse(localStorage.getItem('tamaya_products'))
    };

    // Auto-update products if changed in admin panel (via LocalStorage tab sync)
    window.addEventListener('storage', (e) => {
        if(e.key === 'tamaya_products') {
            state.products = JSON.parse(localStorage.getItem('tamaya_products') || '[]');
            renderProducts(state.products);
        }
    });

    // --- Auto Add 4 New Products from Chat ---
    if(!localStorage.getItem('added_4_products')) {
        let currentProducts = JSON.parse(localStorage.getItem('tamaya_products') || '[]');
        const newItems = [
            { id: 201, title: "ลูกกลิ้งทำความสะอาด แค่ปาดก็กวาดเรียบ", price: 99, oldPrice: 199, image: "images/product_roller.jpg", sold: "520", rating: 4.8 },
            { id: 202, title: "ผ้าไมโครไฟเบอร์ ซึมเร็ว แห้งสนิท", price: 120, oldPrice: 250, image: "images/product_towel.jpg", sold: "1.5k", rating: 4.9 },
            { id: 203, title: "ก้านทำความสะอาดหู รูดหูให้รูไม่เหม็น", price: 159, oldPrice: 290, image: "images/product_ear.jpg", sold: "340", rating: 4.7 },
            { id: 204, title: "ไฟฉาย Super Tw LED สว่างไสว", price: 289, oldPrice: 590, image: "images/product_flashlight.jpg", sold: "890", rating: 4.9 }
        ];
        
        // Remove existing if they somehow match ID (just in case)
        currentProducts = currentProducts.filter(p => !newItems.find(n => n.id === p.id));
        
        // Add to front
        currentProducts.unshift(...newItems);
        localStorage.setItem('tamaya_products', JSON.stringify(currentProducts));
        localStorage.setItem('added_4_products', 'true');
        
        // Update state
        state.products = currentProducts;
    }

    // --- HOTFIX: Patch broken image URLs in LocalStorage ---
    if(!localStorage.getItem('patched_images_v2')) {
        let products = JSON.parse(localStorage.getItem('tamaya_products') || '[]');
        
        products.forEach(p => {
            // Replace local missing images with high-quality Unsplash placeholders
            if(p.id === 201) p.image = "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=500&auto=format&fit=crop"; 
            if(p.id === 202) p.image = "https://images.unsplash.com/photo-1620608647038-f938f37fd773?w=500&auto=format&fit=crop";
            if(p.id === 203) p.image = "https://images.unsplash.com/photo-1584305574581-285b7eb9a004?w=500&auto=format&fit=crop"; 
            if(p.id === 204) p.image = "https://images.unsplash.com/photo-1579290001850-25e29bf424b9?w=500&auto=format&fit=crop"; 
            // Fix original broken URLs
            if(p.id === 3) p.image = "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop"; 
            if(p.id === 4) p.image = "https://images.unsplash.com/photo-1514995669114-6081e9386add?w=500&auto=format&fit=crop"; 
        });
        
        localStorage.setItem('tamaya_products', JSON.stringify(products));
        localStorage.setItem('patched_images_v2', 'true');
        state.products = products;
    }

    // --- HOTFIX 2: Use AI Generated Local Images ---
    if(!localStorage.getItem('patched_images_v3')) {
        let products = JSON.parse(localStorage.getItem('tamaya_products') || '[]');
        products.forEach(p => {
            if(p.id === 202) p.image = "images/product_towel.jpg";
            if(p.id === 203) p.image = "images/product_ear.jpg"; 
            if(p.id === 204) p.image = "images/product_flashlight.jpg"; 
            if(p.id === 4) p.image = "images/product_tumbler.jpg"; 
        });
        localStorage.setItem('tamaya_products', JSON.stringify(products));
        localStorage.setItem('patched_images_v3', 'true');
        state.products = products;
    }

    // --- Global Product Filtering ---
    window.filterProducts = (categoryKeyword, newTitle) => {
        let filtered = state.products;
        
        switch(categoryKeyword) {
            case 'gadget':
                filtered = state.products.filter(p => /หูฟัง|วอทช์|คีย์บอร์ด|ไฟฉาย/i.test(p.title));
                break;
            case 'beauty':
                filtered = state.products.filter(p => /หู|ผ้า|แว่น/i.test(p.title));
                break;
            case 'fashion':
                filtered = state.products.filter(p => /รองเท้า|เสื้อ|กระเป๋า|แว่น/i.test(p.title));
                break;
            case 'home':
                filtered = state.products.filter(p => /โคมไฟ|แก้ว|ลูกกลิ้ง|ผ้า/i.test(p.title));
                break;
            case 'payday':
                // Show all but random sort to simulate a special sale page
                filtered = [...state.products].sort(() => 0.5 - Math.random());
                break;
            default:
                if(categoryKeyword) {
                     filtered = state.products.filter(p => p.title.toLowerCase().includes(categoryKeyword.toLowerCase()));
                }
                break;
        }

        // Scroll to the product section
        const section = document.querySelector('.just-for-you');
        if(section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // Update Title
        const titleEl = document.querySelector('.just-for-you .tab');
        if(titleEl && newTitle) {
            titleEl.innerHTML = newTitle;
        } else if (titleEl) {
            titleEl.innerHTML = 'สินค้าแนะนำสำหรับคุณ';
        }
        
        // Re-render
        renderProducts(filtered);
    };

    const formatPrice = (price) => '฿' + price.toLocaleString('th-TH');

    // --- Toast Notifications ---
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);

    window.showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        const color = type === 'error' ? '#ef4444' : '#22c55e';
        const icon = type === 'error' ? 'fa-circle-xmark' : 'fa-circle-check';
        
        toast.style.borderLeftColor = color;
        toast.innerHTML = `<i class="fa-solid ${icon}" style="color: ${color}; font-size: 1.2rem;"></i> <span>${message}</span>`;
        
        toastContainer.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // --- Help Center & Chat Logic ---
    window.showHelpArticle = (type) => {
        document.getElementById('helpModal').classList.remove('active');
        
        const titleEl = document.getElementById('helpArticleTitle');
        const contentEl = document.getElementById('helpArticleContent');
        
        if (type === 'order') {
            titleEl.innerHTML = '<i class="fa-solid fa-cart-shopping" style="color:var(--primary-color)"></i> วิธีการสั่งซื้อ';
            contentEl.innerHTML = `
                <h4 style="margin-bottom:10px; font-size:1.1rem; color: #334155;">ขั้นตอนการสั่งซื้อสินค้ากับ Tamaya:</h4>
                <ol style="margin-left: 25px; margin-top: 10px; display: flex; flex-direction: column; gap: 12px; font-size:0.95rem;">
                    <li><strong>ค้นหาสินค้า:</strong> เลือกดูสินค้าจากหน้าแรก หรือเลือกตามหมวดหมู่ที่คุณสนใจ</li>
                    <li><strong>เพิ่มลงตะกร้า:</strong> กดปุ่ม "เพิ่มลงตะกร้า" ในหน้าสินค้าที่คุณต้องการ</li>
                    <li><strong>ตรวจสอบตะกร้า:</strong> ไปที่ไอคอนตะกร้าสินค้าด้านบนขวา เพื่อตรวจสอบรายการและจำนวนสินค้า</li>
                    <li><strong>ดำเนินการชำระเงิน:</strong> กด "ดำเนินการสั่งซื้อ" กรอกที่อยู่จัดส่ง และเลือกช่องทางการชำระเงิน</li>
                    <li><strong>ยืนยันการสั่งซื้อ:</strong> ตรวจสอบข้อมูลทั้งหมดอีกครั้ง แล้วกด "ยืนยันการสั่งซื้อ"</li>
                </ol>
                <div style="margin-top:20px; padding:15px; background:#f8fafc; border-left: 4px solid var(--primary-color); border-radius:4px; font-size:0.9rem;">
                    💡 <strong>เคล็ดลับ:</strong> อย่าลืมเก็บและใช้โค้ดส่วนลดก่อนชำระเงินเพื่อความคุ้มค่าสูงสุด!
                </div>
            `;
        } else if (type === 'payment') {
            titleEl.innerHTML = '<i class="fa-regular fa-credit-card" style="color:var(--primary-color)"></i> การชำระเงิน';
            contentEl.innerHTML = `
                <h4 style="margin-bottom:15px; font-size:1.1rem; color: #334155;">ช่องทางการชำระเงินที่รองรับ:</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <div style="border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; text-align: center; background:#fff;">
                        <i class="fa-solid fa-qrcode" style="font-size: 30px; color: #10b981; margin-bottom: 10px;"></i>
                        <div style="font-weight: bold; font-size: 0.95rem;">สแกน QR Code (พร้อมเพย์)</div>
                        <div style="font-size: 0.85rem; color: #64748b; margin-top:5px;">รองรับแอปพลิเคชันทุกธนาคาร ฟรีค่าธรรมเนียม</div>
                    </div>
                    <div style="border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; text-align: center; background:#fff;">
                        <i class="fa-regular fa-credit-card" style="font-size: 30px; color: #3b82f6; margin-bottom: 10px;"></i>
                        <div style="font-weight: bold; font-size: 0.95rem;">บัตรเครดิต / เดบิต</div>
                        <div style="font-size: 0.85rem; color: #64748b; margin-top:5px;">Visa, Mastercard, JCB, UnionPay ตัดบัตรปลอดภัย 100%</div>
                    </div>
                    <div style="border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; text-align: center; grid-column: span 2; background:#fff;">
                        <i class="fa-solid fa-money-bill-wave" style="font-size: 30px; color: #f59e0b; margin-bottom: 10px;"></i>
                        <div style="font-weight: bold; font-size: 0.95rem;">ชำระเงินปลายทาง (COD)</div>
                        <div style="font-size: 0.85rem; color: #64748b; margin-top:5px;">รอรับสินค้าและจ่ายเงินสดกับพนักงานจัดส่งได้เลย ไม่ต้องโอนก่อน</div>
                    </div>
                </div>
            `;
        } else if (type === 'tracking') {
            titleEl.innerHTML = '<i class="fa-solid fa-truck-fast" style="color:var(--primary-color)"></i> การติดตามพัสดุ';
            contentEl.innerHTML = `
                <div style="text-align: center; padding: 10px 0;">
                    <div style="max-width: 450px; margin: 0 auto; background: #fff; padding: 25px; border-radius: 8px; border: 1px solid #e2e8f0;">
                        <h4 style="margin-bottom:5px; color:#334155;">ตรวจสอบสถานะพัสดุของคุณ</h4>
                        <p style="font-size: 0.9rem; color: #64748b; margin-bottom: 20px;">กรอกหมายเลข Tracking Number (เช่น TH123456789)</p>
                        <div style="display: flex; gap: 10px;">
                            <input type="text" id="trackInput" class="form-control" placeholder="หมายเลขพัสดุ 10-15 หลัก" style="flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 6px; outline:none;">
                            <button class="btn btn-primary" onclick="window.trackOrder()">ติดตาม</button>
                        </div>
                        <div id="trackResult" style="display: none;"></div>
                    </div>
                </div>
                <div style="margin-top: 25px;">
                    <h5 style="color: #334155; margin-bottom: 10px; font-size:1rem;">ระยะเวลาการจัดส่งโดยทั่วไป:</h5>
                    <ul style="color: #64748b; font-size: 0.95rem; line-height: 1.8; margin-left:20px; list-style-type:disc;">
                        <li>กรุงเทพฯ และปริมณฑล: 1-2 วันทำการ</li>
                        <li>ต่างจังหวัด: 2-3 วันทำการ</li>
                        <li>พื้นที่ห่างไกล / เกาะ: 3-5 วันทำการ</li>
                    </ul>
                </div>
            `;
        } else if (type === 'return') {
            titleEl.innerHTML = '<i class="fa-solid fa-box-open" style="color:var(--primary-color)"></i> การคืนสินค้าและเงิน';
            contentEl.innerHTML = `
                <h4 style="color:#334155; font-size:1.1rem;">เงื่อนไขการรับประกันและการคืนสินค้า</h4>
                <p style="margin-top:10px; color:#475569;">คุณสามารถขอคืนสินค้าและรับเงินคืนเต็มจำนวนได้ภายใน <strong>7 วัน</strong> หลังจากได้รับสินค้า (อ้างอิงจากวันที่เซ็นรับพัสดุ) ภายใต้เงื่อนไขดังต่อไปนี้:</p>
                
                <div style="background: #fff0f2; padding: 15px 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #fecdd3;">
                    <h5 style="color: var(--primary-color); margin-bottom: 12px; font-size:1rem;"><i class="fa-solid fa-triangle-exclamation"></i> กรณีที่รับพิจารณาการคืนสินค้า:</h5>
                    <ul style="margin-left: 20px; font-size: 0.95rem; color: #475569; list-style-type:disc; line-height:1.6;">
                        <li>สินค้ามีตำหนิ หรือชำรุดเสียหายจากกระบวนการผลิต</li>
                        <li>สินค้าแตกหักหรือเสียหายรุนแรงระหว่างการจัดส่งของบริษัทขนส่ง</li>
                        <li>ได้รับสินค้าผิดแบบ ผิดสี ผิดขนาด หรือสเปคไม่ตรงกับที่สั่ง</li>
                        <li>สินค้าไม่ตรงตามรายละเอียดที่ระบุไว้บนเว็บไซต์อย่างชัดเจน</li>
                    </ul>
                </div>
                
                <h5 style="color:#334155; font-size:1rem; margin-bottom:5px;">ขั้นตอนการขอคืนเงิน / คืนสินค้า:</h5>
                <ol style="margin-left: 20px; font-size: 0.95rem; color: #475569; line-height:1.6;">
                    <li>ไปที่เมนู <strong>"การสั่งซื้อของฉัน"</strong></li>
                    <li>เลือกออเดอร์ที่มีปัญหา และกดปุ่ม <strong>"ขอคืนสินค้า/คืนเงิน"</strong></li>
                    <li>ระบุเหตุผลและแนบรูปภาพ/วิดีโอที่เป็นหลักฐานอย่างชัดเจน (สำคัญมาก)</li>
                    <li>รอเจ้าหน้าที่ตรวจสอบและนัดหมายการเข้ารับพัสดุคืน (ใช้เวลาพิจารณา 1-3 วันทำการ)</li>
                </ol>
            `;
        }
        
        document.getElementById('helpArticleModal').classList.add('active');
    };

    window.trackOrder = () => {
        const input = document.getElementById('trackInput').value.trim();
        const resEl = document.getElementById('trackResult');
        if(!input) {
            window.showToast('กรุณากรอกหมายเลขพัสดุ หรือ Order ID', 'error');
            return;
        }
        
        const orders = JSON.parse(localStorage.getItem('tamaya_orders') || '[]');
        let found = orders.find(o => o.tracking === input || o.id === input || o.phone === input);
        
        // --- DEMO MOCKUP: Always Show Tracking Result for Prototype ---
        if (!found) {
            found = {
                tracking: input.toUpperCase(),
                id: 'ORD' + Math.floor(10000 + Math.random() * 90000),
                date: new Date(Date.now() - (24 * 60 * 60 * 1000)).toISOString(),
                status: 'pending',
                customerName: 'คุณลูกค้าส่งสินค้า',
                items: [{ title: 'สินค้าจาก Tamaya', quantity: 1 }]
            };
            if(input.toLowerCase() === 'th123456789') {
                found.status = 'completed';
                found.date = new Date(Date.now() - (3 * 24 * 60 * 60 * 1000)).toISOString();
            }
        }
        
        if (found) {
            const dateStr = new Date(found.date).toLocaleString('th-TH');
            const statusMap = {
                'pending': 'กำลังจัดส่ง',
                'completed': 'จัดส่งสำเร็จ',
                'cancelled': 'ยกเลิก'
            };
            
            const isCompleted = found.status === 'completed';
            const expectedDate = new Date(new Date(found.date).getTime() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString('th-TH');
            
            let timelineHtml = '';
            if (found.status === 'cancelled') {
                timelineHtml = `<div style="color:#ef4444; font-weight:bold; margin-top:20px; text-align:center; padding:15px; background:#fee2e2; border-radius:6px;"><i class="fa-solid fa-circle-xmark"></i> คำสั่งซื้อนี้ถูกยกเลิกแล้ว</div>`;
            } else {
                timelineHtml = `
                    <div style="position:relative; margin-top:20px; padding-left:25px; border-left:2px solid ${isCompleted ? '#10b981' : '#e2e8f0'}; margin-left:10px;">
                        <div style="position:relative; margin-bottom:25px;">
                            <div style="position:absolute; left:-33px; top:0; width:14px; height:14px; border-radius:50%; background:${isCompleted ? '#10b981' : '#f59e0b'}; border:4px solid #fff; box-shadow:0 0 0 1px ${isCompleted ? '#10b981' : '#f59e0b'};"></div>
                            <strong style="color:${isCompleted ? '#10b981' : '#f59e0b'}; display:block; font-size:1.05rem;"><i class="fa-solid ${isCompleted ? 'fa-check' : 'fa-truck'}"></i> ${isCompleted ? 'พัสดุจัดส่งสำเร็จ' : 'กำลังจัดส่งไปยังสาขาปลายทาง'}</strong>
                            <span style="font-size:0.85rem; color:#64748b;">${isCompleted ? 'พัสดุถูกจัดส่งถึงคุณเรียบร้อยแล้ว' : 'พัสดุจะถึงภายใน '+expectedDate}</span>
                        </div>
                        <div style="position:relative; margin-bottom:25px;">
                            <div style="position:absolute; left:-33px; top:0; width:14px; height:14px; border-radius:50%; background:#10b981; border:4px solid #fff; box-shadow:0 0 0 1px #10b981;"></div>
                            <strong style="color:#334155; display:block;">เข้าระบบขนส่ง</strong>
                            <span style="font-size:0.85rem; color:#64748b;">บริษัทขนส่งเข้ารับพัสดุแล้ว</span>
                        </div>
                        <div style="position:relative;">
                            <div style="position:absolute; left:-33px; top:0; width:14px; height:14px; border-radius:50%; background:#10b981; border:4px solid #fff; box-shadow:0 0 0 1px #10b981;"></div>
                            <strong style="color:#334155; display:block;">ผู้ส่งเปิดบิลและเตรียมพัสดุ</strong>
                            <span style="font-size:0.85rem; color:#64748b;">${dateStr}</span>
                        </div>
                    </div>
                `;
            }

            resEl.style.display = 'block';
            resEl.innerHTML = `
                <div style="margin-top:20px; padding: 20px; border: 1px solid #e2e8f0; border-radius: var(--radius-lg); background: #fff; text-align:left; box-shadow:0 4px 15px rgba(0,0,0,0.05)">
                    <div style="display: flex; justify-content: space-between; align-items:flex-start; margin-bottom: 15px; border-bottom: 2px dashed #f1f5f9; padding-bottom: 15px;">
                        <div>
                            <span style="color:var(--text-muted); font-size: 0.85rem;">หมายเลขติดตามพัสดุ</span>
                            <div style="color:var(--primary-color); font-size: 1.3rem; font-weight:800; letter-spacing:1px; margin-top:2px;">${found.tracking || found.id}</div>
                        </div>
                        <span style="background:${isCompleted ? '#d1fae5' : (found.status === 'cancelled' ? '#fee2e2' : '#fef3c7')}; color:${isCompleted ? '#059669' : (found.status === 'cancelled' ? '#dc2626' : '#d97706')}; padding:6px 14px; border-radius:20px; font-size:0.85rem; font-weight:bold;">${statusMap[found.status] || found.status}</span>
                    </div>
                    
                    <div style="font-size: 0.9rem; color: #475569; line-height:1.6; background:#f8fafc; padding:12px 15px; border-radius:8px;">
                        <div style="margin-bottom:5px;"><strong><i class="fa-regular fa-user" style="width:20px"></i> ผู้รับ:</strong> ${found.customerName}</div>
                        <div><strong><i class="fa-solid fa-box-open" style="width:20px"></i> สินค้า:</strong> ${found.items.map(i => i.title + ' <span style="color:var(--primary-color)">(x' + i.quantity + ')</span>').join(', ')}</div>
                    </div>

                    ${timelineHtml}
                </div>
            `;
        } else {
            resEl.style.display = 'block';
            resEl.innerHTML = `<div style="margin-top:15px; color:#ef4444; padding:12px; background:#fee2e2; border-radius:6px; text-align:center;"><i class="fa-solid fa-circle-xmark"></i> ไม่พบข้อมูลพัสดุ หรือเบอร์โทรศัพท์นี้ในระบบ</div>`;
        }
    };

    window.openChat = () => {
        document.getElementById('helpModal').classList.remove('active');
        document.getElementById('chatWidget').style.display = 'flex';
        // Scroll to bottom just in case
        const msgs = document.getElementById('chatMessages');
        msgs.scrollTop = msgs.scrollHeight;
    };

    window.sendChatMessage = () => {
        const input = document.getElementById('chatInput');
        const msg = input.value.trim();
        if (!msg) return;

        const msgsContainer = document.getElementById('chatMessages');
        
        // Add User message
        const userMsg = document.createElement('div');
        userMsg.className = 'chat-message user';
        userMsg.textContent = msg;
        msgsContainer.appendChild(userMsg);
        
        input.value = '';
        msgsContainer.scrollTop = msgsContainer.scrollHeight;

        // Add Bot typing indicator and reply
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'chat-message bot';
            
            // Simple matched responses
            let reply = "ขออภัยค่ะ ขณะนี้เจ้าหน้าที่กำลังให้บริการลูกค้าท่านอื่นอยู่จำนวนมาก กรุณาทิ้งข้อความและเบอร์โทรติดต่อกลับไว้นะคะ 🙇‍♀️";
            
            const lowerMsg = msg.toLowerCase();
            if (lowerMsg.includes('สวัสดี') || lowerMsg.includes('หวัดดี')) {
                reply = "สวัสดีค่ะ 🙏 ยินดีต้อนรับสู่ Tamaya วันนี้มีอะไรให้เราดูแลหรือหาสินค้าตัวไหนอยู่คะ?";
            } else if (lowerMsg.includes('แพง') || lowerMsg.includes('ลด') || lowerMsg.includes('โปร')) {
                reply = "ตอนนี้เรามีแคมเปญแจกโค้ดส่วนลด 50% สำหรับลูกค้าใหม่นะคะ! สแกน QR โหลดแอปที่เมนูด้านบน แล้วรับคูปองไปใช้ช้อปได้เลยค่ะ คุ้มสุดๆ ✨";
            } else if (lowerMsg.includes('ส่ง') || lowerMsg.includes('กี่วัน') || lowerMsg.includes('นาน')) {
                reply = "การจัดส่งของเราใช้เวลา 1-3 วันทำการขึ้นอยู่กับพื้นที่ค่ะ รวดเร็วทันใจแน่นอน 🚚💨";
            } else if (lowerMsg.includes('จ่าย') || lowerMsg.includes('บัตร') || lowerMsg.includes('โอน')) {
                reply = "เรามีช่องทางชำระเงินทั้งโอนพร้อมเพย์, ตัดบัตรเครดิต และที่สำคัญมีบริการเก็บเงินปลายทาง (COD) ด้วยนะคะ 💳💰";
            } else if (lowerMsg.includes('ห่วย') || lowerMsg.includes('พัง') || lowerMsg.includes('แย่')) {
                reply = "ต้องขออภัยในความไม่สะดวกเป็นอย่างยิ่งค่ะ 😥 รบกวนคุณลูกค้าแจ้งหมายเลขคำสั่งซื้อ (Order ID) และถ่ายรูปสินค้าที่มีปัญหาให้แอดมิน เพื่อประสานงานเคลมสินค้าให้ทันทีค่ะ";
            }
            
            botMsg.textContent = reply;
            msgsContainer.appendChild(botMsg);
            msgsContainer.scrollTop = msgsContainer.scrollHeight;
        }, 1200);
    };

    // --- Modals Logic ---
    const loginModal = document.getElementById('loginModal');
    const cartModal = document.getElementById('cartModal');
    const quickViewModal = document.getElementById('quickViewModal');
    const checkoutModal = document.getElementById('checkoutModal');
    
    const openModal = (modal) => modal.classList.add('active');
    const closeModal = (modal) => modal.classList.remove('active');

    const modBtnClose = (btnId, modalId) => {
        const btn = document.getElementById(btnId);
        if(btn) btn.addEventListener('click', () => closeModal(document.getElementById(modalId)));
    };
    modBtnClose('closeLoginBtn', 'loginModal');
    modBtnClose('closeCartBtn', 'cartModal');
    modBtnClose('closeQuickViewBtn', 'quickViewModal');
    modBtnClose('closeCheckoutBtn', 'checkoutModal');

    document.getElementById('openLoginBtn').addEventListener('click', (e) => {
        e.preventDefault();
        if(!state.isLoggedIn) {
            openModal(loginModal);
        } else {
            if(confirm('คุณต้องการออกจากระบบหรือไม่?')) {
                state.isLoggedIn = false;
                state.userName = '';
                document.getElementById('userBtnDisplay').innerHTML = `
                    <span class="text-small">เข้าสู่ระบบ</span>
                    <span class="text-bold">สมัครสมาชิก</span>
                `;
                window.showToast('ออกจากระบบแล้ว', 'success');
            }
        }
    });
    
    document.getElementById('openCartBtn').addEventListener('click', (e) => {
        e.preventDefault();
        renderCartModal();
        openModal(cartModal);
    });
    
    window.addEventListener('click', (e) => {
        if(e.target === loginModal) closeModal(loginModal);
        if(e.target === cartModal) closeModal(cartModal);
        if(e.target === quickViewModal) closeModal(quickViewModal);
        if(e.target === checkoutModal) closeModal(checkoutModal);
    });

    // --- Login Logic ---
    const loginForm = document.getElementById('loginForm');
    if(loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            
            state.isLoggedIn = true;
            state.userName = email.split('@')[0];
            
            document.getElementById('userBtnDisplay').innerHTML = `
                <span class="text-small">ยินดีต้อนรับ</span>
                <span class="text-bold">คุณ ${state.userName}</span>
            `;
            
            closeModal(loginModal);
            window.showToast('เข้าสู่ระบบสำเร็จ! ช้อปปิ้งให้สนุกนะครับ 🎉');
        });
    }

    // --- Quick View Logic ---
    let currentQvProduct = null;
    const openQuickView = (productId) => {
        const product = state.products.find(p => p.id === parseInt(productId));
        if(!product) return;
        currentQvProduct = product;

        document.getElementById('qvImage').src = product.image;
        document.getElementById('qvTitle').innerText = product.title;
        document.getElementById('qvPrice').innerText = formatPrice(product.price);
        document.getElementById('qvOldPrice').innerText = formatPrice(product.oldPrice);
        document.getElementById('qvRating').innerText = product.rating;
        document.getElementById('qvSold').innerText = product.sold;
        document.getElementById('qvQty').value = 1;

        openModal(quickViewModal);
    };

    document.getElementById('qvAddToCartBtn')?.addEventListener('click', () => {
        if(!currentQvProduct) return;
        const qty = parseInt(document.getElementById('qvQty').value) || 1;
        addToCart(currentQvProduct.id, currentQvProduct.title, currentQvProduct.price, currentQvProduct.image, qty);
        closeModal(quickViewModal);
    });

    // --- Cart & Checkout Logic ---
    const cartBadge = document.querySelector('.cart-badge');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutTotalDisplay = document.getElementById('checkoutTotalDisplay');
    const checkoutForm = document.getElementById('checkoutForm');

    const updateCartBadge = () => {
        if(cartBadge) {
            const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
            cartBadge.innerText = totalItems;
            cartBadge.style.transform = 'scale(1.5)';
            setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
        }
    };

    const addToCart = (id, title, price, image, qty = 1) => {
        const existingItem = state.cart.find(item => item.id === id);
        if(existingItem) {
            existingItem.quantity += qty;
        } else {
            state.cart.push({ id, title, price, image, quantity: qty });
        }
        updateCartBadge();
        window.showToast(`เพิ่ม <b>${title.substring(0, 15)}...</b> คงตะกร้าแล้ว`);
    };

    const renderCartModal = () => {
        if(!cartItemsList || !cartTotal) return;

        if (state.cart.length === 0) {
            cartItemsList.innerHTML = `
                <div class="empty-cart">
                    <i class="fa-solid fa-cart-arrow-down"></i>
                    <p>ไม่มีสินค้าในตะกร้า</p>
                </div>
            `;
            cartTotal.innerText = '฿0';
            if(checkoutBtn) {
                checkoutBtn.disabled = true;
                checkoutBtn.style.opacity = '0.5';
            }
            return;
        }

        if(checkoutBtn) {
            checkoutBtn.disabled = false;
            checkoutBtn.style.opacity = '1';
        }

        let html = '';
        let total = 0;

        state.cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            html += `
                <div class="cart-item">
                    <img src="${item.image}" onerror="this.src='https://placehold.co/500x500/f8fafc/dc2626?text=Tamaya'" alt="${item.title}">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.title}</div>
                        <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 5px;">
                            ${formatPrice(item.price)} x ${item.quantity}
                        </div>
                        <div class="cart-item-price">${formatPrice(itemTotal)}</div>
                    </div>
                    <button class="cart-item-remove" data-index="${index}">
                        <i class="fa-solid fa-trash-can"></i> ลบ
                    </button>
                </div>
            `;
        });

        cartItemsList.innerHTML = html;
        cartTotal.innerText = formatPrice(total);
        if(checkoutTotalDisplay) checkoutTotalDisplay.innerText = formatPrice(total);

        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                state.cart.splice(idx, 1);
                updateCartBadge();
                renderCartModal();
            });
        });
    };

    // Checkout Flow
    if(checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if(!state.isLoggedIn) {
                closeModal(cartModal);
                openModal(loginModal);
                window.showToast('กรุณาเข้าสู่ระบบก่อนชำระเงิน', 'error');
                return;
            }
            // Proceed to checkout modal
            closeModal(cartModal);
            openModal(checkoutModal);
        });
    }

    if(checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // --- Save order to LocalStorage for Admin Dashboard ---
            const customerName = checkoutForm.querySelector('input[type="text"]').value;
            const phone = checkoutForm.querySelector('input[type="tel"]').value;
            const address = checkoutForm.querySelector('textarea').value;
            const paymentElem = checkoutForm.querySelector('input[name="payment"]:checked');
            const paymentMethod = paymentElem ? paymentElem.value : 'cod';
            
            const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            
            const trackingNo = 'TH' + Math.floor(10000000 + Math.random() * 90000000);
            
            const newOrder = {
                id: 'ORD' + Math.floor(10000 + Math.random() * 90000),
                tracking: trackingNo,
                date: new Date().toISOString(),
                customerName,
                phone,
                address,
                paymentMethod,
                total,
                status: 'pending',
                items: JSON.parse(JSON.stringify(state.cart)) // Deep copy
            };
            
            const existingOrders = JSON.parse(localStorage.getItem('tamaya_orders') || '[]');
            existingOrders.unshift(newOrder); // Add to beginning
            localStorage.setItem('tamaya_orders', JSON.stringify(existingOrders));

            // Process fake order
            state.cart = [];
            updateCartBadge();
            closeModal(checkoutModal);
            checkoutForm.reset();
            
            // Show Success Modal with Tracking Number
            const successOverlay = document.createElement('div');
            successOverlay.className = 'modal-overlay active';
            successOverlay.style.zIndex = '3000';
            successOverlay.innerHTML = `
                <div class="modal" style="text-align: center; max-width: 450px;">
                    <i class="fa-solid fa-circle-check" style="font-size: 65px; color: #10b981; margin-bottom: 20px;"></i>
                    <h3 style="margin-bottom: 10px; font-size:1.5rem; color:#334155;">สั่งซื้อสำเร็จ!</h3>
                    <p style="color: var(--text-muted); margin-bottom: 20px; font-size:0.95rem;">ขอบคุณสำหรับการสั่งซื้อ เรากำลังเตรียมจัดส่งสินค้าให้คุณโดยเร็วที่สุด</p>
                    <div style="background: #f8fafc; padding: 20px; border-radius: var(--radius-md); border: 1px dashed var(--border-color); margin-bottom: 20px;">
                        <div style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 5px;">หมายเลขติดตามพัสดุของคุณ:</div>
                        <strong style="font-size: 1.8rem; color: var(--primary-color); letter-spacing: 2px;">${trackingNo}</strong>
                        <div style="font-size: 0.85rem; color: #64748b; margin-top: 10px;">สามารถนำหมายเลขนี้หรือเบอร์โทรศัพท์ไปตรวจสอบสถานะได้ที่ <strong>ศูนย์ช่วยเหลือ > การติดตามพัสดุ</strong></div>
                    </div>
                    <button class="btn btn-primary" style="width: 100%; border-radius:50px; padding:12px;" onclick="this.closest('.modal-overlay').remove()">กลับสู่หน้าหลัก</button>
                </div>
            `;
            document.body.appendChild(successOverlay);
        });
    }

    // --- Flash Sale Countdown ---
    const calculateTimeRemaining = () => {
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        if(!hoursEl) return;

        let h = parseInt(hoursEl.innerText);
        let m = parseInt(minutesEl.innerText);
        let s = parseInt(secondsEl.innerText);

        setInterval(() => {
            s--;
            if (s < 0) { s = 59; m--; if (m < 0) { m = 59; h--; if (h < 0) h = 24; } }
            hoursEl.innerText = h.toString().padStart(2, '0');
            minutesEl.innerText = m.toString().padStart(2, '0');
            secondsEl.innerText = s.toString().padStart(2, '0');
        }, 1000);
    };
    calculateTimeRemaining();

    // --- Render Products ---
    const productGrid = document.getElementById('productGrid');
    
    const generateStars = (rating) => {
        let starsHtml = '';
        const fullStars = Math.floor(rating);
        const hasHalf = rating % 1 !== 0;
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) starsHtml += '<i class="fa-solid fa-star"></i>';
            else if (i === fullStars && hasHalf) starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
            else starsHtml += '<i class="fa-regular fa-star"></i>';
        }
        return starsHtml;
    };

    const renderProducts = (productsToRender) => {
        if (!productGrid) return;
        if (productsToRender.length === 0) {
            productGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b;">ไม่พบสินค้าที่คุณค้นหา</div>';
            return;
        }

        let html = '';
        const gridProducts = productsToRender.filter(p => !p.id.toString().startsWith('10')); 
        
        gridProducts.forEach(product => {
            const isWishlist = state.wishlist.includes(product.id) ? 'active' : '';
            const heartIcon = isWishlist ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';
            
            html += `
                <div class="product-card">
                    <div class="wishlist-btn ${isWishlist}" data-id="${product.id}">${heartIcon}</div>
                    <div class="product-img product-img-link" data-id="${product.id}">
                        <img src="${product.image}" onerror="this.src='https://placehold.co/500x500/f8fafc/dc2626?text=Tamaya'" loading="lazy" alt="${product.title}">
                    </div>
                    <div class="product-info">
                        <h3 class="product-title product-title-link" data-id="${product.id}">${product.title}</h3>
                        <div class="product-price">
                            <span class="price-current">${formatPrice(product.price)}</span>
                            <span class="price-old">${formatPrice(product.oldPrice)}</span>
                        </div>
                        <div class="rating">
                            <div class="stars">${generateStars(product.rating)}</div>
                            <span>ขายแล้ว ${product.sold} ชิ้น</span>
                        </div>
                        <button class="btn btn-primary add-to-cart-btn" style="margin-top: 10px; width: 100%;" 
                            data-id="${product.id}" data-title="${product.title}" data-price="${product.price}" data-img="${product.image}">
                            <i class="fa-solid fa-cart-plus"></i> เพิ่มลงตะกร้า
                        </button>
                    </div>
                </div>
            `;
        });
        productGrid.innerHTML = html;
    };

    renderProducts(state.products);

    // --- Search ---
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.getElementById('searchInput');

    if(searchForm && searchInput) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = searchInput.value.toLowerCase().trim();
            const filteredProducts = state.products.filter(p => p.title.toLowerCase().includes(query));
            document.querySelector('.just-for-you').scrollIntoView({ behavior: 'smooth', block: 'start' });
            renderProducts(filteredProducts);
            window.showToast(`พบสินค้า ${filteredProducts.length} รายการสำหรับ "${query}"`);
        });
    }

    // --- Global Click Handlers (Delegation) ---
    document.body.addEventListener('click', (e) => {
        // Add To Cart Button
        const cartBtn = e.target.closest('.add-to-cart-btn');
        if(cartBtn) {
            const id = parseInt(cartBtn.getAttribute('data-id'));
            const title = cartBtn.getAttribute('data-title');
            const price = parseInt(cartBtn.getAttribute('data-price'));
            const image = cartBtn.getAttribute('data-img');
            addToCart(id, title, price, image, 1);
            return;
        }

        // Quick View (Clicking Image or Title)
        const linkElem = e.target.closest('.product-img-link') || e.target.closest('.product-title-link');
        if(linkElem) {
            const id = linkElem.getAttribute('data-id');
            openQuickView(id);
            return;
        }

        // Wishlist Toggle
        const wishlistBtn = e.target.closest('.wishlist-btn');
        if(wishlistBtn) {
            const id = parseInt(wishlistBtn.getAttribute('data-id'));
            if(!id) return; // Ignore Flash sale mock wishlist for simplicity, or handle it
            
            const idx = state.wishlist.indexOf(id);
            if(idx > -1) {
                state.wishlist.splice(idx, 1);
                wishlistBtn.classList.remove('active');
                wishlistBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
            } else {
                state.wishlist.push(id);
                wishlistBtn.classList.add('active');
                wishlistBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
                window.showToast('เพิ่มลงในรายการโปรดแล้ว 💖');
            }
            return;
        }
    });

});
