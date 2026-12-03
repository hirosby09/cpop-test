const introVideo =
    document.getElementById("introVideo");

const introStage =
    document.getElementById("introStage");

const scrollVideo =
    document.getElementById("scrollVideo");

const scrollVideoStage =
    document.getElementById("scrollVideoStage");

const reelVideo =
    document.getElementById("reelVideo");

const reelStage =
    document.getElementById("reelStage");

const reelWrapper =
    document.querySelector(".reel-wrapper");

const darkOverlay =
    document.getElementById("darkOverlay");

const storyText =
    document.getElementById("storyText");

const interactiveStage =
    document.getElementById("interactiveStage");

const circleField =
    document.getElementById("circleField");

const teamStage =
    document.getElementById("teamStage");

const teamViewer =
    document.getElementById("teamViewer");

const memberName =
    document.getElementById("memberName");

const memberDivision =
    document.getElementById("memberDivision");

const memberDescription =
    document.getElementById("memberDescription");

const memberCurrent =
    document.getElementById("memberCurrent");

const memberTotal =
    document.getElementById("memberTotal");

const prevButton =
    document.getElementById("prevButton");

const nextButton =
    document.getElementById("nextButton");

const interactiveContent =
    document.querySelector(".interactive-content");


/* ==================================================
   GENERAL STATE
================================================== */

let introFinished = false;

let ticking = false;

let reelTime = 0;

let reelVisible = false;


/* ==================================================
   CONSTANTS
================================================== */

const PI = 3.141592653589


/* ==================================================
   TEAM DATA
================================================== */

const teamMembers = [

    {
        name: "Alex Morgan",
        division: "Marketing",
        description:
            "Building meaningful connections between our work and the people we serve.",
        image: "team-photo.png"
    },

    {
        name: "Sarah Chen",
        division: "Finance",
        description:
            "Keeping our operations sustainable while turning ideas into measurable results.",
        image: "team-photo.png"
    },

    {
        name: "Daniel Lee",
        division: "Technology",
        description:
            "Creating the technology and systems that turn our ideas into reality.",
        image: "team-photo.png"
    },

    {
        name: "Emily Wilson",
        division: "Human Resources",
        description:
            "Helping create a collaborative environment where every member can do their best work.",
        image: "team-photo.png"
    },

    {
        name: "Michael Tan",
        division: "Operations",
        description:
            "Making sure our projects move smoothly from planning through execution.",
        image: "team-photo.png"
    },

    {
        name: "Jessica Wong",
        division: "Design",
        description:
            "Turning concepts into clear and engaging experiences for our audience.",
        image: "team-photo.png"
    },

    {
        name: "Ryan Anderson",
        division: "Sales",
        description:
            "Building partnerships and helping bring our solutions to the people who need them.",
        image: "team-photo.png"
    },

    {
        name: "Olivia Martin",
        division: "Strategy",
        description:
            "Connecting the bigger picture with the decisions that move the team forward.",
        image: "team-photo.png"
    }

];


let currentMember = 0;



/* ==================================================
   CIRCLE IMAGE FIELD
================================================== */

/*
 * These positions are deliberately kept toward
 * the left and right sides so the central text
 * remains readable.
 *
 * Each object represents one copy of circles.png.
 *
 * x/y are percentages of the viewport.
 * size is the width in pixels.
 */

