function handleSubmit(event) {
    event.preventDefault();

    const form = document.getElementById("form");

    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validate Full Name
    if (fullName.length < 3) {
        alert("Please enter your full name.");
        return;
    }

    // Validate Email
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    // Validate Subject
    if (subject.length < 3) {
        alert("Please enter a subject.");
        return;
    }

    // Validate Message
    if (message.length < 10) {
        alert("Please enter a message with at least 10 characters.");
        return;
    }

    alert("Thank you! Your message has been sent.");
    alert(output);

    // Clear the form
    form.reset();
}
let menuIcon = document.querySelector('.menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){

            navLinks.forEach(link => {

                link.classList.remove('active');

                document.querySelector(
                    'header nav a[href*=' + id + ']'
                ).classList.add('active');

            });

        }

    });

};