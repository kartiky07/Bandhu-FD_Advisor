/**
 * Bank Comparator Component
 */
import { BANK_RATES } from '../data/bankRates.js';

const COMP_STRINGS = {
  hinglish: {
    title: "Bank Comparison 🏦",
    cta: "Choose This Bank",
    highest: "Highest Interest Rate!",
    sarkari: "Sarkari Trust",
    interest: "Medium Term Int:",
    example: "Example: ₹1 Lakh par 1 saal ka munaafa:",
    seniorToggle: "Senior Citizen Rates dikhao (+0.50%)",
    safeInfo: "RBI Insured up to ₹5 Lakh",
    filterAll: "All Banks",
    filterSarkari: "Sarkari Banks",
    filterHighest: "Sabse Zyada Byaaj"
  },
  hindi: {
    title: "बैंकों की तुलना 🏦",
    cta: "यह बैंक चुनें",
    highest: "सबसे ज्यादा ब्याज!",
    sarkari: "सरकारी भरोसा",
    interest: "मध्यम अवधि ब्याज:",
    example: "उदाहरण: ₹1 लाख पर 1 साल का मुनाफा:",
    seniorToggle: "सीनियर सिटीजन रेट्स दिखाएं (+0.50%)",
    safeInfo: "RBI द्वारा ₹5 लाख तक सुरक्षित",
    filterAll: "सभी बैंक",
    filterSarkari: "सरकारी बैंक",
    filterHighest: "सबसे ज्यादा ब्याज"
  },
  bhojpuri: {
    title: "बैंक के तुलना 🏦",
    cta: "ई बैंक चुनीं",
    highest: "सबसे ढेर ब्याज!",
    sarkari: "सरकारी भरोसा",
    interest: "ब्याज दर:",
    example: "उदाहरण: ₹1 लाख पर 1 साल के मुनाफा:",
    seniorToggle: "सीनियर सिटीजन रेट्स देखीं (+0.50%)",
    safeInfo: "₹5 लाख तक सुरक्षित (DICGC)",
    filterAll: "सभ बैंक",
    filterSarkari: "सरकारी बैंक",
    filterHighest: "ढेर ब्याज"
  },
  telugu: {
    title: "బ్యాంకుల పోలిక 🏦",
    cta: "ఈ బ్యాంక్‌ని ఎంచుకోండి",
    highest: "అత్యధిక వడ్డీ రేటు!",
    sarkari: "ప్రభుత్వ భరోసా",
    interest: "మధ్యకాలిక వడ్డీ:",
    example: "ఉదాహరణ: ₹1 లక్షపై 1 సంవత్సరం లాభం:",
    seniorToggle: "సీనియర్ సిటిజన్ రేట్లు చూపించు (+0.50%)",
    safeInfo: "RBI ద్వారా ₹5 లక్షల వరకు రక్షణ",
    filterAll: "అన్ని బ్యాంకులు",
    filterSarkari: "ప్రభుత్వ బ్యాంకులు",
    filterHighest: "అత్యధిక వడ్డీ"
  }
};

function calculateExampleInterest(rateRange, isSenior = false) {
  // Extract high end of range
  let rate = parseFloat(rateRange.split('-').pop());
  if (isSenior) rate += 0.50;
  
  const principal = 100000;
  const t = 1; // 1 year
  const r = rate / 100;
  const n = 4; // Quarterly compounding
  
  const A = principal * Math.pow((1 + (r / n)), (n * t));
  const interest = A - principal;
  return Math.round(interest).toLocaleString('en-IN');
}

