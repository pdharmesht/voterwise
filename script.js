// App State
let globalData = {};
let currentLang = 'en';

let currentStep = 1;
let totalSteps = 6;

const i18nTranslations = {
    en: {
        ElectionHelp: "Your smart assistant for the 2026 Assembly Elections.",
        PollDates: "📅 Polling Schedule",
        PickState: "Select your state:",
        Personalize: "⚙️ Personalize Your Journey",
        Roadmap: "📍 Voter Roadmap",
        Quiz: "✅ Readiness Calculator",
        ReadyScore: "Ready Score",
        CheckMyths: "🛡️ Fake News Shield",
        Planner: "🗓️ Polling Day Logistics Planner",
        EVMTitle: "🗳️ Mock EVM & VVPAT Simulator",
        ChatbotHello: "Hello! I'm VoterWise AI. Ask me about EVMs, VVPAT, polling dates, or voter registration!"
    },
    hi: {
        ElectionHelp: "2026 विधानसभा चुनावों के लिए आपका स्मार्ट सहायक।",
        PollDates: "📅 मतदान कार्यक्रम",
        PickState: "अपना राज्य चुनें:",
        Personalize: "⚙️ अपनी यात्रा को वैयक्तिकृत करें",
        Roadmap: "📍 मतदाता रोडमैप",
        Quiz: "✅ तैयारी कैलकुलेटर",
        ReadyScore: "तैयारी स्कोर",
        CheckMyths: "🛡️ फेक न्यूज़ शील्ड",
        Planner: "🗓️ मतदान दिवस रसद योजनाकार",
        EVMTitle: "🗳️ मॉक EVM और VVPAT सिम्युलेटर",
        ChatbotHello: "नमस्ते! मैं VoterWise AI हूँ। मुझसे EVM, VVPAT, मतदान की तारीखों या मतदाता पंजीकरण के बारे में पूछें!"
    },
    mr: {
        ElectionHelp: "2026 विधानसभा निवडणुकीसाठी तुमचा स्मार्ट सहाय्यक.",
        PollDates: "📅 मतदान वेळापत्रक",
        PickState: "तुमचे राज्य निवडा:",
        Personalize: "⚙️ तुमचा प्रवास वैयक्तिकृत करा",
        Roadmap: "📍 मतदार रोडमॅप",
        Quiz: "✅ तयारी कॅल्क्युलेटर",
        ReadyScore: "तयारी स्कोअर",
        CheckMyths: "🛡️ फेक न्यूज शील्ड",
        Planner: "🗓️ मतदान दिवस नियोजन",
        EVMTitle: "🗳️ मॉक EVM आणि VVPAT सिम्युलेटर",
        ChatbotHello: "नमस्कार! मी VoterWise AI आहे. मला EVM, VVPAT, मतदानाच्या तारखा किंवा मतदार नोंदणीबद्दल विचारा!"
    },
    gu: {
        ElectionHelp: "2026 વિધાનસભા ચૂંટણી માટે તમારો સ્માર્ટ સહાયક.",
        PollDates: "📅 મતદાન કાર્યક્રમ",
        PickState: "તમારું રાજ્ય પસંદ કરો:",
        Personalize: "⚙️ તમારી યાત્રાને વ્યક્તિગત કરો",
        Roadmap: "📍 મતદાતા રોડમેપ",
        Quiz: "✅ તૈયારી કેલ્ક્યુલેટર",
        ReadyScore: "તૈયારી સ્કોર",
        CheckMyths: "🛡️ ફેક ન્યૂઝ શીલ્ડ",
        Planner: "🗓️ મતદાન દિવસ લોજિસ્ટિક્સ પ્લાનર",
        EVMTitle: "🗳️ મોક EVM અને VVPAT સિમ્યુલેટર",
        ChatbotHello: "નમસ્તે! હું VoterWise AI છું. મને EVM, VVPAT, મતદાનની તારીખો અથવા મતદાતા નોંધણી વિશે પૂછો!"
    }
};

let quizIndex = 0;
let score = 0;
const quizQuestions = [
    "Do you have a valid <span class='jargon' data-term='EPIC'>EPIC</span> (Voter ID)?",
    "Have you checked your name on the electoral roll?",
    "Do you know where your polling booth is located?",
    "Have you checked candidate details on the KYC App?",
    "Are you aware of the <span class='jargon' data-term='MCC'>MCC</span> guidelines?"
];

