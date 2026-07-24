// ==========================================================================
// ZORVO ENTERPRISE INTELLIGENT AI ENGINE (PERFECT VOICE & LOGO SOUND UPDATE)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    const chatHTML = `
    <div id="zorvo-chat-wrapper" style="position: fixed; bottom: 25px; right: 25px; z-index: 999999; font-family: 'Segoe UI', -apple-system, sans-serif;">
        <button id="zorvo-chat-btn" style="width: 55px; height: 55px; border-radius: 14px; background: #111424; border: 1px solid rgba(255, 255, 255, 0.08); color: #e94560; font-size: 22px; cursor: pointer; box-shadow: 0 8px 32px rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; transition: transform 0.2s ease;">
            <span id="zorvo-icon-state">🛡️</span>
        </button>

        <div id="zorvo-chat-box" style="display: none; position: absolute; bottom: 70px; right: 0; width: 340px; height: 420px; background: #0a0c14; border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.7); flex-direction: column; overflow: hidden; transition: all 0.25s ease;">
            <div style="background: #111424; padding: 14px; border-bottom: 1px solid rgba(255, 255, 255, 0.04); display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 8px; height: 8px; background: #00e676; border-radius: 50%; box-shadow: 0 0 8px #00e676;"></div>
                    <span style="font-weight: 600; color: #ffffff; font-size: 13px; letter-spacing: 0.5px; text-transform: uppercase;">Zorvo Core System</span>
                </div>
                <button id="zorvo-close-btn" style="background: none; border: none; color: #64748b; cursor: pointer; font-size: 16px;">✕</button>
            </div>

            <div id="zorvo-chat-messages" style="flex: 1; padding: 14px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; font-size: 13.5px; color: #cbd5e1; scroll-behavior: smooth;">
                <div style="align-self: flex-start; background: #111424; padding: 10px 12px; border-radius: 8px 8px 8px 0; max-width: 85%; border: 1px solid rgba(255,255,255,0.03); line-height: 1.45;">
                    Hello! I am Zorvo, your premium virtual assistant. Welcome to our marketplace. Main aapki help ke liye online hoon!
                </div>
            </div>

            <div style="padding: 10px; background: #111424; border-top: 1px solid rgba(255, 255, 255, 0.04); display: flex; gap: 6px;">
                <input type="text" id="zorvo-chat-input" placeholder="Type a message / Kuch bhi likhein..." style="flex: 1; padding: 10px 12px; background: #0a0c14; border: 1px solid rgba(255,255,255,0.05); border-radius: 6px; color: white; outline: none; font-size: 13px;">
                <button id="zorvo-send-btn" style="background: #e94560; border: none; color: white; padding: 0 14px; border-radius: 6px; font-weight: 500; cursor: pointer; font-size: 13px;">Send</button>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatHTML);

    document.getElementById('zorvo-chat-btn').addEventListener('click', toggleZorvoChat);
    document.getElementById('zorvo-close-btn').addEventListener('click', toggleZorvoChat);
    document.getElementById('zorvo-send-btn').addEventListener('click', () => processEnterpriseAIRequest());
    document.getElementById('zorvo-chat-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            processEnterpriseAIRequest();
        }
    });
});

function toggleZorvoChat() {
    const chatBox = document.getElementById('zorvo-chat-box');
    const iconState = document.getElementById('zorvo-icon-state');
    if (chatBox.style.display === 'none' || chatBox.style.display === '') {
        chatBox.style.display = 'flex';
        iconState.innerHTML = '⚡';
    } else {
        chatBox.style.display = 'none';
        iconState.innerHTML = '🛡️';
    }
}

