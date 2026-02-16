// Particle Canvas Background
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 80;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.3;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(77, 159, 255, ${this.opacity})`;
        ctx.fill();
        
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(77, 159, 255, 0.8)';
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animateParticles);
}

animateParticles();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Scroll Reveal for Story Sections
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.story-content').forEach(section => {
    observer.observe(section);
});

// Flashcard Flip Functionality
document.querySelectorAll('.flashcard').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});

// Panel System
const panelOverlay = document.getElementById('panel-overlay');
const panelContent = document.getElementById('panel-content');
const closePanel = document.getElementById('close-panel');

const panelData = {
    phone: {
        title: 'Phone Addiction',
        why: [
            'Variable reward schedules trigger dopamine release similar to slot machines',
            'Notifications exploit your fear of missing out (FOMO)',
            'Infinite scroll removes natural stopping points',
            'Social validation creates psychological dependency',
            'Apps are designed by teams optimizing for maximum engagement'
        ],
        actions: [
            {
                title: 'Notification Purge',
                desc: 'Disable all non-essential notifications. Only calls and messages from contacts. Remove all app badges.'
            },
            {
                title: 'Grayscale Mode',
                desc: 'Enable grayscale display mode permanently. Color is engineered to be addictive. Remove the visual appeal.'
            },
            {
                title: 'Physical Barriers',
                desc: 'Place phone in another room when working. Use a physical alarm clock. Make accessing your phone require intentional effort.'
            },
            {
                title: 'App Time Limits',
                desc: 'Set 15-minute daily limits on social media apps. When time expires, uninstall until next day.'
            },
            {
                title: 'Morning Delay Protocol',
                desc: 'No phone for first 60 minutes after waking. Start day with control, not reactivity.'
            }
        ]
    },
    health: {
        title: 'Physical & Mental Imbalance',
        why: [
            'Sedentary work environments contradict biological design for movement',
            'Chronic stress keeps cortisol elevated, disrupting sleep and recovery',
            'Modern diets are engineered for palatability, not nutrition',
            'Screen time before sleep suppresses melatonin production',
            'Social isolation increases despite digital connectivity'
        ],
        actions: [
            {
                title: 'Movement Micro-Doses',
                desc: 'Every 45 minutes: 2-minute walk or 10 bodyweight squats. Small frequent doses beat one gym session.'
            },
            {
                title: 'Sleep Anchor Time',
                desc: 'Same wake time every day (including weekends). Sleep schedule regulates everything else.'
            },
            {
                title: 'Sunlight Exposure',
                desc: 'Morning sunlight within 30 minutes of waking. Regulates circadian rhythm and mood.'
            },
            {
                title: 'Breath Work Protocol',
                desc: '5 minutes daily: 4-count inhale, 4-count hold, 6-count exhale. Resets nervous system.'
            },
            {
                title: 'Protein Priority',
                desc: 'Eat 30g protein within 60 minutes of waking. Stabilizes blood sugar and reduces cravings.'
            }
        ]
    },
    career: {
        title: 'Career Direction Confusion',
        why: [
            'Too many options create decision paralysis (paradox of choice)',
            'Social media creates false comparison with others\' highlight reels',
            'Education system optimizes for job titles, not fulfillment',
            'Fear of making "wrong" choice prevents making any choice',
            'Lack of self-knowledge makes external advice feel contradictory'
        ],
        actions: [
            {
                title: 'Energy Audit',
                desc: 'Track what activities energize vs. drain you for 2 weeks. Career fit is about energy flow, not prestige.'
            },
            {
                title: 'Constraint Experiment',
                desc: 'If money wasn\'t a factor, what would you do? If status didn\'t exist, what would you choose? Remove false constraints.'
            },
            {
                title: 'Skill Inventory',
                desc: 'List 10 skills you already have. Career clarity comes from building on strengths, not fixing weaknesses.'
            },
            {
                title: 'Low-Risk Test',
                desc: 'Spend 10 hours on a side project in area of interest. Test hypotheses cheaply before committing.'
            },
            {
                title: 'Reverse Timeline',
                desc: 'Imagine your ideal day in 5 years. Work backward. What needs to be true today to enable that?'
            }
        ]
    },
    emotional: {
        title: 'Emotional Over-Attachment',
        why: [
            'Attachment style formed in childhood creates unconscious relationship patterns',
            'Emotional regulation wasn\'t taught in school or at home',
            'Fear of abandonment triggers control behaviors',
            'Self-worth becomes dependent on external validation',
            'Lack of boundaries creates enmeshment instead of intimacy'
        ],
        actions: [
            {
                title: 'Emotion Labeling',
                desc: 'When triggered, pause and name the emotion specifically. "Anxious" vs. "fear of rejection." Naming creates distance.'
            },
            {
                title: 'Response Gap',
                desc: 'Wait 90 seconds before responding when emotionally activated. Emotions peak and fade in this window.'
            },
            {
                title: 'Self-Soothing Practice',
                desc: 'Develop one reliable self-regulation technique: walk, breathe, journal. Stop outsourcing your calm.'
            },
            {
                title: 'Boundary Script',
                desc: 'Practice saying "I need time to process this" and "That doesn\'t work for me." Boundaries are self-respect.'
            },
            {
                title: 'Validate Yourself First',
                desc: 'Before seeking external reassurance, ask: "What would I tell a friend in this situation?" Internalize the wise voice.'
            }
        ]
    }
};

function openPanel(type) {
    const data = panelData[type];
    
    let html = `
        <h2 class="panel-title">${data.title}</h2>
        
        <div class="panel-section">
            <h3>Why This Problem Happens</h3>
            <ul>
                ${data.why.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        
        <div class="panel-section">
            <h3>Practical Reset Actions</h3>
            ${data.actions.map(action => `
                <div class="action-card">
                    <h4>${action.title}</h4>
                    <p>${action.desc}</p>
                </div>
            `).join('')}
        </div>
    `;
    
    panelContent.innerHTML = html;
    panelOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePanelFunc() {
    panelOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Smooth Scroll to Contact
function scrollToContact() {
    document.getElementById('contact-section').scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
    });
}

// Event Listeners for Problems
document.querySelectorAll('[data-panel]').forEach(item => {
    item.addEventListener('click', () => {
        const panelType = item.getAttribute('data-panel');
        if (panelType) {
            openPanel(panelType);
        }
    });
});

// Contact Link
const contactLink = document.getElementById('contact-link');
if (contactLink) {
    contactLink.addEventListener('click', scrollToContact);
}

closePanel.addEventListener('click', closePanelFunc);

panelOverlay.addEventListener('click', (e) => {
    if (e.target === panelOverlay) {
        closePanelFunc();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePanelFunc();
        closeGraphFunc();
    }
});

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking menu item
document.querySelectorAll('.nav-menu li').forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Graph System
const graphOverlay = document.getElementById('graph-overlay');
const graphContent = document.getElementById('graph-content');
const closeGraph = document.getElementById('close-graph');

const graphData = {
    phone: {
        title: 'Phone Usage Statistics',
        labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
        data: [3.2, 3.8, 4.1, 4.5, 5.1, 5.8],
        description: 'Average daily screen time (hours) increasing year over year'
    },
    health: {
        title: 'Health Impact Data',
        labels: ['Sleep', 'Exercise', 'Mental Health', 'Nutrition', 'Stress'],
        data: [45, 32, 28, 38, 62],
        description: 'Percentage of people reporting negative impact on health areas'
    },
    career: {
        title: 'Career Satisfaction Trends',
        labels: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied'],
        data: [12, 28, 35, 18, 7],
        description: 'Career satisfaction distribution among professionals (2024)'
    },
    emotional: {
        title: 'Emotional Well-being Metrics',
        labels: ['Anxiety', 'Depression', 'Loneliness', 'Stress', 'Burnout'],
        data: [58, 42, 51, 67, 48],
        description: 'Percentage reporting these emotional challenges (2024)'
    }
};

function createGraph(type) {
    const data = graphData[type];
    
    let html = `
        <h2 class="panel-title">${data.title}</h2>
        <p style="color: #b0c0e0; margin-bottom: 3rem; font-size: 1.1rem;">${data.description}</p>
        <canvas id="stat-chart" width="800" height="400"></canvas>
    `;
    
    graphContent.innerHTML = html;
    graphOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Draw simple bar chart
    setTimeout(() => {
        const canvas = document.getElementById('stat-chart');
        const ctx = canvas.getContext('2d');
        const maxValue = Math.max(...data.data);
        const barWidth = canvas.width / data.labels.length - 40;
        const chartHeight = canvas.height - 100;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        data.data.forEach((value, index) => {
            const barHeight = (value / maxValue) * chartHeight;
            const x = index * (barWidth + 40) + 30;
            const y = canvas.height - barHeight - 60;

            // Bar gradient
            const gradient = ctx.createLinearGradient(0, y, 0, canvas.height - 60);
            gradient.addColorStop(0, 'rgba(77, 159, 255, 0.8)');
            gradient.addColorStop(1, 'rgba(0, 212, 255, 0.4)');

            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, barWidth, barHeight);

            // Bar border glow
            ctx.strokeStyle = 'rgba(77, 159, 255, 0.6)';
            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, barWidth, barHeight);

            // Labels
            ctx.fillStyle = '#b0c0e0';
            ctx.font = '14px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(data.labels[index], x + barWidth / 2, canvas.height - 35);

            // Values
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 16px Orbitron';
            ctx.fillText(value, x + barWidth / 2, y - 10);
        });
    }, 100);
}

function closeGraphFunc() {
    graphOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Graph click listeners
const graphPhone = document.getElementById('graph-phone');
const graphHealth = document.getElementById('graph-health');
const graphCareer = document.getElementById('graph-career');
const graphEmotional = document.getElementById('graph-emotional');

if (graphPhone) graphPhone.addEventListener('click', () => createGraph('phone'));
if (graphHealth) graphHealth.addEventListener('click', () => createGraph('health'));
if (graphCareer) graphCareer.addEventListener('click', () => createGraph('career'));
if (graphEmotional) graphEmotional.addEventListener('click', () => createGraph('emotional'));

closeGraph.addEventListener('click', closeGraphFunc);
graphOverlay.addEventListener('click', (e) => {
    if (e.target === graphOverlay) closeGraphFunc();
});

// Search Functionality
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

const searchableContent = [
    { title: 'Phone Addiction', category: 'phone', text: 'Variable reward schedules dopamine notifications FOMO infinite scroll' },
    { title: 'Physical & Mental Imbalance', category: 'health', text: 'Sedentary stress cortisol sleep nutrition exercise movement' },
    { title: 'Career Direction Confusion', category: 'career', text: 'Decision paralysis comparison job fulfillment energy skills' },
    { title: 'Emotional Over-Attachment', category: 'emotional', text: 'Attachment style boundaries validation self-worth abandonment' }
];

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    if (query.length < 2) {
        searchResults.classList.remove('active');
        return;
    }

    const results = searchableContent.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.text.toLowerCase().includes(query)
    );

    if (results.length > 0) {
        searchResults.innerHTML = results.map(item => `
            <div class="search-result-item" data-panel="${item.category}">
                <h4>${item.title}</h4>
                <p>Click to explore this problem area</p>
            </div>
        `).join('');
        searchResults.classList.add('active');

        // Add click listeners to results
        document.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                openPanel(item.getAttribute('data-panel'));
                searchResults.classList.remove('active');
                searchInput.value = '';
            });
        });
    } else {
        searchResults.innerHTML = '<div class="search-result-item"><p>No results found</p></div>';
        searchResults.classList.add('active');
    }
});

// Close search results when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        searchResults.classList.remove('active');
    }
});