const simpleTextMap = {
    "ContrastMode": "Bright Mode",
    "SimpleLang": "Normal English", // Toggle text back
    "ElectionHelp": "Your easy guide to voting in 2026.",
    "PollDates": "📅 Voting Dates",
    "PickState": "Pick where you live:",
    "Steps": "📍 How to Vote",
    "Quiz": "✅ Are you ready?",
    "ReadyScore": "Score",
    "CheckMyths": "🛡️ Fact Check"
};

const originalTextMap = {};

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
    fetchData();
    setupListeners();
});

async function fetchData() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) throw new Error("Could not fetch data.json");
        globalData = await response.json();
        
        populateTimeline();
        populateFakeNews();
        updateRoadmapContent();
        setupJargonTooltips();

    } catch (error) {
        console.error("Error loading data:", error);
        document.getElementById('state-select').innerHTML = '<option>Error loading states</option>';
    }
}

function setupListeners() {
    // Accessibility: Contrast
    document.getElementById('contrast-toggle').addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    // Language Selector (Google Translate)
    const langSelect = document.getElementById('language-select');
    
    // Set initial value based on cookie
    const match = document.cookie.match(/googtrans=\/en\/([a-z]{2})/);
    if (match && match[1]) {
        langSelect.value = match[1];
    } else {
        langSelect.value = 'en';
    }

    langSelect.addEventListener('change', (e) => {
        const lang = e.target.value;
        if (lang === 'en') {
            document.cookie = "googtrans=/en/en; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            document.cookie = "googtrans=/en/en; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + location.hostname;
        } else {
            document.cookie = `googtrans=/en/${lang}; path=/`;
        }
        window.location.reload();
    });

    // Accessibility: Simple Language
    let isSimple = false;
    document.getElementById('lang-toggle').addEventListener('click', (e) => {
        isSimple = !isSimple;
        const elements = document.querySelectorAll('[data-simple]');
        elements.forEach(el => {
            const key = el.getAttribute('data-simple');
            if (isSimple) {
                if (!originalTextMap[key]) originalTextMap[key] = el.innerHTML;
                if (simpleTextMap[key]) el.innerHTML = simpleTextMap[key];
            } else {
                if (originalTextMap[key]) el.innerHTML = originalTextMap[key];
            }
        });
        
        // Update Button text itself
        const btnText = e.currentTarget.querySelector('span:nth-child(2)');
        btnText.innerText = isSimple ? simpleTextMap["SimpleLang"] : "Simple English";
        setupJargonTooltips(); // Re-bind tooltips since we modified innerHTML
    });

    // Timeline Select
    document.getElementById('state-select').addEventListener('change', (e) => {
        const selectedState = e.target.value;
        const data = globalData.elections.find(el => el.state === selectedState);
        if(data) {
            const display = document.getElementById('timeline-display');
            display.classList.remove('hidden');
            let html = '';
            
            // Loop phases
            if (data.phases) {
                data.phases.forEach(phase => {
                    html += `
                        <div class="date-card">
                            <span class="label">${phase.name}</span>
                            <strong>${phase.date}</strong>
                        </div>
                    `;
                });
            }
            
            // Milestones
            if (data.milestones && data.milestones.length > 0) {
                html += `<div class="milestone-list"><h4>Key Milestones</h4><ul>`;
                data.milestones.forEach(m => html += `<li>${m}</li>`);
                html += `</ul></div>`;
            }
            
            display.innerHTML = html;
        }
    });

    // Roadmap logic
    document.getElementById('next-step').addEventListener('click', () => {
        if(currentStep < totalSteps) {
            currentStep++;
            updateRoadmapUI();
        }
    });
    document.getElementById('prev-step').addEventListener('click', () => {
        if(currentStep > 1) {
            currentStep--;
            updateRoadmapUI();
        }
    });

    // Fake News Dropdown
    document.getElementById('myth-select').addEventListener('change', (e) => {
        const id = parseInt(e.target.value);
        const mythData = globalData.myths.find(m => m.id === id);
        if(mythData) {
            const el = document.getElementById('reality-box');
            el.classList.remove('hidden');
            document.getElementById('reality-text').innerText = mythData.reality;
        }
    });

    // Journey Generator
    document.getElementById('voter-type-select').addEventListener('change', (e) => {
        const type = e.target.value;
        currentStep = 1; // reset step
        // We simulate personalization by dropping step 1 (registration) if experienced
        if (type === 'experienced') {
            document.querySelector('.step-nodes .node[data-index="1"]').classList.add('hidden');
            // Assuming we just skip they first step visually for now or jump to step 2 logically
            currentStep = 2; 
        } else {
            document.querySelector('.step-nodes .node[data-index="1"]').classList.remove('hidden');
        }
        updateRoadmapUI();
    });

    // Planner Generator
    document.getElementById('btn-generate-plan').addEventListener('click', () => {
        const time = document.getElementById('plan-time').value;
        const transport = document.getElementById('plan-transport').value;
        const outputBtn = document.getElementById('plan-output');
        
        if (!time || !transport) {
            alert("Please select both time and transport.");
            return;
        }

        outputBtn.classList.remove('hidden');
        outputBtn.innerHTML = `
            <div class="plan-summary">
                🎉 Awesome! You are going by <strong>${transport}</strong> during the <strong>${time}</strong>.
            </div>
            <button class="btn btn-calendar" onclick="downloadICS()">
                📅 Add to Calendar
            </button>
        `;
    });

    // Chatbot functionality
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotBody = document.getElementById('chatbot-body');
    const chatbotIcon = document.getElementById('chatbot-icon');
    
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', () => {
            chatbotBody.classList.toggle('hidden');
            chatbotIcon.innerText = chatbotBody.classList.contains('hidden') ? '💬' : '✖';
        });

        const sendChat = document.getElementById('send-chat');
        const chatInput = document.getElementById('chat-input');

        const handleChat = () => {
            const text = chatInput.value.trim();
            if(!text) return;
            addChatMessage(text, 'user');
            chatInput.value = '';
            setTimeout(() => processBotResponse(text), 600);
        };

        sendChat.addEventListener('click', handleChat);
        chatInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') handleChat();
        });
    }
}

