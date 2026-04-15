// auth.js - Fixed for Template Variables Mismatch

let currentOTP = null;
let pendingEmail = null;
let pendingPassword = null;

const EMAILJS_CONFIG = {
    publicKey: "hA7BCGbDgWyjvuszm",
    serviceId: "service_o87jt35",      // ← Update if needed
    templateId: "template_3pgfcnj"     // ← Update if needed
};

window.initEmailJS = () => {
    if (typeof emailjs === "undefined") {
        console.error("❌ EmailJS library not loaded. Add this script in index.html:");
        console.error('<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>');
        return;
    }
    emailjs.init(EMAILJS_CONFIG.publicKey);
    console.log("%c📧 EmailJS initialized successfully", "color:#22d3ee");
};

window.performSignupWithVerification = async (email, password) => {
    pendingEmail = email;
    pendingPassword = password;
    currentOTP = Math.floor(100000 + Math.random() * 900000).toString();

    const submitBtn = document.getElementById("auth-submit-btn");
    if (submitBtn) submitBtn.innerHTML = "Sending OTP...";

    try {
        console.log("%c📤 Sending OTP to: " + email, "color:#22d3ee");
        console.log("%c   Generated OTP: " + currentOTP, "color:#eab308");
        console.log("%c   Using Template ID: " + EMAILJS_CONFIG.templateId, "color:#eab308");

        const response = await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templateId,
            {
                to_email: email,     // ← Must match template variable exactly
                otp: currentOTP      // ← Must match template variable exactly
            }
        );

        console.log("%c✅ OTP email sent successfully!", "color:#22d3ee", response);

        // Show OTP screen
        document.getElementById("auth-form-container").classList.add("hidden");
        document.getElementById("otp-container").classList.remove("hidden");
        document.getElementById("otp-email-display").textContent = email;

        // Create OTP input boxes
        const boxesContainer = document.getElementById("otp-boxes");
        boxesContainer.innerHTML = "";
        for (let i = 0; i < 6; i++) {
            const input = document.createElement("input");
            input.type = "text";
            input.maxLength = "1";
            input.className = "w-12 h-14 text-center text-3xl bg-white/10 border border-white/20 rounded-2xl focus:border-cyan-400 focus:outline-none text-white";
            boxesContainer.appendChild(input);

            input.addEventListener("input", () => {
                if (input.value && i < 5) boxesContainer.children[i + 1].focus();
            });
            input.addEventListener("keydown", (e) => {
                if (e.key === "Backspace" && !input.value && i > 0) {
                    boxesContainer.children[i - 1].focus();
                }
            });
        }

        // Verify OTP
        document.getElementById("verify-otp-btn").onclick = async () => {
            const entered = Array.from(boxesContainer.children).map(i => i.value).join("");
            if (entered === currentOTP) {
                try {
                    const userCredential = await auth.createUserWithEmailAndPassword(pendingEmail, pendingPassword);
                    window.showAuthMessage("🎉 Account created successfully!", false);
                    setTimeout(() => window.showAppScreen(userCredential.user), 800);
                } catch (err) {
                    window.showAuthMessage(err.message || "Firebase error", true);
                }
            } else {
                window.showAuthMessage("❌ Incorrect OTP. Please try again.", true);
            }
        };

        // Resend
        document.getElementById("resend-otp-btn").onclick = () => {
            window.showAuthMessage("Resending new OTP...", false);
            window.performSignupWithVerification(pendingEmail, pendingPassword);
        };

    } catch (err) {
        console.error("❌ EmailJS Error Details:", err);
        if (err.text) console.error("Error text:", err.text);
        if (err.status) console.error("Status:", err.status);

        window.showAuthMessage("❌ Failed to send OTP. Make sure {{to_email}} and {{otp}} are in your EmailJS template.", true);
    }

    if (submitBtn) submitBtn.innerHTML = "Create Account";
};

window.performLogin = async (email, password) => {
    return await auth.signInWithEmailAndPassword(email, password);
};

window.performLogout = async () => await auth.signOut();

window.showAuthMessage = (message, isError = false) => {
    const el = document.getElementById("auth-message");
    if (el) {
        el.textContent = message;
        el.style.color = isError ? "#f87171" : "#22d3ee";
        setTimeout(() => el.textContent = "", 7000);
    }
};

window.initEmailJS();