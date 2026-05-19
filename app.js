// arlloy Premium Tech-Beauty Shopping Mall Script

document.addEventListener('DOMContentLoaded', () => {
    // 1. Hotspot Interactivity
    setupHotspots();

    // 2. 3-in-1 Head Change Tabs
    setupHeadChangeTabs();

    // 3. Smart Tech Device Simulator
    setupDeviceSimulator();

    // 4. Product Customizer & Price Calculator
    setupCustomizer();

    // 5. FAQ Accordion
    setupFAQ();
    
    // 6. Header Scroll Behavior
    setupHeaderScroll();
});

// 1. Hotspot Interactivity
function setupHotspots() {
    const hotspots = document.querySelectorAll('.hotspot');
    const tooltipDisplay = document.getElementById('hotspot-tooltip');

    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            const text = hotspot.getAttribute('data-tooltip');
            tooltipDisplay.textContent = text;
            tooltipDisplay.style.borderLeftColor = 'var(--pantone-charcoal)';
            
            // Add a temporary highlight animation to the tooltip
            tooltipDisplay.style.transform = 'scale(1.02)';
            setTimeout(() => {
                tooltipDisplay.style.transform = 'scale(1)';
                tooltipDisplay.style.borderLeftColor = 'var(--pantone-mint)';
            }, 300);
        });
    });
}

// 2. 3-in-1 Head Change Tabs
function setupHeadChangeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Deactivate all buttons & contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Activate clicked button & corresponding content
            btn.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// 3. Smart Tech Device Simulator
function setupDeviceSimulator() {
    // Battery Simulation
    const btnCharge = document.getElementById('btn-charge');
    const batteryFill = document.getElementById('battery-fill');
    const batteryText = document.querySelector('.battery-level-text');
    let isCharging = false;

    btnCharge.addEventListener('click', () => {
        if (isCharging) return;
        isCharging = true;
        btnCharge.disabled = true;
        btnCharge.textContent = '충전 중...';
        batteryFill.classList.add('charging');

        let currentLevel = 10;
        batteryFill.style.width = `${currentLevel}%`;
        batteryText.textContent = `${currentLevel}%`;

        const interval = setInterval(() => {
            currentLevel += 5;
            if (currentLevel > 100) currentLevel = 100;
            
            batteryFill.style.width = `${currentLevel}%`;
            batteryText.textContent = `${currentLevel}%`;

            if (currentLevel === 100) {
                clearInterval(interval);
                isCharging = false;
                btnCharge.disabled = false;
                btnCharge.textContent = '충전 완료';
                batteryFill.classList.remove('charging');
                
                setTimeout(() => {
                    btnCharge.textContent = '배터리 급속 충전';
                }, 2000);
            }
        }, 100);
    });

    // Mode Toggle Simulation
    const modeButtons = document.querySelectorAll('[data-mode]');
    const modeValText = document.getElementById('mode-val');
    const statusText = document.getElementById('status-text');

    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from group
            modeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const mode = btn.getAttribute('data-mode');
            if (mode === 'ion-plus') {
                modeValText.textContent = 'ION+ EXPULSION';
                statusText.textContent = '모공 속 노폐물 유도 흡착 중';
            } else if (mode === 'ion-minus') {
                modeValText.textContent = 'ION- ABSORPTION';
                statusText.textContent = '에센스 영양분 고농축 침투 중';
            } else if (mode === 'thermal') {
                modeValText.textContent = 'THERMAL COLLAGEN';
                statusText.textContent = '42°C 스마트 써멀 테라피 활성화';
            }
        });
    });

    // Intensity Slider Control
    const slider = document.getElementById('intensity-slider');
    const levelNum = document.getElementById('level-num');
    const levelBarsContainer = document.getElementById('level-bars');

    slider.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        levelNum.textContent = `LEVEL ${value}`;

        // Update Level Bars
        const bars = levelBarsContainer.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (index < value) {
                bar.classList.add('active');
            } else {
                bar.classList.remove('active');
            }
        });
    });
}

// 4. Product Customizer & Price Calculator
function setupCustomizer() {
    const basePrice = 298500;
    const qtyInput = document.getElementById('qty-input');
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const addOnCheckboxes = document.querySelectorAll('.price-adder');
    
    const totalPriceDisplay = document.getElementById('total-price-display');
    const summaryPrice = document.getElementById('summary-price');

    function calculateTotal() {
        let itemsSum = basePrice;
        
        addOnCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                itemsSum += parseInt(checkbox.getAttribute('data-price'));
            }
        });

        const qty = parseInt(qtyInput.value);
        const total = itemsSum * qty;

        // Format to Korean Won format (e.g., ₩298,500)
        const formattedTotal = '₩' + total.toLocaleString();
        totalPriceDisplay.textContent = formattedTotal;
        summaryPrice.textContent = formattedTotal;
    }

    // Quantity events
    qtyMinus.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val > 1) {
            qtyInput.value = val - 1;
            calculateTotal();
        }
    });

    qtyPlus.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val < 10) {
            qtyInput.value = val + 1;
            calculateTotal();
        }
    });

    // Attachment checkboxes events
    addOnCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', calculateTotal);
    });

    // Buy/Cart Actions Simulation
    const btnBuy = document.getElementById('btn-buy');
    const btnCart = document.getElementById('btn-cart');

    btnBuy.addEventListener('click', () => {
        const qty = qtyInput.value;
        const color = document.querySelector('input[name="color-select"]:checked').value === 'slate' ? '딥 슬레이트 차콜' : '퓨어 메탈릭 실버';
        alert(`[arlloy 주문 안내]\n선택하신 옵션(${color}, 수량 ${qty}개)으로 결제 페이지로 이동합니다.`);
    });

    btnCart.addEventListener('click', () => {
        alert('[arlloy 장바구니]\n상품이 장바구니에 담겼습니다.');
        const badge = document.querySelector('.cart-badge');
        if (badge) {
            badge.textContent = parseInt(badge.textContent) + 1;
        }
    });
}

// 5. FAQ Accordion Toggle
function setupFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
}

// 6. Header Scroll Behavior
function setupHeaderScroll() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '12px 40px';
            header.style.backgroundColor = 'rgba(46, 56, 68, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(46, 56, 68, 0.15)';
        } else {
            header.style.padding = '20px 40px';
            header.style.backgroundColor = 'rgba(46, 56, 68, 0.85)';
            header.style.boxShadow = 'none';
        }
    });
}

// Custom function to handle customizer thumbnail changes
function changeCustomizerImage(src, element) {
    const customizerImg = document.getElementById('customizer-img');
    customizerImg.src = src;

    // Handle active class
    const thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(t => t.classList.remove('active'));
    element.classList.add('active');
}

// Smooth scroll to customizer
function scrollToCustomizer() {
    const target = document.getElementById('customizer');
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
}