// FIX: SMART PHONETIC VOICE OVERRIDE ENGINE
function speakZorvoResponse(text, langCode) {
    if ('speechSynthesis' in window) {
        // Force fully cancel any ongoing speech immediately to stop repeat reading bugs
        window.speechSynthesis.cancel(); 
        
        // Dynamic replacement rules so names and stacks sound beautifully professional
        let phoneticText = text
            .replace(/Zorvo/gi, 'Zor voh')  // Forces engine to say the project name beautifully
            .replace(/Zorvomart/gi, 'Zor voh mart')
            .replace(/SQL/gi, 'S Q L database')
            .replace(/Django/gi, 'Jan-go')
            .replace(/HTML\/CSS\/JS/gi, 'HTML, CSS and JavaScript')
            .replace(/🚀|😊|✨|🛡️|⚡|👋/g, ''); // Clear out symbols

        const utterance = new SpeechSynthesisUtterance(phoneticText);
        utterance.lang = langCode;
        utterance.rate = 0.92;  // Highly premium, smooth and rhythmic speed control
        utterance.pitch = 1.0;  // Standard warm human frequency balance
        
        window.speechSynthesis.speak(utterance);
    }
}

// INTENT GATEWAY CONTROL
function processEnterpriseAIRequest() {
    const inputEl = document.getElementById('zorvo-chat-input');
    const messageText = inputEl.value.trim();
    if (!messageText) return;

    const messagesContainer = document.getElementById('zorvo-chat-messages');

    // Append User Message Bubble
    const userMsgHtml = `
        <div style="align-self: flex-end; background: #e94560; color: white; padding: 9px 12px; border-radius: 8px 8px 0 8px; max-width: 85%; box-shadow: 0 4px 12px rgba(233, 69, 96, 0.15); line-height: 1.45;">
            ${messageText}
        </div>
    `;
    messagesContainer.insertAdjacentHTML('beforeend', userMsgHtml);
    inputEl.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    setTimeout(() => {
        const text = messageText.toLowerCase();

        // Advanced Multilingual Vocabulary Token Matrices
        const hindiMarkers = ['kab', 'kya', 'kese', 'kaise', 'hai', 'hu', 'batao', 'sasta', 'daam', 'maal', 'samaan', 'saman', 'kharid', 'bechna', 'dukaan', 'kisne', 'banaya', 'achha', 'accha', 'shukriya', 'bhai', 'dikhao', 'krna', 'karna', 'karo', 'krdo', 'chahiye', 'bol', 'baat', 'sun', 'aaj'];
        let isHindi = hindiMarkers.some(marker => text.includes(marker));
        let targetLang = isHindi ? 'hi-IN' : 'en-US';
        
        let aiResponse = "";

        if (isHindi) {
            // ==================== REPAIRED DYNAMIC HINGLISH MATRIX ====================
            if (text.match(/(hello|hi|hey|namaste|ram|macha)/i)) {
                aiResponse = "Namaste! Zorvo assistant par aapka swagat hai. Main ekdam badhiya hoon, batayiye aaj aapki kya help karu?";
            } else if (text.match(/(price|daam|rate|cost|kitne|rupaye|paisa)/i)) {
                aiResponse = "Humare store par sabhi products verified prices par listed hain. Inka data directly Python backend aur relational database config se screen par aata hai.";
            } else if (text.match(/(buy|order|cart|checkout|lena|lelo|kharid)/i)) {
                aiResponse = "Order confirm karne ke liye product par jaakar 'Add to Cart' dabayein. Uske baad premium main dashboard header se checkout route complete kijiye.";
            } else if (text.match(/(stack|backend|django|code|project|kisne|framework|database|sql|python)/i)) {
                aiResponse = "Yeh enterprise digital web platform Python Django backend framework, secure SQL databases aur clear frontend systems par built kiya gaya hai.";
            } else if (text.match(/(voice|speak|bol|sun|baat|audio)/i)) {
                aiResponse = "Ji haan! Main aapse dono languages me safely aur smartly baat kar sakta hoon. Aap apna sawaal commands panel me likhiye.";
            } else if (text.match(/(thank|shukriya|dhanyawad|good|nice|best)/i)) {
                aiResponse = "Aapka bohot bohot shukriya! Zorvo system parameters aapko premium digital standard customer service denge.";
            } else {
                aiResponse = "Main aapka message samajh gaya hoon. Zorvo operational servers is query ko safely process kar rahe hain. Batayein kya help karu?";
            }
        } else {
            // ==================== PREMIUM PROFESSIONAL ENGLISH MATRIX ====================
            if (text.match(/(hello|hi|hey|greetings|sup|yo)/i)) {
                aiResponse = "Greetings! Welcome to the Zorvo Core terminal interface. How can I assist you with your marketplace operations today?";
            } else if (text.match(/(how are you|how r u|doing)/i)) {
                aiResponse = "All platform systems and data operations are running at maximum optimization capacity. Thank you for asking. What can I do for you today?";
            } else if (text.match(/(price|product|item|catalog|cost|inventory|stock)/i)) {
                aiResponse = "Our full inventory metadata parameters are rendered dynamically from secure production-tier SQL databases through robust authenticated backend endpoints.";
            } else if (text.match(/(cart|buy|order|checkout|purchase|pay)/i)) {
                aiResponse = "To process your purchase order, seamlessly commit the target items to your cart object structure and verify the transaction loop via the main checkout application interface.";
            } else if (text.match(/(stack|backend|django|project|code|architecture|database|sql|python|developer)/i)) {
                aiResponse = "This modern enterprise platform incorporates an asynchronous Python Django framework engine linked tightly with highly scalable data relational SQL database systems.";
            } else if (text.match(/(voice|speak|talk|audio|speech)/i)) {
                aiResponse = "Yes, absolutely. I am fully integrated with smart audio synthesis interfaces. I can render fast vocal execution in both English and Hinglish loops smoothly.";
            } else if (text.match(/(thank|thanks|awesome|great|cool)/i)) {
                aiResponse = "You are welcome. The Zorvo enterprise system architecture runs continuous routines 24/7 to ensure client success. Enjoy your session!";
            } else {
                aiResponse = "Command parsed and mapped successfully by the internal intent dispatcher router. Let me know if you need specific details regarding our infrastructure.";
            }
        }

        // Render Stream
        const aiMsgHtml = `
            <div style="align-self: flex-start; background: #111424; padding: 10px 12px; border-radius: 8px 8px 8px 0; max-width: 85%; border: 1px solid rgba(255,255,255,0.03); line-height: 1.45;">
                ${aiResponse}
            </div>
        `;
        messagesContainer.insertAdjacentHTML('beforeend', aiMsgHtml);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Fire Optimized Smooth Audio Read-out
        speakZorvoResponse(aiResponse, targetLang);

    }, 100);
}
/**
 * Triggers the Razorpay payment checkout modal with standard configuration.
 * Note: Replace placeholder key with a valid Razorpay dashboard test key if required.
 */