export function renderComparator(containerId, lang = 'hinglish', onSelect) {
  const s = COMP_STRINGS[lang] || COMP_STRINGS.hinglish;
  const container = document.getElementById(containerId);
  container.style.display = 'block';
  container.style.overflowY = 'auto';
  
  let isSenior = false;
  let currentFilter = 'all'; // all, sarkari, highest

  const renderContent = () => {
    // 1. Filter banks
    let filteredBanks = [...BANK_RATES];
    if (currentFilter === 'sarkari') {
      filteredBanks = filteredBanks.filter(b => b.type.includes('Sarkari'));
    } else if (currentFilter === 'highest') {
      filteredBanks = [...filteredBanks].sort((a, b) => {
        const rateA = parseFloat(a.mediumTerm.split('-').pop());
        const rateB = parseFloat(b.mediumTerm.split('-').pop());
        return rateB - rateA;
      }).slice(0, 5); // Show top 5 for "highest"
    }

    // 2. Sort by name if not filtered by highest
    if (currentFilter !== 'highest') {
      filteredBanks.sort((a, b) => a.name.localeCompare(b.name));
    }

    container.innerHTML = `
      <div style="background: white; border-radius: var(--radius-lg); padding: 24px; max-width: 500px; margin: 40px auto; box-shadow: var(--shadow-lg); position: relative;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; position: sticky; top: 0; background: white; z-index: 10; padding: 10px 0;">
          <h2 style="color: var(--color-secondary);">${s.title}</h2>
          <button id="close-comparator" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
        </div>

        <!-- Filters & Toggles -->
        <div style="margin-bottom: 24px; display: flex; flex-direction: column; gap: 12px;">
          <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px;">
            <button class="filter-chip" data-filter="all" style="padding: 6px 16px; border-radius: 20px; border: 1px solid ${currentFilter === 'all' ? 'var(--color-primary)' : '#ddd'}; background: ${currentFilter === 'all' ? 'var(--color-primary)' : 'white'}; color: ${currentFilter === 'all' ? 'white' : 'var(--color-text)'}; font-size: 0.85rem; font-weight: 600; cursor: pointer; white-space: nowrap;">${s.filterAll}</button>
            <button class="filter-chip" data-filter="sarkari" style="padding: 6px 16px; border-radius: 20px; border: 1px solid ${currentFilter === 'sarkari' ? 'var(--color-primary)' : '#ddd'}; background: ${currentFilter === 'sarkari' ? 'var(--color-primary)' : 'white'}; color: ${currentFilter === 'sarkari' ? 'white' : 'var(--color-text)'}; font-size: 0.85rem; font-weight: 600; cursor: pointer; white-space: nowrap;">${s.filterSarkari}</button>
            <button class="filter-chip" data-filter="highest" style="padding: 6px 16px; border-radius: 20px; border: 1px solid ${currentFilter === 'highest' ? 'var(--color-primary)' : '#ddd'}; background: ${currentFilter === 'highest' ? 'var(--color-primary)' : 'white'}; color: ${currentFilter === 'highest' ? 'white' : 'var(--color-text)'}; font-size: 0.85rem; font-weight: 600; cursor: pointer; white-space: nowrap;">${s.filterHighest}</button>
          </div>

          <div style="background: #fffbeb; padding: 12px; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 12px; border: 1px solid #fde68a;">
            <input type="checkbox" id="comp-senior" ${isSenior ? 'checked' : ''} style="width: 18px; height: 18px; accent-color: var(--color-primary);">
            <label for="comp-senior" style="font-size: 0.85rem; font-weight: 700; color: #b45309; cursor: pointer;">${s.seniorToggle}</label>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${filteredBanks.map((bank) => {
            const rawRate = bank.mediumTerm;
            const displayRate = isSenior ? 
              (parseFloat(rawRate.split('-')[0]) + 0.50).toFixed(2) + "% - " + (parseFloat(rawRate.split('-')[1]) + 0.50).toFixed(2) + "%" : 
              rawRate;

            return `
              <div class="glass" style="padding: 20px; border-radius: var(--radius-md); border: 2px solid ${currentFilter === 'highest' && filteredBanks[0].name === bank.name ? 'var(--color-primary)' : '#eee'}; position: relative;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                  <div>
                    ${bank.type.includes('Sarkari') ? `<span style="display: inline-block; background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; margin-right: 4px;">${s.sarkari}</span>` : ''}
                    <span style="display: inline-block; background: #f0fdf4; color: #15803d; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 700;">🛡️ ${s.safeInfo}</span>
                  </div>
                </div>
                
                <h3 style="font-size: 1.15rem; color: var(--color-secondary); margin-bottom: 4px;">${bank.name}</h3>
                <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 12px;">${bank.specialty}</p>
                
                <div style="display: flex; justify-content: space-between; align-items: center; background: var(--color-bg-alt); padding: 12px; border-radius: var(--radius-sm); margin-bottom: 8px;">
                  <span style="font-size: 0.85rem; color: var(--color-secondary-light); font-weight: 600;">${s.interest}</span>
                  <span style="font-size: 1.25rem; font-weight: 800; color: var(--color-primary);">${displayRate}</span>
                </div>

                <p style="font-size: 0.8rem; color: var(--color-text-muted); padding: 4px 8px; background: #fffbeb; border-radius: 4px; border-left: 3px solid #f59e0b;">
                  <strong>${s.example}</strong> <span style="color: #b45309; font-weight: 700;">₹${calculateExampleInterest(rawRate, isSenior)}</span>
                </p>

                <button class="btn btn-secondary select-bank-btn" data-bank="${bank.name}" style="width: 100%; margin-top: 16px; font-size: 0.95rem;">${s.cta}</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    document.getElementById('close-comparator').onclick = () => {
      container.style.display = 'none';
    };

    document.getElementById('comp-senior').onchange = (e) => {
      isSenior = e.target.checked;
      renderContent();
    };

    container.querySelectorAll('.filter-chip').forEach(chip => {
      chip.onclick = () => {
        currentFilter = chip.getAttribute('data-filter');
        renderContent();
      };
    });

    container.querySelectorAll('.select-bank-btn').forEach(btn => {
      btn.onclick = () => {
        const bankName = btn.getAttribute('data-bank');
        container.style.display = 'none';
        if (onSelect) onSelect(bankName);
      };
    });
  };

  renderContent();
}
