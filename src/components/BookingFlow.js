/**
 * Booking Flow Wizard Component
 */
import { BANK_RATES } from '../data/bankRates.js';

const BOOKING_STRINGS = {
  hinglish: {
    steps: ["STEP 1/4", "STEP 2/4", "STEP 3/4", "STEP 4/4"],
    prev: "Piche",
    next: "Aage Badhein",
    confirm: "Confirm & Book 🚀",
    alertMsg: "Badhai ho! Aapka application submit ho gaya hai. Bank Mitra aapko jald call karenge.",
    stepsData: [
      { 
        title: "Apna Bank Chuniye 🏦", 
      },
      { 
        title: "Pehchan Patra (KYC) 🆔", 
        info: "Duniya ki koi bhi FD khulwana ho, ye 2 cheez zaroori hain:",
        docs: [
          { name: "Aadhaar Card", icon: "🪪", tip: "Ye aapka digital address hai, bank ko aapki sahi pehchan batata hai." },
          { name: "PAN Card", icon: "💳", tip: "Munaafa poora mile aur koi फालतू tax na kate, isliye ye zaroori hai." }
        ],
        explainBtn: "Samjhao",
        question: "Kya aapne ye dono nikaal liye hain?",
        confirmBtn: "Haan, Mere paas hai"
      },
      { 
        title: "Nominee - Waris 👥", 
        info: "Bhagwan na kare par agar aapko kuch ho jaye, toh ye paisa kise milna chahiye?",
        placeholder: "Naam likhiye (e.g. Patni, Beta)"
      },
      { 
        title: "Sab Sahi Hai? ✅", 
        summary: (amt, bank, maturity) => `Aap <strong>₹${amt}</strong> jama kar rahe hain <strong>${bank}</strong> mein. Aapko 1 saal baad <strong>₹${maturity}</strong> milenge.`,
        footer: "\"Book Now\" dabane par bank se call aayega."
      }
    ],
    success: {
      title: "Badhai Ho! 🎉",
      subtitle: "Aapka Bachat ka Safar shuru ho gaya hai.",
      roadmap: [
        { icon: "📝", title: "Form Submit", desc: "Aapki jankari bank Mitra tak pahunch gayi hai." },
        { icon: "📞", title: "Bank Mitra Call", desc: "Agli 24 hours mein bank se call aayega." },
        { icon: "✅", title: "Paisa Safe", desc: "Apka paisa RBI ke niyam anusaar 100% safe hai." }
      ],
      closeBtn: "Done"
    },
    safetyText: "100% Sarkar ki Guarantee ✅"
  },
  hindi: {
    steps: ["स्टेप 1/4", "स्टेप 2/4", "स्टेप 3/4", "स्टेप 4/4"],
    prev: "पीछे",
    next: "आगे बढ़ें",
    confirm: "कन्फर्म और बुक करें 🚀",
    alertMsg: "बधाई हो! आपका एप्लिकेशन सबमिट हो गया है। बैंक मित्र आपको जल्द ही कॉल करेंगे।",
    stepsData: [
      { 
        title: "अपना बैंक चुनें 🏦", 
      },
      { 
        title: "पहचान पत्र (KYC) 🆔", 
        info: "दुनिया की कोई भी FD खुलवानी हो, ये 2 चीज़ें ज़रूरी हैं:",
        docs: [
          { name: "आधार कार्ड", icon: "🪪", tip: "यह आपकी डिजिटल पहचान है, बैंक को आपके बारे में सही जानकारी देता है।" },
          { name: "पैन कार्ड", icon: "💳", tip: "मुनाफा पूरा मिले और फालतू टैक्स न कटे, इसलिए यह ज़रूरी है।" }
        ],
        explainBtn: "समझाइए",
        question: "क्या आपने ये दोनों निकाल लिए हैं?",
        confirmBtn: "हाँ, मेरे पास है"
      },
      { 
        title: "नॉमिनी - वारिस 👥", 
        info: "भगवान न करे पर अगर आपको कुछ हो जाए, तो यह पैसा किसे मिलना चाहिए?",
        placeholder: "नाम लिखिए (जैसे की पत्नी, बेटा)"
      },
      { 
        title: "सब सही है? ✅", 
        summary: (amt, bank, maturity) => `आप <strong>₹${amt}</strong> जमा कर रहे हैं <strong>${bank}</strong> में। आपको 1 साल बाद <strong>₹${maturity}</strong> मिलेंगे।`,
        footer: "\"Book Now\" दबाने पर बैंक से कॉल आएगा।"
      }
    ],
    success: {
      title: "बधाई हो! 🎉",
      subtitle: "आपका बचत का सफर शुरू हो गया है।",
      roadmap: [
        { icon: "📝", title: "फॉर्म सबमिट", desc: "आपकी जानकारी बैंक मित्र तक पहुँच गई है।" },
        { icon: "📞", title: "बैंक मित्र कॉल", desc: "अगले 24 घंटों में बैंक से कॉल आएगा।" },
        { icon: "✅", title: "पैसा सुरक्षित", desc: "आपका पैसा RBI के नियमों के अनुसार 100% सुरक्षित है।" }
      ],
      closeBtn: "हो गया"
    },
    safetyText: "100% सरकार की गारंटी ✅"
  },
  bhojpuri: {
    steps: ["स्टेप 1/4", "स्टेप 2/4", "स्टेप 3/4", "स्टेप 4/4"],
    prev: "पीछे",
    next: "आगे बढ़ीं",
    confirm: "कन्फर्म अउर बुक करीं 🚀",
    alertMsg: "बधाई हो! रउआ एप्लिकेशन सबमिट हो गइल बा। बैंक मित्र रउआ के जल्द ही कॉल करिहें।",
    stepsData: [
      { 
        title: "अपना बैंक चुनीं 🏦", 
      },
      { 
        title: "पहचान पत्र (KYC) 🆔", 
        info: "दुनिया के कवनो FD खुलवावे के होई, त इ 2 कार्ड बहुत ज़रूरी बा:",
        docs: [
          { name: "अधार कार्ड", icon: "🪪", tip: "ई रउआ डिजिटल पहचान ह, बैंक के रउआ बारे में सही जानकारी देला।" },
          { name: "पैन कार्ड", icon: "💳", tip: "मुनाफा पूरा मिली अउर कवनो फालतू टैक्स ना कटी, इहे खातिर जरूरी बा।" }
        ],
        explainBtn: "समझाईं",
        question: "का रउआ इ दूनों कार्ड निकाल लेले बानी?",
        confirmBtn: "हाँ, हमरा लगे बा"
      },
      { 
        title: "नॉमिनी - वारिस 👥", 
        info: "भगवान ना करे बाकिर अगर रउआ कुछु हो जाव, त ई पइसा केकरा के मिले के चाहीं?",
        placeholder: "नाम लिखीं (जैसे की मेहरारू, लइका)"
      },
      { 
        title: "सब ठीक बा? ✅", 
        summary: (amt, bank, maturity) => `रउआ <strong>₹${amt}</strong> जमा कर तानी <strong>${bank}</strong> में। रउआ 1 साल बाद <strong>₹${maturity}</strong> मिली.`,
        footer: "\"Book Now\" दबेला पर बैंक से कॉल आई."
      }
    ],
    success: {
      title: "बधाई हो! 🎉",
      subtitle: "रउआ बचत के सफर शुरू हो गइल बा।",
      roadmap: [
        { icon: "📝", title: "फॉर्म सबमिट", desc: "रउआ जानकारी बैंक मित्र लगे पहुँच गइल बा।" },
        { icon: "📞", title: "बैंक मित्र कॉल", desc: "अगला 24 घंटा में बैंक से कॉल आई।" },
        { icon: "✅", title: "paisa सुरक्षित", desc: "रउआ पइसा RBI के नियम के अनुसार 100% सुरक्षित बा।" }
      ],
      closeBtn: "हो गइल"
    },
    safetyText: "100% सरकार के गारंटी ✅"
  },
  telugu: {
    steps: ["STEP 1/4", "STEP 2/4", "STEP 3/4", "STEP 4/4"],
    prev: "వెనుకకు",
    next: "ముందుకు సాగండి",
    confirm: "ధృవీకరించండి & బుక్ చేయండి 🚀",
    alertMsg: "అభినందనలు! మీ అప్లికేషన్ సమర్పించబడింది. బ్యాంక్ మిత్ర మీకు త్వరలో కాల్ చేస్తారు.",
    stepsData: [
      { 
        title: "మీ బ్యాంక్‌ని ఎంచుకోండి 🏦", 
      },
      { 
        title: "గుర్తింపు కార్డు (KYC) 🆔", 
        info: "ఏ బ్యాంక్‌లోనైనా FD చేయాలంటే, ఇవి రెండూ చాలా ముఖ్యం:",
        docs: [
          { name: "ఆధార్ కార్డ్", icon: "🪪", tip: "ఇది మీ డిజిటల్ సంతకం/గుర్తింపు, మీ వివరాలను బ్యాంక్ సులభంగా గుర్తిస్తుంది." },
          { name: "పాన్ కార్డ్", icon: "💳", tip: "మీకు వచ్చే లాభంలో అనవసరమైన టాక్స్ తగ్గకుండా ఉండటానికి ఇది అవసరం." }
        ],
        explainBtn: "వివరించండి",
        question: "మీ దగ్గర ఇవి రెండూ సిద్ధంగా ఉన్నాయా?",
        confirmBtn: "అవును, నా దగ్గర ఉన్నాయి"
      },
      { 
        title: "నామినీ - వారసుడు 👥", 
        info: "భవిష్యత్తులో మీకు ఏదైనా జరిగితే, ఈ డబ్బు ఎవరికి అందాలి?",
        placeholder: "పేరు వ్రాయండి (ఉదా: భార్య, కుమారుడు)"
      },
      { 
        title: "అన్నీ సరిగ్గా ఉన్నాయా? ✅", 
        summary: (amt, bank, maturity) => `మీరు <strong>${bank}</strong> లో <strong>₹${amt}</strong> డిపాజిట్ చేస్తున్నారు. 1 సంవత్సరం తర్వాత మీకు <strong>₹${maturity}</strong> అందుతాయి.`,
        footer: "\"Book Now\" నొక్కిన తర్వాత బ్యాంక్ నుండి మీకు కాల్ వస్తుంది."
      }
    ],
    success: {
      title: "అభినందనలు! 🎉",
      subtitle: "మీ పొదుపు ప్రయాణం ప్రారంభమైంది.",
      roadmap: [
        { icon: "📝", title: "ఫారమ్ సమర్పించబడింది", desc: "మీ సమాచారం బ్యాంక్ మిత్రకు చేరింది." },
        { icon: "📞", title: "బ్యాంక్ మిత్ర కాల్", desc: "తదుపరి 24 గంటల్లో బ్యాంక్ నుండి కాల్ వస్తుంది." },
        { icon: "✅", title: "డబ్బు సురక్షితం", desc: "మీ డబ్బు RBI నిబంధనల ప్రకారం 100% సురక్షితం." }
      ],
      closeBtn: "పూర్తయింది"
    },
    safetyText: "100% సర్కార్ గ్యారెంటీ (Safe) ✅"
  }
};

