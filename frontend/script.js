const successBox = document.getElementById("successBox");
// ---------- LOCATION DATA ----------
const locationData = {
    India: {
        Telangana: ["Hyderabad", "Warangal"],
        Karnataka: ["Bangalore", "Mysore"]
    },
    USA: {
        California: ["Los Angeles", "San Francisco"],
        Texas: ["Houston", "Dallas"]
    }
};

// ---------- ELEMENT REFERENCES ----------
const form = document.querySelector("form");
const submitBtn = document.getElementById("submitBtn");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");

const passwordStrength = document.getElementById("passwordStrength");
const confirmPasswordError = document.getElementById("confirmPasswordError");


const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const termsError = document.getElementById("termsError");

const countrySelect = document.getElementById("country");
const stateSelect = document.getElementById("state");
const citySelect = document.getElementById("city");

// ---------- DISPOSABLE EMAIL DOMAINS ----------
const disposableDomains = ["tempmail.com", "mailinator.com", "10minutemail.com"];

// ---------- COUNTRY → STATE ----------
countrySelect.addEventListener("change", function () {
    stateSelect.innerHTML = '<option value="">Select State</option>';
    citySelect.innerHTML = '<option value="">Select City</option>';

    if (locationData[countrySelect.value]) {
        Object.keys(locationData[countrySelect.value]).forEach(state => {
            const opt = document.createElement("option");
            opt.text = state;
            opt.value = state;
            stateSelect.add(opt);
        });
    }
});

// ---------- STATE → CITY ----------
stateSelect.addEventListener("change", function () {
    citySelect.innerHTML = '<option value="">Select City</option>';

    if (locationData[countrySelect.value]?.[stateSelect.value]) {
        locationData[countrySelect.value][stateSelect.value].forEach(city => {
            const opt = document.createElement("option");
            opt.text = city;
            opt.value = city;
            citySelect.add(opt);
        });
    }
});

// ---------- PASSWORD STRENGTH ----------
password.addEventListener("input", function () {
    const val = password.value;

    if (val.length < 6) {
        passwordStrength.innerText = "Weak";
        passwordStrength.style.color = "red";
    } else if (/[A-Z]/.test(val) && /[0-9]/.test(val)) {
        passwordStrength.innerText = "Strong";
        passwordStrength.style.color = "green";
    } else {
        passwordStrength.innerText = "Medium";
        passwordStrength.style.color = "orange";
    }
});

// ---------- VALIDATION FUNCTION ----------
function validateForm() {
    let valid = true;

    document.querySelectorAll(".error").forEach(e => e.innerText = "");
    document.querySelectorAll("input, select").forEach(e => e.classList.remove("error-border"));

    if (firstName.value.trim() === "") {
        firstNameError.innerText = "First name required";
        firstName.classList.add("error-border");
        valid = false;
    }

    if (lastName.value.trim() === "") {
        lastNameError.innerText = "Last name required";
        lastName.classList.add("error-border");
        valid = false;
    }

    if (email.value.trim() === "") {
        emailError.innerText = "Email required";
        email.classList.add("error-border");
        valid = false;
    } else {
        const domain = email.value.split("@")[1];
        if (disposableDomains.includes(domain)) {
            emailError.innerText = "Disposable email not allowed";
            email.classList.add("error-border");
            valid = false;
        }
    }

    if (phone.value.trim() === "") {
        phoneError.innerText = "Phone required";
        phone.classList.add("error-border");
        valid = false;
    } else if (countrySelect.value === "India" && !phone.value.startsWith("+91")) {
        phoneError.innerText = "India numbers must start with +91";
        phone.classList.add("error-border");
        valid = false;
    }

    if (password.value && confirmPassword.value && password.value !== confirmPassword.value) {
        confirmPasswordError.innerText = "Passwords do not match";
        confirmPassword.classList.add("error-border");
        valid = false;
    }


    if (!terms.checked) {
        termsError.innerText = "Accept terms";
        valid = false;
    }

    submitBtn.disabled = !valid;
    return valid;
}

// ---------- REAL-TIME VALIDATION ----------
document.querySelectorAll("input, select").forEach(el => {
    el.addEventListener("input", validateForm);
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    errorBox.innerText = "";
    successBox.style.display = "none";

    if (!validateForm()) return;

    const data = {
        firstName: firstName.value,
        lastName: lastName.value,
        email: email.value
    };

    fetch("http://localhost:8080/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(response => response.text())
    .then(result => {
        successBox.innerText = result;
        successBox.style.display = "block";

        form.reset();
        submitBtn.disabled = true;
        passwordStrength.innerText = "";
    })
    .catch(error => {
        errorBox.innerText = "Server error. Please try again.";
    });
});