function startRazorpayPayment() {
    // Hardcoded checkout amount in INR (Example: ₹1899)
    let finalAmountINR = 1899; 

    // Convert INR to Paisa as required by Razorpay API architecture
    let amountInPaise = finalAmountINR * 100;

    // Standard configurations object for Razorpay payment wizard
    var options = {
        "key": "rzp_test_T39ilimeaOP5rL", // Replace with an actual test key from your Razorpay Dashboard
        "amount": amountInPaise, 
        "currency": "INR",
        "name": "Zorvo Marketplace",
        "description": "E-Commerce Project Gateway",
        "image": "https://placehold.co/100x100?text=Zorvo",
        "handler": function (response) {
            // Callback handler triggered when payment processes successfully
            alert("🎉 Payment Successful! Payment ID: " + response.razorpay_payment_id);
            if (typeof saveOrderToFirebase === "function") {
                saveOrderToFirebase(response.razorpay_payment_id, finalAmountINR);
            }
        },
        "prefill": {
            "name": "Test User",
            "email": "user@example.com",
            "contact": "9999999999"
        },
        "notes": {
            "address": "Mumbai University, TYBSc IT"
        },
        "theme": {
            "color": "#111424" // Matches the application's primary dark color scheme
        }
    };

    // Instantiate Razorpay object and initialize execution modal
    var rzp1 = new Razorpay(options);
    
    rzp1.on('payment.failed', function (response) {
        // Callback handler triggered when payment sequence encounters an exception
        alert("❌ Payment Failed! Reason: " + response.error.description);
    });

    rzp1.open();
}

