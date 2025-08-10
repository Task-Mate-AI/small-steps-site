/*
 * Interactivity for the Small Steps website
 *
 * This script powers the dynamic elements of the site, including the rotating
 * highlight card, modal windows, interactive modules like the decision helper,
 * ELI5 explanations, random acts generator, donation impact tracker, and
 * more. Functions are bound to buttons via inline event handlers defined in
 * the markup.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initHighlightCard();
    initLifeHack();
    initSkillShortcuts();
    initMicroLearning();
    newKindnessIdea();
    displayCurrentYear();
});

/* Navbar toggle for mobile */
function initNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // animate hamburger bars
        hamburger.classList.toggle('open');
    });
    // optional: close nav when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
}

/* Highlight card rotation */
const highlights = [
    {
        type: 'Life Hack',
        content: 'Use a binder clip to organise cables on your desk.'
    },
    {
        type: 'Explain Like I’m Five',
        content: 'Blockchain is like a notebook that everyone can see and write in, but no one can erase anything from.'
    },
    {
        type: 'Kindness Idea',
        content: 'Leave a positive note for someone to find on their car windshield.'
    },
    {
        type: 'Life Hack',
        content: 'Set a 10‑minute timer to tackle a chore—it’s easier to start small and build momentum.'
    },
    {
        type: 'Explain Like I’m Five',
        content: 'Photosynthesis is like plants making their own food using sunlight, just like you use energy from food to run and play.'
    },
    {
        type: 'Kindness Idea',
        content: 'Smile and say hello to a neighbour you don’t know well.'
    }
];
let highlightIndex = 0;
let highlightInterval;

function initHighlightCard() {
    const card = document.getElementById('highlight-card');
    if (!card) return;
    // Only display highlight card on desktop; hide on mobile via CSS
    card.style.display = 'block';
    displayHighlight();
    highlightInterval = setInterval(() => {
        highlightIndex = (highlightIndex + 1) % highlights.length;
        displayHighlight();
    }, 8000);
}

function displayHighlight() {
    const card = document.getElementById('highlight-card');
    if (!card) return;
    const item = highlights[highlightIndex];
    card.innerHTML = `
        <h4>${item.type}</h4>
        <p>${item.content}</p>
    `;
}

/* Modals open/close */
function openModule(name) {
    const modal = document.getElementById(`${name}-modal`);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

/* Life Hacks Module */
const lifeHacks = [
    'Keep a “donation box” near your closet and drop unwanted clothes in as you come across them.',
    'Freeze leftover herbs in olive oil using an ice cube tray—instant flavor boosters.',
    'Use a rubber band around a paint can to wipe off excess paint from your brush without making a mess.',
    'Turn the water off while brushing your teeth to save both water and money.',
    'Lay clothes flat in stacks rather than piles in your drawer to see everything at a glance.'
];

function initLifeHack() {
    const tipEl = document.getElementById('life-hack-tip');
    if (tipEl) showLifeHack();
}

function showLifeHack() {
    const tipEl = document.getElementById('life-hack-tip');
    if (!tipEl) return;
    const randomIndex = Math.floor(Math.random() * lifeHacks.length);
    tipEl.textContent = lifeHacks[randomIndex];
}

/* Skill Shortcuts Module */
const skillData = {
    'Languages': [
        'Start with 5‑10 words daily and build simple sentences.',
        'Listen to songs or watch short clips in the target language.',
        'Practice speaking aloud even if it feels silly—repetition builds confidence.'
    ],
    'Cooking': [
        'Master a few basic knife skills to save time and prevent injury.',
        'Learn the “holy trinity” of most cuisines: onions, carrots and celery.',
        'Taste as you cook—adjusting seasoning early keeps dishes balanced.'
    ],
    'Coding': [
        'Break big problems into small tasks and tackle them one by one.',
        'Practice reading other people’s code to see different approaches.',
        'Use online sandboxes to test ideas quickly without setup.'
    ],
    'Public Speaking': [
        'Practice in front of a mirror to become comfortable with gestures.',
        'Outline key points instead of memorising a script to stay natural.',
        'Remember to pause—silence helps emphasise important points.'
    ]
};

function initSkillShortcuts() {
    const accordion = document.getElementById('skills-accordion');
    if (!accordion) return;
    accordion.innerHTML = '';
    Object.keys(skillData).forEach((skill, idx) => {
        const item = document.createElement('div');
        item.classList.add('accordion-item');
        const button = document.createElement('button');
        button.type = 'button';
        button.innerHTML = `<span>${skill}</span><i class="fa-solid fa-chevron-down"></i>`;
        const content = document.createElement('div');
        content.classList.add('accordion-content');
        const list = document.createElement('ul');
        skillData[skill].forEach(step => {
            const li = document.createElement('li');
            li.textContent = step;
            list.appendChild(li);
        });
        content.appendChild(list);
        button.addEventListener('click', () => {
            const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';
            closeAllAccordionItems(accordion);
            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + 'px';
                button.querySelector('i').style.transform = 'rotate(180deg)';
            }
        });
        item.appendChild(button);
        item.appendChild(content);
        accordion.appendChild(item);
    });
}

