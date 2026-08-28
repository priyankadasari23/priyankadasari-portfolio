/* TYPING ANIMATION */

const typingElement =
    document.getElementById("typing");


const words = [

    "Data Science Enthusiast",
    "AI Enthusiast",
    "Problem Solver",
    "Future Data Scientist"

];


let wordIndex = 0;

let charIndex = 0;

let deleting = false;



function typeEffect() {

    const currentWord =
        words[wordIndex];


    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(
                0,
                charIndex + 1
            );

        charIndex++;


        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(
                typeEffect,
                1500
            );

            return;

        }

    }

    else {

        typingElement.textContent =
            currentWord.substring(
                0,
                charIndex - 1
            );

        charIndex--;


        if (charIndex === 0) {

            deleting = false;

            wordIndex++;


            if (wordIndex === words.length) {

                wordIndex = 0;

            }

        }

    }


    setTimeout(

        typeEffect,

        deleting ? 50 : 100

    );

}


typeEffect();



/* MOBILE MENU */

const menuBtn =
    document.querySelector(".menu-btn");


const navLinks =
    document.querySelector(".nav-links");


menuBtn.addEventListener(
    "click",
    () => {

        navLinks.classList.toggle(
            "active"
        );

    }
);



/* CLOSE MENU */

document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navLinks.classList.remove(
                    "active"
                );

            }
        );

    });



/* SCROLL REVEAL */

const revealElements =
    document.querySelectorAll(

        ".skill-card, " +
        ".project-card, " +
        ".hobby-card, " +
        ".stat-card, " +
        ".timeline-content"

    );


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity =
                        "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },

        {
            threshold: 0.15
        }

    );



revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";

    element.style.transition =
        "0.7s ease";

    observer.observe(element);

});



/* NAVBAR SCROLL EFFECT */

window.addEventListener(
    "scroll",
    () => {

        const header =
            document.querySelector("header");


        if (window.scrollY > 50) {

            header.style.background =
                "rgba(5, 8, 22, 0.95)";

        }

        else {

            header.style.background =
                "rgba(5, 8, 22, 0.7)";

        }

    }
);