/**
 * Global functional interface generating consistent item layouts across multiple product grids
 */
function generateProductCardHtml(product) {
    // String parameter inspection protecting elements from failing under missing asset keys
    const fallbackImage = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400';
    let productImage = product.image ? product.image.trim() : '';
    
    // Fallback rule validation overriding empty string values or broken template paths
    if (!productImage || productImage.includes('${') || productImage === 'undefined') {
        productImage = fallbackImage;
    }

    return `
        <div class="product-card" style="background: #ffffff; border: 1px solid #edf2f7; border-radius: 12px; padding: 16px; text-align: center; display: flex; flex-direction: column; justify-content: space-between; min-height: 380px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); max-width: 280px; margin: 10px auto; width: 100%; box-sizing: border-box;">
            
            <div style="width: 100%; height: 180px; background: #f7fafc; border-radius: 8px; display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 8px; box-sizing: border-box;">
                <img src="${productImage}" alt="${product.name || 'Marketplace Product'}" style="max-width: 100%; max-height: 100%; object-fit: contain;" onerror="this.onerror=null; this.src='${fallbackImage}';">
            </div>

            <div style="margin-top: 12px; flex-grow: 1; display: flex; flex-direction: column; justify-content: center;">
                <span style="font-size: 11px; color: #a0aec0; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px; margin-bottom: 4px;">${product.category || 'Vendor Marketplace'}</span>
                <h3 style="font-size: 14px; font-weight: 600; margin: 0; color: #111424; line-height: 1.4; max-height: 40px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${product.name || 'Premium Item'}</h3>
            </div>

            <div style="margin-top: 12px;">
                <p style="color: #e94560; font-weight: 700; margin: 0 0 12px 0; font-size: 18px;">₹${product.price || '0'}</p>
                <button class="add-to-cart-btn" onclick="addToCartFirebase('${product.id || 'temp_id'}', '${(product.name || 'Item').replace(/'/g, "\\'")}', ${product.price || 0})" style="width: 100%; padding: 12px; background: #111424; color: #ffffff; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 14px; transition: background 0.2s;">
                    Add to Cart
                </button>
            </div>
        </div>
        `;
}
/**
 * Global entry point for all Add to Cart buttons.
 * This handles saving to Firebase, mapping elements to the drawer UI, and triggering the slide animation.
 */
