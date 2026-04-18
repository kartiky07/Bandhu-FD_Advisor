import './style.css';
import { getChatResponse } from './src/utils/ai.js';
import { startListening, stopListening, speak, stopSpeaking, isVoiceSupported } from './src/utils/voice.js';
import { renderCalculator } from './src/components/Calculator.js';
import { renderBookingFlow } from './src/components/BookingFlow.js';
import { renderComparator } from './src/components/Comparator.js';
import { BANK_RATES } from './src/data/bankRates.js';

// DOM Elements
const chatContainer = document.getElementById('chat-container');
const chatInput = document.getElementById('chat-input');
const voiceBtn = document.getElementById('voice-btn');
const sendBtn = document.getElementById('send-btn');
const langSelect = document.getElementById('lang-select');
const calcModal = document.getElementById('calculator-modal');

// State
let isListening = false;

const WELCOME_MESSAGES = {
  hinglish: "Namaste! 🙏 Main aapka 'Bandhu' hoon. FD (Fixed Deposit) ke baare mein kuch bhi puchiye, bilkul saral bhasha mein.",
  hindi: "नमस्ते! 🙏 मैं आपका 'Bandhu' हूँ। FD (फिक्स्ड डिपॉजिट) के बारे में कुछ भी पूछिए, बिल्कुल सरल भाषा में।",
  bhojpuri: "प्रणाम! 🙏 हम रउआ 'Bandhu' हईं। FD के बारे में कुछ भी पूछीं, एकदम आसान भाषा में।",
  telugu: "నమస్కారం! 🙏 నేను మీ 'Bandhu'. FD (ఫిక్స్‌డ్ డిపాజిట్) గురించి ఏదైనా అడగండి, చాలా సులభంగా వివరిస్తాను。"
};

const ACTION_BUTTON_TEXTS = {
  hinglish: ["FD kya hai? 💰", "Calculator check karein 📊", "Compare Banks 🏦"],
  hindi: ["FD क्या है? 💰", "कैलकुलेटर चेक करें 📊", "बैंकों की तुलना 🏦"],
  bhojpuri: ["FD का होला? 💰", "कैलकुलेटर देखीं 📊", "बैंक के तुलना करीं 🏦"],
  telugu: ["FD అంటే ఏమిటి? 💰", "లెక్కలు చూడండి (Calculator) 📊", "బ్యాంకుల పోలిక 🏦"]
};

const UI_STRINGS = {
  hinglish: {
    placeholder: "Yahan likhiye...",
    tagline: "Your Local FD Expert",
    thinking: "Bandhu soch raha hai...",
    calcPrompt: "Zaroor! Ye raha hamara simple Calculator. Aap slider se check kar sakte hain ki kitna munaafa hoga."
  },
  hindi: {
    placeholder: "यहाँ लिखिए...",
    tagline: "आपका अपना FD एक्सपर्ट",
    thinking: "Bandhu सोच रहा है...",
    calcPrompt: "ज़रूर! यह रहा हमारा सरल कैलकुलेटर। आप स्लाइडर से चेक कर सकते हैं कि कितना मुनाफा होगा।"
  },
  bhojpuri: {
    placeholder: "यहाँ लिखीं...",
    tagline: "रउआ अपना FD एक्सपर्ट",
    thinking: "Bandhu सोचे ला...",
    calcPrompt: "जरूर! ई रहल हमार सरल कैलकुलेटर। रउआ स्लाइडर से देख सकेनी कि केतना मुनाफा होई।"
  },
  telugu: {
    placeholder: "ఇక్కడ వ్రాయండి...",
    tagline: "మీ లోకల్ FD నిపుణుడు",
    thinking: "Bandhu ఆలోచిస్తున్నారు...",
    calcPrompt: "తప్పకుండా! ఇది మా సింపుల్ క్యాలిక్యులేటర్. మీరు ఎంత లాభం పొందుతారో ఇక్కడ స్లైడర్‌తో చెక్ చేసుకోవచ్చు."
  }
};

/**
 * Append message to chat UI
 */
let activelySpeakingBtn = null;

