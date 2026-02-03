const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const strengthBar = document.querySelector(".strength span");

password.addEventListener("input", () => {
    const val = password.value;
    let strength = 0;

    if (val.length >= 8) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    strengthBar.style.width = `${strength * 33.3}%`;
    strengthBar.style.background =
        strength === 3 ? "green" : strength === 2 ? "orange" : "red";
});
function togglePassword(fieldId, icon) {
    const input = document.getElementById(fieldId);

    if (input.type === "password") {
        input.type = "text";
        icon.textContent = "🙈";
    } else {
        input.type = "password";
        icon.textContent = "👁";
    }
}


form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.querySelectorAll("input").forEach(el => el.classList.remove("invalid"));

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const confirmPassword = document.getElementById("confirmPassword");
    const phone = document.getElementById("phone");
    const terms = document.getElementById("terms");
    const gender = document.querySelector("input[name='gender']:checked");

    if (!name.value.trim()) error(name, "Name is required");
    if (!/^\S+@\S+\.\S+$/.test(email.value)) error(email, "Invalid email");

    if (!/^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password.value))
        error(password, "Weak password");

    if (password.value !== confirmPassword.value)
        error(confirmPassword, "Passwords do not match");

    if (!/^\d{10}$/.test(phone.value))
        error(phone, "Phone must be 10 digits");

    if (!gender) {
        showError("Gender is required", 5);
        valid = false;
    }

    if (!terms.checked) {
        showError("Accept terms & conditions", 6);
        valid = false;
    }

    if (valid) {
        alert("Registration Successful 🎉");
        form.reset();
        strengthBar.style.width = "0%";
    }

    function error(input, msg) {
        input.classList.add("invalid");
        input.nextElementSibling.textContent = msg;
        valid = false;
    }

    function showError(msg, index) {
        document.querySelectorAll(".error")[index].textContent = msg;
    }
});
