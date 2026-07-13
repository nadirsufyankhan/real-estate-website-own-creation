/* --- script.js --- */

function scrollCard(containerId, direction) {
    const container = document.getElementById(containerId);
    
    // Calculation: 350px (Card Width) + 20px (Margin) = 370
    const scrollAmount = 370; 
    
    if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}


/* --- CONTACT FORM LOGIC --- */

function sendMessage() {
    // 1. Get values from HTML inputs
    var name = document.getElementById("nameInput").value;
    var phone = document.getElementById("phoneInput").value;
    var msg = document.getElementById("msgInput").value;

    // 2. Check if Name or Phone is empty
    if (name === "" || phone === "") {
        alert("Please enter your Name and Phone Number!");
        return;
    }

    // 3. Show Success Message
    alert("Thank You " + name + "! \nWe will contact you soon.");

    // 4. Clear the Form
    document.getElementById("contactForm").reset();

    // Optional: Log to console for testing
    console.log("Message Sent:", name, phone);
}