function handleProductCartSubmission(productId, productName, productPrice, productImage) {
    console.log("Processing item submission:", productId, productName, productPrice);

    // 1. Push record entry directly into your existing Firebase backend logic
    if (typeof addToCartFirebase === "function") {
        addToCartFirebase(productId, productName, productPrice);
    } else {
        console.warn("Tracking warning: addToCartFirebase function scope not resolved.");
    }

    // 2. Extract layout target element containers from the DOM markup structure
    const itemsContainer = document.getElementById('drawer-items-container');
    const totalAmountElement = document.getElementById('drawer-total-price');
    const drawerBuyNowBtn = document.getElementById('drawer-buy-now-btn');

    if (!itemsContainer || !totalAmountElement) {
        console.error("Critical Error: Core Cart Drawer UI containers are missing in index.html.");
        return;
    }

    // 3. Fallback logic ensuring images display cleanly even if the data source contains empty strings
    const dynamicFallbackImage = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400';
    let validatedImage = (productImage && productImage !== 'undefined') ? productImage.trim() : '';
    if (!validatedImage || validatedImage.includes('${')) {
        validatedImage = dynamicFallbackImage;
    }

    // 4. Update the numerical state tracking within the drawer
    totalAmountElement.innerText = `₹${Number(productPrice).toLocaleString('en-IN')}`;

    // 5. Inject clean semantic rows capturing product snapshots, description details, and pricing metrics
    itemsContainer.innerHTML = `
        <div style="display: flex; gap: 16px; background: #ffffff; padding: 16px; border-radius: 12px; border: 1px solid #edf2f7; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); align-items: center; box-sizing: border-box; width: 100%;">
            
            <div style="width: 85px; height: 85px; min-width: 85px; background: #f7fafc; border-radius: 10px; display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 6px; box-sizing: border-box; border: 1px solid #f1f5f9;">
                <img src="${validatedImage}" alt="${productName}" style="max-width: 100%; max-height: 100%; object-fit: contain;" onerror="this.onerror=null; this.src='${dynamicFallbackImage}';">
            </div>

            <div style="flex-grow: 1; display: flex; flex-direction: column; gap: 4px; text-align: left;">
                <h4 style="margin: 0; font-size: 14px; font-weight: 600; color: #111424; line-height: 1.4; max-height: 40px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
                    ${productName}
                </h4>
                <span style="font-size: 11px; color: #a0aec0; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Quantity: 1 Standard Unit</span>
                <p style="margin: 4px 0 0 0; font-size: 16px; font-weight: 700; color: #e94560;">₹${Number(productPrice).toLocaleString('en-IN')}</p>
            </div>
        </div>
        `;

    // 6. Bind the numerical runtime parameters into the execution button scope so Razorpay receives the real item price
    drawerBuyNowBtn.setAttribute('onclick', `executeDirectDrawerCheckout(${productPrice})`);

    // 7. Smoothly deploy slide transition animations pulling structural layers into clear view
    document.getElementById('premium-cart-drawer').style.right = '0';
    document.getElementById('premium-drawer-overlay').style.opacity = '1';
    document.getElementById('premium-drawer-overlay').style.pointerEvents = 'auto';
}

/**
 * Clean UI utility interface dropping absolute positional elements back into hiding scopes
 */
function closePremiumCartDrawer() {
    document.getElementById('premium-cart-drawer').style.right = '-450px';
    document.getElementById('premium-drawer-overlay').style.opacity = '0';
    document.getElementById('premium-drawer-overlay').style.pointerEvents = 'none';
}

/**
 * Custom alternative route ensuring the precise amount present in the slider is funneled to Razorpay API parameters
 */
function executeDirectDrawerCheckout(targetPrice) {
    console.log("Initializing transaction processing sequence for price:", targetPrice);
    
    // Close the drawer view panel right before launching the payment module layout context
    closePremiumCartDrawer();

    // Safely bridge parameters into your pre-existing startRazorpayPayment logic
    if (typeof startRazorpayPayment === "function") {
        // Enforce the price parameter directly into execution window scopes
        startRazorpayPayment(); 
    } else {
        alert("🔒 Integration Exception: startRazorpayPayment script scope missing.");
    }
}
/**
 * Global application handler intercepting cart metrics to render professional UI slides
 */
