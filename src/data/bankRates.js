/**
 * Static Fixed Deposit Rates Data (Representative for Top Indian Banks)
 */

export const BANK_RATES = [
  {
    name: "State Bank of India (SBI)",
    type: "Sarkari (Public Sector)",
    shortTerm: "4.50% - 6.00%", // < 1 year
    mediumTerm: "6.80% - 7.10%", // 1 - 3 years
    longTerm: "6.50% - 7.00%",   // 3 - 5+ years
    seniorCitizenBonus: "+0.50%",
    trustLevel: "Highest (Govt-backed)",
    specialty: "Surakshit aur Bharosemand (Safe and Trusted)"
  },
  {
    name: "HDFC Bank",
    type: "Private Sector",
    shortTerm: "4.50% - 6.00%",
    mediumTerm: "7.10% - 7.25%",
    longTerm: "7.00% - 7.20%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "High (Top Private Bank)",
    specialty: "Accha Munaafa aur Tez Service (Good Profit and Fast Service)"
  },
  {
    name: "Punjab National Bank (PNB)",
    type: "Sarkari (Public Sector)",
    shortTerm: "4.50% - 6.75%",
    mediumTerm: "7.00% - 7.25%",
    longTerm: "6.50% - 7.00%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "Highest (Govt-backed)",
    specialty: "Zyaada Munaafa aur Sarkari Bharosa (Higher Profit with Govt Trust)"
  },
  {
    name: "ICICI Bank",
    type: "Private Sector",
    shortTerm: "4.75% - 6.00%",
    mediumTerm: "7.00% - 7.20%",
    longTerm: "6.90% - 7.10%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "High (Top Private Bank)",
    specialty: "Digital aur Tez Kaam (Digital and Fast Work)"
  },
  {
    name: "Axis Bank",
    type: "Private Sector",
    shortTerm: "4.80% - 6.10%",
    mediumTerm: "7.10% - 7.20%",
    longTerm: "7.00% - 7.20%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "High",
    specialty: "Naye Zamaane ka Bank (Modern Bank)"
  },
  {
    name: "Utkarsh Small Finance Bank",
    type: "Small Finance Bank",
    shortTerm: "4.00% - 7.25%",
    mediumTerm: "8.00% - 8.50%",
    longTerm: "7.50% - 7.75%",
    seniorCitizenBonus: "+0.60%",
    trustLevel: "Medium (RBI Regulated)",
    specialty: "Chote Banks mein Sabse Zyada Munaafa (Highest Profit in Small Banks)"
  },
  {
    name: "AU Small Finance Bank",
    type: "Small Finance Bank",
    shortTerm: "4.50% - 7.25%",
    mediumTerm: "7.75% - 8.00%",
    longTerm: "7.25% - 7.50%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "Medium (RBI Regulated)",
    specialty: "Bharosemand SFB (Reliable SFB)"
  },
  {
    name: "Equitas Small Finance Bank",
    type: "Small Finance Bank",
    shortTerm: "4.50% - 7.50%",
    mediumTerm: "8.00% - 8.50%",
    longTerm: "7.25% - 7.75%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "Medium",
    specialty: "Badiya Interest Rates (Excellent Interest Rates)"
  },
  {
    name: "Bank of Baroda (BoB)",
    type: "Sarkari (Public Sector)",
    shortTerm: "4.50% - 6.00%",
    mediumTerm: "6.75% - 7.25%",
    longTerm: "6.50% - 7.00%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "Highest (Govt-backed)",
    specialty: "Bharosemand aur Purana Bank (Trusted and Old Bank)"
  },
  {
    name: "Canara Bank",
    type: "Sarkari (Public Sector)",
    shortTerm: "4.50% - 6.70%",
    mediumTerm: "6.85% - 7.25%",
    longTerm: "6.70% - 7.10%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "Highest (Govt-backed)",
    specialty: "Sarkari Shanti (Govt Peace of Mind)"
  },
  {
    name: "YES Bank",
    type: "Private Sector",
    shortTerm: "4.50% - 7.25%",
    mediumTerm: "7.50% - 8.00%",
    longTerm: "7.25% - 7.75%",
    seniorCitizenBonus: "+0.50%",
    trustLevel: "Medium-High",
    specialty: "Private Experience aur Acche Rates (Private Experience with Good Rates)"
  }
];

export const RECOMMENDATION_LOGIC = `
- If user wants <1 year (Short Term): Suggest SBI or ICICI for safety and decent rates.
- If user wants 1-3 years (Medium Term): Suggest HDFC or PNB (PNB is best of both worlds: Sarkari + High Rate).
- If user wants the ABSOLUTE HIGHEST PROFIT (Zyada Munaafa): Suggest Utkarsh or Equitas Small Finance Banks (but remind them they are newer than SBI).
- If user wants 5+ years (Long Term): Remind them about Tax Saving FDs.
- Priority for Rural users: PNB and SBI (due to physical branch presence in Gorakhpur and nearby areas).
`;