function closeAllAccordionItems(container) {
    container.querySelectorAll('.accordion-content').forEach(c => {
        c.style.maxHeight = null;
    });
    container.querySelectorAll('.accordion-item button i').forEach(icon => {
        icon.style.transform = '';
    });
}

/* Decision Helper */
function processDecision(event) {
    event.preventDefault();
    const optionA = document.getElementById('optionA').value.trim();
    const optionB = document.getElementById('optionB').value.trim();
    const costWeight = parseInt(document.getElementById('importance-cost').value);
    const timeWeight = parseInt(document.getElementById('importance-time').value);
    const enjoyWeight = parseInt(document.getElementById('importance-enjoyment').value);
    if (!optionA || !optionB) return false;
    // Generate simple scores using random factors multiplied by weights
    const scoreA = (Math.random() * costWeight) + (Math.random() * timeWeight) + (Math.random() * enjoyWeight);
    const scoreB = (Math.random() * costWeight) + (Math.random() * timeWeight) + (Math.random() * enjoyWeight);
    let resultText;
    if (scoreA > scoreB) {
        resultText = `Based on your priorities, "${optionA}" might be the better choice for you right now.`;
    } else if (scoreB > scoreA) {
        resultText = `Based on your priorities, "${optionB}" might be the better choice for you right now.`;
    } else {
        resultText = `Both options seem equally matched. Consider gathering more information or trusting your intuition.`;
    }
    const resultEl = document.getElementById('decision-result');
    resultEl.textContent = resultText;
    return false;
}

/* ELI5 Module */
const eli5Data = {
    'blockchain': 'A blockchain is like a notebook that everyone shares. Once you write something in it, nobody can change it, and everyone can see it, so people can trust what’s written there.',
    'quantum mechanics': 'Quantum mechanics is the set of rules that tiny things like atoms follow. They don’t always behave like balls; sometimes they act like waves, and that makes weird but cool stuff happen.',
    'photosynthesis': 'Photosynthesis is how plants make their own food. They take sunlight, water, and air and turn them into sugar for energy and oxygen for us to breathe.',
    'ai': 'Artificial Intelligence is like teaching a computer to learn and make decisions by itself, like a very smart helper.',
    'inflation': 'Inflation is when prices of things go up over time, so your money buys a little less than before, kind of like candy getting more expensive each year.',
    'democracy': 'Democracy is a way of running a country where people get to vote on who makes the rules and how things are done, so everyone has a voice.',
    'internet': 'The internet is a huge network that connects lots of computers around the world so they can share information and talk to each other.',
    'gravity': 'Gravity is the invisible force that pulls things toward each other. It’s why we stay on the ground and why the Earth goes around the Sun.',
    'python programming': 'Python is a way to tell a computer what to do using words that are easy to read, like instructions in a recipe.'
};

function explainLikeImFive() {
    const topicInput = document.getElementById('eli5-topic');
    const resultEl = document.getElementById('eli5-result');
    const topic = topicInput.value.trim().toLowerCase();
    if (!topic) return;
    if (eli5Data[topic]) {
        resultEl.textContent = eli5Data[topic];
    } else {
        resultEl.textContent = 'We don’t have a simple explanation for that yet, but we’re learning more every day!';
    }
}