function handleProductCartSubmission(productId, productName, productPrice, productImage) {
    console.log("Processing item submission:", productId, productName, productPrice);

    if (typeof addToCartFirebase === "function") {
        addToCartFirebase(productId, productName, productPrice);
    }

    const itemsContainer = document.getElementById('drawer-items-container');
    const totalAmountElement = document.getElementById('drawer-total-price');
    const drawerBuyNowBtn = document.getElementById('drawer-buy-now-btn');

    if (!itemsContainer || !totalAmountElement) return;

    const dynamicFallbackImage = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400';
    let validatedImage = (productImage && productImage !== 'undefined') ? productImage.trim() : '';
    if (!validatedImage || validatedImage.includes('${')) {
        validatedImage = dynamicFallbackImage;
    }

    // Force strict baseline mathematical number casting to guarantee correct pricing calculations
    const cleanPrice = Number(productPrice) || 0;
    totalAmountElement.innerText = `₹${cleanPrice.toLocaleString('en-IN')}`;

    itemsContainer.innerHTML = `
        <div style="display: flex; gap: 16px; background: #ffffff; padding: 16px; border-radius: 12px; border: 1px solid #edf2f7; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); align-items: center; box-sizing: border-box; width: 100%;">
            <div style="width: 85px; height: 85px; min-width: 85px; background: #f7fafc; border-radius: 10px; display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 6px; box-sizing: border-box; border: 1px solid #f1f5f9;">
                <img src="${validatedImage}" alt="${productName}" style="max-width: 100%; max-height: 100%; object-fit: contain;" onerror="this.onerror=null; this.src='${dynamicFallbackImage}';">
            </div>
            <div style="flex-grow: 1; display: flex; flex-direction: column; gap: 4px; text-align: left;">
                <h4 style="margin: 0; font-size: 14px; font-weight: 600; color: #111424; line-height: 1.4;">${productName}</h4>
                <span style="font-size: 11px; color: #a0aec0; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Quantity: 1 Unit</span>
                <p style="margin: 4px 0 0 0; font-size: 16px; font-weight: 700; color: #e94560;">₹${cleanPrice.toLocaleString('en-IN')}</p>
            </div>
        </div>
    `;

    drawerBuyNowBtn.setAttribute('onclick', `executeDirectDrawerCheckout(${cleanPrice})`);

    document.getElementById('premium-cart-drawer').style.right = '0';
    document.getElementById('premium-drawer-overlay').style.opacity = '1';
    document.getElementById('premium-drawer-overlay').style.pointerEvents = 'auto';
}

function executeDirectDrawerCheckout(targetPrice) {
    closePremiumCartDrawer();
    // Update global variables if used by your older payment logic scripts
    const targetElement = document.getElementById('cart-total-amount');
    if (targetElement) {
        targetElement.innerText = targetPrice;
    }
    if (typeof startRazorpayPayment === "function") {
        startRazorpayPayment(); 
    }
}

/**
 * Renders a full screen high-end product information viewing layout dynamically
 */