const circleLayout = [

    /* LEFT */

    {
        x: 0,
        y: 11,
        size: 145,
        parallax: 0.7
    },

    {
        x: 22,
        y: 37,
        size: 54,
        parallax: 1.6
    },

    {
        x: 13,
        y: 50,
        size: 54,
        parallax: 1.6
    },

    {
        x: -1,
        y: 65,
        size: 80,
        parallax: 1.3
    },

    {
        x: 14,
        y: 80,
        size: 90,
        parallax: 0.55
    },

    {
        x: 3,
        y: 96,
        size: 115,
        parallax: 0.8
    },

    {
        x: 30,
        y: 105,
        size: 50,
        parallax: 1.65
    },


    /* RIGHT */

    {
        x: 85,
        y: 20,
        size: 90,
        parallax: 0.9
    },

    {
        x: 78,
        y: 38,
        size: 40,
        parallax: 1.8
    },

    {
        x: 95,
        y: 35,
        size: 90,
        parallax: 0.9
    },

    {
        x: 91,
        y: 69,
        size: 60,
        parallax: 1.2
    },

    {
        x: 80,
        y: 87,
        size: 155,
        parallax: 0.45
    },


    /* SMALL BACKGROUND CIRCLES */

    {
        x: 16,
        y: 29,
        size: 20,
        parallax: 2.3
    },

    {
        x: 32,
        y: 28,
        size: 27,
        parallax: 2.0
    },

    {
        x: 3,
        y: 53,
        size: 20,
        parallax: 2.3
    },

    {
        x: 13,
        y: 38,
        size: 22,
        parallax: 2.2
    },

    {
        x: 8,
        y: 62,
        size: 30,
        parallax: 1.9
    },

    {
        x: 18,
        y: 66,
        size: 15,
        parallax: 2.5
    },

    {
        x: 22,
        y: 75,
        size: 20,
        parallax: 2.3
    },

    {
        x: 8,
        y: 85,
        size: 25,
        parallax: 2.15
    },

    {
        x: 2,
        y: 97,
        size: 27,
        parallax: 2.1
    },

    {
        x: 25,
        y: 96,
        size: 20,
        parallax: 2.3
    },

    {
        x: 19,
        y: 109,
        size: 22,
        parallax: 2.2
    },

    {
        x: 15,
        y: 117,
        size: 20,
        parallax: 2.3
    },

    {
        x: 37,
        y: 117,
        size: 17,
        parallax: 2.4
    },

    {
        x: 76,
        y: 26,
        size: 20,
        parallax: 2.3
    },

    {
        x: 96,
        y: 30,
        size: 20,
        parallax: 2.3
    },

    {
        x: 88,
        y: 49,
        size: 35,
        parallax: 1.7
    },

    {
        x: 88,
        y: 65,
        size: 17,
        parallax: 2.4
    },

    {
        x: 87,
        y: 66,
        size: 15,
        parallax: 2.5
    },

    {
        x: 89,
        y: 85,
        size: 15,
        parallax: 2.5
    },

    {
        x: 98,
        y: 86,
        size: 15,
        parallax: 2.5
    },

    {
        x: 79,
        y: 84,
        size: 30,
        parallax: 1.7
    },

    {
        x: 93,
        y: 96,
        size: 20,
        parallax: 2.1
    },

    {
        x: 70,
        y: 104,
        size: 40,
        parallax: 1.5
    },

    {
        x: 97,
        y: 108,
        size: 27,
        parallax: 1.9
    },

    {
        x: 60,
        y: 115,
        size: 15,
        parallax: 2.5
    },

    {
        x: 64,
        y: 119,
        size: 17,
        parallax: 2.4
    },

    {
        x: 93,
        y: 115,
        size: 40,
        parallax: 1.5
    },


];


function createCircleField() {

    circleField.innerHTML = "";

    circleLayout.forEach(
        (circle, index) => {

            const image =
                document.createElement(
                    "img"
                );

            image.src =
                "assets/circles.png";

            image.alt = "";

            image.className =
                "circle-copy";


            image.style.left =
                `${circle.x}%`;

            image.style.top =
                `${circle.y}%`;

            image.style.width =
                `${circle.size}px`;


            /*
             * Small circles move faster.
             * Large circles move slower.
             *
             * size = 50px  → ~1.5 speed
             * size = 150px → ~0.8 speed
             */

            const speed =
                clamp(
                    1.7 -
                    (
                        circle.size /
                        150
                    ),
                    0.6,
                    1.6
                );


            image.dataset.speed =
                speed;


            /*
             * Small rotation variation.
             */

            const rotation =
                (
                    (index * 17) %
                    31
                ) - 15;


            image.style.transform =
                `translateY(0px)
                 rotate(${rotation}deg)`;


            circleField.appendChild(
                image
            );

        }
    );
}