/* Expert Q&A Hub */
function sendQuestion(event) {
    event.preventDefault();
    const question = document.getElementById('qa-question').value.trim();
    const responseEl = document.getElementById('qa-response');
    if (!question) return false;
    responseEl.textContent = 'Thanks for your question! Our experts will reply soon with a helpful answer.';
    document.getElementById('qa-question').value = '';
    return false;
}

/* Micro-Learning Portal */
const microLessons = [
    'Challenge: Spend five minutes today learning a few words in a new language.',
    'Fact: Honey never spoils—you could eat 3,000‑year‑old honey and it would be safe!',
    'Tip: Write down three things you’re grateful for. It boosts happiness and focus.',
    'Micro‑task: Read two pages of a book that interests you.',
    'Fact: A group of flamingos is called a “flamboyance.”',
    'Challenge: Try a new stretch or yoga pose you’ve never done before.',
    'Tip: Drink a glass of water first thing in the morning to wake up your body.'
];
let microIndex = 0;

function initMicroLearning() {
    const date = new Date();
    // Use day of year to pick a lesson consistently for that day
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    microIndex = dayOfYear % microLessons.length;
    displayMicroLesson();
}

function displayMicroLesson() {
    const microEl = document.getElementById('micro-learning');
    if (!microEl) return;
    microEl.textContent = microLessons[microIndex];
}

function nextMicroLesson() {
    microIndex = (microIndex + 1) % microLessons.length;
    displayMicroLesson();
}

/* Volunteer Matcher */
const volunteerOpportunities = [
    { city: 'Sofia', description: 'Help at the community soup kitchen on Saturday mornings.' },
    { city: 'Plovdiv', description: 'Join a neighbourhood park clean‑up crew this weekend.' },
    { city: 'Varna', description: 'Assist with beach litter pick‑ups to protect marine life.' },
    { city: 'Sofia', description: 'Mentor a child in reading once a week at the local library.' },
    { city: 'Burgas', description: 'Volunteer at the animal shelter walking dogs and socialising cats.' },
    { city: 'Ruse', description: 'Help pack and distribute food parcels for families in need.' }
];

function findVolunteer() {
    const location = document.getElementById('volunteer-location').value.trim().toLowerCase();
    const resultsEl = document.getElementById('volunteer-results');
    resultsEl.innerHTML = '';
    if (!location) return;
    const matches = volunteerOpportunities.filter(op => op.city.toLowerCase().includes(location));
    if (matches.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No opportunities found in your area yet. Try another city or check back soon!';
        resultsEl.appendChild(li);
    } else {
        matches.forEach(op => {
            const li = document.createElement('li');
            li.textContent = `${op.city}: ${op.description}`;
            resultsEl.appendChild(li);
        });
    }
}

/* Random Acts of Kindness */
const kindnessIdeas = [
    'Pay for the coffee of the person behind you in line.',
    'Write a thank you note to someone who brightened your day.',
    'Offer to help a neighbour with groceries or errands.',
    'Leave an uplifting note in a library book for the next reader.',
    'Share homemade treats with co‑workers or friends.',
    'Call a family member just to tell them you appreciate them.',
    'Donate gently used books to a local school or shelter.'
];

function newKindnessIdea() {
    const ideaEl = document.getElementById('kindness-idea');
    if (!ideaEl) return;
    const index = Math.floor(Math.random() * kindnessIdeas.length);
    ideaEl.textContent = kindnessIdeas[index];
}

/* Donation Impact Tracker */
function calculateImpact() {
    const amountInput = document.getElementById('donation-amount');
    const resultEl = document.getElementById('impact-result');
    const amount = parseFloat(amountInput.value);
    if (isNaN(amount) || amount <= 0) {
        resultEl.textContent = 'Please enter a valid donation amount.';
        return;
    }
    // Example conversion: 1€ = 3 meals, 1€ = 0.1 tree planted
    const meals = Math.floor(amount * 3);
    const trees = (amount * 0.1).toFixed(1);
    resultEl.textContent = `Your donation of €${amount.toFixed(2)} can provide approximately ${meals} meals and plant ${trees} trees. Thank you for your generosity!`;
}

/* Footer year */
function displayCurrentYear() {
    const yearEl = document.getElementById('current-year');
    const now = new Date();
    if (yearEl) yearEl.textContent = now.getFullYear();
}