function resetSpeakBtn(btn) {
  if (!btn) return;
  btn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>
  `;
  btn.style.color = 'var(--color-primary)';
}

function appendMessage(role, text) {
  const msgDiv = document.createElement('div');
  msgDiv.className = role === 'user' ? 'user-msg' : 'bot-msg glass';
  
  // Basic messaging styles
  if (role === 'user') {
    msgDiv.style.cssText = `
      padding: 12px 16px;
      background: var(--color-secondary);
      color: white;
      border-radius: var(--radius-md) 0 var(--radius-md) var(--radius-md);
      align-self: flex-end;
      max-width: 80%;
      box-shadow: var(--shadow-sm);
    `;
  } else {
    msgDiv.style.cssText = `
      padding: 16px;
      border-radius: 0 var(--radius-md) var(--radius-md) var(--radius-md);
      align-self: flex-start;
      max-width: 85%;
    `;
  }

  // Clean text from markdown bolding (**)
  const cleanText = text.replace(/\*\*/g, '');

  if (role === 'bot') {
    msgDiv.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
        <p style="font-weight: 600; font-family: 'Outfit';">Bandhu</p>
        <button class="speak-msg-btn" title="Sunnein" style="background: none; border: none; cursor: pointer; color: var(--color-primary); padding: 4px; display: flex; align-items: center; justify-content: center; border-radius: 50%; transition: background 0.2s;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
        </button>
      </div>
      <p>${cleanText}</p>
    `;
    
    // Attach listener to the new button
    const speakBtn = msgDiv.querySelector('.speak-msg-btn');
    speakBtn.onclick = () => {
      if (activelySpeakingBtn === speakBtn) {
        stopSpeaking();
        resetSpeakBtn(speakBtn);
        activelySpeakingBtn = null;
        return;
      }

      if (activelySpeakingBtn) {
        resetSpeakBtn(activelySpeakingBtn);
      }

      activelySpeakingBtn = speakBtn;
      speakBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="6" y="6" width="12" height="12"></rect>
        </svg>
      `;
      speakBtn.style.color = 'var(--color-secondary)';
      
      speak(text, langSelect.value);
    };
    
    // Add hover effect
    speakBtn.onmouseenter = () => {
      if (activelySpeakingBtn !== speakBtn) speakBtn.style.background = 'rgba(255, 179, 71, 0.1)';
    };
    speakBtn.onmouseleave = () => speakBtn.style.background = 'none';

  } else {
    msgDiv.innerHTML = `<p>${text}</p>`;
  }
    
  chatContainer.appendChild(msgDiv);

  // If bot and has options, append chips
  if (role === 'bot' && text === WELCOME_MESSAGES[langSelect.value]) {
    const chipsDiv = document.createElement('div');
    chipsDiv.style.cssText = "display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px;";
    
    const buttons = ACTION_BUTTON_TEXTS[langSelect.value];
    buttons.forEach((btnText, i) => {
      const chip = document.createElement('button');
      chip.className = 'btn btn-primary';
      chip.style.cssText = "font-size: 0.85rem; padding: 8px 16px; border-radius: 20px;";
      chip.innerText = btnText;
      chip.onclick = () => {
        const lang = langSelect.value;
        if (i === 1) { // Calculator
          handleUserInput("Calculator dikhao");
        } else if (i === 2) { // Comparator
          renderComparator('calculator-modal', lang, (selectedBank) => {
            openBookingFlowModal(selectedBank);
          });
        } else {
          handleUserInput(btnText);
        }
      };
      chipsDiv.appendChild(chip);
    });
    chatContainer.appendChild(chipsDiv);
  }

  chatContainer.scrollTop = chatContainer.scrollHeight;

  // Automatic speech removed - now handled via the manual 'Speaker' button on the message
}

/**
 * Update UI elements based on selected language
 */
function updateUIForLanguage() {
  const lang = langSelect.value;
  
  // Update Chat
  chatContainer.innerHTML = '';
  appendMessage('bot', WELCOME_MESSAGES[lang]);

  // Update Placeholder & Tagline
  document.getElementById('chat-input').placeholder = UI_STRINGS[lang].placeholder;
  document.getElementById('header-tagline').innerText = UI_STRINGS[lang].tagline;

  // Refresh any open modals
  if (calcModal.style.display === 'block') {
    renderCalculator('calculator-modal', lang);
  }
}

/**
 * Handle user input
 */
async function handleUserInput(text) {
  if (!text.trim()) return;

  chatInput.value = '';
  appendMessage('user', text);

  // Simple local routing for specific keywords
  const lowerText = text.toLowerCase();
  const lang = langSelect.value;
  
  if (lowerText.includes('calculator') || lowerText.includes('hisab') || lowerText.includes('calcu')) {
    appendMessage('bot', UI_STRINGS[lang].calcPrompt);
    setTimeout(() => {
      calcModal.style.display = 'block';
      renderCalculator('calculator-modal', lang);
    }, 1000);
    return;
  }
  
  // Check for specific bank selections in user input
  let detectedBank = null;
  const bankKeywords = [
    { keys: ['sbi', 'state bank'], name: 'State Bank of India (SBI)' },
    { keys: ['pnb', 'punjab'], name: 'Punjab National Bank (PNB)' },
    { keys: ['hdfc'], name: 'HDFC Bank' },
    { keys: ['icici'], name: 'ICICI Bank' },
    { keys: ['axis'], name: 'Axis Bank' },
    { keys: ['bob', 'baroda'], name: 'Bank of Baroda (BoB)' },
    { keys: ['canara'], name: 'Canara Bank' },
    { keys: ['yes bank', 'yes'], name: 'YES Bank' },
    { keys: ['utkarsh'], name: 'Utkarsh Small Finance Bank' },
    { keys: ['equitas'], name: 'Equitas Small Finance Bank' },
    { keys: ['au small', 'au bank'], name: 'AU Small Finance Bank' }
  ];

  for (const b of bankKeywords) {
    if (b.keys.some(k => lowerText.includes(k))) {
      detectedBank = b.name;
      break;
    }
  }

  const bookingKeywords = ['book', 'apply', 'khata', 'application', 'kholna', 'shuru', 'start', 'choose', 'select', 'chahiye', 'karna hai', 'mera kar do', 'ismein', 'yes'];
  
  // Only trigger if there's an explicit booking intent (don't trigger just because a bank was mentioned)
  if (bookingKeywords.some(k => lowerText.includes(k))) {
    appendMessage('bot', lang === 'hinglish' ? "Zaroor! Main aapka booking process shuru kar raha hoon." : "ज़रूर! मैं आपकी बुकिंग प्रक्रिया शुरू कर रहा हूँ।");
    setTimeout(() => {
      openBookingFlowModal(detectedBank);
    }, 1000);
    return;
  }

  // Show typing indicator
  const typingDiv = document.createElement('div');
  typingDiv.className = 'bot-msg glass';
  typingDiv.style.padding = '8px 16px';
  typingDiv.innerHTML = `<i>${UI_STRINGS[lang].thinking}</i>`;
  chatContainer.appendChild(typingDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;

  // AI Response
  const response = await getChatResponse(text, langSelect.value);
  
  // Remove typing indicator and show response
  chatContainer.removeChild(typingDiv);
  appendMessage('bot', response);
}

// Event Listeners
sendBtn.addEventListener('click', () => {
  handleUserInput(chatInput.value);
});

chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleUserInput(chatInput.value);
});

voiceBtn.addEventListener('click', () => {
  if (!isVoiceSupported()) {
    alert("Maaf kijiye, aapka browser voice functionality support nahi karta.");
    return;
  }

  if (isListening) {
    stopListening();
    isListening = false;
    voiceBtn.classList.remove('listening');
    return;
  }
  
  isListening = true;
  voiceBtn.classList.add('listening');
  
  startListening(
    (text) => {
      handleUserInput(text);
    },
    (err) => {
      alert(err);
    },
    () => {
      isListening = false;
      voiceBtn.classList.remove('listening');
    },
    langSelect.value
  );
});

// Legacy Quick Actions removed - now handled via chips in appendMessage

/**
 * Centralized Booking Flow Trigger
 */
function openBookingFlowModal(preSelectedBank = null) {
  // Ensure any existing booking modal is removed
  const existing = document.getElementById('booking-modal');
  if (existing) existing.remove();

  const bookingModal = document.createElement('div');
  bookingModal.id = 'booking-modal';
  bookingModal.className = 'glass';
  bookingModal.style.cssText = `
    position: fixed; 
    inset: 0; 
    z-index: 1100; 
    display: flex; 
    align-items: center; 
    justify-content: center; 
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(4px);
  `;
  document.body.appendChild(bookingModal);
  renderBookingFlow('booking-modal', langSelect.value, preSelectedBank);
}

// Language Change Listener
langSelect.addEventListener('change', () => {
  updateUIForLanguage();
});

// Initialize Language UI
updateUIForLanguage();

console.log("Bandhu Initialized 🚀");
