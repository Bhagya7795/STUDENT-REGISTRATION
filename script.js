const form = document.getElementById('registrationForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const course = document.getElementById('course');
const password = document.getElementById('password');
const cpassword = document.getElementById('cpassword');
const successMessage = document.getElementById('successMessage');

// Form Submit event
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Form refresh aagama thaduka

    if (validateInputs()) {
        // Validations success aana Local Storage-la data save aagum
        const studentData = {
            name: username.value.trim(),
            email: email.value.trim(),
            phone: phone.value.trim(),
            course: course.value
        };
        
        localStorage.setItem('student', JSON.stringify(studentData));

        // Success message visual popup
        successMessage.textContent = "🎉 Registration Successful! Data saved to Local Storage.";
        successMessage.style.display = "block";
        
        // Form inputs-ah clear panna
        form.reset();
        
        // Border success classes-ah remove panna
        document.querySelectorAll('.form-control').forEach(div => div.classList.remove('success'));
    } else {
        successMessage.style.display = "none";
    }
});

// Reset button action
form.addEventListener('reset', () => {
    successMessage.style.display = "none";
    document.querySelectorAll('.form-control').forEach(div => {
        div.classList.remove('error', 'success');
    });
});

// Primary Validation Core Function
function validateInputs() {
    let isValid = true;

    const usernameVal = username.value.trim();
    const emailVal = email.value.trim();
    const phoneVal = phone.value.trim();
    const courseVal = course.value;
    const passwordVal = password.value.trim();
    const cpasswordVal = cpassword.value.trim();

    // 1. Name Input Check
    if (usernameVal === '') {
        setError(username, 'Full name is required');
        isValid = false;
    } else {
        setSuccess(username);
    }

    // 2. Email Format Check
    if (emailVal === '') {
        setError(email, 'Email is required');
        isValid = false;
    } else if (!validateEmail(emailVal)) {
        setError(email, 'Enter a valid email address');
        isValid = false;
    } else {
        setSuccess(email);
    }

    // 3. 10-Digit Phone Number Check
    if (phoneVal === '') {
        setError(phone, 'Phone number is required');
        isValid = false;
    } else if (phoneVal.length !== 10 || isNaN(phoneVal)) {
        setError(phone, 'Enter a valid 10-digit phone number');
        isValid = false;
    } else {
        setSuccess(phone);
    }

    // 4. Dropdown Course Selection Check
    if (courseVal === '') {
        setError(course, 'Please select a course');
        isValid = false;
    } else {
        setSuccess(course);
    }

    // 5. Password Character Length Check
    if (passwordVal === '') {
        setError(password, 'Password is required');
        isValid = false;
    } else if (passwordVal.length < 6) {
        setError(password, 'Password must be at least 6 characters');
        isValid = false;
    } else {
        setSuccess(password);
    }

    // 6. Confirm Password Matching Check
    if (cpasswordVal === '') {
        setError(cpassword, 'Please confirm your password');
        isValid = false;
    } else if (cpasswordVal !== passwordVal) {
        setError(cpassword, 'Passwords do not match');
        isValid = false;
    } else {
        setSuccess(cpassword);
    }

    return isValid;
}

// UI Alert Setters (Error state)
function setError(element, message) {
    const formControl = element.parentElement;
    const small = formControl.querySelector('small');
    formControl.className = 'form-control error';
    small.innerText = message;
}

// UI Alert Setters (Success state)
function setSuccess(element) {
    const formControl = element.parentElement;
    formControl.className = 'form-control success';
}

// Regular Expression for Email Format Verification
function validateEmail(email) {
    return String(email)
        .toLowerCase()
        .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
}