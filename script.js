document.addEventListener('DOMContentLoaded', () => {
    const burgerToggle = document.getElementById('burger-toggle');
    const burgerClose = document.getElementById('burger-close');
    const mobileMenu = document.getElementById('mobile-menu');

    if (burgerToggle && burgerClose && mobileMenu) {
        burgerToggle.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            gsap.fromTo('.mobile-nav-links a', 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.2 }
            );
        });

        burgerClose.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
        });
    }

    gsap.registerPlugin(ScrollTrigger);

    const HRMstaggerTexts = document.querySelectorAll('.gsap-stagger-text');
    if(HRMstaggerTexts.length > 0) {
        gsap.fromTo(HRMstaggerTexts, 
            { y: "110%", opacity: 0 },
            { y: "0%", opacity: 1, duration: 1.6, ease: "power4.out", stagger: 0.2, delay: 0.2 }
        );
    }

    const revealLines = document.querySelectorAll('.gsap-reveal-lines');
    revealLines.forEach(line => {
        gsap.fromTo(line,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1.5, ease: "power4.out",
              scrollTrigger: { trigger: line, start: "top 85%" }
            }
        );
    });

    const fadeElements = document.querySelectorAll('.gsap-fade');
    fadeElements.forEach(el => {
        gsap.fromTo(el, 
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", stagger: 0.15,
              scrollTrigger: { trigger: el, start: "top 90%" }
            }
        );
    });

    const revealMasks = document.querySelectorAll('.reveal-mask');
    revealMasks.forEach(mask => {
        const img = mask.querySelector('img');
        gsap.fromTo(mask,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "power4.inOut",
              scrollTrigger: { trigger: mask, start: "top 85%" }
            }
        );
        gsap.fromTo(img,
            { scale: 1.2 },
            { scale: 1, duration: 1.8, ease: "power4.inOut",
              scrollTrigger: { trigger: mask, start: "top 85%" }
            }
        );
    });

    const parallaxTexts = document.querySelectorAll('.parallax-text');
    parallaxTexts.forEach(text => {
        gsap.fromTo(text,
            { y: 60 },
            { y: -30, ease: "none",
              scrollTrigger: { trigger: text, start: "top bottom", end: "bottom top", scrub: true }
            }
        );
    });

    const magnets = document.querySelectorAll('.magnetic-wrap');
    magnets.forEach(magnet => {
        const btn = magnet.querySelector('.btn-magnetic');
        
        magnet.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.5, ease: "power2.out" });
        });
        
        magnet.addEventListener('mouseleave', function() {
            gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
        });
    });

    function initGalleryLogic() {
        const photoCards = document.querySelectorAll('.split-card.photo');
        const counterElement = document.getElementById('image-counter');
        const totalLikesElement = document.getElementById('total-likes');
        const likeButtons = document.querySelectorAll('.like-btn');
        
        let currentTotalLikes = 0;

        if (counterElement) {
            counterElement.textContent = photoCards.length;
        }

        if(likeButtons.length > 0) {
            likeButtons.forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const icon = this.querySelector('i');
                    const spanCount = this.nextElementSibling; 
                    let localCount = parseInt(spanCount.textContent);

                    if (this.classList.contains('liked')) {
                        this.classList.remove('liked');
                        icon.className = 'ph ph-heart';
                        localCount--;
                        currentTotalLikes--;
                    } else {
                        this.classList.add('liked');
                        icon.className = 'ph-fill ph-heart';
                        localCount++;
                        currentTotalLikes++;
                    }

                    spanCount.textContent = localCount;
                    if(totalLikesElement) {
                        totalLikesElement.textContent = currentTotalLikes;
                    }

                    gsap.fromTo(this, {scale: 1.3}, {scale: 1, duration: 0.4, ease: "back.out(1.5)"});
                });
            });
        }
    }

    function initAccordionLogic() {
        const accordions = document.querySelectorAll('.faq-accord-item');
        
        accordions.forEach(item => {
            const trigger = item.querySelector('.faq-accord-trigger');
            const content = item.querySelector('.faq-accord-content');
            const icon = item.querySelector('.faq-accord-icon i');
            
            if (trigger && content) {
                trigger.addEventListener('click', () => {
                    const isOpen = item.classList.contains('active');
                    
                    accordions.forEach(otherItem => {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                            otherItem.querySelector('.faq-accord-content').style.height = '0px';
                            const otherIcon = otherItem.querySelector('.faq-accord-icon i');
                            if (otherIcon) otherIcon.className = 'ph ph-plus';
                        }
                    });
                    
                    if (isOpen) {
                        item.classList.remove('active');
                        content.style.height = '0px';
                        if (icon) icon.className = 'ph ph-plus';
                    } else {
                        item.classList.add('active');
                        const innerHeight = content.querySelector('.faq-accord-content-inner').scrollHeight + 35;
                        content.style.height = `${innerHeight}px`;
                        if (icon) icon.className = 'ph ph-minus';
                    }
                });
            }
        });
    }

    initGalleryLogic();
    initAccordionLogic();
});