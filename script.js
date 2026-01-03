// Show welcome message when page loads
window.onload = function () {
    alert("Welcome to my personal landing page!");
};

// Change message text when button is clicked
function showMessage() {
    var message = document.getElementById("message");
    message.innerText = "Thanks for connecting visiting!";
    message.style.color = "#2563eb";
}