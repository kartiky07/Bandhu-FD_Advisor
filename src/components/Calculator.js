/**
 * FD Calculator Component
 */

const CALC_STRINGS = {
  hinglish: {
    title: "FD Calculator 📊",
    amountLabel: "Kitna paisa jama karenge? (Amount)",
    tenureLabel: "Kitne saal ke liye? (Tenure)",
    rateLabel: "Byaaj ki dar? (Interest Rate %)",
    years: "Saal",
    maturityLabel: "Itna ho jayega (Total Value):",
    profitLabel: "ka faayda (EXTRA Profit) 💰",
    bookBtn: "Abhi Book Karein 🚀",
    seniorLabel: "Kya aap Senior Citizen (60+ umar) hain? (+0.50% Extra)",
    payoutLabel: "Byaaj kaise chahiye?",
    payoutGrowth: "End mein (Growth)",
    payoutMonthly: "Har mahine (Monthly Payout)",
    principalLabel: "Mera Paisa",
    safetySafe: "100% Sarkar ki Guarantee ✅",
    safetyLimit: "₹5 Lakh tak Sarkar ki Guarantee 🛡️",
    safetyExplainTitle: "Sarkar ki Guarantee kya hai? 🛡️",
    safetyExplainBody: "RBI ke niyam ke anusaar, agar bank ko kuch ho jaye, toh Bharat Sarkar aapko ₹5 Lakh tak ka poora paisa (Asal + Byaaj) wapas degi. Bandhu sirf wahi banks dikhata hai jo 100% safe hain."
  },
  hindi: {
    title: "FD कैलकुलेटर 📊",
    amountLabel: "कितना पैसा जमा करेंगे? (Amount)",
    tenureLabel: "कितने साल के लिए? (Tenure)",
    rateLabel: "ब्याज की दर? (Interest Rate %)",
    years: "साल",
    maturityLabel: "इतना हो जाएगा (Total Value):",
    profitLabel: "का फायदा (EXTRA Profit) 💰",
    bookBtn: "अभी बुक करें 🚀",
    seniorLabel: "क्या आप सीनियर सिटीजन (60+ उम्र) हैं? (+0.50% एक्स्ट్రా)",
    payoutLabel: "ब्याज कैसे चाहिए?",
    payoutGrowth: "अंत में (Growth)",
    payoutMonthly: "हर महीने (Monthly Payout)",
    principalLabel: "मेरा पैसा",
    safetySafe: "100% सरकार की गारंटी ✅",
    safetyLimit: "₹5 लाख तक सरकार की गारंटी 🛡️",
    safetyExplainTitle: "सरकार की गारंटी क्या है? 🛡️",
    safetyExplainBody: "RBI के नियम के अनुसार, अगर बैंक को कुछ हो जाए, तो भारत सरकार आपको ₹5 लाख तक का पूरा पैसा (असल + ब्याज) वापस देगी। Bandhu सिर्फ वही बैंक दिखाता है जो 100% सुरक्षित हैं।"
  },
  bhojpuri: {
    title: "FD कैलकुलेटर 📊",
    amountLabel: "केतना पइसा जमा करब? (Amount)",
    tenureLabel: "केतना साल खातिर? (Tenure)",
    rateLabel: "ब्याज के दर? (Interest Rate %)",
    years: "साल",
    maturityLabel: "इतना हो जाई (Total Value):",
    profitLabel: "के फायदा (EXTRA Profit) 💰",
    bookBtn: "अभी बुक करीं 🚀",
    seniorLabel: "का रउआ सीनियर सिटीजन (60+ उमिर) हईं? (+0.50% एक्स्ट्रा)",
    payoutLabel: "ब्याज कइसे चाहीं?",
    payoutGrowth: "अंत में (Growth)",
    payoutMonthly: "हर महीना (Monthly Payout)",
    principalLabel: "హమార్ పइसा",
    safetySafe: "100% सरकार के गारंटी ✅",
    safetyLimit: "₹5 लाख तक सरकार के गारंटी 🛡️",
    safetyExplainTitle: "सरकार के गारंटी का होला? 🛡️",
    safetyExplainBody: "RBI के नियम के अनुसार, अगर बैंक के कुछो हो जाए, त भारत सरकार रउआ के ₹5 लाख तक के पूरा पइसा (असल + ब्याज) वापस दी। Bandhu खाली उहे बैंक देखावे ला जे 100% सुरक्षित बा।"
  },
  telugu: {
    title: "FD క్యాలిక్యులేటర్ 📊",
    amountLabel: "ఎంత డబ్బు డిపాజిట్ చేస్తారు? (Amount)",
    tenureLabel: "ఎన్ని సంవత్సరాలకు? (Tenure)",
    rateLabel: "వడ్డీ రేటు? (Interest Rate %)",
    years: "సంవత్సరాలు",
    maturityLabel: "వచ్చే మొత్తం (Total Value):",
    profitLabel: "లాభం (EXTRA Profit) 💰",
    bookBtn: "ఇప్పుడే బుక్ చేయండి 🚀",
    seniorLabel: "మీరు సీనియర్ సిటిజన్ (60+) ఆ? (+0.50% అదనంగా)",
    payoutLabel: "వడ్డీ ఎలా కావాలి?",
    payoutGrowth: "చివరలో (Growth)",
    payoutMonthly: "ప్రతి నెల (Monthly Payout)",
    principalLabel: " నా డబ్బు",
    safetySafe: "100% సర్కార్ గ్యారెంటీ (Safe) ✅",
    safetyLimit: "₹5 లక్షల వరకు సర్కార్ గ్యారెంటీ 🛡️",
    safetyExplainTitle: "సర్కార్ గ్యారెంటీ అంటే ఏమిటి? 🛡️",
    safetyExplainBody: "RBI నియమం ప్రకారం, బ్యాంకుకు ఏమైనా జరిగినా, భారత ప్రభుత్వం మీకు ₹5 లక్షల వరకు పూర్తి డబ్బును (అసలు + వడ్డీ) తిరిగి ఇస్తుంది. Bandhu కేవలం 100% సురక్షితమైన బ్యాంకులను మాత్రమే చూపిస్తుంది."
  }
};