// =====================
// FEATURE FUNCTIONS
// =====================

function populateTimeline() {
    const select = document.getElementById('state-select');
    globalData.elections.forEach(election => {
        const option = document.createElement('option');
        option.value = election.state;
        option.textContent = election.state + (election.status === 'completed' ? ' (Completed)' : '');
        select.appendChild(option);
    });
}

function updateRoadmapUI() {
    const prevBtn = document.getElementById('prev-step');
    const nextBtn = document.getElementById('next-step');
    
    prevBtn.disabled = currentStep === 1;
    nextBtn.disabled = currentStep === totalSteps;

    // Update Progress Bar
    const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;
    document.getElementById('roadmap-progress').style.width = progress + "%";

    // Update Nodes
    document.querySelectorAll('.step-nodes .node').forEach(node => {
        const idx = parseInt(node.getAttribute('data-index'));
        if (idx <= currentStep) node.classList.add('active');
        else node.classList.remove('active');
    });

    updateRoadmapContent();
}

function updateRoadmapContent() {
    const contentBox = document.getElementById('step-content');
    if (globalData && globalData.roadmap && globalData.roadmap[currentStep - 1]) {
        const step = globalData.roadmap[currentStep - 1];
        contentBox.innerHTML = `<h3>${step.title}</h3>${step.content}`;
        setupJargonTooltips();
    }
}

// Readiness Calculator Logic
window.answerQuiz = function(isYes) {
    if (isYes) score += 20;

    quizIndex++;
    if(quizIndex < quizQuestions.length) {
        document.getElementById('question-text').innerHTML = quizQuestions[quizIndex];
        setupJargonTooltips();
    } else {
        document.getElementById('question-text').innerHTML = "<strong>Quiz Complete!</strong> Check your readiness.";
        document.querySelector('.quiz-actions').style.display = 'none';
    }

    // Animate Circle Score
    const circle = document.getElementById('score-circle');
    const text = document.getElementById('score-text');
    circle.style.background = `conic-gradient(var(--color-primary) ${score * 3.6}deg, var(--color-border) 0deg)`;
    text.innerText = score + "%";
}

function populateFakeNews() {
    const select = document.getElementById('myth-select');
    globalData.myths.forEach(myth => {
        const option = document.createElement('option');
        option.value = myth.id;
        option.textContent = myth.query;
        select.appendChild(option);
    });
}

function setupJargonTooltips() {
    const jargons = document.querySelectorAll('.jargon');
    const tooltip = document.getElementById('tooltip-container');

    jargons.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const term = e.target.getAttribute('data-term');
            if(globalData.jargon && globalData.jargon[term]) {
                tooltip.innerText = globalData.jargon[term];
                tooltip.classList.remove('hidden');
                tooltip.classList.add('show');
                
                // Position Tooltip
                const rect = e.target.getBoundingClientRect();
                tooltip.style.left = rect.left + window.scrollX + "px";
                tooltip.style.top = rect.bottom + window.scrollY + 10 + "px";
            }
        });
        
        el.addEventListener('mouseleave', () => {
             tooltip.classList.remove('show');
             setTimeout(() => { 
                if(!tooltip.classList.contains('show')) tooltip.classList.add('hidden'); 
             }, 200);
        });
    });
}

