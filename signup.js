// This function runs when the user clicks "Create account"
function checkSignup() {

    // 1. Read what the user typed
    let n = document.getElementById("FullName").value;
    let e = document.getElementById("UniversityEmail").value;
    let p = document.getElementById("password").value;
    let r = document.getElementById("recheck").value;
    let c = document.getElementById("checkbox").checked;   // true or false

    // 2. Check the values one by one
    if (n === "" || e === "" || p === "" || r === "") {
        alert("All fields required");
    } else if (!e.includes("@")) {
        alert("Enter a valid email");
    } else if (p.length < 6) {
        alert("Password must be at least 6 characters");
    } else if (p !== r) {
        alert("Passwords do not match");
    } else if (c === false) {
        alert("Please tick the checkbox to continue");
    } else {
        alert("Account created successfully");
        window.location.href = "login.html";   // go to the login page
    }
}