function updateCircleParallax(
    progress
) {

    /*
     * The circles start moving when
     * the interactive screen begins
     * entering.
     */

    const circleProgress =
        clamp(
            mapRange(
                progress,
                0.78,
                0.90,
                0,
                1
            ),
            0,
            1
        );

    const easeCircleProgress = easeProgress(circleProgress);


    const circles =
        circleField.querySelectorAll(
            ".circle-copy"
        );


    circles.forEach(
        circle => {

            const speed =
                Number(
                    circle.dataset.speed
                );


            /*
             * Larger movement for faster/smaller
             * circles.
             *
             * The negative direction makes the
             * circles appear to travel upward
             * slightly faster than the screen.
             */

            const movement =
                -(
                    120 *
                    easeCircleProgress *
                    speed
                );


            /*
             * Keep the original rotation.
             */

            const rotation =
                circle.dataset.rotation ||
                0;


            circle.style.transform =
                `translateY(${movement}px)
                 rotate(${rotation}deg)`;

        }
    );
}





/* ==================================================
   SCROLL LOCK
================================================== */

function lockScroll() {
    document.body.style.overflow =
        "hidden";
}

function unlockScroll() {
    document.body.style.overflow =
        "";
}

lockScroll();


/* ==================================================
   INTRO
================================================== */

introVideo
    .play()
    .catch(error => {

        console.warn(
            "Intro autoplay was blocked:",
            error
        );

    });


introVideo.addEventListener(
    "ended",
    () => {

        introFinished = true;

        /*
         * No fade.
         * The intro simply disappears.
         */

        introStage.classList.add(
            "finished"
        );

        unlockScroll();

        updateScene();

    }
);


/* ==================================================
   HELPERS
================================================== */

function clamp(
    value,
    min,
    max
) {
    return Math.min(
        Math.max(
            value,
            min
        ),
        max
    );
}


function mapRange(
    value,
    inputMin,
    inputMax,
    outputMin,
    outputMax
) {

    const p =
        (value - inputMin) /
        (inputMax - inputMin);

    return (
        outputMin +
        p *
        (outputMax - outputMin)
    );
}


function getProgress() {

    const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

    if (
        maxScroll <= 0
    ) {
        return 0;
    }

    return clamp(
        window.scrollY /
        maxScroll,
        0,
        1
    );
}


function easeProgress(progress) {
    return (1 - Math.cos(progress * PI)) / 2
}


/* ==================================================
   TEAM CARD CREATION
================================================== */

function createTeamCards() {

    teamViewer.innerHTML = "";

    teamMembers.forEach(
        (member, index) => {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "team-card hidden";

            const image =
                document.createElement(
                    "img"
                );

            image.src =
                member.image;

            image.alt =
                member.name;

            card.appendChild(
                image
            );

            teamViewer.appendChild(
                card
            );

        }
    );

    updateTeamCards();
}


/* ==================================================
   TEAM CARD POSITIONING
================================================== */

function getWrappedIndex(
    index
) {

    const length =
        teamMembers.length;

    return (
        (index % length) +
        length
    ) % length;
}


function updateTeamCards() {

    const cards =
        teamViewer.querySelectorAll(
            ".team-card"
        );

    cards.forEach(
        card => {

            card.className =
                "team-card hidden";

        }
    );


    /*
     * Current member
     */

    const current =
        getWrappedIndex(
            currentMember
        );

    cards[current]
        .className =
        "team-card current";


    /*
     * Previous #1
     */

    const prev1 =
        getWrappedIndex(
            currentMember - 1
        );

    cards[prev1]
        .className =
        "team-card prev-1";


    /*
     * Previous #2
     */

    const prev2 =
        getWrappedIndex(
            currentMember - 2
        );

    cards[prev2]
        .className =
        "team-card prev-2";


    /*
     * Next #1
     */

    const next1 =
        getWrappedIndex(
            currentMember + 1
        );

    cards[next1]
        .className =
        "team-card next-1";


    /*
     * Next #2
     */

    const next2 =
        getWrappedIndex(
            currentMember + 2
        );

    cards[next2]
        .className =
        "team-card next-2";


    updateMemberDetails();

}


/* ==================================================
   TEAM DETAILS
================================================== */

