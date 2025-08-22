// AI-Enhanced Smooth scrolling and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Handle navigation clicks
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle hero buttons
    const heroButtons = document.querySelectorAll('.hero-buttons a[href^="#"]');
    heroButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Enhanced AI-themed navbar effects
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'linear-gradient(90deg, rgba(139, 92, 246, 0.25) 0%, rgba(236, 72, 153, 0.25) 100%)';
            navbar.style.boxShadow = '0 8px 32px rgba(139, 92, 246, 0.4)';
        } else {
            navbar.style.background = 'linear-gradient(90deg, rgba(139, 92, 246, 0.15) 0%, rgba(236, 72, 153, 0.15) 100%)';
            navbar.style.boxShadow = '0 4px 20px rgba(139, 92, 246, 0.3)';
        }
    });

    // AI-powered intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add AI glow effect
                entry.target.style.filter = 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.2))';
                
                // Trigger AI-enhanced counter animation for pricing cards
                if (entry.target.classList.contains('pricing-card')) {
                    animateAIPriceCounter(entry.target);
                }
                
                // Add AI particle effects for USP cards
                if (entry.target.classList.contains('usp-card')) {
                    addAIParticles(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements for AI animations
    const animateElements = document.querySelectorAll(
        '.pricing-card, .usp-card, .competitor-card, .tip-card'
    );
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(element);
    });

    // AI-enhanced pricing counter animation
    function animateAIPriceCounter(card) {
        const priceElement = card.querySelector('.pricing-price');
        if (priceElement && !priceElement.classList.contains('ai-animated')) {
            priceElement.classList.add('ai-animated');
            
            // Create AI scanning effect
            priceElement.style.position = 'relative';
            priceElement.style.overflow = 'hidden';
            
            // Add AI glow animation
            priceElement.style.animation = 'aiGlow 2s ease-in-out infinite alternate';
            
            // Create scanning line effect
            const scanLine = document.createElement('div');
            scanLine.style.cssText = `
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 2px;
                background: linear-gradient(90deg, transparent, #06B6D4, transparent);
                animation: aiScan 2s ease-in-out;
            `;
            priceElement.appendChild(scanLine);
            
            setTimeout(() => {
                if (scanLine.parentNode) {
                    scanLine.remove();
                }
            }, 2000);
        }
    }

    // Add AI particle effects
    function addAIParticles(element) {
        if (element.classList.contains('ai-particles-added')) return;
        element.classList.add('ai-particles-added');
        
        const particleCount = 8;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: linear-gradient(45deg, #8B5CF6, #06B6D4);
                border-radius: 50%;
                pointer-events: none;
                opacity: 0;
                animation: aiFloat ${2 + Math.random() * 2}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
            `;
            element.style.position = 'relative';
            element.appendChild(particle);
        }
    }

    // Enhanced AI pricing card hover effects
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(139, 92, 246, 0.4)';
            
            // Add AI circuit pattern overlay
            addAICircuitPattern(this);
        });
        
        card.addEventListener('mouseleave', function() {
            if (this.classList.contains('pricing-card--featured')) {
                this.style.transform = 'scale(1.05)';
                this.style.boxShadow = '0 20px 40px rgba(139, 92, 246, 0.3)';
            } else {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 20px 40px rgba(139, 92, 246, 0.3)';
            }
            
            // Remove AI circuit pattern
            removeAICircuitPattern(this);
        });
    });

    // AI circuit pattern effect
    function addAICircuitPattern(element) {
        if (element.querySelector('.ai-circuit')) return;
        
        const circuit = document.createElement('div');
        circuit.className = 'ai-circuit';
        circuit.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: 
                linear-gradient(90deg, transparent 48%, rgba(139, 92, 246, 0.1) 50%, transparent 52%),
                linear-gradient(0deg, transparent 48%, rgba(6, 182, 212, 0.1) 50%, transparent 52%);
            pointer-events: none;
            opacity: 0;
            animation: circuitPulse 1.5s ease-in-out infinite;
            border-radius: inherit;
        `;
        element.appendChild(circuit);
    }

    function removeAICircuitPattern(element) {
        const circuit = element.querySelector('.ai-circuit');
        if (circuit) {
            circuit.remove();
        }
    }

    // Enhanced USP card AI effects
    const uspCards = document.querySelectorAll('.usp-card');
    uspCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.usp-icon');
            if (icon) {
                icon.style.transform = 'scale(1.3) rotate(10deg)';
                icon.style.filter = 'drop-shadow(0 0 15px rgba(6, 182, 212, 0.8))';
                icon.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
            }
            
            // Add AI data stream effect
            addAIDataStream(this);
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.usp-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.filter = 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.5))';
            }
            
            removeAIDataStream(this);
        });
    });

    // AI data stream effect
    function addAIDataStream(element) {
        if (element.querySelector('.ai-data-stream')) return;
        
        const streamCount = 3;
        for (let i = 0; i < streamCount; i++) {
            const stream = document.createElement('div');
            stream.className = 'ai-data-stream';
            stream.style.cssText = `
                position: absolute;
                left: ${20 + i * 30}%;
                top: -10px;
                width: 2px;
                height: 120%;
                background: linear-gradient(180deg, transparent, #06B6D4, transparent);
                animation: dataFlow ${1 + Math.random()}s linear infinite;
                animation-delay: ${i * 0.2}s;
                pointer-events: none;
            `;
            element.style.position = 'relative';
            element.appendChild(stream);
        }
    }

    function removeAIDataStream(element) {
        const streams = element.querySelectorAll('.ai-data-stream');
        streams.forEach(stream => stream.remove());
    }

    // Enhanced competitor cards with AI analysis
    const competitorCards = document.querySelectorAll('.competitor-card');
    competitorCards.forEach(card => {
        const features = card.querySelector('.competitor-features');
        const special = card.querySelector('.competitor-special');
        
        // Initially hide details
        if (features) {
            features.style.maxHeight = '0';
            features.style.overflow = 'hidden';
            features.style.transition = 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        }
        
        if (special) {
            special.style.maxHeight = '0';
            special.style.overflow = 'hidden';
            special.style.transition = 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        }
        
        card.addEventListener('click', function() {
            const isExpanded = this.classList.contains('ai-expanded');
            
            // Close all other cards with AI effect
            competitorCards.forEach(otherCard => {
                if (otherCard !== this) {
                    otherCard.classList.remove('ai-expanded');
                    const otherFeatures = otherCard.querySelector('.competitor-features');
                    const otherSpecial = otherCard.querySelector('.competitor-special');
                    
                    if (otherFeatures) {
                        otherFeatures.style.maxHeight = '0';
                    }
                    if (otherSpecial) {
                        otherSpecial.style.maxHeight = '0';
                    }
                    
                    // Remove AI analysis effect
                    removeAIAnalysis(otherCard);
                }
            });
            
            // Toggle current card with AI effects
            if (isExpanded) {
                this.classList.remove('ai-expanded');
                if (features) {
                    features.style.maxHeight = '0';
                }
                if (special) {
                    special.style.maxHeight = '0';
                }
                removeAIAnalysis(this);
            } else {
                this.classList.add('ai-expanded');
                if (features) {
                    features.style.maxHeight = features.scrollHeight + 'px';
                }
                if (special) {
                    special.style.maxHeight = special.scrollHeight + 'px';
                }
                addAIAnalysis(this);
            }
        });
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
            this.style.borderColor = '#8B5CF6';
            this.style.boxShadow = '0 15px 35px rgba(139, 92, 246, 0.25)';
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('ai-expanded')) {
                this.style.borderColor = 'rgba(249, 115, 22, 0.3)';
                this.style.boxShadow = '0 15px 35px rgba(249, 115, 22, 0.2)';
                this.style.transform = 'translateY(0)';
            }
        });
    });

    // AI analysis effect for competitor cards
    function addAIAnalysis(element) {
        if (element.querySelector('.ai-analysis')) return;
        
        const analysis = document.createElement('div');
        analysis.className = 'ai-analysis';
        analysis.style.cssText = `
            position: absolute;
            top: 0;
            right: 10px;
            background: linear-gradient(45deg, #8B5CF6, #EC4899);
            color: white;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: bold;
            text-transform: uppercase;
            animation: aiPulse 1.5s ease-in-out infinite;
            z-index: 10;
        `;
        analysis.textContent = 'AI ANALYZING...';
        element.style.position = 'relative';
        element.appendChild(analysis);
        
        // Change text after analysis
        setTimeout(() => {
            if (analysis.parentNode) {
                analysis.textContent = 'ANALYZED';
                analysis.style.background = 'linear-gradient(45deg, #06B6D4, #8B5CF6)';
            }
        }, 2000);
    }

    function removeAIAnalysis(element) {
        const analysis = element.querySelector('.ai-analysis');
        if (analysis) {
            analysis.remove();
        }
    }

    // Enhanced security tips with AI warnings
    const tipCards = document.querySelectorAll('.tip-card');
    tipCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.tip-icon');
            if (icon) {
                if (this.classList.contains('tip-card--dont')) {
                    icon.style.transform = 'scale(1.4) rotate(-15deg)';
                    icon.style.filter = 'drop-shadow(0 0 10px rgba(236, 72, 153, 0.8))';
                    
                    // Add warning pulse
                    this.style.animation = 'warningPulse 1s ease-in-out infinite';
                } else {
                    icon.style.transform = 'scale(1.4) rotate(15deg)';
                    icon.style.filter = 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.8))';
                    
                    // Add success glow
                    this.style.animation = 'successGlow 2s ease-in-out infinite alternate';
                }
                icon.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.tip-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.filter = 'none';
            }
            this.style.animation = '';
        });
    });

    // Enhanced button interactions with AI effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create AI ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'linear-gradient(45deg, rgba(139, 92, 246, 0.4), rgba(6, 182, 212, 0.4))';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'aiRipple 0.8s linear';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            // Add AI processing effect
            const processing = document.createElement('div');
            processing.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 20px;
                height: 20px;
                border: 2px solid transparent;
                border-top: 2px solid rgba(255, 255, 255, 0.8);
                border-radius: 50%;
                animation: aiSpin 0.8s linear;
                pointer-events: none;
            `;
            this.appendChild(processing);
            
            setTimeout(() => {
                ripple.remove();
                processing.remove();
            }, 800);
            
            // AI button flash effect
            this.style.filter = 'brightness(1.3)';
            setTimeout(() => {
                this.style.filter = '';
            }, 150);
        });
    });

    // Enhanced report incident functionality with AI
    const reportButton = document.querySelector('.cta-section .btn');
    if (reportButton) {
        reportButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create AI-themed modal
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, rgba(15, 15, 35, 0.95), rgba(139, 92, 246, 0.2));
                backdrop-filter: blur(15px);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                animation: modalFadeIn 0.3s ease;
            `;
            
            const content = document.createElement('div');
            content.style.cssText = `
                background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(236, 72, 153, 0.1));
                backdrop-filter: blur(20px);
                padding: 2rem;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                text-align: center;
                color: #fff;
                border: 2px solid rgba(139, 92, 246, 0.5);
                box-shadow: 0 20px 40px rgba(139, 92, 246, 0.3);
                position: relative;
                overflow: hidden;
            `;
            
            // Add AI scanning lines
            const scanLine1 = document.createElement('div');
            scanLine1.style.cssText = `
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 2px;
                background: linear-gradient(90deg, transparent, #06B6D4, transparent);
                animation: aiScan 2s ease-in-out infinite;
            `;
            
            const scanLine2 = document.createElement('div');
            scanLine2.style.cssText = `
                position: absolute;
                bottom: 0;
                right: -100%;
                width: 100%;
                height: 2px;
                background: linear-gradient(90deg, transparent, #EC4899, transparent);
                animation: aiScanReverse 2s ease-in-out infinite;
            `;
            
            content.appendChild(scanLine1);
            content.appendChild(scanLine2);
            
            content.innerHTML += `
                <div style="position: relative; z-index: 2;">
                    <h3 style="margin-bottom: 1rem; background: linear-gradient(45deg, #8B5CF6, #EC4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">🤖 AI Incident Response System</h3>
                    <div style="margin-bottom: 1.5rem; padding: 1rem; background: rgba(139, 92, 246, 0.1); border-radius: 8px; border-left: 4px solid #06B6D4;">
                        <p style="margin: 0; font-size: 0.9rem;">AI SYSTEM ACTIVATED</p>
                        <p style="margin: 0.5rem 0 0; font-size: 0.8rem; opacity: 0.8;">Initializing autonomous incident response protocol...</p>
                    </div>
                    <p style="margin-bottom: 1rem;">For immediate AI cyber security incidents, please contact:</p>
                    <p style="font-weight: bold; margin-bottom: 1rem; color: #06B6D4;">📧 contact.ibnsu@gmail.com</p>
                    <p style="margin-bottom: 1.5rem; font-size: 0.9rem; opacity: 0.9;">For urgent AI-related matters, include "URGENT AI INCIDENT" in the subject line.</p>
                    <button id="closeAIModal" style="background: linear-gradient(45deg, #8B5CF6, #EC4899); color: white; border: none; padding: 0.8rem 2rem; border-radius: 8px; cursor: pointer; font-weight: bold; text-transform: uppercase; transition: all 0.3s ease;">Close AI System</button>
                </div>
            `;
            
            modal.appendChild(content);
            document.body.appendChild(modal);
            
            // Close modal functionality
            const closeModal = () => {
                modal.style.animation = 'modalFadeOut 0.3s ease';
                setTimeout(() => {
                    if (document.body.contains(modal)) {
                        document.body.removeChild(modal);
                    }
                }, 300);
            };
            
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    closeModal();
                }
            });
            
            content.querySelector('#closeAIModal').addEventListener('click', closeModal);
            
            // Add hover effect to close button
            const closeBtn = content.querySelector('#closeAIModal');
            closeBtn.addEventListener('mouseenter', function() {
                this.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.6)';
                this.style.transform = 'translateY(-2px)';
            });
            
            closeBtn.addEventListener('mouseleave', function() {
                this.style.boxShadow = '';
                this.style.transform = '';
            });
        });
    }

    // AI-enhanced typing effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid #06B6D4';
        
        let i = 0;
        const aiTypeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                
                // Add AI glitch effect occasionally
                if (Math.random() < 0.1) {
                    heroTitle.style.filter = 'hue-rotate(90deg)';
                    setTimeout(() => {
                        heroTitle.style.filter = '';
                    }, 100);
                }
                
                i++;
                setTimeout(aiTypeWriter, 80 + Math.random() * 40);
            } else {
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                    // Add final AI completion effect
                    heroTitle.style.textShadow = '0 0 30px rgba(139, 92, 246, 1)';
                    setTimeout(() => {
                        heroTitle.style.textShadow = '0 0 30px rgba(139, 92, 246, 0.8)';
                    }, 500);
                }, 1000);
            }
        };
        
        setTimeout(aiTypeWriter, 1500);
    }

    // Enhanced particle system for hero section
    function createAIParticles() {
        const hero = document.querySelector('.hero');
        const particleCount = 60;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${2 + Math.random() * 4}px;
                height: ${2 + Math.random() * 4}px;
                background: ${Math.random() < 0.5 ? 'rgba(139, 92, 246, 0.6)' : 'rgba(6, 182, 212, 0.6)'};
                border-radius: 50%;
                pointer-events: none;
                animation: aiParticleFloat ${3 + Math.random() * 4}s ease-in-out infinite;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 3}s;
                box-shadow: 0 0 10px currentColor;
            `;
            hero.appendChild(particle);
        }
        
        // Add AI connection lines
        for (let i = 0; i < 10; i++) {
            const line = document.createElement('div');
            line.style.cssText = `
                position: absolute;
                width: ${50 + Math.random() * 200}px;
                height: 1px;
                background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), transparent);
                pointer-events: none;
                animation: aiLineFloat ${4 + Math.random() * 2}s ease-in-out infinite;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 2}s;
                transform-origin: center;
            `;
            hero.appendChild(line);
        }
    }

    // Add all AI animation keyframes
    const aiAnimationStyles = document.createElement('style');
    aiAnimationStyles.textContent = `
        @keyframes aiRipple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes aiSpin {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        @keyframes aiGlow {
            from { filter: drop-shadow(0 0 5px rgba(139, 92, 246, 0.5)); }
            to { filter: drop-shadow(0 0 20px rgba(139, 92, 246, 1)); }
        }
        
        @keyframes aiScan {
            from { left: -100%; }
            to { left: 100%; }
        }
        
        @keyframes aiScanReverse {
            from { right: -100%; }
            to { right: 100%; }
        }
        
        @keyframes aiFloat {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
            25% { opacity: 1; }
            50% { transform: translateY(-20px) rotate(180deg); opacity: 0.8; }
            75% { opacity: 1; }
        }
        
        @keyframes aiParticleFloat {
            0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
            25% { transform: translateY(-10px) translateX(5px) rotate(90deg); }
            50% { transform: translateY(-20px) translateX(-5px) rotate(180deg); }
            75% { transform: translateY(-10px) translateX(5px) rotate(270deg); }
        }
        
        @keyframes aiLineFloat {
            0%, 100% { transform: rotate(0deg) scale(1); opacity: 0.3; }
            50% { transform: rotate(180deg) scale(1.2); opacity: 0.6; }
        }
        
        @keyframes dataFlow {
            from { transform: translateY(-100%); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            to { transform: translateY(100%); opacity: 0; }
        }
        
        @keyframes circuitPulse {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.8; }
        }
        
        @keyframes aiPulse {
            0%, 100% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.1); opacity: 1; }
        }
        
        @keyframes warningPulse {
            0%, 100% { box-shadow: 0 0 5px rgba(236, 72, 153, 0.3); }
            50% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.8); }
        }
        
        @keyframes successGlow {
            from { box-shadow: 0 0 5px rgba(6, 182, 212, 0.3); }
            to { box-shadow: 0 0 15px rgba(6, 182, 212, 0.6); }
        }
        
        @keyframes modalFadeIn {
            from { opacity: 0; transform: scale(0.8); }
            to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes modalFadeOut {
            from { opacity: 1; transform: scale(1); }
            to { opacity: 0; transform: scale(0.8); }
        }
        
        .ai-expanded {
            border-color: #8B5CF6 !important;
            box-shadow: 0 15px 35px rgba(139, 92, 246, 0.3) !important;
            background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%) !important;
        }
    `;
    document.head.appendChild(aiAnimationStyles);

    // Initialize AI particle system after page load
    setTimeout(() => {
        createAIParticles();
        console.log('🤖 IBNS AI ACADEMY - Autonomous systems activated!');
        console.log('🔥 AI-powered cybersecurity training loaded successfully!');
    }, 2000);

    // AI system status indicator
    const aiStatus = document.createElement('div');
    aiStatus.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(45deg, rgba(139, 92, 246, 0.9), rgba(6, 182, 212, 0.9));
        color: white;
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: bold;
        z-index: 1001;
        animation: aiPulse 2s infinite;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    `;
    aiStatus.textContent = '🤖 AI SYSTEMS ONLINE';
    document.body.appendChild(aiStatus);
    
    // Hide AI status after 5 seconds
    setTimeout(() => {
        aiStatus.style.animation = 'modalFadeOut 1s ease';
        setTimeout(() => {
            if (document.body.contains(aiStatus)) {
                document.body.removeChild(aiStatus);
            }
        }, 1000);
    }, 5000);
});