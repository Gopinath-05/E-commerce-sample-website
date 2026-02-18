let total = 0;
function addToCart(price) {
    total += price;
    updateCart();
}
function updateCart() {
    let gst = total * 0.05;
    let grand = total + gst;
    document.getElementById("total").innerText = total.toFixed(2);
    document.getElementById("gst").innerText = gst.toFixed(2);
    document.getElementById("grand").innerText = grand.toFixed(2);
}
function payNow() {
    alert("Payment Successful! Thank you for shopping.");
}
function sendEmail() {
    let grand = document.getElementById("grand").innerText;
    window.location.href = `mailto:?subject=ShoeMart Bill&body=Your total bill amount is ₹${grand}`;
}
