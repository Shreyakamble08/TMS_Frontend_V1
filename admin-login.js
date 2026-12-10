// admin-login.js
// ==============================================
// TRANSPORT MANAGEMENT SYSTEM – ADMIN LOGIN
// Level 1 · Frontend-only authentication
// ==============================================

// ==============================================
// DEMO AUTHENTICATION CONFIGURATION
// Replace this section with API authentication
// when backend integration is implemented.
// ==============================================
const DUMMY_PHONE = "8830750491";
const DUMMY_PASSWORD = "Admin@123";

// ==============================================
// DOM ELEMENTS
// ==============================================
const loginForm = document.getElementById("login-form");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("toggle-password");
const eyeOpen = document.getElementById("eye-open");
const eyeClosed = document.getElementById("eye-closed");
const phoneError = document.getElementById("phone-error");
const passwordError = document.getElementById("password-error");
const loginBtn = document.getElementById("login-btn");

// ==============================================
// UTILITY: SHOW / HIDE INLINE ERRORS
// ==============================================
function showError(element, message) {
    element.textContent = message;
    element.classList.remove("hidden");
}

function clearError(element) {
    element.textContent = "";
    element.classList.add("hidden");
}


// ==============================================
// UTILITY: TOASTIFY NOTIFICATIONS
// ==============================================

// Success Toast
function showSuccessToast(message) {
    Toastify({
        text: message,
        duration: 3000,
        gravity: "top",
        position: "right",
        close: true,
        stopOnFocus: true,
        className: "toast-success"
    }).showToast();
}

// Error Toast
function showErrorToast(message) {
    Toastify({
        text: message,
        duration: 3500,
        gravity: "top",
        position: "right",
        close: true,
        stopOnFocus: true,
        className: "toast-error"
    }).showToast();
}

// Warning Toast
function showWarningToast(message) {
    Toastify({
        text: message,
        duration: 3000,
        gravity: "top",
        position: "right",
        close: true,
        stopOnFocus: true,
        className: "toast-warning"
    }).showToast();
}


// ==============================================
// PASSWORD VISIBILITY TOGGLE
// ==============================================
togglePasswordBtn.addEventListener("click", function () {
    const isPassword = passwordInput.type === "password";

    if (isPassword) {
        passwordInput.type = "text";
        eyeOpen.classList.add("hidden");
        eyeClosed.classList.remove("hidden");
        togglePasswordBtn.setAttribute("aria-label", "Hide password");
        togglePasswordBtn.setAttribute("aria-pressed", "true");
    } else {
        passwordInput.type = "password";
        eyeOpen.classList.remove("hidden");
        eyeClosed.classList.add("hidden");
        togglePasswordBtn.setAttribute("aria-label", "Show password");
        togglePasswordBtn.setAttribute("aria-pressed", "false");
    }
});

// ==============================================
// VALIDATION HELPERS
// ==============================================
function validatePhone(phone) {
    if (!phone.trim()) {
        return { valid: false, message: "Phone number is required." };
    }
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone.trim())) {
        return { valid: false, message: "Please enter a valid 10-digit phone number." };
    }
    return { valid: true, message: "" };
}

function validatePassword(password) {
    if (!password) {
        return { valid: false, message: "Password is required." };
    }
    return { valid: true, message: "" };
}

// ==============================================
// AUTHENTICATION LOGIC
// ==============================================
function authenticateUser(phone, password) {
    const isPhoneMatch = phone.trim() === DUMMY_PHONE;
    const isPasswordMatch = password === DUMMY_PASSWORD;

    if (isPhoneMatch && isPasswordMatch) {
        return { success: true, message: "Login successful. Redirecting…" };
    }

    return {
        success: false,
        message: "Invalid phone number or password. Please try again."
    };
}

// ==============================================
// FORM SUBMISSION HANDLER
// ==============================================
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    clearError(phoneError);
    clearError(passwordError);

    const phone = phoneInput.value;
    const password = passwordInput.value;

    let isValid = true;

    const phoneValidation = validatePhone(phone);
    if (!phoneValidation.valid) {
        showError(phoneError, phoneValidation.message);
        isValid = false;
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
        showError(passwordError, passwordValidation.message);
        isValid = false;
    }

   if (!isValid) {
    showWarningToast("Please correct the highlighted fields.");
    return;
}

    loginBtn.disabled = true;
    loginBtn.textContent = "Signing in…";

    setTimeout(function () {
        const result = authenticateUser(phone, password);

        
if (result.success) {
    showSuccessToast(result.message);

    loginBtn.disabled = true;
    loginBtn.textContent = "Success!";

    // Redirect to Admin Dashboard
    const REDIRECT_URL = "/pages/dashboard/dashboard.html";

    setTimeout(function () {
        window.location.href = REDIRECT_URL;
    }, 1200);

} else {
    showErrorToast(result.message);

    loginBtn.disabled = false;
    loginBtn.innerHTML = `
        <span>Login</span>
        <svg class="h-[17px] w-[17px]" viewBox="0 0 24 24"
            fill="none" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round" />
        </svg>
    `;

    phoneInput.focus();
}

    }, 400);
});

// ==============================================
// REAL-TIME CLEARING OF FIELD ERRORS
// ==============================================
phoneInput.addEventListener("input", function () {
    clearError(phoneError);
});

passwordInput.addEventListener("input", function () {
    clearError(passwordError);
});