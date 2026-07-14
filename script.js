// ===============================
// Smooth Scroll for Navigation
// ===============================

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: "smooth"
        });
    });
});

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ===============================
// Sticky Navbar Background
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(5,8,22,.95)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";

    } else {

        header.style.background = "rgba(255,255,255,.08)";
        header.style.boxShadow = "none";

    }

});

// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(
".card,.skill,.project,.contact a,.hero-left,.hero-right");

function reveal() {

    revealElements.forEach(el => {

        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = ".8s ease";

});

window.addEventListener("scroll", reveal);

reveal();

// ===============================
// Typing Effect
// ===============================

const text = [
    "Python Full Stack Developer",
    "Frontend Developer",
    "Web Designer",
    "Django Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type() {

    if (count === text.length) {
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".hero-left h2").textContent = letter;

    if (letter.length === currentText.length) {

        setTimeout(() => {

            index = 0;
            count++;

            setTimeout(type, 300);

        }, 1800);

    } else {

        setTimeout(type, 100);

    }

}

type();

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.style.position = "fixed";
topBtn.style.bottom = "30px";
topBtn.style.right = "30px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#00e5ff";
topBtn.style.color = "#000";
topBtn.style.fontSize = "24px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";
topBtn.style.boxShadow = "0 0 20px #00e5ff";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};

// ===============================
// Profile Image Animation
// ===============================

const profile = document.querySelector(".hero-right img");

let angle = 0;

setInterval(() => {

    angle += 1;

    profile.style.transform =
        `rotate(${Math.sin(angle/20)*2}deg) scale(1.02)`;

}, 40);

// ===============================
// Console Message
// ===============================

console.log("Welcome to Joshi Shanu Portfolio 🚀");

// ===============================
// EmailJS Contact Form
// ===============================

// Replace with your EmailJS Public Key
emailjs.init({
    publicKey: "DzsQ5N_KyXGNNOkIV"
});

const form = document.getElementById("contact-form");

if (form) {

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        emailjs.sendForm(
            "service_fv0xc1i",
            "template_z9sgv0j",
            this
        )
        .then(() => {

            alert("Message Sent Successfully!");
            form.reset();

        })
        .catch((error) => {

            console.error(error);
            alert("Failed to send message.");

        });

    });

}