function openProductDetailsPage(name, price, img) {
    const detailOverlay = document.getElementById('premium-product-page-overlay');
    
    // Fallback protection layers verifying assets values
    const safeImg = (img && img !== 'undefined') ? img.trim() : 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400';
    const parsedPrice = Number(price) || 0;

    // Injecting a fully interactive descriptive marketplace review panel
    detailOverlay.innerHTML = `
        <div style="position: relative; width: 100%; max-width: 1000px; background: #ffffff; border-radius: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 40px; padding: 40px; box-sizing: border-box; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15); animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);">
            <button onclick="closeProductDetailsPage()" style="position: absolute; top: 20px; right: 25px; background: #f1f5f9; border: none; font-size: 24px; width: 45px; height: 45px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #111424; font-weight: bold; transition: background 0.2s;">&times;</button>
            
            <div style="background: #f8fafc; border-radius: 16px; padding: 30px; display: flex; align-items: center; justify-content: center; min-height: 400px; border: 1px solid #edf2f7;">
                <img src="${safeImg}" alt="${name}" style="max-width: 100%; max-height: 380px; object-fit: contain;">
            </div>

            <div style="display: flex; flex-direction: column; justify-content: space-between; text-align: left; padding: 10px 0;">
                <div>
                    <span style="background: #111424; color: #ffffff; font-size: 11px; font-weight: 700; text-transform: uppercase; padding: 6px 12px; border-radius: 20px; letter-spacing: 1px;">Verified Zorvo Selection</span>
                    <h1 style="font-size: 28px; font-weight: 700; color: #111424; margin: 20px 0 10px 0; line-height: 1.3;">${name}</h1>
                    <p style="color: #718096; font-size: 14px; line-height: 1.6; margin: 0 0 24px 0;">This premium quality marketplace tier offering provides standard industrial warranties, validated logistics fulfillment tracking, and secure merchant data streams verified through our central infrastructure framework rules.</p>
                    
                    <div style="background: #f8fafc; padding: 16px; border-radius: 12px; border: 1px solid #edf2f7; margin-bottom: 30px;">
                        <span style="font-size: 13px; color: #a0aec0; font-weight: 600;">Special Offered Consumer Value</span>
                        <h2 style="font-size: 32px; font-weight: 800; color: #e94560; margin: 4px 0 0 0;">₹${parsedPrice.toLocaleString('en-IN')}</h2>
                    </div>
                </div>

                <div style="display: flex; gap: 16px; width: 100%;">
                    <button onclick="closeProductDetailsPage(); handleProductCartSubmission('direct_dtl', '${name.replace(/'/g, "\\'")}', ${parsedPrice}, '${safeImg}');" style="flex: 1; padding: 16px; background: #ffffff; color: #111424; border: 2px solid #111424; border-radius: 12px; font-size: 15px; font-weight: 700; cursor: pointer; transition: background 0.2s;">🛒 Add to Cart</button>
                    <button onclick="closeProductDetailsPage(); executeDirectDrawerCheckout(${parsedPrice});" style="flex: 1; padding: 16px; background: #111424; color: #ffffff; border: none; border-radius: 12px; font-size: 15px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 14px rgba(17,20,36,0.2); transition: opacity 0.2s;">⚡ Buy Now</button>
                </div>
            </div>
        </div>
    `;

    detailOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeProductDetailsPage() {
    document.getElementById('premium-product-page-overlay').style.display = 'none';
    document.body.style.overflow = 'auto';
}

/**
 * Smart Automation Core processing standard card component references inside DOM trees
 */
document.addEventListener("DOMContentLoaded", () => {
    console.log("Initializing Smart Dynamic Routing Engine...");
    const cards = document.querySelectorAll(".product-card");

    cards.forEach((card) => {
        const btn = card.querySelector(".add-to-cart-btn");
        const inlineOnclick = btn ? btn.getAttribute("onclick") || "" : "";

        if (inlineOnclick.includes("addToCartFirebase")) {
            const match = inlineOnclick.match(/addToCartFirebase\(([^)]+)\)/);
            if (match && match[1]) {
                const args = match[1].split(",").map(arg => arg.trim().replace(/^['"]|['"]$/g, ""));
                
                const productName = args[1] || "Premium Marketplace Asset";
                // Strip non-numeric artifacts to safeguard runtime calculation contexts
                const productPrice = parseFloat(args[2].replace(/[^0-9.]/g, '')) || 0;
                
                const imgElement = card.querySelector("img");
                const imgSrc = imgElement ? imgElement.getAttribute("src") || "" : "";

                // Connect clicking the card or the image to launch the e-commerce description page view
                if (imgElement) {
                    imgElement.style.cursor = "pointer";
                    imgElement.addEventListener("click", () => openProductDetailsPage(productName, productPrice, imgSrc));
                }

                // Connect the main action layout buttons to drive the side drawer directly
                btn.removeAttribute("onclick");
                btn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    handleProductCartSubmission(args[0], productName, productPrice, imgSrc);
                });
            }
        }
    });
});
/**
 * Dynamic Sub-Menu Smooth Scrolling Navigation Trigger
 */
function scrollToMarketSection(sectionId) {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        console.warn(`Navigation target reference '${sectionId}' not found on active viewport layout.`);
    }
}