export function renderCalculator(containerId, lang = 'hinglish') {
  const s = CALC_STRINGS[lang] || CALC_STRINGS.hinglish;
  const container = document.getElementById(containerId);
  container.style.display = 'block';

  container.innerHTML = `
    <div style="background: white; border-radius: var(--radius-lg); padding: 24px; max-width: 400px; margin: 40px auto; box-shadow: var(--shadow-lg); position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <h2 style="color: var(--color-secondary);">${s.title}</h2>
        <button onclick="document.getElementById('${containerId}').style.display='none'" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
      </div>

      <div style="margin-bottom: 20px;">
        <label style="display: block; margin-bottom: 8px; font-weight: 600;">${s.amountLabel}</label>
        <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;">₹ <span id="calc-amt-val">50,000</span></div>
        <input type="range" id="calc-amt" min="5000" max="1000000" step="5000" value="50000" style="width: 100%; accent-color: var(--color-primary);">
      </div>

      <div style="margin-bottom: 24px;">
        <label style="display: block; margin-bottom: 8px; font-weight: 600;">${s.tenureLabel}</label>
        <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;"><span id="calc-years-val">1</span> ${s.years}</div>
        <input type="range" id="calc-years" min="1" max="10" step="1" value="1" style="width: 100%; accent-color: var(--color-primary);">
      </div>

      <div style="margin-bottom: 24px;">
        <label style="display: block; margin-bottom: 8px; font-weight: 600;">${s.rateLabel}</label>
        <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;"><span id="calc-rate-val">7.5</span>%</div>
        <input type="range" id="calc-rate" min="1" max="12" step="0.1" value="7.5" style="width: 100%; accent-color: var(--color-primary);">
      </div>

      <div style="margin-bottom: 24px; background: #fffbeb; padding: 12px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 12px; cursor: pointer;">
        <input type="checkbox" id="calc-senior" style="width: 20px; height: 20px; accent-color: var(--color-primary); cursor: pointer;">
        <label for="calc-senior" style="font-size: 0.85rem; font-weight: 600; color: #b45309; cursor: pointer;">${s.seniorLabel}</label>
      </div>

      <div style="margin-bottom: 24px;">
        <label style="display: block; margin-bottom: 8px; font-weight: 600;">${s.payoutLabel}</label>
        <select id="calc-payout" style="width: 100%; padding: 12px; border-radius: var(--radius-md); border: 1px solid #ddd; font-family: inherit; font-size: 0.9rem;">
          <option value="growth">${s.payoutGrowth}</option>
          <option value="monthly">${s.payoutMonthly}</option>
        </select>
      </div>

      <div style="background: var(--color-bg-alt); padding: 20px; border-radius: var(--radius-md); border: 2px dashed var(--color-primary); margin-bottom: 24px; position: relative;">
        <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 4px;">${s.maturityLabel}</p>
        <div style="font-size: 2rem; font-weight: 800; color: var(--color-secondary);">₹ <span id="calc-result">53,500</span></div>
        <p id="calc-profit-area" style="font-size: 0.85rem; color: var(--color-secondary-light); font-weight: 600; margin-top: 8px;">+ ₹ <span id="calc-profit">3,500</span> ${s.profitLabel}</p>
        
        <!-- Safety Badge -->
        <div id="safety-badge" style="margin-top: 16px; padding: 8px 12px; background: white; border-radius: var(--radius-sm); border: 1px solid #dcfce7; display: flex; align-items: center; gap: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.03); cursor: pointer; transition: transform 0.2s;" onclick="window.showSafetyExplain()">
          <span style="font-size: 1.2rem;">🛡️</span>
          <span id="safety-text" style="font-size: 0.75rem; font-weight: 700; color: #166534;">${s.safetySafe}</span>
          <span style="font-size: 0.75rem; color: #16a34a; background: #f0fdf4; padding: 2px 6px; border-radius: 10px;">?</span>
        </div>
      </div>

      <!-- Village-Friendly Growth Story -->
      <div style="background: white; padding: 20px; border-radius: var(--radius-md); box-shadow: inset 0 2px 4px rgba(0,0,0,0.05); margin-top: 20px;">
        <div style="display: flex; align-items: flex-end; justify-content: space-around; gap: 10px; min-height: 180px;">
          
          <!-- Bag 1: Today -->
          <div style="text-align: center; flex: 1;">
            <div style="font-size: 0.75rem; font-weight: 700; color: var(--color-text-muted); margin-bottom: 8px;">Aaj (Today)</div>
            <div style="position: relative; display: inline-block;">
              <div style="font-size: 3rem; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1)); transition: transform 0.3s; transform-origin: bottom;">💰</div>
              <div style="position: absolute; bottom: -5px; left: 50%; transform: translateX(-50%); background: #334155; color: white; font-size: 0.65rem; padding: 2px 6px; border-radius: 4px; white-space: nowrap;">${s.principalLabel}</div>
            </div>
            <div style="font-size: 0.9rem; font-weight: 800; color: #334155; margin-top: 15px;">₹<span id="bag-today-val">0</span></div>
          </div>

          <!-- Arrow -->
          <div style="padding-bottom: 40px; color: #cbd5e1; font-size: 1.5rem;">➔</div>

          <!-- Bag 2: Future -->
          <div style="text-align: center; flex: 1;">
            <div style="font-size: 0.75rem; font-weight: 700; color: var(--color-primary-dark); margin-bottom: 8px;">Baad mein (Later)</div>
            <div style="position: relative; display: inline-block;">
              <div id="bag-future" style="font-size: 3rem; filter: drop-shadow(0 8px 12px rgba(255, 179, 71, 0.3)); transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); transform-origin: bottom; display: inline-block;">💰</div>
              <div id="extra-badge" style="position: absolute; top: -15px; right: -25px; background: #FFD700; color: #000; font-size: 0.6rem; font-weight: 900; padding: 4px 8px; border-radius: 20px; box-shadow: 0 4px 10px rgba(255, 215, 0, 0.5); animation: float 2s infinite ease-in-out; border: 2px solid white;">+ <span id="extra-val">0</span> EXTRA! ✨</div>
            </div>
            <div style="font-size: 1.1rem; font-weight: 800; color: var(--color-secondary); margin-top: 15px;">₹<span id="bag-future-val">0</span></div>
          </div>

        </div>
        
        <div style="margin-top: 20px; padding: 12px; background: #fffbeb; border-radius: var(--radius-sm); border: 1px dashed #f59e0b; text-align: center;">
          <p style="font-size: 0.85rem; font-weight: 700; color: #b45309;">Aapko <span id="summary-profit" style="font-size: 1.1rem; color: #b45309;">₹0</span> extra munafa milega!</p>
        </div>
      </div>

      <style>
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(5deg); }
          50% { transform: translateY(-5px) rotate(-5deg); }
        }
      </style>
    </div>
  `;

  initCalculatorLogic(lang);

  // Global helper for safety explanation
  window.showSafetyExplain = () => {
    const s = CALC_STRINGS[lang] || CALC_STRINGS.hinglish;
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed; inset: 0; z-index: 2000; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); padding: 20px;
    `;
    modal.innerHTML = `
      <div class="glass" style="background: white; border-radius: 20px; padding: 32px; max-width: 400px; text-align: center; box-shadow: var(--shadow-xl); animation: slideUp 0.3s ease-out;">
        <div style="font-size: 4rem; margin-bottom: 20px;">🛡️</div>
        <h3 style="color: var(--color-primary); margin-bottom: 16px; font-size: 1.5rem;">${s.safetyExplainTitle}</h3>
        <p style="color: var(--color-text-muted); line-height: 1.6; margin-bottom: 24px;">${s.safetyExplainBody}</p>
        <button id="close-safety" class="btn btn-primary" style="width: 100%; padding: 14px;">Samajh Gaya 👍</button>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('close-safety').onclick = () => modal.remove();
  };
}

