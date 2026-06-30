document.addEventListener("DOMContentLoaded", function() {

    /* SMOOTH SCROLL */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href'))
                .scrollIntoView({ behavior: 'smooth' });
        });
    });

    /* STICKY NAVBAR */
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) { 
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)"; 
        } else { 
            header.style.boxShadow = "none"; 
        }
    });

    /* MOBILE MENU TOGGLE */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    const navOverlay = document.createElement("div");
    navOverlay.classList.add("nav-overlay");
    document.body.appendChild(navOverlay);

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navOverlay.style.display = navLinks.classList.contains('active') ? 'block' : 'none';
    });

    navOverlay.addEventListener("click", () => {
        navLinks.classList.remove('active');
        navOverlay.style.display = 'none';
    });

    /* ✅ CLOSE MENU WHEN CLICKING LINKS (NEW FIX) */
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove('active');
            navOverlay.style.display = 'none';
        });
    });

    /* ✅ FIXED DARK MODE TOGGLE */
    const darkModeSwitch = document.querySelector("#darkModeSwitch");
    if(darkModeSwitch){
        darkModeSwitch.addEventListener("change", ()=>{
            document.body.classList.toggle("dark-mode");
        });
    }

    /* ✅ SETTINGS DROPDOWN CLICK (NOT HOVER) */
    const settingsBtn = document.querySelector(".settings-btn");
    const dropdown = document.querySelector(".settings-dropdown");

    settingsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", () => {
        dropdown.style.display = "none";
    });

    /* SCROLL REVEAL */
    const revealElements = document.querySelectorAll('.service-card, .project-card, .highlight, .skill');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 50) { 
                el.style.opacity = "1"; 
                el.style.transform = "translateY(0)"; 
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    /* ACTIVE NAV LINK */
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => { 
            if (pageYOffset >= section.offsetTop - 100) current = section.getAttribute("id"); 
        });
        navItems.forEach(a => { 
            a.classList.remove("active"); 
            if(a.getAttribute("href") === "#" + current) a.classList.add("active"); 
        });
    });

    /* HERO TYPING EFFECT */
    const heroTexts = ["Reliable Data Entry","Efficient Virtual Assistance","Organized & Accurate"];
    let heroIndex=0,charIndex=0;
    const heroElement=document.querySelector(".hero h2");
    function typeHeroText(){
        if(!heroElement) return;
        heroElement.innerHTML = heroTexts[heroIndex].substring(0,charIndex)+'<span class="typing"></span>';
        if(charIndex < heroTexts[heroIndex].length){ 
            charIndex++; setTimeout(typeHeroText,80); 
        } else { 
            setTimeout(()=>{ charIndex=0; heroIndex=(heroIndex+1)%heroTexts.length; typeHeroText(); },2000); 
        }
    }
    typeHeroText();

    /* BACK TO TOP */
    const backToTop=document.querySelector(".back-to-top");
    window.addEventListener("scroll",()=>{ 
        backToTop.style.display=window.scrollY>300?"block":"none"; 
    });
    backToTop.addEventListener("click",()=>{ 
        window.scrollTo({top:0,behavior:"smooth"}); 
    });

    setInterval(()=>{ 
        if(backToTop.style.display==="block"){ 
            backToTop.style.transform="scale(1.1)"; 
            setTimeout(()=>backToTop.style.transform="scale(1)",300); 
        } 
    },2000);

    /* BUTTON RIPPLE */
    document.querySelectorAll("button, .btn-primary").forEach(btn=>{
        btn.addEventListener("click",function(e){
            const ripple=document.createElement("span");
            ripple.classList.add("ripple");
            const rect=this.getBoundingClientRect();
            ripple.style.left=e.clientX-rect.left+"px";
            ripple.style.top=e.clientY-rect.top+"px";
            this.appendChild(ripple);
            setTimeout(()=>ripple.remove(),600);
        });
    });

    /* FILTER PROJECTS */
    const filterButtons=document.querySelectorAll(".project-filters button");
    const projectCards=document.querySelectorAll(".project-card");
    filterButtons.forEach(btn=>{
        btn.addEventListener("click",()=>{
            filterButtons.forEach(b=>b.classList.remove("active"));
            btn.classList.add("active");
            const filter=btn.dataset.filter;
            projectCards.forEach(card=>{
                if(filter==="all"||card.classList.contains(filter)){ 
                    card.style.display="block"; 
                    card.style.opacity=0; 
                    setTimeout(()=>card.style.opacity=1,50);
                } else { 
                    card.style.display="none"; 
                }
            });
        });
    });

    /* LAZY LOAD IMAGES */
    const images=document.querySelectorAll("img");
    const imageObserver=new IntersectionObserver((entries,observer)=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                const img=entry.target;
                img.src=img.getAttribute("data-src")||img.src;
                observer.unobserve(img);
            }
        });
    });
    images.forEach(img=>{ imageObserver.observe(img); });

    /* FORMSPREE */
    const contactForm = document.querySelector("form");
    if(contactForm){
        contactForm.addEventListener("submit", function(e){
            e.preventDefault();
            const formData = new FormData(contactForm);
            fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: { 'Accept': 'application/json' }
            })
            .then(response => {
                if (response.ok) {
                    contactForm.innerHTML = "<p style='text-align:center; color: var(--primary); font-weight: bold;'>✅ Message sent! I will contact you soon.</p>";
                } else {
                    alert("Oops! There was a problem sending your message.");
                }
            })
            .catch(error => alert("Oops! There was a problem sending your message."));
        });
    }

});