function updateMemberDetails() {

    const member =
        teamMembers[
            currentMember
        ];


    memberName.textContent =
        member.name;

    memberDivision.textContent =
        member.division;

    memberDescription.textContent =
        member.description;


    memberCurrent.textContent =
        String(
            currentMember + 1
        ).padStart(
            2,
            "0"
        );

    memberTotal.textContent =
        String(
            teamMembers.length
        ).padStart(
            2,
            "0"
        );

}


/* ==================================================
   NEXT / PREVIOUS
================================================== */

function nextMember() {

    currentMember =
        getWrappedIndex(
            currentMember + 1
        );

    updateTeamCards();

}


function previousMember() {

    currentMember =
        getWrappedIndex(
            currentMember - 1
        );

    updateTeamCards();

}


nextButton.addEventListener(
    "click",
    nextMember
);


prevButton.addEventListener(
    "click",
    previousMember
);


/* Keyboard navigation */

window.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "ArrowRight"
        ) {
            nextMember();
        }

        if (
            event.key ===
            "ArrowLeft"
        ) {
            previousMember();
        }

    }
);


/* ==================================================
   MAIN SCENE UPDATE
================================================== */

function updateScene() {

    if (!introFinished) {
        return;
    }


    const progress =
        getProgress();


    /*
     ==================================================
     STAGE 2
     SCROLL VIDEO

     0 → 30%
     ==================================================
    */

    const scrollVideoProgress =
        clamp(
            mapRange(
                progress,
                0,
                0.3,
                0,
                1
            ),
            0,
            1
        );


    /*
     * No fade.
     * It is immediately visible after intro.
     */

    scrollVideoStage.style.opacity =
        1;


    if (
        scrollVideo.readyState >= 2 &&
        Number.isFinite(
            scrollVideo.duration
        )
    ) {

        scrollVideo.currentTime =
            scrollVideo.duration *
            scrollVideoProgress;

    }


    /*
     ==================================================
     STAGE 3
     REEL

     25 → 50%
     ==================================================
    */

    const reelProgress =
        clamp(
            mapRange(
                progress,
                0.25,
                0.50,
                0,
                1
            ),
            0,
            1
        );


    const reelY =
        mapRange(
            reelProgress,
            0,
            1,
            100,
            0
        );


    reelStage.style.transform =
        `translateY(${reelY}%)`;


    const reelWidth =
        mapRange(
            reelProgress,
            0,
            1,
            55,
            100
        );


    reelWrapper.style.width =
        `${reelWidth}vw`;


    if (
        reelProgress >= 1
    ) {

        reelWrapper.style.width =
            "100vw";

        reelWrapper.style.height =
            "100vh";

        reelWrapper.style.aspectRatio =
            "auto";

    }

    else {

        reelWrapper.style.height =
            "auto";

        reelWrapper.style.aspectRatio =
            "16 / 9";

    }


    /*
     ==================================================
     REEL PLAY / PAUSE
     ==================================================
    */

    const shouldShowReel =
        progress >= 0.4 &&
        progress < 0.75;


    if (
        shouldShowReel &&
        !reelVisible
    ) {

        reelVisible = true;

        reelVideo.currentTime =
            reelTime;

        reelVideo
            .play()
            .catch(() => {});

    }


    if (
        !shouldShowReel &&
        reelVisible
    ) {

        reelVisible = false;

        reelTime =
            reelVideo.currentTime;

        reelVideo.pause();

    }


    if (
        reelVisible
    ) {

        reelTime =
            reelVideo.currentTime;

    }


    /*
     ==================================================
     STAGE 4
     DARK OVERLAY

     50 → 65%
     ==================================================
    */

    const overlayProgress =
        clamp(
            mapRange(
                progress,
                0.5,
                0.6,
                0,
                1
            ),
            0,
            1
        );


    darkOverlay.style.opacity =
        overlayProgress *
        0.30;


    /*
    ==================================================
    STORY TEXT

    55 → 65%
    Text enters from below and reaches center.

    70 → 80%
    Text continues upward and leaves the screen.
    ==================================================
    */

    const textProgress =
        clamp(
            mapRange(
                progress,
                0.55,
                0.65,
                0,
                1
            ),
            0,
            1
        );


    let textY;


    if (progress < 0.65) {

        /*
        * ENTERING
        *
        * 120% below → 0%
        */

        textY =
            mapRange(
                textProgress,
                0,
                1,
                240,
                0
            );

        storyText.style.opacity =
            textProgress;

    }

    else {

        /*
        * LEAVING
        *
        * 0% → -120%
        */

        const exitProgress =
            clamp(
                mapRange(
                    progress,
                    0.65,
                    0.75,
                    0,
                    1
                ),
                0,
                1
            );

        textY =
            mapRange(
                exitProgress,
                0,
                1,
                0,
                -130
            );

        /*
        * Keep it visible while it moves upward,
        * then fade it out near the end.
        */

        // storyText.style.opacity =
        //     1 - exitProgress;

        darkOverlay.style.opacity = 0.3 + (exitProgress * 0.7)

    }


    storyText.style.transform =
        `translate(-50%, ${textY}%)`;


    /*
    ==================================================
    INTERACTIVE SCREEN

    80 → 90%

    The entire interactive screen enters
    from the bottom.
    ==================================================
    */

    const interactiveProgress =
        clamp(
            mapRange(
                progress,
                0.7,
                0.90,
                0,
                1
            ),
            0,
            1
        );

    const easeInteractiveProgress = easeProgress(interactiveProgress);


    const interactiveY =
        mapRange(
            easeInteractiveProgress,
            0,
            1,
            100,
            0
        );


    interactiveStage.style.transform =
        `translateY(${interactiveY}%)`;


    updateCircleParallax(
        progress
    );


    if (
        interactiveProgress > 0.5
    ) {

        interactiveStage.style.pointerEvents =
            "auto";

    } else {

        interactiveStage.style.pointerEvents =
            "none";

    }

    const textParallaxY =
        mapRange(
            interactiveProgress,
            0,
            1,
            40,
            0
        );

    interactiveContent.style.transform =
        `translate(
            -50%,
            calc(-50% + ${textParallaxY}px)
        )`;

    interactiveContent.style.opacity = interactiveProgress;

    /*
    ==================================================
    TEAM SPIRAL

    90 → 100%
    ==================================================
    */

    const teamProgress =
        clamp(
            mapRange(
                progress,
                0.90,
                1.0,
                0,
                1
            ),
            0,
            1
        );


    const teamY =
        mapRange(
            teamProgress,
            0,
            1,
            100,
            0
        );


    teamStage.style.transform =
        `translateY(${teamY}%)`;


    if (
        teamProgress > 0.8
    ) {

        teamStage.style.pointerEvents =
            "auto";

    } else {

        teamStage.style.pointerEvents =
            "none";

    }

    ticking =  false;

}


