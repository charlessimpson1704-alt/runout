// ==========================================
// 1. CHAPORT LIVE CHAT INTEGRATION (Bulletproof)
// ==========================================
function allowDeviceAndOpenChat() {
    console.log("🔘 Button clicked. Checking Chaport status...");

    const triggerChat = () => {
        // Check if chaport exists AND the 'open' function is fully ready
        if (typeof chaport !== 'undefined' && typeof chaport.open === 'function') {
            console.log("✅ Chaport is fully loaded. Opening widget...");
            chaport.open();
            
            // OPTIONAL: If you want to hide the verification card after opening chat, 
            // uncomment the line below:
            // document.getElementById('page2').style.display = 'none';
        } else {
            console.warn("⏳ Chaport is still loading. Retrying in 500ms...");
            setTimeout(triggerChat, 500); // Try again in half a second
        }
    };

    // Start the check immediately
    triggerChat();
}

function denyDevice() {
    alert("Device verification denied. Please contact support.");
    closeVerification();
}

function closeVerification() {
    document.getElementById('page2').style.display = 'none';
    document.getElementById('page1').style.display = 'block';
}


// ==========================================
// 2. PAGE NAVIGATION & UI LOGIC
// ==========================================
function goToPage2() {
    const btn = document.getElementById('btnSignIn');
    // Only proceed if the button is not disabled
    if (!btn.classList.contains('disabled')) {
        document.getElementById('page1').style.display = 'none';
        document.getElementById('page2').style.display = 'block';
    }
}

function switchTab(element) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    // Add active class to the clicked tab
    element.classList.add('active');
}

function toggleQB() {
    const panel = document.getElementById('qbPanel');
    const arrow = document.getElementById('qbArrow');
    
    panel.classList.toggle('show');
    arrow.classList.toggle('up');
}


// ==========================================
// 3. FORM VALIDATION (Enable Sign In Button)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const signInBtn = document.getElementById('btnSignIn');

    function checkInputs() {
        // Enable button only if both fields have text
        if (usernameInput.value.trim() !== '' && passwordInput.value.trim() !== '') {
            signInBtn.classList.remove('disabled');
        } else {
            signInBtn.classList.add('disabled');
        }
    }

    // Listen for typing in either field
    usernameInput.addEventListener('input', checkInputs);
    passwordInput.addEventListener('input', checkInputs);

    // Optional: Quick diagnostic to confirm Chaport loaded on page load
    setTimeout(() => {
        if (typeof chaport !== 'undefined') {
            console.log("✅ Chaport initialized successfully on load.");
        } else {
            console.warn("⚠️ Chaport did not initialize. Check for AdBlockers or network issues.");
        }
    }, 3000);
});