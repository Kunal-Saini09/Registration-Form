# Registration Form Project

A fully functional registration form with real-time validation, password strength indicator, and modern UI design.

## 📁 Project Structure

```
Registration-Form/
├── index.html      # HTML structure
├── style.css       # Styling and layout
├── script.js       # Form validation logic
└── README.md       # Documentation
```

## 🎯 Features

- **Real-time Email Validation**: Checks for proper email format
- **Password Strength Meter**: Visual indicator showing password strength
- **Password Visibility Toggle**: Show/hide password feature
- **Form Validation**: Comprehensive client-side validation
- **Responsive Design**: Works on all screen sizes
- **Error Handling**: Clear error messages for invalid inputs

---

## 📄 File Breakdown

### **index.html**
Contains the HTML structure of the registration form including:
- Input fields (Name, Email, Password, Confirm Password, Phone)
- Gender radio buttons
- Terms & Conditions checkbox
- Error message placeholders

### **style.css**
Handles all the visual styling:
- Form layout and spacing
- Input field styling
- Password strength bar colors
- Error message display
- Responsive design rules

### **script.js**
Contains all the JavaScript logic. Let's break it down:

---

## 🔍 Code Explanation (script.js)

### **1. DOM Element Selection**
```javascript
const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const strengthBar = document.querySelector(".strength span");
```
- Gets references to the form, password input, and strength indicator bar

---

### **2. Password Strength Indicator**
```javascript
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
```

**How it works:**
- Listens for input changes in the password field
- Calculates strength based on 3 criteria:
  - `val.length >= 8`: At least 8 characters
  - `/[0-9]/.test(val)`: Contains at least one number
  - `/[^A-Za-z0-9]/.test(val)`: Contains at least one special character
- Updates the strength bar width (33.3% per criterion)
- Changes color: Red (weak) → Orange (medium) → Green (strong)

---

### **3. Password Visibility Toggle**
```javascript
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
```

**How it works:**
- Toggles input type between "password" (hidden) and "text" (visible)
- Changes the icon emoji: 👁 (show) ↔ 🙈 (hide)

---

### **4. Form Submission & Validation**

#### **Email Validation**
```javascript
if (!/^\S+@\S+\.\S+$/.test(email.value)) error(email, "Invalid email");
```

**Regex Breakdown:** `/^\S+@\S+\.\S+$/`
- `^` - Start of string
- `\S+` - One or more non-whitespace characters (username)
- `@` - Literal @ symbol
- `\S+` - One or more non-whitespace characters (domain name)
- `\.` - Literal dot (.)
- `\S+` - One or more non-whitespace characters (extension like com, org)
- `$` - End of string
- `!` - NOT operator (if pattern doesn't match)

**Example:** Matches `user@example.com` ✓ | Rejects `userexample.com` ✗

**Alternative (More Readable):**
```javascript
// Using helper function
function isValidEmail(email) {
    const hasAtSymbol = email.includes('@');
    const hasDot = email.includes('.');
    const parts = email.split('@');
    
    if (parts.length !== 2) return false;
    if (parts[0].length === 0 || parts[1].length === 0) return false;
    if (!parts[1].includes('.')) return false;
    
    return true;
}

if (!isValidEmail(email.value)) error(email, "Invalid email");
```

---

#### **Password Validation**
```javascript
if (!/^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password.value))
    error(password, "Weak password");
```

**Regex Breakdown:** `/^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/`
- `^` - Start of string
- `(?=.*\d)` - **Lookahead**: Must contain at least one digit (0-9)
- `(?=.*[^A-Za-z0-9])` - **Lookahead**: Must contain at least one special character
- `.{8,}` - At least 8 characters of any type
- `$` - End of string
- `!` - NOT operator (if pattern doesn't match)

**Example:** 
- `Pass123!` ✓ (has digit, special char, 8+ chars)
- `password` ✗ (no digit or special char)
- `Pass123` ✗ (no special char)

**Alternative (More Readable):**
```javascript
// Using helper function
function isStrongPassword(password) {
    const hasMinLength = password.length >= 8;
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
    
    return hasMinLength && hasNumber && hasSpecialChar;
}

if (!isStrongPassword(password.value)) 
    error(password, "Weak password");
```

---

#### **Other Validations**
```javascript
// Name validation
if (!name.value.trim()) error(name, "Name is required");

// Password confirmation
if (password.value !== confirmPassword.value)
    error(confirmPassword, "Passwords do not match");

// Phone validation (exactly 10 digits)
if (!/^\d{10}$/.test(phone.value))
    error(phone, "Phone must be 10 digits");
```

**Phone Regex:** `/^\d{10}$/`
- `\d{10}` - Exactly 10 digits
- `^` and `$` ensure no extra characters

---

### **5. Error Handling Functions**

```javascript
function error(input, msg) {
    input.classList.add("invalid");
    input.nextElementSibling.textContent = msg;
    valid = false;
}

function showError(msg, index) {
    document.querySelectorAll(".error")[index].textContent = msg;
}
```

- `error()`: Adds red border to input and displays error message
- `showError()`: Displays error for radio/checkbox groups

---

## 🚀 How to Use

1. Open `index.html` in a web browser
2. Fill out the registration form
3. See real-time password strength feedback
4. Submit the form to see validation in action

---

## ✅ Validation Rules

| Field | Rule |
|-------|------|
| Name | Required, cannot be empty |
| Email | Must match format: `user@domain.ext` |
| Password | Minimum 8 characters, 1 number, 1 special character |
| Confirm Password | Must match password field |
| Phone | Exactly 10 digits |
| Gender | Must select one option |
| Terms | Must be checked |

---

## 💡 Key Concepts Used

- **Regular Expressions (Regex)**: Pattern matching for validation
- **Event Listeners**: Detecting user interactions
- **DOM Manipulation**: Updating HTML elements dynamically
- **Form Validation**: Client-side input checking
- **Conditional Logic**: If/else statements for decision making

---

## 🔧 Possible Improvements

- Add backend validation (never trust client-side only)
- Store data in a database
- Add email verification
- Implement password hashing
- Add CAPTCHA for bot prevention
- Show password requirements before user types

---

## 📚 Learning Resources

- **MDN Web Docs**: [Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
- **Regex Testing**: [regex101.com](https://regex101.com/)
- **JavaScript Events**: [Event Reference](https://developer.mozilla.org/en-US/docs/Web/Events)

---

## 👨‍💻 Author

Created as a learning project to demonstrate form validation and JavaScript DOM manipulation.

---

## 📝 License

Free to use.