/* ==================================================
   SCROLL LISTENER
================================================== */

window.addEventListener(
    "scroll",
    () => {

        if (!ticking) {

            requestAnimationFrame(
                updateScene
            );

            ticking = true;

        }

    },
    {
        passive: true
    }
);


/* ==================================================
   INITIALISE
================================================== */

createCircleField();

createTeamCards();

updateScene();


/* ==================================================
   CIRCLE CURSOR INTERACTION
================================================== */

// interactiveStage.addEventListener(
//     "pointermove",
//     event => {

//         const rect =
//             interactiveStage
//                 .getBoundingClientRect();


//         const x =
//             event.clientX -
//             (
//                 rect.left +
//                 rect.width / 2
//             );


//         const y =
//             event.clientY -
//             (
//                 rect.top +
//                 rect.height / 2
//             );


//         const distance =
//             Math.sqrt(
//                 x * x +
//                 y * y
//             );


//         const maxMovement =
//             45;


//         const strength =
//             clamp(
//                 distance / 400,
//                 0,
//                 1
//             );


//         const moveX =
//             -(x /
//                 Math.max(
//                     distance,
//                     1
//                 )) *
//             maxMovement *
//             strength;


//         const moveY =
//             -(y /
//                 Math.max(
//                     distance,
//                     1
//                 )) *
//             maxMovement *
//             strength;


//         circleImage.style.transform =
//             `translate(
//                 ${moveX}px,
//                 ${moveY}px
//             )`;

//     }
// );


// interactiveStage.addEventListener(
//     "pointerleave",
//     () => {

//         circleImage.style.transform =
//             "translate(0, 0)";

//     }
// );