const menu = document.querySelector('#mobile-menu')
const menuLinks = document.querySelector('.navbar__menu')

menu.addEventListener('click', function(){
    menu.classList.toggle('is-active'); 
    menuLinks.classList.toggle('active');
});

function showDisclaimer() {
    let popup = document.createElement("div");
    popup.className = "popup-container";
    popup.innerHTML = `
        <div class="popup-box">
            <p>Disclaimer: Please click the restart button before you start answering to ensure that the system will calculate your answers correclty.</p>
            <button class="popup-btn" onclick="redirectToPage()">I Understand</button>
            <button class="popup-btn" onclick="this.parentElement.parentElement.remove()">Cancel</button>
        </div>
    `;
    document.body.appendChild(popup);
}

function redirectToPage() {
    window.location.href = "/html/page1.html"; // Change to your actual target page
}