export function renderBookingFlow(containerId, lang = 'hinglish', preSelectedBank = null) {
  const s = BOOKING_STRINGS[lang] || BOOKING_STRINGS.hinglish;
  const container = document.getElementById(containerId);
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.alignItems = 'center';
  container.style.justifyContent = 'flex-start'; // Start from top for scrolling

  let selectedBank = BANK_RATES[0].name;
  let currentStep = 1;

  if (preSelectedBank) {
    const foundBank = BANK_RATES.find(b => 
      b.name.toLowerCase().includes(preSelectedBank.toLowerCase())
    );
    if (foundBank) {
      selectedBank = foundBank.name;
      currentStep = 2; // Move directly to KYC if bank matches
    }
  }

  const updateUI = () => {
    const stepData = s.stepsData[currentStep - 1];
    
    let stepHtml = '';
    if (currentStep === 1) {
      stepHtml = `
        <div style="display: grid; gap: 8px; margin-top: 12px; max-height: 300px; overflow-y: auto; padding-right: 8px;">
          ${BANK_RATES.map((bank) => `
            <label class="bank-card" style="display: flex; align-items: center; gap: 12px; padding: 12px; border: 2px solid ${selectedBank === bank.name ? 'var(--color-primary)' : '#eee'}; border-radius: var(--radius-md); cursor: pointer; transition: 0.2s;">
              <input type="radio" name="bank-choice" value="${bank.name}" ${selectedBank === bank.name ? 'checked' : ''} style="accent-color: var(--color-primary);"> 
              <div style="flex: 1;">
                <div style="font-weight: 700; font-size: 0.95rem;">${bank.name}</div>
                <div style="font-size: 0.8rem; color: var(--color-text-muted);">${bank.mediumTerm} Interest</div>
              </div>
            </label>
          `).join('')}
        </div>
      `;
    } else if (currentStep === 2) {
      stepHtml = `
        <div style="margin-top: 20px;">
          <p style="font-size: 0.95rem; color: var(--color-text-muted); line-height: 1.5;">${stepData.info}</p>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 20px 0;">
            ${stepData.docs.map((doc, idx) => `
              <div class="doc-card" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: var(--radius-md); padding: 16px; text-align: center; transition: 0.3s; position: relative; overflow: hidden;">
                <div style="font-size: 2.5rem; margin-bottom: 8px;">${doc.icon}</div>
                <div style="font-weight: 700; font-size: 0.9rem; margin-bottom: 12px;">${doc.name}</div>
                <button onclick="const t=this.nextElementSibling; t.style.display=t.style.display==='none'?'block':'none'" style="background: #eff6ff; color: #2563eb; border: none; padding: 4px 10px; border-radius: 12px; font-size: 0.7rem; font-weight: 700; cursor: pointer;">💡 ${stepData.explainBtn}</button>
                <div style="display: none; font-size: 0.75rem; color: #475569; margin-top: 10px; background: white; padding: 8px; border-radius: 6px; border: 1px solid #e2e8f0; text-align: left;">
                  ${doc.tip}
                </div>
              </div>
            `).join('')}
          </div>

          <p style="font-weight: 600; font-size: 0.95rem; margin-bottom: 16px;">${stepData.question}</p>
          <div style="display: flex; gap: 12px;">
            <button id="confirm-kyc" class="btn btn-primary" style="flex: 1;">${stepData.confirmBtn}</button>
          </div>
        </div>
      `;
    } else if (currentStep === 3) {
      stepHtml = `
        <div style="margin-top: 20px;">
          <p>${stepData.info}</p>
          <input type="text" placeholder="${stepData.placeholder}" style="width: 100%; padding: 16px; border-radius: var(--radius-md); border: 1px solid #ddd; margin-top: 12px;">
        </div>
      `;
    } else if (currentStep === 4) {
      // Calculate a rough maturity for Step 4 summary
      const bank = BANK_RATES.find(b => b.name === selectedBank) || BANK_RATES[0];
      const rate = parseFloat(bank.mediumTerm.split('-').pop());
      const maturity = (50000 + (50000 * rate / 100)).toLocaleString('en-IN');
      
      stepHtml = `
        <div style="margin-top: 20px; background: #f0fdf4; padding: 20px; border-radius: var(--radius-md); border: 1px solid #bbf7d0; position: relative;">
          <p style="margin-bottom: 12px;">${stepData.summary('50,000', selectedBank, maturity)}</p>
          <div style="display: flex; align-items: center; gap: 8px; background: white; padding: 6px 12px; border-radius: 20px; border: 1px solid #dcfce7; width: fit-content; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
            <span style="font-size: 1rem;">🛡️</span>
            <span style="font-size: 0.75rem; font-weight: 700; color: #166534;">${s.safetyText}</span>
          </div>
        </div>
        
        <!-- Funding Guide Visual -->
        <div style="margin-top: 24px; padding: 16px; background: #fffbeb; border-radius: var(--radius-md); border: 1px solid #fef3c7;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
            <div style="text-align: center; flex: 1;">
              <div style="font-size: 1.5rem;">📱</div>
              <div style="font-size: 0.7rem; font-weight: 700;">Savings A/C</div>
            </div>
            <div style="flex: 1; text-align: center; color: #d97706; font-weight: 700;">➡️</div>
            <div style="text-align: center; flex: 1;">
              <div style="font-size: 1.5rem;">🔒</div>
              <div style="font-size: 0.7rem; font-weight: 700;">New FD</div>
            </div>
          </div>
          <p style="font-size: 0.75rem; color: #92400e; margin: 0; text-align: center;">
            <strong>Bandhu Tip:</strong> Aapka paisa bank ke andar hi move hoga. Safe and secure. 🛡️
          </p>
        </div>

        <p style="margin-top: 16px; font-size: 0.85rem; color: var(--color-text-muted);">${stepData.footer}</p>
      `;
    }

    container.innerHTML = `
      <div class="glass" style="background: white; border-radius: var(--radius-lg); padding: 28px; width: 100%; max-width: 440px; box-shadow: var(--shadow-lg); margin: 40px auto;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span style="color: var(--color-primary); font-weight: 700; font-family: 'Outfit';">${s.steps[currentStep-1]}</span>
          <button id="close-booking" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
        </div>
        <h2 style="font-size: 1.35rem; margin-bottom: 12px;">${stepData.title}</h2>
        
        <div id="step-content">${stepHtml}</div>

        <div style="display: flex; gap: 12px; margin-top: 32px;">
          ${currentStep > 1 ? `<button id="prev-step" class="btn" style="border: 1px solid #ddd; flex: 1;">${s.prev}</button>` : ''}
          <button id="next-step" class="btn btn-secondary" style="flex: 2;">
            ${currentStep === 4 ? s.confirm : s.next}
          </button>
        </div>
      </div>
    `;

    if (currentStep === 1) {
      container.querySelectorAll('input[name="bank-choice"]').forEach(radio => {
        radio.onchange = () => {
          selectedBank = radio.value;
          updateUI(); // Refresh highlight
        };
      });
    }

    if (currentStep === 2) {
      const confirmKycBtn = document.getElementById('confirm-kyc');
      if (confirmKycBtn) {
        confirmKycBtn.onclick = () => {
          currentStep++;
          updateUI();
        };
      }
    }

    document.getElementById('close-booking').onclick = () => {
      container.style.display = 'none';
      container.innerHTML = '';
    };
    
    document.getElementById('next-step').onclick = () => {
      if (currentStep < 4) {
        currentStep++;
        updateUI();
      } else {
        showSuccessRoadmap(container, s.success);
      }
    };

    if (currentStep > 1) {
      document.getElementById('prev-step').onclick = () => {
        currentStep--;
        updateUI();
      };
    }
  };

  updateUI();
}