// Planner ICS Generation
window.downloadICS = function() {
    const timeText = document.getElementById('plan-time').value;
    const transportText = document.getElementById('plan-transport').value;
    
    // Create Dummy ICS Content
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:📝 Voting Duty 2026
DESCRIPTION:Remember to bring your EPIC card. You are taking ${transportText} in the ${timeText}.
DTSTART:20260429T080000Z
DTEND:20260429T090000Z
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = "voting_plan_2026.ics";
    link.click();
}

// Mock EVM Simulator
let evmMoving = false;
window.castMockVote = function(candidateId, candidateName) {
    if (evmMoving) return;
    evmMoving = true;

    // Reset lights
    document.querySelectorAll('.evm-light').forEach(el => el.classList.remove('on'));
    
    // Light up selected
    const light = document.getElementById('light-' + candidateId);
    light.classList.add('on');

    // Simulate Beep
    const audioContent = new Audio("data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU"+Array(200).join("A"));
    try { audioContent.play(); } catch(e) { /* ignore if audio blocked */ }

    // Trigger VVPAT
    const slip = document.getElementById('mock-slip');
    const slipText = document.getElementById('slip-candidate');
    
    // Reset animation
    slip.style.animation = 'none';
    slip.offsetHeight; // trigger reflow
    slip.style.animation = null; 

    slipText.innerText = candidateName;
    slip.classList.remove('hidden');

    // Allow next vote after 7.5 seconds
    setTimeout(() => {
        evmMoving = false;
        light.classList.remove('on');
    }, 7500);
}

// Chatbot Logic
function addChatMessage(text, sender) {
    const messages = document.getElementById('chat-messages');
    if (!messages) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.innerHTML = text;
    messages.appendChild(msgDiv);
    messages.scrollTop = messages.scrollHeight;
}

function processBotResponse(userText) {
    const text = userText.toLowerCase();
    let response = "I'm not quite sure. Try asking about EVMs, VVPATs, polling dates, or how to register!";

    if (text.includes('hi') || text.includes('hello')) {
        response = "Hello there! How can I assist you with the 2026 Assembly Elections today?";
    } else if (text.includes('evm')) {
        response = "EVM stands for Electronic Voting Machine. " + (globalData.jargon && globalData.jargon['EVM'] ? globalData.jargon['EVM'] : '');
    } else if (text.includes('vvpat')) {
        response = "VVPAT stands for Voter Verifiable Paper Audit Trail. " + (globalData.jargon && globalData.jargon['VVPAT'] ? globalData.jargon['VVPAT'] : '');
    } else if (text.includes('date') || text.includes('when')) {
        response = "Dates vary by state! Please select your state in the Polling Schedule section above to see the phases.";
    } else if (text.includes('register') || text.includes('eligible')) {
        response = "To register, you must be an Indian citizen and 18+ years old. Fill out Form 6 on the NVSP portal.";
    } else if (text.includes('hack') || text.includes('bluetooth') || text.includes('wifi')) {
        const myth = globalData.myths ? globalData.myths.find(m => m.id === 1) : null;
        response = myth ? "Fact Check: " + myth.reality : "EVMs are standalone machines and cannot be hacked remotely.";
    } else if (text.includes('where') || text.includes('booth')) {
        response = "You can only cast your vote at your designated Polling Station. Use the Voter Helpline App to locate it.";
    } else if (text.includes('nri') || text.includes('online')) {
        const myth = globalData.myths ? globalData.myths.find(m => m.id === 4) : null;
        response = myth ? "Fact Check: " + myth.reality : "Online voting is not permitted. Eligible NRIs must be physically present.";
    } else if (text.includes('nota')) {
        response = "NOTA stands for None Of The Above. It allows you to reject all candidates.";
    } else if (text.includes('mcc') || text.includes('code of conduct')) {
        response = "MCC stands for Model Code of Conduct. " + (globalData.jargon && globalData.jargon['MCC'] ? globalData.jargon['MCC'] : '');
    } else if (text.includes('epic') || text.includes('id') || text.includes('card')) {
        response = "EPIC is your Electors Photo Identity Card (Voter ID). You must bring it to the booth. If lost, you can use Aadhar, Passport, PAN, etc.";
    }

    addChatMessage(response, 'bot');
}