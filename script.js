initCursorGlow();

initScrollProgress();

initParticles();

initNavbar();

function initCursorGlow(){

// Cursor Glow Code

}

function initScrollProgress(){

// Scroll Progress Code

}

function initParticles(){

// Three.js Code

}

function initNavbar(){

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 25){

            navbar.classList.add("scrolled");

        }

        else{

            navbar.classList.remove("scrolled");

        }

    });

}

/* ==========================================
   Journey Reveal Animation
========================================== */

const journeySteps = document.querySelectorAll(".journey-step");

const journeyObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

},

{

threshold:.25

}

);

journeySteps.forEach(step=>{

journeyObserver.observe(step);

});

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

reveals.forEach(item => {

    revealObserver.observe(item);

});


/* ==========================================
   Founding Progress Bars
========================================== */

const foundingSection = document.querySelector(".founding-section");

const foundingObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            document.querySelector(".therapist-fill").style.width="31.2%";

            document.querySelector(".user-fill").style.width="36.9%";

            foundingObserver.unobserve(entry.target);

        }

    });

},{
    threshold:.35
});

if(foundingSection){

    foundingObserver.observe(foundingSection);

}



/* =========================================================
   TESTIMONIAL CAROUSEL
========================================================= */

const testimonialCards = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".slider-btn.next");
const prevBtn = document.querySelector(".slider-btn.prev");

let currentSlide = 0;

function showSlide(index){

    testimonialCards.forEach(card=>{
        card.classList.remove("active");
    });

    dots.forEach(dot=>{
        dot.classList.remove("active");
    });

    testimonialCards[index].classList.add("active");
    dots[index].classList.add("active");

}

/* Next */

if(nextBtn){

    nextBtn.addEventListener("click",()=>{

        currentSlide++;

        if(currentSlide >= testimonialCards.length){

            currentSlide = 0;

        }

        showSlide(currentSlide);

    });

}

/* Previous */

if(prevBtn){

    prevBtn.addEventListener("click",()=>{

        currentSlide--;

        if(currentSlide < 0){

            currentSlide = testimonialCards.length-1;

        }

        showSlide(currentSlide);

    });

}

/* Dots */

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        currentSlide=index;

        showSlide(currentSlide);

    });

});

/* Auto Slide */

setInterval(()=>{

    currentSlide++;

    if(currentSlide>=testimonialCards.length){

        currentSlide=0;

    }

    showSlide(currentSlide);

},5000);


/* =========================================================
   ROADMAP ANIMATION
========================================================= */

const roadmap = document.querySelector(".roadmap");

if(roadmap){

const roadmapObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

roadmap.classList.add("animate");

roadmapObserver.unobserve(entry.target);

}

});

},{
threshold:.35
});

roadmapObserver.observe(roadmap);

}


/* =========================================================
   FAQ ACCORDION
========================================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        const isActive = item.classList.contains("active");

        // Close all items
        faqItems.forEach(faq => {
            faq.classList.remove("active");
        });

        // Open clicked item
        if (!isActive) {
            item.classList.add("active");
        }

    });

});