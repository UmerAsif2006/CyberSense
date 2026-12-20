// This function runs when the user clicks the "Log in" button
function checkLogin() {

    // 1. Read what the user typed
    let e = document.getElementById("email").value;
    let p = document.getElementById("password").value;

    // 2. Check the values one by one
    if (e === "" || p === "") {
        alert("All fields required");
    } else if (!e.includes("@")) {
        alert("Enter a valid email");
    } else if (p.length < 6) {
        alert("Password must be at least 6 characters");
    } else {
        alert("Login successful");
        window.location.href = "index.html";   // go to the home page
    }
}