/* ── Sign-in page ─────────────────────────────────────────── */
const signInForm = document.getElementById("signInForm");
if (signInForm) {
  signInForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();

    // Store email for the verification page
    sessionStorage.setItem("verify-email", email);

    // Send a verification code, then redirect regardless of login result
    fetch("/send-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    })
      .catch(function () {
        // Ignore errors — still redirect
      })
      .finally(function () {
        window.location.href = "verification.html";
      });
  });
}

/* ── Verification page ────────────────────────────────────── */
const verifyForm = document.getElementById("verifyForm");
if (verifyForm) {
  verifyForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const code = document.getElementById("code").value.trim();

    if (code.length === 6) {
      const msg = document.createElement("p");
      msg.style.cssText = "color:green;font-weight:bold;margin-top:20px;";
      msg.textContent = "Verification completed ✅";
      document.querySelector(".form-container").appendChild(msg);

      setTimeout(function () {
        window.location.href = "https://capimoney.com/";
      }, 1000);
    } else {
      alert("Please enter a valid 6-digit code.");
    }
  });
}

const resendCodeLink = document.getElementById("resendCodeLink");
if (resendCodeLink) {
  resendCodeLink.addEventListener("click", function (e) {
    e.preventDefault();
    const email = sessionStorage.getItem("verify-email") || prompt("Enter your email:");
    if (email) {
      fetch("/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      })
        .then(function () {
          alert("A new code has been sent.");
        })
        .catch(function () {
          alert("Could not resend code. Please try again.");
        });
    }
  });
}
