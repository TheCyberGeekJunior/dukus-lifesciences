
// Mobile Navigation Toggle

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("main-nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function() {

        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuButton.setAttribute("aria-expanded", isOpen);

    });

}


// Contact Form Validation

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("form-message");

        if (name === "" || email === "" || message === "") {

            formMessage.textContent = "Please complete all fields.";
            formMessage.style.color = "red";

        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "red";

        } else {

    formMessage.textContent = "Submitting your message...";
    formMessage.style.color = "#00d6b2";

    contactForm.submit();

        }

    });

}