/**
 * Renders the Visual Roadmap after successful booking
 */
function showSuccessRoadmap(container, strings) {
  container.innerHTML = `
    <div class="glass" style="background: white; border-radius: var(--radius-lg); padding: 32px; width: 90%; max-width: 440px; box-shadow: var(--shadow-xl); margin: 40px auto; text-align: center; animation: slideUp 0.5s ease-out;">
      <div style="font-size: 4rem; margin-bottom: 24px;">🎊</div>
      <h2 style="font-size: 1.8rem; color: var(--color-primary); margin-bottom: 8px;">${strings.title}</h2>
      <p style="color: var(--color-text-muted); margin-bottom: 32px;">${strings.subtitle}</p>
      
      <div style="text-align: left; background: #f8fafc; padding: 24px; border-radius: var(--radius-md); margin-bottom: 32px; border: 1px solid #e2e8f0;">
        <h3 style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1.5px; color: #64748b; margin-bottom: 24px; font-weight: 700;">Bachat ka Rasta (Next Steps)</h3>
        
        ${strings.roadmap.map((item, idx) => `
          <div style="display: flex; gap: 20px; margin-bottom: 24px; position: relative;">
            <div style="flex-shrink: 0; width: 36px; height: 36px; background: ${idx === 0 ? 'var(--color-primary)' : 'white'}; color: ${idx === 0 ? 'white' : '#94a3b8'}; border: 2px solid ${idx === 0 ? 'var(--color-primary)' : '#e2e8f0'}; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; z-index: 2; font-weight: 700;">
              ${idx === 0 ? '✓' : idx + 1}
            </div>
            ${idx < strings.roadmap.length - 1 ? `<div style="position: absolute; left: 18px; top: 36px; bottom: -24px; width: 2px; border-left: 2px dashed #e2e8f0; z-index: 1;"></div>` : ''}
            <div style="padding-top: 4px;">
              <div style="font-weight: 700; font-size: 1rem; color: var(--color-text);">${item.title} ${item.icon}</div>
              <div style="font-size: 0.85rem; color: var(--color-text-muted); margin-top: 4px; line-height: 1.4;">${item.desc}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <button id="finish-booking" class="btn btn-primary" style="width: 100%; padding: 16px; font-size: 1.1rem;">${strings.closeBtn}</button>
    </div>
  `;

  document.getElementById('finish-booking').onclick = () => {
    container.style.display = 'none';
    container.innerHTML = ''; // Close flow
  };
}
