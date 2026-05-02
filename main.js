// main.js - Company Dynamics, Transitions, and Analysis Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // --- PARALLAX EFFECT ---
    document.addEventListener('mousemove', (e) => {
        const parallaxElements = document.querySelectorAll('.parallax');
        const x = (e.clientX - window.innerWidth / 2) / 100;
        const y = (e.clientY - window.innerHeight / 2) / 100;

        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-speed') || 1;
            const xOffset = x * speed;
            const yOffset = y * speed;
            el.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });

    // --- COMPANY SELECTION HUB ---
    const planets = document.querySelectorAll('.planet');
    const dropZone = document.getElementById('drop-zone');
    const targetCompanyName = document.getElementById('target-company-name');
    let selectedCompanyId = null;

    planets.forEach(planet => {
        planet.addEventListener('click', () => {
            selectedCompanyId = planet.getAttribute('data-company');
            const companyData = window.companyScoringLogic[selectedCompanyId];
            
            // UI Updates
            document.documentElement.style.setProperty('--active-color', companyData.themeColor);
            document.querySelector('.glowing-title').textContent = "Gravity Zone: " + companyData.name;
            targetCompanyName.textContent = companyData.name;
            
            // Particle update
            if(window.updateParticleTheme) window.updateParticleTheme(selectedCompanyId);

            // Zoom effect
            planets.forEach(p => {
                if (p !== planet) p.style.opacity = '0';
            });
            planet.classList.add('zooming');
            
            // Show Upload Area
            setTimeout(() => {
                dropZone.classList.remove('hidden');
                planet.style.display = 'none'; // hide completely after zoom
            }, 800);
        });
    });

    // --- UPLOAD & ANALYSIS TRIGGER ---
    const fileInput = document.getElementById('file-input');
    const uploadBtn = document.getElementById('upload-btn');
    const uploadProgress = document.getElementById('upload-progress');
    const progressFill = document.querySelector('.progress-fill');

    uploadBtn.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            startAnalysis();
        }
    });

    function startAnalysis() {
        dropZone.classList.add('scanning');
        uploadBtn.style.display = 'none';
        uploadProgress.classList.remove('hidden');
        
        // Progress Simulation
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 20;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                progressFill.style.width = '100%';
                setTimeout(() => {
                    executeAnalysisLogic();
                    transitionToAnalysisScreen();
                }, 500);
            } else {
                progressFill.style.width = `${progress}%`;
            }
        }, 300);
    }
    window.startAnalysisSimulation = startAnalysis;

    // --- SCORING LOGIC ENGINE ---
    function executeAnalysisLogic() {
        const companyData = window.companyScoringLogic[selectedCompanyId];
        const resume = window.dummyResumeData;
        
        let score = 5.0; // Base score
        let strongSkills = [];
        let weakSkills = [];
        let heatMapHTML = '';
        let experienceFeedbackHTML = '';

        // Analyze Skills
        resume.skills.forEach(skill => {
            if (companyData.keywords.strong.some(k => skill.toLowerCase().includes(k.toLowerCase()))) {
                score += (1.5 * companyData.weights.skills);
                strongSkills.push(skill);
            } else {
                weakSkills.push(skill);
                score += (0.2 * companyData.weights.skills);
            }
        });

        // Analyze Projects
        let projectMatchCount = 0;
        companyData.keywords.strong.forEach(keyword => {
            if (resume.projects.toLowerCase().includes(keyword.toLowerCase())) {
                projectMatchCount++;
                score += (1.0 * companyData.weights.projects);
                heatMapHTML += `<div class="chip strong">${keyword}</div>`;
            }
        });
        if(projectMatchCount === 0) {
            score -= 1.0;
            heatMapHTML = `<div class="cracked-fragment">Missing targeted project keywords for ${companyData.name}</div>`;
        }

        // Analyze Experience
        let expMatchCount = 0;
        companyData.keywords.strong.forEach(keyword => {
            if (resume.experience.toLowerCase().includes(keyword.toLowerCase())) {
                expMatchCount++;
                score += (1.0 * companyData.weights.experience);
            }
        });
        
        if (expMatchCount > 1) {
            experienceFeedbackHTML = `<div class="chip strong"><i class="fas fa-check"></i> Strong Experience Match</div>`;
            document.querySelector('.experience-card').classList.replace('sinking', 'rising');
        } else {
            experienceFeedbackHTML = `<div class="cracked-fragment"><i class="fas fa-exclamation-triangle"></i> Lack of ${companyData.name} alignment</div>`;
            document.querySelector('.experience-card').classList.replace('rising', 'sinking');
        }

        // Cap score
        if(score > 9.8) score = 9.8;

        // --- DOM INJECTION ---
        document.getElementById('current-company-badge').textContent = companyData.name;
        
        // Inject Skills
        let skillsHTML = '';
        strongSkills.forEach(s => skillsHTML += `<span class="chip strong">${s}</span>`);
        weakSkills.forEach(s => skillsHTML += `<span class="chip weak">${s}</span>`);
        document.getElementById('dynamic-skills').innerHTML = skillsHTML;

        // Inject Projects
        document.getElementById('dynamic-projects').innerHTML = heatMapHTML;

        // Inject Experience
        document.querySelector('.experience-card .cracked-fragment')?.remove();
        document.querySelector('.experience-card .chip')?.remove();
        document.querySelector('.experience-card').insertAdjacentHTML('beforeend', experienceFeedbackHTML);

        // Inject Feedback Text
        const feedbackText = score > 7.5 ? companyData.feedback.high : companyData.feedback.low;
        document.getElementById('dynamic-feedback-text').textContent = feedbackText;

        // Set Score
        animateScore(score);
    }

    // --- SCREEN TRANSITIONS & EFFECTS ---
    function transitionToAnalysisScreen() {
        if(window.triggerExplosion) window.triggerExplosion(); // Particle explosion
        
        document.getElementById('landing-screen').classList.remove('active');
        
        setTimeout(() => {
            document.getElementById('analysis-screen').classList.add('active');
        }, 500); // Wait for fade out
    }

    function animateScore(targetScore) {
        const scoreElement = document.getElementById('score-value');
        let currentScore = 0;
        const duration = 2000;
        const steps = 60;
        const increment = targetScore / steps;

        const timer = setInterval(() => {
            currentScore += increment;
            if (currentScore >= targetScore) {
                scoreElement.textContent = targetScore.toFixed(1);
                clearInterval(timer);
                
                // Adjust sphere pulsing based on score
                const sphere = document.querySelector('.score-sphere');
                if (targetScore < 6.0) {
                    sphere.style.animation = 'sphere-pulse 0.5s infinite alternate, fragment-shake 1s infinite';
                } else if (targetScore > 8.0) {
                    sphere.style.boxShadow = `0 0 100px var(--active-color), inset 0 0 80px var(--active-color)`;
                }
                
            } else {
                scoreElement.textContent = currentScore.toFixed(1);
            }
        }, duration / steps);
    }

    // --- RESET / RETURN ---
    document.getElementById('reset-btn').addEventListener('click', () => {
        location.reload(); // Simple reload to reset the state for the demo
    });
});
