/* =========================================
   MARGM PORTFOLIO
   Interactive System
========================================= */


/* =========================================
   TYPING EFFECT
========================================= */

const terminalLabel =
    document.querySelector(".terminal-label");

if (terminalLabel) {

    const originalText =
        terminalLabel.innerText;

    terminalLabel.innerText = "";

    let index = 0;

    function typeText() {

        if (index < originalText.length) {

            terminalLabel.innerText +=
                originalText.charAt(index);

            index++;

            setTimeout(typeText, 35);

        }

    }

    setTimeout(typeText, 700);
}


/* =========================================
   MOUSE GLOW
========================================= */

document.addEventListener(
    "mousemove",
    (event) => {

        document.body.style.setProperty(
            "--mouse-x",
            `${event.clientX}px`
        );

        document.body.style.setProperty(
            "--mouse-y",
            `${event.clientY}px`
        );

    }
);


/* =========================================
   SCROLL REVEAL
========================================= */

const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                    }

                }
            );

        },
        {
            threshold: 0.15
        }
    );


document
    .querySelectorAll(
        `
        .about-card,
        .skill-card,
        .project-card,
        .process-step
        `
    )
    .forEach(
        (element) => {

            element.style.opacity =
                "0";

            element.style.transform =
                "translateY(30px)";

            element.style.transition =
                "0.7s ease";

            observer.observe(element);

        }
    );


/* =========================================
   CURRENT YEAR
========================================= */

const year =
    document.getElementById("year");

if (year) {

    year.textContent =
        new Date().getFullYear();

}


/* =========================================
   PROJECT CARD TILT
========================================= */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );

projectCards.forEach(
    (card) => {

        card.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const rotateX =
                    ((y - centerY) /
                        centerY) * -2;

                const rotateY =
                    ((x - centerX) /
                        centerX) * 2;

                card.style.transform =
                    `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-8px)
                    `;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "translateY(0)";

            }
        );

    }
);