function initCalculatorLogic(lang = 'hinglish') {
  const amtInput = document.getElementById('calc-amt');
  const yearsInput = document.getElementById('calc-years');
  const rateInput = document.getElementById('calc-rate');
  const seniorInput = document.getElementById('calc-senior');
  const payoutInput = document.getElementById('calc-payout');
  
  const amtVal = document.getElementById('calc-amt-val');
  const yearsVal = document.getElementById('calc-years-val');
  const rateVal = document.getElementById('calc-rate-val');
  const resultVal = document.getElementById('calc-result');
  const profitVal = document.getElementById('calc-profit');
  const profitArea = document.getElementById('calc-profit-area');
  
  const bagTodayVal = document.getElementById('bag-today-val');
  const bagFutureVal = document.getElementById('bag-future-val');
  const bagFuture = document.getElementById('bag-future');
  const extraVal = document.getElementById('extra-val');
  const summaryProfit = document.getElementById('summary-profit');
  const safetyText = document.getElementById('safety-text');
  const safetyBadge = document.getElementById('safety-badge');

  const update = (langCodeInput = 'hinglish') => {
    // Determine language-specific strings for dynamic text
    const s = CALC_STRINGS[langCodeInput] || CALC_STRINGS.hinglish;
    const P = parseInt(amtInput.value);
    const t = parseInt(yearsInput.value);
    let r_annual = parseFloat(rateInput.value);
    const mode = payoutInput.value;
    
    if (seniorInput.checked) {
      r_annual += 0.50;
    }
    
    const r = r_annual / 100;
    let A, profitStr;

    if (mode === 'monthly') {
      // Monthly Payout: Principal remains same, interest is paid out
      // Estimation: P * r / 12
      const monthlyInt = (P * r) / 12;
      A = P; // Maturity is just principal back
      profitStr = `₹${Math.round(monthlyInt).toLocaleString('en-IN')} per month`;
    } else {
      // Cumulative (Growth)
      const n = 4; // Quarterly
      A = P * Math.pow((1 + (r / n)), (n * t));
      profitStr = `+ ₹${Math.round(A - P).toLocaleString('en-IN')}`;
    }

    amtVal.textContent = P.toLocaleString('en-IN');
    yearsVal.textContent = t;
    rateVal.textContent = r_annual.toFixed(2);
    resultVal.textContent = Math.round(A).toLocaleString('en-IN');
    profitVal.textContent = profitStr;
    
    // Update Growth Story Visualization
    const interest = A - P;
    const growthRatio = A / P; // How many times it grows
    
    // Scale the future bag based on growth (max scale 2.0)
    const scaleFactor = Math.min(1.1 + (interest / P) * 2, 2.0);
    bagFuture.style.transform = `scale(${scaleFactor})`;
    
    bagTodayVal.textContent = P.toLocaleString('en-IN');
    bagFutureVal.textContent = Math.round(A).toLocaleString('en-IN');
    
    if (mode === 'monthly') {
      const annualInt = P * r;
      const totalGrowth = annualInt * t;
      extraVal.textContent = `₹${Math.round(annualInt).toLocaleString('en-IN')}/mo`;
      summaryProfit.textContent = `₹${Math.round(annualInt).toLocaleString('en-IN')} (har mahine)`;
    } else {
      extraVal.textContent = `₹${Math.round(interest).toLocaleString('en-IN')}`;
      summaryProfit.textContent = `₹${Math.round(interest).toLocaleString('en-IN')}`;
    }

    // UPDATE SAFETY BADGE (DICGC 5L LIMIT)
    if (A <= 500000) {
      safetyText.innerText = s.safetySafe;
      safetyBadge.style.background = '#f0fdf4'; // Light green
      safetyBadge.style.borderColor = '#dcfce7';
    } else {
      safetyText.innerText = s.safetyLimit;
      safetyBadge.style.background = '#fffbeb'; // Light gold
      safetyBadge.style.borderColor = '#fef3c7';
    }
  };

  amtInput.addEventListener('input', () => update(lang));
  yearsInput.addEventListener('input', () => update(lang));
  rateInput.addEventListener('input', () => update(lang));
  seniorInput.addEventListener('change', () => update(lang));
  payoutInput.addEventListener('change', () => update(lang));
  
  update(lang); // Initial run
}
