(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. LOYALTY PROGRAMS & BEST-TO-WORST VALUATION LADDER
  // -------------------------------------------------------------------------
  const LOYALTY_PROGRAMS = {
    amex_mr: {
      id: 'amex_mr',
      name: 'Amex Membership Rewards',
      short: 'Amex MR',
      unit: 'pts',
      tiers: [
        { rank: 'BEST', label: 'International Business/First Class Airline Partners (ANA, Flying Blue, Virgin Atlantic, Aeroplan)', cpp: 4.5, tip: 'Transfer 1:1 (often with 15%–30% transfer bonuses) for lie-flat international cabins.' },
        { rank: 'GREAT', label: 'High-Value Domestic & Short-Haul Partner Flights (Delta / British Airways Avios)', cpp: 2.0, tip: 'Great for short-haul Avios sweet spots or Delta SkyMiles flash sales.' },
        { rank: 'SOLID', label: 'Charles Schwab Cash-Out (1.1¢) or Amex Travel Flights (1.0¢)', cpp: 1.05, tip: 'Schwab Platinum cardholders can cash out at 1.1¢/pt up to 1M pts/yr.' },
        { rank: 'MEDIOCRE', label: 'Hotel Transfers (Hilton 1:2 / Marriott 1:1) & Gift Cards', cpp: 0.8, tip: 'Generally yields under 1¢/pt unless topping off a high-value stay during a bonus.' },
        { rank: 'WORST', label: 'Statement Credit / Shop with Points (Amazon / Checkout)', cpp: 0.6, tip: 'Avoid: Covering card charges or checking out at Amazon gives just 0.6¢/pt.' }
      ]
    },
    chase_ur: {
      id: 'chase_ur',
      name: 'Chase Ultimate Rewards',
      short: 'Chase UR',
      unit: 'pts',
      tiers: [
        { rank: 'BEST', label: 'World of Hyatt Hotel Transfers & International Business Class (Air France/KLM, Aeroplan, United)', cpp: 2.5, tip: '1:1 transfers to World of Hyatt routinely yield 2.2¢–3.0¢/pt with waived resort fees.' },
        { rank: 'GREAT', label: 'Domestic Airline Transfers (Southwest, United, JetBlue, British Airways)', cpp: 1.8, tip: 'Transfer 1:1 when cash fares spike on domestic routes.' },
        { rank: 'SOLID', label: 'Chase Travel Portal (Points Boost / Sapphire Reserve)', cpp: 1.5, tip: 'Redeem directly in Chase Travel at up to 1.5¢/pt with zero blackout dates.' },
        { rank: 'BASELINE', label: 'Cash Back / Statement Credit / Pay Yourself Back', cpp: 1.0, tip: 'Guaranteed 1.0¢/pt floor—solid backup, though Hyatt transfers deliver 2.5x more.' },
        { rank: 'WORST', label: 'Shop with Points at Checkout (Amazon / Apple)', cpp: 0.8, tip: 'Avoid: Checkout integrations drop Chase points to 0.8¢ each.' }
      ]
    },
    cap1: {
      id: 'cap1',
      name: 'Capital One Miles',
      short: 'Capital One',
      unit: 'miles',
      tiers: [
        { rank: 'BEST', label: 'International Airline Partners (Turkish Miles&Smiles, Flying Blue, Aeroplan, British Airways)', cpp: 2.2, tip: 'Transfer 1:1 to Star Alliance or SkyTeam partners for international business class.' },
        { rank: 'GREAT', label: 'Wyndham / Choice Hotels & Domestic Partner Sweet Spots', cpp: 1.5, tip: 'Transfer 1:1 to Wyndham Rewards or Avianca LifeMiles for strong award pricing.' },
        { rank: 'BASELINE', label: 'Cover Travel Purchases (Purchase Eraser) & Capital One Travel', cpp: 1.0, tip: 'Guaranteed 1.0¢/mile floor to erase any travel charge within 90 days.' },
        { rank: 'MEDIOCRE', label: 'Select Retail Gift Cards', cpp: 0.8, tip: 'Below the 1.0¢ travel eraser baseline—book travel and erase it instead.' },
        { rank: 'WORST', label: 'Non-Travel Cash Back / Statement Credit', cpp: 0.5, tip: 'Avoid: Direct non-travel cash back cuts your miles in half to 0.5¢/mile.' }
      ]
    },
    citi_ty: {
      id: 'citi_ty',
      name: 'Citi ThankYou Points',
      short: 'Citi TYP',
      unit: 'pts',
      tiers: [
        { rank: 'BEST', label: 'International Business Class (EVA Air, Qatar Privilege Club, Flying Blue, Turkish)', cpp: 2.3, tip: '1:1 transfers to EVA Air or Qatar Airways unlock top-tier long-haul business class.' },
        { rank: 'GREAT', label: 'Choice Privileges (1:2 Ratio) & Wyndham Hotel Transfers', cpp: 1.6, tip: 'Strata Premier transfers 1:2 to Choice Hotels—ideal for European city stays.' },
        { rank: 'BASELINE', label: 'Cash Back / Direct Deposit / Citi Travel Portal', cpp: 1.0, tip: 'Guaranteed 1.0¢/pt floor on Strata Premier & Double Cash.' },
        { rank: 'WORST', label: 'Shop with Points (Amazon / Best Buy Checkout)', cpp: 0.8, tip: 'Avoid: Retail checkout integrations reduce point value to 0.8¢.' }
      ]
    },
    bilt: {
      id: 'bilt',
      name: 'Bilt Rewards',
      short: 'Bilt',
      unit: 'pts',
      tiers: [
        { rank: 'BEST', label: 'World of Hyatt & Rent Day Transfer Bonuses (Up to 100% Bonus)', cpp: 2.6, tip: '1:1 transfers to Hyatt plus monthly 1st-of-the-month Rent Day transfer bonuses.' },
        { rank: 'GREAT', label: 'Alaska Airlines, United & Aeroplan 1:1 Transfers', cpp: 1.9, tip: 'Unique 1:1 transfer access to both Alaska Mileage Plan and World of Hyatt.' },
        { rank: 'SOLID', label: 'Bilt Travel Portal (Powered by Expedia)', cpp: 1.25, tip: 'Fixed 1.25¢/pt when booking flights, hotels, or rental cars in the Bilt app.' },
        { rank: 'WORST', label: 'Rent Payment Credit / Amazon Checkout', cpp: 0.55, tip: 'Avoid: Applying points directly toward rent yields only ~0.55¢/pt.' }
      ]
    },
    united: {
      id: 'united',
      name: 'United MileagePlus',
      short: 'United',
      unit: 'miles',
      tiers: [
        { rank: 'BEST', label: 'Star Alliance International Business Class (Polaris / Lufthansa / ANA)', cpp: 2.2, tip: 'Look for Saver Award space on partner airlines to Europe and Asia.' },
        { rank: 'GREAT', label: 'Domestic & Short-Haul Saver Economy (Cardholder XN Inventory)', cpp: 1.4, tip: 'United cardholders get expanded XN Saver space and free checked bags.' },
        { rank: 'BASELINE', label: 'Standard Dynamic Economy Flights', cpp: 1.1, tip: 'Typical everyday return on domestic flights.' },
        { rank: 'WORST', label: 'Cruises, Merchandise & Gift Cards', cpp: 0.55, tip: 'Avoid: Non-flight redemptions yield roughly half the value of flights.' }
      ]
    },
    aa: {
      id: 'aa',
      name: 'American AAdvantage',
      short: 'AAdvantage',
      unit: 'miles',
      tiers: [
        { rank: 'BEST', label: 'Oneworld Partner Business/First Class (Japan Airlines / Qatar Qsuites)', cpp: 2.8, tip: '60k–70k miles one-way in JAL Business or Qatar Qsuites beats $4,500+ cash fares.' },
        { rank: 'GREAT', label: 'AA Web Special Domestic & Caribbean Economy Awards', cpp: 1.6, tip: 'Off-peak domestic flights start from 6,000–7,500 miles one-way.' },
        { rank: 'BASELINE', label: 'Main Cabin Standard Dynamic Flights', cpp: 1.15, tip: 'Solid baseline return on mid-tier domestic flights.' },
        { rank: 'WORST', label: 'AA Hotels, Car Rentals & Lounge Membership', cpp: 0.7, tip: 'Avoid: Non-flight redemptions underperform cash prices.' }
      ]
    },
    delta: {
      id: 'delta',
      name: 'Delta SkyMiles',
      short: 'Delta',
      unit: 'miles',
      tiers: [
        { rank: 'BEST', label: 'Delta SkyMiles Flash Sales (Mexico / Caribbean / Europe Economy)', cpp: 1.6, tip: 'Combine periodic flash sales with the TakeOff 15% Delta Amex card discount.' },
        { rank: 'SOLID', label: 'Domestic Main Cabin Awards with TakeOff 15% Card Discount', cpp: 1.25, tip: 'Eligible Delta Amex cardholders automatically save 15% on Delta award flights.' },
        { rank: 'BASELINE', label: 'Standard Domestic & International Delta One Awards', cpp: 1.05, tip: 'Dynamic pricing tracks cash ticket prices around 1.0–1.1¢/mile.' },
        { rank: 'WORST', label: 'Seat Upgrades & Delta Vacations Packages', cpp: 0.85, tip: 'Typically yields under 1.0¢ per mile.' }
      ]
    },
    southwest: {
      id: 'southwest',
      name: 'Southwest Rapid Rewards',
      short: 'Southwest',
      unit: 'pts',
      tiers: [
        { rank: 'BEST', label: 'Wanna Get Away Sale Fares + Companion Pass Combo', cpp: 2.5, tip: 'Pairing award bookings with a Companion Pass effectively doubles your point value.' },
        { rank: 'GREAT', label: 'Standard Wanna Get Away Flights', cpp: 1.35, tip: 'Points tie directly to base airfare (~1.35¢/pt) with free changes.' },
        { rank: 'BASELINE', label: 'Anytime & Business Select Fares', cpp: 1.15, tip: 'Slightly lower CPP due to higher fare structure.' },
        { rank: 'WORST', label: 'Southwest Hotels, Rental Cars & Gift Cards', cpp: 0.75, tip: 'Avoid: Non-flight redemptions lose ~45% of your points value.' }
      ]
    },
    hyatt: {
      id: 'hyatt',
      name: 'World of Hyatt',
      short: 'Hyatt',
      unit: 'pts',
      tiers: [
        { rank: 'BEST', label: 'Category 1–4 Off-Peak Stays & Luxury Park Hyatt / Alila Resorts', cpp: 2.6, tip: 'Category 1 off-peak nights (3,500 pts) and flagship resorts routinely exceed 2.5¢/pt.' },
        { rank: 'GREAT', label: 'Standard Category 3–6 City & Resort Redemptions', cpp: 1.9, tip: 'Consistent ~1.9¢/pt value with waived resort fees on award stays.' },
        { rank: 'SOLID', label: 'Points + Cash Awards & Suite Upgrades', cpp: 1.4, tip: 'Helpful when conserving points during peak travel dates.' },
        { rank: 'WORST', label: 'Airline Partner Transfers (2.5:1 Ratio)', cpp: 0.7, tip: 'Avoid: Never transfer Hyatt points out to airlines.' }
      ]
    },
    marriott: {
      id: 'marriott',
      name: 'Marriott Bonvoy',
      short: 'Marriott',
      unit: 'pts',
      tiers: [
        { rank: 'BEST', label: '5th Night Free Luxury Stays (St. Regis / Ritz-Carlton / EDITION)', cpp: 1.25, tip: 'Book 5 consecutive award nights to get the 5th night free (20% points savings).' },
        { rank: 'BASELINE', label: 'Standard Mid-Tier & Resort Award Nights', cpp: 0.85, tip: 'Typical dynamic award value across Marriott, Westin, and Courtyard properties.' },
        { rank: 'MEDIOCRE', label: 'Airline Mile Transfers (3:1 + 5k Bonus per 60k)', cpp: 0.65, tip: 'Useful only when topping off hard-to-get airline partner accounts.' },
        { rank: 'WORST', label: 'Gift Cards & Shopping Portal Merchandise', cpp: 0.4, tip: 'Avoid: Retail merchandise drops Bonvoy points to ~0.4¢ each.' }
      ]
    },
    hilton: {
      id: 'hilton',
      name: 'Hilton Honors',
      short: 'Hilton',
      unit: 'pts',
      tiers: [
        { rank: 'BEST', label: '5th Night Free Luxury Resorts (Waldorf Astoria / Conrad)', cpp: 0.9, tip: 'Silver+ elites get the 5th night free on standard room rewards at high-cash resorts.' },
        { rank: 'BASELINE', label: 'Standard Hotel & Airport Stay Redemptions', cpp: 0.55, tip: 'Baseline Hilton Honors valuation (~0.55¢/pt) with no resort fees on award nights.' },
        { rank: 'MEDIOCRE', label: 'Premium Room Rewards & Lyft Rides', cpp: 0.35, tip: 'Dynamic premium rooms yield noticeably less than standard room rewards.' },
        { rank: 'WORST', label: 'Amazon Shop with Points / Airline Transfers', cpp: 0.2, tip: 'Avoid: Amazon checkout values Hilton points at just 0.2¢ each.' }
      ]
    },
    avios: {
      id: 'avios',
      name: 'British Airways Avios',
      short: 'Avios',
      unit: 'Avios',
      tiers: [
        { rank: 'BEST', label: 'Off-Peak Business Class on Partners (Qatar Qsuites / Iberia) & Premium Cabin Sweet Spots', cpp: 2.3, tip: 'Avios are distance-based on partners, so premium cabins on shorter routes often give the best value.' },
        { rank: 'GREAT', label: 'Short-Haul Economy on Partners (American / Alaska / Iberia)', cpp: 1.6, tip: 'Distance-based pricing makes sub-1,500-mile flights cheap in Avios.' },
        { rank: 'SOLID', label: 'Standard British Airways Reward Flights', cpp: 1.2, tip: 'Watch carrier-imposed surcharges on long-haul BA flights, which eat into value.' },
        { rank: 'WORST', label: 'Avios + Cash, Upgrades & Shopping', cpp: 0.8, tip: 'Avoid: mixed cash/Avios and merchandise redemptions are usually poor value.' }
      ]
    },
    cashback: {
      id: 'cashback',
      name: 'Cash Back / Fixed Points',
      short: 'Cash Back',
      unit: 'pts',
      realisticIndex: 0,
      tiers: [
        { rank: 'BEST', label: 'Direct Deposit / Statement Credit / High-Yield Savings Sweep', cpp: 1.0, tip: '100% face value (1.0¢ per point/cent) directly into your bank account or card balance.' },
        { rank: 'SOLID', label: 'Discounted Promotional Gift Cards', cpp: 1.05, tip: 'Occasional 5%–10% gift card sales can slightly beat 1.0¢ face value.' },
        { rank: 'WORST', label: 'Shop with Points at Retail Checkout', cpp: 0.85, tip: 'Some checkout portals discount points—always redeem for statement credit instead.' }
      ]
    }
  };

  // -------------------------------------------------------------------------
  // 2. SHARED TRANSFER PARTNERS FOR MULTI-CARD POOLING
  // -------------------------------------------------------------------------
  const SHARED_TRANSFER_PARTNERS = [
    {
      id: 'ba_avios',
      type: 'airline',
      name: 'British Airways / Iberia / Qatar Avios',
      badge: 'Top Multi-Card Pool',
      ratios: { amex_mr: 1.0, chase_ur: 1.0, cap1: 1.0, bilt: 1.0, avios: 1.0 },
      bestCpp: 2.3,
      baseCpp: 1.4,
      sweetSpot: 'Combine Amex + Chase + Capital One + Bilt into one Avios pool for Qatar Qsuites (70k), AA/Alaska short-hauls, or Iberia off-peak Business to Madrid (34k).'
    },
    {
      id: 'flying_blue',
      type: 'airline',
      name: 'Air France / KLM Flying Blue',
      badge: 'All 5 Banks Pool',
      ratios: { amex_mr: 1.0, chase_ur: 1.0, cap1: 1.0, citi_ty: 1.0, bilt: 1.0 },
      bestCpp: 2.4,
      baseCpp: 1.4,
      sweetSpot: 'All 5 major transferable currencies pool 1:1 into Flying Blue for Promo Rewards to Europe (from 18.75k Economy / 45k–60k Business).'
    },
    {
      id: 'aeroplan',
      type: 'airline',
      name: 'Air Canada Aeroplan',
      badge: 'Star Alliance King',
      ratios: { amex_mr: 1.0, chase_ur: 1.0, cap1: 1.0, bilt: 1.0 },
      bestCpp: 2.3,
      baseCpp: 1.5,
      sweetSpot: 'Pool Amex + Chase + Capital One + Bilt 1:1 for United, Lufthansa, SWISS, ANA, and EVA Air awards with +5k stopovers and zero fuel surcharges.'
    },
    {
      id: 'virgin_atlantic',
      type: 'airline',
      name: 'Virgin Atlantic Flying Club',
      badge: 'All 5 Banks Pool',
      ratios: { amex_mr: 1.0, chase_ur: 1.0, cap1: 1.0, citi_ty: 1.0, bilt: 1.0 },
      bestCpp: 2.6,
      baseCpp: 1.3,
      sweetSpot: 'Pool across all 5 issuers (often with 30%–40% transfer bonuses) for ANA Business/First to Japan or off-peak Delta/Virgin transatlantic flights.'
    },
    {
      id: 'krisflyer',
      type: 'airline',
      name: 'Singapore Airlines KrisFlyer',
      badge: '4 Banks Pool',
      ratios: { amex_mr: 1.0, chase_ur: 1.0, cap1: 1.0, citi_ty: 1.0 },
      bestCpp: 2.2,
      baseCpp: 1.35,
      sweetSpot: 'Combine Amex, Chase, Capital One & Citi 1:1 for Singapore Airlines Business Class Suites/Spontaneous Escapes.'
    },
    {
      id: 'hyatt',
      type: 'hotel',
      name: 'World of Hyatt',
      badge: '#1 Hotel Value',
      ratios: { chase_ur: 1.0, bilt: 1.0, hyatt: 1.0 },
      bestCpp: 2.5,
      baseCpp: 1.9,
      sweetSpot: 'Pool Chase UR + Bilt + Hyatt points 1:1 for Category 1–4 off-peak stays (3,500–12,000 pts) and Park Hyatt / Alila resorts with waived resort fees.'
    },
    {
      id: 'marriott_bonvoy',
      type: 'hotel',
      name: 'Marriott Bonvoy',
      badge: '5th Night Free',
      ratios: { amex_mr: 1.0, chase_ur: 1.0, bilt: 1.0, marriott: 1.0 },
      bestCpp: 1.15,
      baseCpp: 0.85,
      sweetSpot: 'Top off Marriott accounts by combining Amex + Chase + Bilt 1:1 to unlock 5th-Night-Free luxury resort redemptions.'
    },
    {
      id: 'hilton_honors',
      type: 'hotel',
      name: 'Hilton Honors (1:2 Amex Ratio)',
      badge: '2x Points Multiplier',
      ratios: { amex_mr: 2.0, hilton: 1.0 },
      bestCpp: 0.85,
      baseCpp: 0.55,
      sweetSpot: 'Every 1,000 Amex MR points converts to 2,000 Hilton Honors points (even more during Amex transfer bonuses) for 5th-Night-Free Waldorf/Conrad stays.'
    },
    {
      id: 'choice_privileges',
      type: 'hotel',
      name: 'Choice Privileges (1:2 Citi Ratio)',
      badge: '2x Citi Multiplier',
      ratios: { citi_ty: 2.0, amex_mr: 1.0, cap1: 1.0 },
      bestCpp: 1.3,
      baseCpp: 0.85,
      sweetSpot: 'Citi Strata Premier/Elite transfers 1:2 to Choice Hotels—ideal when combined with Amex or Capital One for Nordic/European city hotels.'
    },
    {
      id: 'ihg_rewards',
      type: 'hotel',
      name: 'IHG One Rewards',
      badge: '4th Night Free',
      ratios: { chase_ur: 1.0, bilt: 1.0 },
      bestCpp: 0.85,
      baseCpp: 0.6,
      sweetSpot: 'Pool Chase UR + Bilt 1:1 to top off Kimpton or InterContinental stays (especially when paired with IHG card 4th-night-free).'
    }
  ];

  // -------------------------------------------------------------------------
  // 3. STORAGE KEYS & DATE / FORMAT HELPERS
  // -------------------------------------------------------------------------
  const STORAGE_KEY = 'perkpulse_wallet_v2';
  const GEMINI_KEY_STORAGE = 'perkpulse_gemini_api_key';
  const FIREBASE_CFG_STORAGE = 'perkpulse_firebase_config';
  const RENEWAL_ALERT_DAYS = 90;
  const UI_VERSION = 3;
  const DUE_ALERT_DAYS = 10;
  // Currencies that are NOT bank-transferable, so transfer bonuses never apply to them
  const NON_BONUS_CURRENCIES = ['hyatt', 'marriott', 'hilton', 'ihg_rewards', 'avios'];

  function getTodayIsoDate() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getCurrentYm() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  function shiftYm(ym, deltaMonths) {
    const [y, m] = ym.split('-').map(Number);
    const d = new Date(y, m - 1 + deltaMonths, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function formatYmLabel(ym) {
    const [y, m] = ym.split('-').map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  function formatYmShort(ym) {
    const [y, m] = ym.split('-').map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }

  function formatShortDate(isoStr) {
    if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return '';
    const [y, m, d] = isoStr.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function getPeriodKey(frequency, activeYm) {
    const [y, m] = activeYm.split('-').map(Number);
    if (frequency === 'monthly') return activeYm;
    if (frequency === 'quarterly') return `${y}-Q${Math.ceil(m / 3)}`;
    if (frequency === 'semiannual') return `${y}-H${m <= 6 ? 1 : 2}`;
    return `${y}`;
  }

  function getPeriodDisplay(frequency, activeYm) {
    const [y, m] = activeYm.split('-').map(Number);
    if (frequency === 'monthly') return formatYmShort(activeYm);
    if (frequency === 'quarterly') return `Q${Math.ceil(m / 3)} ${y}`;
    if (frequency === 'semiannual') return `${m <= 6 ? 'Jan–Jun' : 'Jul–Dec'} ${y}`;
    return `${y} Calendar Year`;
  }

  function getAnnualMultiplier(frequency) {
    if (frequency === 'monthly') return 12;
    if (frequency === 'quarterly') return 4;
    if (frequency === 'semiannual') return 2;
    return 1;
  }

  function getOffsetDateStr(daysFromToday) {
    const d = new Date();
    d.setDate(d.getDate() + daysFromToday);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function formatMoney(num) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(Number(num) || 0);
  }

  function formatMoneyExact(num) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(Number(num) || 0);
  }

  function formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(Math.round(Number(num) || 0));
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getOfferExpiryMeta(expiresAt) {
    if (!expiresAt || !/^\d{4}-\d{2}-\d{2}$/.test(expiresAt)) return null;
    const [y, m, d] = expiresAt.split('-').map(Number);
    const expDate = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((expDate - today) / 86400000);
    const formatted = expDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    if (diffDays < 0) {
      return { status: 'expired', diffDays, label: `Expired ${formatted}`, badgeClass: 'bg-rose-100 text-rose-800 border border-rose-200' };
    }
    if (diffDays === 0) {
      return { status: 'soon', diffDays, label: `Expires Today (${formatted})`, badgeClass: 'bg-amber-100 text-amber-900 border border-amber-300' };
    }
    if (diffDays <= 7) {
      return { status: 'soon', diffDays, label: `Expires in ${diffDays}d (${formatted})`, badgeClass: 'bg-amber-100 text-amber-900 border border-amber-300' };
    }
    return { status: 'active', diffDays, label: `Expires ${formatted}`, badgeClass: 'bg-slate-100 text-slate-700 border border-slate-200' };
  }

  // -------------------------------------------------------------------------
  // 4. BALANCE TRANSFER, CREDIT LIMIT & UTILIZATION CALCULATIONS
  // -------------------------------------------------------------------------
  function createDefaultBalanceTransfer() {
    return {
      expiresAt: '',
      feePct: 0,
      promoApr: 0,
      months: 0,
      stdApr: 0,
      active: false,
      balance: 0,
      transferDate: '',
      deferred: false,
      deferredEnds: '',
      deferredInterest: 0,
      deferredMonthly: 0
    };
  }

  function normalizeBalanceTransfer(bt) {
    if (!bt || typeof bt !== 'object') return createDefaultBalanceTransfer();
    return {
      expiresAt: /^\d{4}-\d{2}-\d{2}$/.test(String(bt.expiresAt || '').trim()) ? String(bt.expiresAt).trim() : '',
      feePct: Math.max(0, Number(bt.feePct) || 0),
      promoApr: Math.max(0, Number(bt.promoApr) || 0),
      months: Math.max(0, Math.round(Number(bt.months) || 0)),
      stdApr: Math.max(0, Number(bt.stdApr) || 0),
      active: Boolean(bt.active),
      balance: Math.max(0, Number(bt.balance) || 0),
      transferDate: /^\d{4}-\d{2}-\d{2}$/.test(String(bt.transferDate || '').trim()) ? String(bt.transferDate).trim() : '',
      deferred: Boolean(bt.deferred),
      deferredEnds: /^\d{4}-\d{2}-\d{2}$/.test(String(bt.deferredEnds || '').trim()) ? String(bt.deferredEnds).trim() : '',
      deferredInterest: Math.max(0, Number(bt.deferredInterest) || 0),
      deferredMonthly: Math.max(0, Number(bt.deferredMonthly) || 0)
    };
  }

  function calcAmortizedInterest(principal, annualAprPct, months) {
    if (principal <= 0 || months <= 0 || annualAprPct <= 0) return 0;
    const r = (annualAprPct / 100) / 12;
    const pmt = (principal * r) / (1 - Math.pow(1 + r, -months));
    return Math.max(0, pmt * months - principal);
  }

  function getCardBalanceTransferInfo(card) {
    const bt = normalizeBalanceTransfer(card.balanceTransfer);
    const hasAnyData = Boolean(
      bt.expiresAt || bt.feePct > 0 || bt.months > 0 || bt.stdApr > 0 || bt.active || bt.balance > 0
    );
    if (!hasAnyData) return null;

    const offerExpiryMeta = getOfferExpiryMeta(bt.expiresAt);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let promoEndDateIso = '';
    let promoEndLabel = '';
    let promoDaysLeft = null;
    let promoProgressPct = 0;
    let isPromoEndingSoon = false;
    let isPromoExpired = false;

    if (bt.active && bt.months > 0) {
      const startStr = bt.transferDate || getTodayIsoDate();
      const [sy, sm, sd] = startStr.split('-').map(Number);
      const startDt = new Date(sy, sm - 1, sd);
      const endDt = new Date(sy, sm - 1 + bt.months, sd);

      promoEndDateIso = `${endDt.getFullYear()}-${String(endDt.getMonth() + 1).padStart(2, '0')}-${String(endDt.getDate()).padStart(2, '0')}`;
      promoEndLabel = endDt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      const totalDays = Math.max(1, Math.round((endDt - startDt) / 86400000));
      promoDaysLeft = Math.round((endDt - today) / 86400000);
      const elapsed = Math.max(0, Math.min(totalDays, totalDays - promoDaysLeft));
      promoProgressPct = Math.max(3, Math.min(100, Math.round((elapsed / totalDays) * 100)));
      isPromoExpired = promoDaysLeft < 0;
      isPromoEndingSoon = promoDaysLeft >= 0 && promoDaysLeft <= 60;
    }

    const feeDollars = bt.balance * (bt.feePct / 100);
    const promoInterest = calcAmortizedInterest(bt.balance, bt.promoApr, bt.months);
    const stdInterest = calcAmortizedInterest(bt.balance, bt.stdApr, bt.months);
    const grossInterestSaved = Math.max(0, stdInterest - promoInterest);
    const netSavings = grossInterestSaved - feeDollars;
    const monthlyPayoffTarget = bt.months > 0 && bt.balance > 0 ? Math.ceil(bt.balance / bt.months) : bt.balance;

    // deferred interest: pay the whole promo balance before the end date or back interest is charged
    let def = null;
    if (bt.active && bt.deferred && bt.deferredEnds && bt.balance > 0) {
      const [ey, em, ed] = bt.deferredEnds.split('-').map(Number);
      const endDt = new Date(ey, em - 1, ed);
      const target = new Date(ey, em - 1, ed - 7);       // safety margin: payment must post before the end date
      const daysLeft = Math.round((endDt - today) / 86400000);
      let day = Number(card.dueDay) || 0;
      if (!day && /^\d{4}-\d{2}-(\d{2})$/.test(String(card.dueDate || ''))) day = Number(String(card.dueDate).slice(8, 10));
      let payments = 0;
      if (day > 0) {
        for (let k = 0; k < 40; k++) {
          const d = new Date(today.getFullYear(), today.getMonth() + k, Math.min(day, 28));
          if (d > today && d <= target) payments++;
          if (d > target) break;
        }
      } else {
        payments = Math.floor(Math.max(0, Math.round((target - today) / 86400000)) / 30);
      }
      const planned = bt.deferredMonthly > 0 ? bt.deferredMonthly * payments : 0;
      const shortfall = bt.deferredMonthly > 0 ? Math.max(0, bt.balance - planned) : null;
      def = {
        endLabel: endDt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        daysLeft, expired: daysLeft < 0, payments,
        needPerMonth: payments > 0 ? Math.ceil(bt.balance / payments) : bt.balance,
        interestAtRisk: bt.deferredInterest, shortfall,
        onTrack: shortfall === null ? null : shortfall <= 0.5
      };
    }

    return {
      ...bt,
      deferredInfo: def,
      offerExpiryMeta,
      promoEndDateIso,
      promoEndLabel,
      promoDaysLeft,
      promoProgressPct,
      isPromoEndingSoon,
      isPromoExpired,
      feeDollars,
      promoInterest,
      stdInterest,
      grossInterestSaved,
      netSavings,
      monthlyPayoffTarget
    };
  }

  function getCardUtilizationInfo(card) {
    const creditLimit = Math.max(0, Number(card.creditLimit) || 0);
    const bt = normalizeBalanceTransfer(card.balanceTransfer);
    const usedBalance = bt.active ? Math.max(0, bt.balance) : 0;
    const availableCredit = Math.max(0, creditLimit - usedBalance);
    const utilizationPct = creditLimit > 0
      ? Math.round((usedBalance / creditLimit) * 1000) / 10
      : 0;
    const barWidthPct = Math.min(100, Math.max(usedBalance > 0 ? 3 : 0, Math.round(utilizationPct)));

    let barColor = 'bg-emerald-500';
    let textColor = 'text-emerald-700';
    let badgeClass = 'bg-emerald-50 text-emerald-800 border border-emerald-200';
    if (utilizationPct >= 70) {
      barColor = 'bg-rose-500';
      textColor = 'text-rose-700';
      badgeClass = 'bg-rose-50 text-rose-800 border border-rose-200';
    } else if (utilizationPct >= 30) {
      barColor = 'bg-amber-500';
      textColor = 'text-amber-800';
      badgeClass = 'bg-amber-50 text-amber-800 border border-amber-200';
    } else if (usedBalance > 0) {
      barColor = 'bg-sky-600';
      textColor = 'text-sky-800';
      badgeClass = 'bg-sky-50 text-sky-800 border border-sky-200';
    }

    return {
      creditLimit,
      hasActiveBt: bt.active && usedBalance > 0,
      usedBalance,
      availableCredit,
      utilizationPct,
      barWidthPct,
      barColor,
      textColor,
      badgeClass
    };
  }

  function getPortfolioCreditSummary(cards) {
    let totalLimit = 0;
    let totalActiveBtBalance = 0;
    let activeBtCount = 0;

    for (const c of (cards || [])) {
      const u = getCardUtilizationInfo(c);
      totalLimit += u.creditLimit;
      if (u.hasActiveBt) {
        totalActiveBtBalance += u.usedBalance;
        activeBtCount++;
      }
    }

    const totalAvailableCredit = Math.max(0, totalLimit - totalActiveBtBalance);
    const portfolioUtilizationPct = totalLimit > 0
      ? Math.round((totalActiveBtBalance / totalLimit) * 1000) / 10
      : 0;

    return {
      totalLimit,
      totalActiveBtBalance,
      totalAvailableCredit,
      portfolioUtilizationPct,
      activeBtCount
    };
  }

  function getCardRenewalInfo(card, activeYm) {
    const paidStr = (card.feePaidDate || '').trim();
    if (!paidStr || !/^\d{4}-\d{2}-\d{2}$/.test(paidStr)) return null;

    const [py, pm, pd] = paidStr.split('-').map(Number);
    const paidDate = new Date(py, pm - 1, pd);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let nextRenewal = new Date(py + 1, pm - 1, pd);
    while (nextRenewal < today) {
      nextRenewal = new Date(nextRenewal.getFullYear() + 1, nextRenewal.getMonth(), nextRenewal.getDate());
    }
    const cycleStart = new Date(nextRenewal.getFullYear() - 1, nextRenewal.getMonth(), nextRenewal.getDate());

    const totalCycleDays = Math.max(1, Math.round((nextRenewal - cycleStart) / 86400000));
    const daysRemaining = Math.max(0, Math.round((nextRenewal - today) / 86400000));
    const elapsedDays = Math.max(0, Math.min(totalCycleDays, totalCycleDays - daysRemaining));
    const progressPct = Math.max(2, Math.min(100, Math.round((elapsedDays / totalCycleDays) * 100)));

    const inRenewalWindow = daysRemaining <= RENEWAL_ALERT_DAYS;
    const isUrgent = daysRemaining <= 30;
    const nextRenewalLabel = nextRenewal.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const paidLabel = paidDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const yearKey = getPeriodKey('annual', activeYm || getCurrentYm());
    const unusedAnnualBenefits = (card.benefits || []).filter(b => b.frequency === 'annual' && (Number(b.periodYears) || 1) <= 1 && !Boolean(b.claimedPeriods?.[yearKey]));
    const unusedAnnualValue = unusedAnnualBenefits.reduce((s, b) => s + (Number(b.amount) || 0), 0);

    let countdownText = `Renews in ${daysRemaining} days`;
    if (daysRemaining === 0) countdownText = 'Renews Today';
    else if (daysRemaining === 1) countdownText = 'Renews Tomorrow';

    return {
      paidStr,
      paidLabel,
      nextRenewalLabel,
      daysRemaining,
      progressPct,
      inRenewalWindow,
      isUrgent,
      countdownText,
      unusedAnnualBenefits,
      unusedAnnualValue
    };
  }

  // Exact balance for a month, or the latest earlier balance carried forward.
  function getCardPointsMeta(card, ym) {
    const h = card.pointsHistory || {};
    if (Object.prototype.hasOwnProperty.call(h, ym)) {
      return { pts: Number(h[ym]) || 0, carried: false, fromYm: ym };
    }
    const keys = Object.keys(h).filter(k => /^\d{4}-\d{2}$/.test(k) && k < ym).sort();
    if (keys.length > 0) {
      const k = keys[keys.length - 1];
      return { pts: Number(h[k]) || 0, carried: true, fromYm: k };
    }
    return { pts: 0, carried: false, fromYm: '' };
  }

  function getCardPointsForMonth(card, ym) {
    return getCardPointsMeta(card, ym).pts;
  }

  function getProgram(currencyId) {
    return LOYALTY_PROGRAMS[currencyId] || LOYALTY_PROGRAMS.chase_ur;
  }

  function getCardPointsValuation(card, ym) {
    const prog = getProgram(card.currencyId);
    const meta = getCardPointsMeta(card, ym);
    const pts = meta.pts;
    const bestTier = prog.tiers[0];
    const realisticTier = prog.tiers[getRealisticIndex(prog)];
    const worstTier = prog.tiers[prog.tiers.length - 1];

    const bestUsd = (pts * bestTier.cpp) / 100;
    const realisticUsd = (pts * realisticTier.cpp) / 100;
    const worstUsd = (pts * worstTier.cpp) / 100;

    return {
      prog,
      pts,
      bestTier,
      realisticTier,
      worstTier,
      bestUsd,
      realisticUsd,
      worstUsd,
      primaryUsd: realisticUsd,
      carried: meta.carried,
      fromYm: meta.fromYm,
      spreadUsd: Math.max(0, bestUsd - worstUsd)
    };
  }

  function getCardBenefitBreakdown(card, activeYm) {
    const yearPrefix = activeYm.split('-')[0];
    let realizedCreditsYtd = 0;
    let unclaimedCurrentPeriodCredits = 0;
    let multiYearEligible = 0;

    for (const ben of (card.benefits || [])) {
      const amt = Number(ben.amount) || 0;
      const claimed = ben.claimedPeriods || {};
      for (const key of Object.keys(claimed)) {
        if (claimed[key] && key.startsWith(yearPrefix)) {
          realizedCreditsYtd += amt;
        }
      }
      const activePeriodKey = getPeriodKey(ben.frequency, activeYm);
      if (!claimed[activePeriodKey]) {
        // Once-every-N-years perks (Global Entry etc.) are not a recurring "open" credit
        if ((Number(ben.periodYears) || 1) > 1) multiYearEligible += amt;
        else unclaimedCurrentPeriodCredits += amt;
      }
    }

    let realizedOffersYtd = 0;
    let pendingOffersTotal = 0;
    for (const off of (card.offers || [])) {
      const val = getOfferUsdValue(off, card);
      if (off.redeemed) {
        const redYear = (off.redeemedDate && /^\d{4}/.test(off.redeemedDate))
          ? off.redeemedDate.slice(0, 4)
          : yearPrefix;
        if (redYear === yearPrefix) {
          realizedOffersYtd += val;
        }
      } else {
        const meta = getOfferExpiryMeta(off.expiresAt);
        if (!meta || meta.status !== 'expired') {
          pendingOffersTotal += val;
        }
      }
    }

    return {
      realizedCreditsYtd,
      realizedOffersYtd,
      realizedTotalYtd: realizedCreditsYtd + realizedOffersYtd,
      unclaimedCurrentPeriodCredits,
      pendingOffersTotal,
      multiYearEligible,
      availablePendingTotal: unclaimedCurrentPeriodCredits + pendingOffersTotal
    };
  }

  function getCardMaxAnnualCredits(card) {
    return (card.benefits || []).reduce((sum, ben) => {
      const years = Math.max(1, Number(ben.periodYears) || 1);
      return sum + ((Number(ben.amount) || 0) * getAnnualMultiplier(ben.frequency)) / years;
    }, 0);
  }

  // Portfolio version: perks shared across cards (e.g. Global Entry) are counted once.
  function getPortfolioMaxAnnualCredits(cards) {
    let total = 0;
    const groupBest = {};
    for (const card of (cards || [])) {
      for (const ben of (card.benefits || [])) {
        const years = Math.max(1, Number(ben.periodYears) || 1);
        const annualized = ((Number(ben.amount) || 0) * getAnnualMultiplier(ben.frequency)) / years;
        if (ben.sharedGroup) {
          groupBest[ben.sharedGroup] = Math.max(groupBest[ben.sharedGroup] || 0, annualized);
        } else {
          total += annualized;
        }
      }
    }
    return total + Object.values(groupBest).reduce((s, v) => s + v, 0);
  }

  // -------------------------------------------------------------------------
  // 4B. VALUE MODEL, ENHANCED UTILIZATION, DUE DATES, ACTIONS & DATA HEALTH (v3)
  // -------------------------------------------------------------------------
  function getRealisticIndex(prog) {
    return Number.isInteger(prog.realisticIndex) ? prog.realisticIndex : Math.min(1, prog.tiers.length - 1);
  }

  function getRealisticCpp(prog) {
    return prog.tiers[getRealisticIndex(prog)].cpp;
  }

  // Dollar value of an offer. Points offers are converted at the card program's realistic rate.
  // "likelyAmount" lets you record what you will really get (e.g. 4% of a $60 spend, not the $250 cap).
  function getOfferUsdValue(off, card) {
    const likelyRaw = off.likelyAmount;
    if (likelyRaw !== '' && likelyRaw != null && Number.isFinite(Number(likelyRaw))) {
      return Math.max(0, Number(likelyRaw));
    }
    const amt = Number(off.amount) || 0;
    if (off.unit === 'pts') {
      const prog = getProgram(card ? card.currencyId : 'cashback');
      return Math.round(amt * getRealisticCpp(prog)) / 100;
    }
    return amt;
  }

  // "7% back, limit $250" offers are entered at their cap, not at what you will realistically earn.
  function isCapOffer(off) {
    if (!off || off.unit === 'pts') return false;
    if (off.likelyAmount !== '' && off.likelyAmount != null) return false;
    const txt = `${off.title || ''} ${off.notes || ''}`;
    const rateM = txt.match(/(\d+(?:\.\d+)?)\s*%\s*(?:cash\s*)?back/i);
    const capM = txt.match(/(?:limit|up\s*to|maximum|max)\b[^.$]{0,25}\$\s?(\d+(?:\.\d+)?)/i);
    if (!rateM || !capM) return false;
    const rate = Number(rateM[1]) / 100;
    const cap = Number(capM[1]);
    // Only flag when you would have to spend a lot to ever earn the cap (small caps are realistic)
    return rate > 0 && cap / rate >= 750;
  }

  function formatOfferReward(off, card) {
    const amt = Number(off.amount) || 0;
    if (isCapOffer(off)) return `up to $${amt} back`;
    if (off.unit === 'pts') {
      return `+${formatNumber(amt)} pts (~${formatMoney(getOfferUsdValue(off, card))})`;
    }
    const usd = getOfferUsdValue(off, card);
    if (off.likelyAmount !== '' && off.likelyAmount != null && usd !== amt) {
      return `~$${usd} likely (cap $${amt})`;
    }
    return `+$${amt}`;
  }

  function parseIsoLocal(iso) {
    const m = String(iso || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function formatDateNoYear(d) {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function getTodayLocal() {
    const fromIso = parseIsoLocal(getTodayIsoDate());
    if (fromIso) return fromIso;
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function makeClampedDate(year, monthIdx, day) {
    const lastDay = new Date(year, monthIdx + 1, 0).getDate();
    return new Date(year, monthIdx, Math.min(Math.max(1, day), lastDay));
  }

  function toCycleKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function daysBetweenLocal(fromDate, toDate) {
    const u1 = Date.UTC(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
    const u2 = Date.UTC(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());
    return Math.round((u2 - u1) / 86400000);
  }

  function getCardDueDateInfo(card) {
    const today = getTodayLocal();
    const dueDayRaw = Number(card.dueDay) || 0;
    const dueDay = dueDayRaw >= 1 && dueDayRaw <= 31 ? Math.floor(dueDayRaw) : 0;
    const exactDate = parseIsoLocal(card.dueDate);
    const stmtBal = Math.max(0, Number(card.statementBalance) || 0);
    const lastPaid = String(card.lastPaidDueKey || '').trim();

    let targetDate = null;
    let cycleKey = '';
    let source = '';

    if (exactDate) {
      const daysExact = daysBetweenLocal(today, exactDate);
      const exactKey = toCycleKey(exactDate);
      const paidExact = lastPaid === exactKey;
      if (daysExact >= -14 || !dueDay || !paidExact) {
        targetDate = exactDate;
        cycleKey = exactKey;
        source = 'exact';
      }
    }

    if (!targetDate && dueDay > 0) {
      const thisMonthDue = makeClampedDate(today.getFullYear(), today.getMonth(), dueDay);
      const thisKey = toCycleKey(thisMonthDue);
      const daysThis = daysBetweenLocal(today, thisMonthDue);
      const paidThis = lastPaid === thisKey;

      if (daysThis >= 0) {
        targetDate = thisMonthDue;
        cycleKey = thisKey;
      } else if (daysThis >= -7 && !paidThis && stmtBal > 0) {
        targetDate = thisMonthDue;
        cycleKey = thisKey;
      } else {
        targetDate = makeClampedDate(today.getFullYear(), today.getMonth() + 1, dueDay);
        cycleKey = toCycleKey(targetDate);
      }
      source = 'monthly';
    }

    if (!targetDate) return null;

    const daysUntil = daysBetweenLocal(today, targetDate);
    const isPaid = lastPaid === cycleKey;
    const isOverdue = !isPaid && daysUntil < 0;
    const isDueSoon = !isPaid && daysUntil <= DUE_ALERT_DAYS;
    const isUrgent = !isPaid && daysUntil <= 3;

    let countdownText = '';
    if (isPaid) countdownText = `Paid (${formatDateNoYear(targetDate)})`;
    else if (daysUntil < 0) countdownText = `Overdue ${Math.abs(daysUntil)}d`;
    else if (daysUntil === 0) countdownText = 'Due Today!';
    else if (daysUntil === 1) countdownText = 'Due Tomorrow';
    else countdownText = `Due in ${daysUntil}d`;

    let badgeClass = 'bg-slate-100 text-slate-700 border-slate-200';
    if (isPaid) badgeClass = 'bg-emerald-50 text-emerald-800 border-emerald-200';
    else if (isOverdue || isUrgent) badgeClass = 'bg-rose-100 text-rose-800 border-rose-200';
    else if (daysUntil <= 7) badgeClass = 'bg-amber-100 text-amber-900 border-amber-200';
    else if (isDueSoon) badgeClass = 'bg-sky-100 text-sky-900 border-sky-200';

    return {
      targetDate,
      dateLabel: formatDateNoYear(targetDate),
      cycleKey,
      daysUntil,
      isPaid,
      isOverdue,
      isDueSoon,
      isUrgent,
      countdownText,
      badgeClass,
      source,
      statementBalance: stmtBal
    };
  }

  function formatUtilPct(pct) {
    if (!pct || pct <= 0) return '0%';
    if (pct < 10 && Math.abs(pct - Math.round(pct)) >= 0.05) return `${pct.toFixed(1)}%`;
    return `${Math.round(pct)}%`;
  }

  // Utilization = statement balance (unless paid) combined with any active balance transfer.
  function getEnhancedCardUtil(card) {
    const base = getCardUtilizationInfo(card);
    const due = getCardDueDateInfo(card);
    const creditLimit = Math.max(0, Number(base.creditLimit || card.creditLimit) || 0);
    const activeBtBalance = base.hasActiveBt ? Math.max(0, Number(base.usedBalance) || 0) : 0;
    const rawStmtBalance = Math.max(0, Number(card.statementBalance) || 0);
    const isStmtPaid = due ? due.isPaid : (String(card.lastPaidDueKey || '') === state.activeMonth);
    const effectiveStmtBalance = isStmtPaid ? 0 : rawStmtBalance;
    const stmtIncludesBt = card.statementIncludesBt !== false;

    const usedBalance = stmtIncludesBt
      ? Math.max(effectiveStmtBalance, activeBtBalance)
      : effectiveStmtBalance + activeBtBalance;

    const utilizationPct = creditLimit > 0 ? Math.round((usedBalance / creditLimit) * 1000) / 10 : 0;
    const availableCredit = Math.max(0, creditLimit - usedBalance);
    const barWidthPct = usedBalance > 0 ? Math.min(100, Math.max(3, Math.round(utilizationPct))) : 0;

    let barColor = 'bg-emerald-500';
    let badgeClass = 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (utilizationPct >= 70) {
      barColor = 'bg-rose-500';
      badgeClass = 'bg-rose-100 text-rose-800 border-rose-200';
    } else if (utilizationPct >= 30) {
      barColor = 'bg-amber-500';
      badgeClass = 'bg-amber-100 text-amber-900 border-amber-200';
    } else if (activeBtBalance > 0 && effectiveStmtBalance === 0) {
      barColor = 'bg-sky-600';
      badgeClass = 'bg-sky-100 text-sky-900 border-sky-200';
    }

    return {
      creditLimit,
      rawStmtBalance,
      effectiveStmtBalance,
      activeBtBalance,
      hasActiveBt: Boolean(base.hasActiveBt && activeBtBalance > 0),
      hasStatementBalance: effectiveStmtBalance > 0,
      isStmtPaid,
      stmtIncludesBt,
      usedBalance,
      availableCredit,
      utilizationPct,
      utilizationLabel: formatUtilPct(utilizationPct),
      barWidthPct,
      barColor,
      badgeClass
    };
  }

  // What is actually due this cycle. On a card with an active balance transfer the promo balance is
  // not due in full, so the minimum payment (or the non-promo part) is the amount to pay.
  function getPayDueInfo(card) {
    const stmt = Math.max(0, Number(card.statementBalance) || 0);
    const u = getEnhancedCardUtil(card);
    const bt = u.hasActiveBt ? u.activeBtBalance : 0;
    if (!(bt > 0) || stmt <= 0) return { partial: false, amount: stmt, label: 'Statement', stmt, bt: 0, nonPromo: stmt, minPay: Number(card.minimumPayment) || 0 };
    const nonPromo = card.statementIncludesBt !== false ? Math.max(0, stmt - bt) : stmt;
    const minPay = Math.max(0, Number(card.minimumPayment) || 0);
    let amount = 0, label = 'Minimum only';
    if (minPay > 0) { amount = minPay; label = 'Min due'; }
    else if (nonPromo > 0) { amount = nonPromo; label = 'Due excl. promo'; }
    return { partial: true, amount, label, stmt, bt, nonPromo, minPay };
  }

  function getEnhancedPortfolioCreditSummary(cards) {
    let totalLimit = 0;
    let totalUsed = 0;
    let totalStmtBalance = 0;
    let totalActiveBtBalance = 0;
    let dueSoonCount = 0;

    for (const card of (cards || [])) {
      const u = getEnhancedCardUtil(card);
      totalLimit += u.creditLimit;
      totalUsed += u.usedBalance;
      totalStmtBalance += u.effectiveStmtBalance;
      totalActiveBtBalance += u.activeBtBalance;
      const due = getCardDueDateInfo(card);
      if (due && due.isDueSoon) dueSoonCount++;
    }

    const totalAvailableCredit = Math.max(0, totalLimit - totalUsed);
    const portfolioUtilizationPct = totalLimit > 0 ? Math.round((totalUsed / totalLimit) * 1000) / 10 : 0;

    return {
      totalLimit,
      totalUsed,
      totalStmtBalance,
      totalActiveBtBalance,
      totalAvailableCredit,
      portfolioUtilizationPct,
      utilizationLabel: formatUtilPct(portfolioUtilizationPct),
      dueSoonCount
    };
  }

  // How much of the statement balance to pay down to reach a target utilization (default 10%).
  function getPaydownToTarget(card, targetPct = 10) {
    const u = getEnhancedCardUtil(card);
    if (u.creditLimit <= 0 || u.effectiveStmtBalance <= 0) return 0;
    const target = (u.creditLimit * targetPct) / 100;
    return Math.max(0, Math.min(u.effectiveStmtBalance, Math.ceil(u.usedBalance - target)));
  }

  function getPeriodEndDate(frequency, ym) {
    const [y, m] = ym.split('-').map(Number);
    if (frequency === 'monthly') return new Date(y, m, 0);
    if (frequency === 'quarterly') return new Date(y, Math.ceil(m / 3) * 3, 0);
    if (frequency === 'semiannual') return new Date(y, m <= 6 ? 6 : 12, 0);
    return new Date(y, 12, 0);
  }

  function urgencyForDays(daysLeft) {
    if (daysLeft == null) return 'later';
    if (daysLeft <= 7) return 'now';
    if (daysLeft <= 30) return 'soon';
    return 'later';
  }

  // Ranked "what should I do next" list. Always uses TODAY's real period, not the browsed month.
  function getActionItems() {
    const today = getTodayLocal();
    const curYm = getCurrentYm();
    const curYear = curYm.slice(0, 4);
    const items = [];
    const summary = {
      annualFarCount: 0,
      annualFarValue: 0,
      noExpiryOfferCount: 0,
      noExpiryOfferValue: 0,
      expiredCount: 0,
      expiredValue: 0,
      daysToYearEnd: daysBetweenLocal(today, new Date(today.getFullYear(), 11, 31))
    };

    const claimedGroups = new Set();
    for (const c of state.cards) {
      for (const b of (c.benefits || [])) {
        if (b.sharedGroup && Object.keys(b.claimedPeriods || {}).some(k => b.claimedPeriods[k] && k.startsWith(curYear))) {
          claimedGroups.add(b.sharedGroup);
        }
      }
    }
    const seenGroups = new Set();

    for (const card of state.cards) {
      // ---- recurring credits
      for (const b of (card.benefits || [])) {
        const amt = Number(b.amount) || 0;
        if (amt <= 0) continue;
        const key = getPeriodKey(b.frequency, curYm);
        if (b.claimedPeriods?.[key]) continue;

        if ((Number(b.periodYears) || 1) > 1) {
          const grp = b.sharedGroup || b.id;
          if (claimedGroups.has(grp) || seenGroups.has(grp)) continue;
          seenGroups.add(grp);
          items.push({
            id: `multi:${grp}`, kind: 'multiyear', urgency: 'later', daysLeft: null, valueUsd: amt,
            cardId: card.id, cardName: card.name, benefitId: b.id, periodKey: key,
            title: `${b.title}`,
            detail: `Once per ${b.periodYears} years. Only one card needs to claim it, so use whichever card you'll pay the fee with.`,
            dateLabel: ''
          });
          continue;
        }

        const end = getPeriodEndDate(b.frequency, curYm);
        const daysLeft = daysBetweenLocal(today, end);
        if ((b.frequency === 'annual' || b.frequency === 'semiannual') && daysLeft > 90) {
          summary.annualFarCount++;
          summary.annualFarValue += amt;
          continue;
        }
        items.push({
          id: `credit:${card.id}:${b.id}:${key}`, kind: 'credit', urgency: urgencyForDays(daysLeft), daysLeft,
          valueUsd: amt, cardId: card.id, cardName: card.name, benefitId: b.id, periodKey: key,
          title: b.title,
          detail: b.instructions || '',
          dateLabel: `resets ${formatDateNoYear(new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1))}`
        });
      }

      // ---- perks that still need activating (memberships, enrollments)
      for (const pk of (card.perks || [])) {
        if (pk.activation !== 'needed') continue;
        items.push({
          id: `perk:${card.id}:${pk.id}`, kind: 'perk', urgency: 'soon', daysLeft: null, valueUsd: 0,
          cardId: card.id, cardName: card.name, perkId: pk.id,
          title: `Activate: ${pk.name}`,
          detail: pk.notes || 'Card perks like this usually need a one-time enrollment on the issuer site.',
          dateLabel: ''
        });
      }

      // ---- merchant offers
      for (const off of (card.offers || [])) {
        if (off.redeemed) continue;
        const val = getOfferUsdValue(off, card);
        const meta = getOfferExpiryMeta(off.expiresAt);
        if (!meta) {
          if (val > 0) { summary.noExpiryOfferCount++; summary.noExpiryOfferValue += val; }
          continue;
        }
        if (meta.status === 'expired') {
          if (val > 0) { summary.expiredCount++; summary.expiredValue += val; }
          continue;
        }
        if (val <= 0 || meta.diffDays > 60) continue;
        items.push({
          id: `offer:${card.id}:${off.id}`, kind: 'offer', urgency: urgencyForDays(meta.diffDays), daysLeft: meta.diffDays,
          valueUsd: val, cardId: card.id, cardName: card.name, offerId: off.id,
          title: off.title, detail: off.notes || '', dateLabel: `expires ${formatDateNoYear(parseIsoLocal(off.expiresAt))}`,
          isPoints: off.unit === 'pts', isCap: isCapOffer(off)
        });
      }

      // ---- payment due
      const due = getCardDueDateInfo(card);
      if (due && due.isDueSoon && !due.isPaid) {
        items.push({
          id: `pay:${card.id}:${due.cycleKey}`, kind: 'pay', urgency: due.daysUntil <= 7 ? 'now' : 'soon', daysLeft: due.daysUntil,
          valueUsd: (() => { const pd = getPayDueInfo(card); return pd.partial ? pd.amount : due.statementBalance; })(), cardId: card.id, cardName: card.name,
          title: (() => {
            const pd = getPayDueInfo(card);
            if (pd.partial) return pd.amount > 0 ? `Pay ${formatMoneyExact(pd.amount)} (${pd.label.toLowerCase()}). ${formatMoneyExact(pd.bt)} promo balance is not due in full` : 'Pay the minimum (promo balance transfer is not due in full)';
            return due.statementBalance > 0 ? `Pay statement balance ${formatMoneyExact(due.statementBalance)}` : 'Payment due (no balance entered)';
          })(),
          detail: due.countdownText, dateLabel: `due ${due.dateLabel}`
        });
      }

      // ---- deferred interest deadline
      {
        const bti = getCardBalanceTransferInfo(card);
        const di = bti && bti.deferredInfo;
        if (di && !di.expired && (di.daysLeft <= 120 || di.onTrack === false)) {
          const short = di.shortfall !== null && di.shortfall > 0.5;
          items.push({
            id: `deferred:${card.id}:${bti.deferredEnds}`, kind: 'bt', urgency: di.daysLeft <= 30 || short ? 'now' : 'soon', daysLeft: di.daysLeft,
            valueUsd: di.interestAtRisk || 0, cardId: card.id, cardName: card.name,
            title: short
              ? `Deferred interest: at ${formatMoneyExact(bti.deferredMonthly)}/mo you'll still owe ${formatMoneyExact(di.shortfall)} on ${di.endLabel}. Pay ${formatMoneyExact(di.needPerMonth)}/mo`
              : `Deferred interest: pay ${formatMoneyExact(bti.balance)} in full by ${di.endLabel}${di.payments > 0 ? ` (${formatMoneyExact(di.needPerMonth)}/mo over ${di.payments} payments)` : ''}`,
            detail: di.interestAtRisk > 0 ? `${formatMoneyExact(di.interestAtRisk)} back interest is charged if any balance remains` : 'Back interest is charged if any balance remains',
            dateLabel: `by ${di.endLabel}`
          });
        }
      }

      // ---- high utilization
      const util = getEnhancedCardUtil(card);
      if (util.creditLimit > 0 && util.utilizationPct >= 30 && util.effectiveStmtBalance > 0) {
        const pay = getPaydownToTarget(card, 10);
        items.push({
          id: `util:${card.id}`, kind: 'util', urgency: 'soon', daysLeft: due ? due.daysUntil : null,
          valueUsd: pay, cardId: card.id, cardName: card.name,
          title: `Utilization is ${util.utilizationLabel}. Pay ${formatMoney(pay)} before the statement closes to reach 10%`,
          detail: 'Issuers report the balance on your statement closing date, so pay down before it closes, not just before the due date.',
          dateLabel: ''
        });
      }

      // ---- fee renewal
      const ren = getCardRenewalInfo(card, curYm);
      if (ren && ren.inRenewalWindow && (Number(card.annualFee) || 0) > 0) {
        items.push({
          id: `renew:${card.id}`, kind: 'renewal', urgency: ren.daysRemaining <= 30 ? 'soon' : 'later', daysLeft: ren.daysRemaining,
          valueUsd: Number(card.annualFee) || 0, cardId: card.id, cardName: card.name,
          title: `${formatMoney(card.annualFee)} annual fee renews. Keep, downgrade or cancel?`,
          detail: ren.unusedAnnualValue > 0 ? `${formatMoney(ren.unusedAnnualValue)} of annual perks are still open.` : 'All annual perks claimed.',
          dateLabel: `renews ${ren.nextRenewalLabel}`
        });
      }

      // ---- balance transfer promo ending
      const bt = getCardBalanceTransferInfo(card);
      if (bt && bt.active && bt.balance > 0 && bt.promoDaysLeft != null && bt.promoDaysLeft <= 60 && !bt.deferredInfo) {
        items.push({
          id: `bt:${card.id}`, kind: 'bt', urgency: bt.promoDaysLeft <= 30 ? 'now' : 'soon', daysLeft: bt.promoDaysLeft,
          valueUsd: bt.balance, cardId: card.id, cardName: card.name,
          title: `${bt.promoApr}% promo ends. ${formatMoney(bt.balance)} balance moves to ${bt.stdApr}% APR`,
          detail: `Payoff target ${formatMoney(bt.monthlyPayoffTarget)}/mo`, dateLabel: bt.promoEndLabel ? `ends ${bt.promoEndLabel}` : ''
        });
      }
    }

    // ---- monthly bank update nudge (only once the feature has been used)
    {
      let lastRun = '';
      state.cards.forEach(c => { if (c.bankSyncedAt && c.bankSyncedAt > lastRun) lastRun = c.bankSyncedAt; });
      const lr = parseIsoLocal(lastRun);
      if (lr) {
        const age = daysBetweenLocal(lr, today);
        if (age >= 14) {
          const pl = planBankRuns();
          items.push({
            id: 'sync:bank', kind: 'sync', urgency: 'soon', daysLeft: null, valueUsd: 0,
            cardId: '', cardName: 'All cards',
            title: 'Run your bank update',
            detail: `Last run ${age} days ago.${pl.days.length ? ' Best days: the ' + pl.days.map(ordinal).join(' and ') + '.' : ''}`,
            dateLabel: ''
          });
        }
      }
    }

    const urgOrder = { now: 0, soon: 1, later: 2 };
    const kindOrder = { pay: 0, bt: 1, sync: 2, credit: 2, offer: 2, perk: 2, util: 3, renewal: 3, multiyear: 4 };
    items.sort((a, b) =>
      (urgOrder[a.urgency] - urgOrder[b.urgency]) ||
      ((kindOrder[a.kind] ?? 9) - (kindOrder[b.kind] ?? 9)) ||
      (b.valueUsd - a.valueUsd)
    );

    const dollarKinds = new Set(['credit', 'offer', 'multiyear']);
    const bucket = (u) => items.filter(i => i.urgency === u);
    const dollars = (list) => list.filter(i => dollarKinds.has(i.kind) && !i.isCap).reduce((s, i) => s + i.valueUsd, 0);
    summary.nowCount = bucket('now').length;
    summary.soonCount = bucket('soon').length;
    summary.laterCount = bucket('later').length;
    summary.nowValue = dollars(bucket('now'));
    summary.soonValue = dollars(bucket('soon'));
    summary.laterValue = dollars(bucket('later'));
    return { items, summary };
  }

  // ---- data health ---------------------------------------------------------
  function isChargeCard(card) {
    return /^(american express|amex)®?\s+(gold|platinum|green)\s+card$/i.test(String(card.name || '').trim());
  }

  function getCardCoverage(card) {
    const checks = [
      { key: 'limit', label: 'credit limit', ok: isChargeCard(card) || (Number(card.creditLimit) || 0) > 0 },
      { key: 'rates', label: 'earning rates', ok: (card.earningRates || []).length > 0 },
      { key: 'prots', label: 'protections', ok: (card.protections || []).length > 0 },
      { key: 'perks', label: 'perks & memberships', ok: (card.perks || []).length > 0 || Boolean(card.perksCheckedAt) },
      { key: 'due', label: 'due day', ok: (Number(card.dueDay) || 0) >= 1 || Boolean(card.dueDate) },
      { key: 'points', label: 'points balance', ok: Object.keys(card.pointsHistory || {}).length > 0 }
    ];
    if ((Number(card.annualFee) || 0) > 0) checks.push({ key: 'feeDate', label: 'fee paid date', ok: Boolean(card.feePaidDate) });
    const have = checks.filter(c => c.ok).length;
    return { checks, have, total: checks.length, pct: Math.round((have / checks.length) * 100), missing: checks.filter(c => !c.ok) };
  }

  // ---- card age (from the "opened on" date) ---------------------------------
  function cardAgeMonths(card) {
    const iso = card && card.openedOn;
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const d = parseIsoLocal(iso);
    if (!d) return null;
    const t = getTodayLocal();
    let months = (t.getFullYear() - d.getFullYear()) * 12 + (t.getMonth() - d.getMonth());
    if (t.getDate() < d.getDate()) months -= 1;
    return months < 0 ? 0 : months;
  }
  function formatAgeMonths(m) {
    if (m === null || m === undefined) return '';
    const y = Math.floor(m / 12), r = m % 12;
    if (y === 0) return `${r}m`;
    return r === 0 ? `${y}y` : `${y}y ${r}m`;
  }
  // Green for the oldest card, fading to yellow for the newest.
  function ageColorStyle(frac) {
    const f = Math.max(0, Math.min(1, frac));
    const hue = Math.round(48 + (140 - 48) * f);          // 48 = yellow, 140 = green
    return { hue, style: `background:hsl(${hue} 78% ${90 - 4 * f}%);color:hsl(${hue} 80% 20%);border:1px solid hsl(${hue} 60% 62%)`, dot: `hsl(${hue} 70% 45%)` };
  }
  function getCreditAgeSummary(cards) {
    const list = (cards || []).map(c => ({ card: c, months: cardAgeMonths(c) }));
    const dated = list.filter(x => x.months !== null);
    const out = { total: list.length, datedCount: dated.length, byId: {}, oldest: null, newest: null, avgMonths: null, missing: list.filter(x => x.months === null).map(x => x.card.name) };
    if (!dated.length) return out;
    const max = Math.max(...dated.map(x => x.months)), min = Math.min(...dated.map(x => x.months));
    dated.forEach(x => {
      const frac = max === min ? 1 : (x.months - min) / (max - min);
      out.byId[x.card.id] = { months: x.months, label: formatAgeMonths(x.months), frac, color: ageColorStyle(frac) };
    });
    const sorted = dated.slice().sort((a, b) => b.months - a.months);
    out.oldest = { name: sorted[0].card.name, months: sorted[0].months, label: formatAgeMonths(sorted[0].months) };
    const nw = sorted[sorted.length - 1];
    out.newest = { name: nw.card.name, months: nw.months, label: formatAgeMonths(nw.months) };
    out.avgMonths = Math.round(dated.reduce((s2, x) => s2 + x.months, 0) / dated.length);
    out.avgLabel = formatAgeMonths(out.avgMonths);
    return out;
  }
  function getCardAgeBadge(card, cards) {
    const sum = getCreditAgeSummary(cards || state.cards);
    return sum.byId[card.id] || null;
  }

  function getPortfolioCoverage(cards) {
    let have = 0, total = 0;
    for (const c of (cards || [])) {
      const cov = getCardCoverage(c);
      have += cov.have;
      total += cov.total;
    }
    return { have, total, pct: total > 0 ? Math.round((have / total) * 100) : 100 };
  }

  const AMOUNT_NOTE_RE = /\$\s?(\d+(?:\.\d+)?)[^.$]{0,70}?\b(?:each|per|every|a)\s+(month|calendar year|year|quarter)\b/i;
  const NOTE_FREQ = { monthly: 'month', quarterly: 'quarter', annual: 'year', semiannual: '' };

  function getDataQualityIssues() {
    const issues = [];
    const curYear = new Date().getFullYear();
    const groupCounts = {};
    const nowMs = Date.now();

    for (const card of state.cards) {
      for (const b of (card.benefits || [])) {
        if (b.sharedGroup) groupCounts[b.sharedGroup] = (groupCounts[b.sharedGroup] || 0) + 1;

        const txt = String(b.instructions || '');
        const distinct = new Set((txt.match(/\$\s?\d+(?:\.\d+)?/g) || []).map(s => s.replace(/\s/g, '')));
        const m = txt.match(AMOUNT_NOTE_RE);
        if (m && distinct.size === 1) {
          const noteAmt = Number(m[1]);
          const noteUnit = m[2].toLowerCase().replace('calendar ', '');
          const wantUnit = NOTE_FREQ[b.frequency];
          if (wantUnit && noteUnit === wantUnit && Math.abs(noteAmt - (Number(b.amount) || 0)) > 0.001) {
            issues.push({
              id: `amt:${card.id}:${b.id}`, severity: 'high', cardId: card.id, cardName: card.name,
              message: `"${b.title}" is entered as $${b.amount} per ${wantUnit}, but its notes say $${noteAmt} per ${wantUnit}.`,
              fix: { type: 'set-benefit-amount', cardId: card.id, benefitId: b.id, amount: noteAmt, label: `Set to $${noteAmt}` }
            });
          }
        }
      }

      if ((Number(card.annualFee) || 0) > 0 && !card.feePaidDate) {
        issues.push({
          id: `fee:${card.id}`, severity: 'high', cardId: card.id, cardName: card.name,
          message: `${formatMoney(card.annualFee)} annual fee but no "fee paid" date, so no renewal alert.`,
          fix: { type: 'open-edit', cardId: card.id, label: 'Add date' }
        });
      }

      if ((Number(card.statementBalance) || 0) > 0 && !((Number(card.dueDay) || 0) >= 1 || card.dueDate)) {
        issues.push({
          id: `due:${card.id}`, severity: 'high', cardId: card.id, cardName: card.name,
          message: `${formatMoneyExact(card.statementBalance)} statement balance but no due day, so no payment alert.`,
          fix: { type: 'open-extras', cardId: card.id, tab: 'billing', label: 'Add due day' }
        });
      }

      if (/british airways/i.test(card.name) && card.currencyId !== 'avios') {
        issues.push({
          id: `cur:${card.id}`, severity: 'high', cardId: card.id, cardName: card.name,
          message: 'This card earns Avios, not a bank currency, so it distorts transfer-pool totals.',
          fix: { type: 'set-currency', cardId: card.id, currencyId: 'avios', label: 'Switch to Avios' }
        });
      }

      const noteStale = [...(card.earningRates || []), ...(card.protections || [])].some(r => {
        const mm = String(r.notes || '').match(/\b(?:through|until|expires?|ends?|by)\b[^.]{0,40}?\b(20\d{2})\b/i);
        return mm && Number(mm[1]) < curYear;
      });
      if (noteStale) {
        issues.push({
          id: `stale-note:${card.id}`, severity: 'medium', cardId: card.id, cardName: card.name,
          message: 'A rate or protection note mentions a past promo date, so it may be outdated.',
          fix: { type: 'open-extras', cardId: card.id, tab: 'rates', label: 'Review' }
        });
      }

      const old = [...(card.earningRates || []), ...(card.protections || [])].filter(r => {
        if (!r.verifiedAt) return false;
        const t = Date.parse(r.verifiedAt);
        return Number.isFinite(t) && (nowMs - t) / 86400000 > 180;
      });
      const capOffers = (card.offers || []).filter(o => !o.redeemed && isCapOffer(o));
      if (capOffers.length > 0) {
        const capTotal = capOffers.reduce((s, o) => s + (Number(o.amount) || 0), 0);
        issues.push({
          id: `cap:${card.id}`, severity: 'medium', cardId: card.id, cardName: card.name,
          message: `${capOffers.length} "% back" offer${capOffers.length === 1 ? ' is' : 's are'} entered at the maximum cap (${formatMoney(capTotal)} total), not what you would realistically earn. They are left out of the Action Center dollar totals until you set a realistic value.`,
          fix: { type: 'open-card', cardId: card.id, label: 'Set values' }
        });
      }

      if (old.length > 0) {
        issues.push({
          id: `verify:${card.id}`, severity: 'low', cardId: card.id, cardName: card.name,
          message: `${old.length} AI-fetched item${old.length === 1 ? ' is' : 's are'} over 180 days old. Re-verify against the card's current guide.`,
          fix: { type: 'open-extras', cardId: card.id, tab: 'rates', label: 'Review' }
        });
      }
    }

    for (const [grp, n] of Object.entries(groupCounts)) {
      if (n > 1) {
        issues.push({
          id: `group:${grp}`, severity: 'info', cardId: '', cardName: '',
          message: `"${grp.replace(/_/g, ' ')}" credit appears on ${n} cards. It is only counted once in portfolio totals.`,
          fix: null
        });
      }
    }

    const sevOrder = { high: 0, medium: 1, low: 2, info: 3 };
    issues.sort((a, b) => sevOrder[a.severity] - sevOrder[b.severity]);
    return issues;
  }

  function applyDataFix(fix) {
    if (!fix) return false;
    const card = state.cards.find(c => c.id === fix.cardId);
    if (fix.type === 'set-benefit-amount' && card) {
      const ben = (card.benefits || []).find(b => b.id === fix.benefitId);
      if (!ben) return false;
      ben.amount = fix.amount;
      saveState(false);
      return true;
    }
    if (fix.type === 'set-currency' && card) {
      card.currencyId = fix.currencyId;
      saveState(false);
      return true;
    }
    return false;
  }

  // ---- monthly snapshots (real history instead of guessed trend lines) ------
  function computeSnapshotMetrics() {
    const ym = getCurrentYm();
    let pointsReal = 0, pointsBest = 0, perks = 0, open = 0, fees = 0;
    for (const c of state.cards) {
      const val = getCardPointsValuation(c, ym);
      pointsReal += val.realisticUsd;
      pointsBest += val.bestUsd;
      fees += Number(c.annualFee) || 0;
      const bd = getCardBenefitBreakdown(c, ym);
      perks += bd.realizedTotalYtd;
      open += bd.availablePendingTotal;
    }
    const cs = getEnhancedPortfolioCreditSummary(state.cards);
    const round2 = (n) => Math.round(n * 100) / 100;
    return {
      t: new Date().toISOString(),
      cards: state.cards.length,
      pointsRealUsd: round2(pointsReal),
      pointsBestUsd: round2(pointsBest),
      perksYtd: round2(perks),
      openPerks: round2(open),
      fees,
      limit: cs.totalLimit,
      used: round2(cs.totalUsed),
      stmt: round2(cs.totalStmtBalance),
      bt: round2(cs.totalActiveBtBalance),
      utilPct: cs.portfolioUtilizationPct
    };
  }

  function recordSnapshot() {
    if (!state.cards.length) return;
    try {
      state.snapshots[getCurrentYm()] = computeSnapshotMetrics();
      const keys = Object.keys(state.snapshots).sort();
      while (keys.length > 36) delete state.snapshots[keys.shift()];
    } catch (err) {
      console.warn('Snapshot warning:', err);
    }
  }

  function mergeSnapshots(incoming) {
    if (!incoming || typeof incoming !== 'object') return;
    for (const [ym, snap] of Object.entries(incoming)) {
      if (!/^\d{4}-\d{2}$/.test(ym) || !snap || typeof snap !== 'object') continue;
      const mine = state.snapshots[ym];
      if (!mine || String(snap.t || '') > String(mine.t || '')) state.snapshots[ym] = snap;
    }
  }

  // Portfolio points value at any month, carrying each card's last known balance forward.
  function getPortfolioPointsSeriesPoint(ym) {
    let real = 0, best = 0, withData = 0, expected = 0;
    for (const c of state.cards) {
      const latest = getCardPointsValuation(c, getCurrentYm());
      if (latest.pts > 0) expected++;
      const meta = getCardPointsMeta(c, ym);
      if (meta.fromYm) {
        const v = getCardPointsValuation(c, ym);
        real += v.realisticUsd;
        best += v.bestUsd;
        if (latest.pts > 0) withData++;
      }
    }
    return { realUsd: real, bestUsd: best, partial: expected > 0 && withData < expected, hasData: withData > 0 };
  }

  // Backfill: mark every earlier period of this year as claimed for one benefit.
  function backfillBenefitPeriods(ben, uptoYm) {
    const [y, m] = uptoYm.split('-').map(Number);
    if (!ben.claimedPeriods) ben.claimedPeriods = {};
    let marked = 0;
    const mark = (k) => { if (!ben.claimedPeriods[k]) { ben.claimedPeriods[k] = true; marked++; } };
    if (ben.frequency === 'monthly') {
      for (let mm = 1; mm < m; mm++) mark(`${y}-${String(mm).padStart(2, '0')}`);
    } else if (ben.frequency === 'quarterly') {
      for (let q = 1; q < Math.ceil(m / 3); q++) mark(`${y}-Q${q}`);
    } else if (ben.frequency === 'semiannual') {
      if (m > 6) mark(`${y}-H1`);
    }
    return marked;
  }

  // -------------------------------------------------------------------------
  // 5. STARTER CARDS & STATE PERSISTENCE
  // -------------------------------------------------------------------------
  function buildStarterCards(activeYm) {
    const prevYm = shiftYm(activeYm, -1);
    const hKey = getPeriodKey('semiannual', activeYm);
    const yKey = getPeriodKey('annual', activeYm);

    return [
      {
        id: 'card_amex_gold',
        name: 'American Express® Gold Card',
        issuer: 'American Express',
        annualFee: 325,
        creditLimit: 15000,
        feePaidDate: getOffsetDateStr(-310),
        currencyId: 'amex_mr',
        color: 'from-amber-700 to-stone-900',
        balanceTransfer: createDefaultBalanceTransfer(),
        pointsHistory: { [prevYm]: 38500, [activeYm]: 42000 },
        benefits: [
          { id: 'b_gold_uber', title: '$10 Monthly Uber Cash', amount: 10, frequency: 'monthly', category: 'Rideshare', instructions: 'Add your Amex Gold Card to your Uber account; $10 Uber Cash is deposited on the 1st of each month.', claimedPeriods: { [activeYm]: true } },
          { id: 'b_gold_dining', title: '$10 Monthly Dining Credit', amount: 10, frequency: 'monthly', category: 'Dining', instructions: 'Enroll once in Amex Benefits, then pay at Grubhub, The Cheesecake Factory, Goldbelly, Wine.com, and Five Guys.', claimedPeriods: {} },
          { id: 'b_gold_dunkin', title: '$7 Monthly Dunkin’ Credit', amount: 7, frequency: 'monthly', category: 'Dining', instructions: 'Enroll in the Amex app and pay with your Gold Card at US Dunkin’ locations.', claimedPeriods: {} },
          { id: 'b_gold_resy', title: '$50 Semi-Annual Resy Credit', amount: 50, frequency: 'semiannual', category: 'Dining', instructions: 'Enroll in Benefits tab and dine at any US Resy restaurant (Jan–Jun & Jul–Dec).', claimedPeriods: { [hKey]: true } }
        ],
        offers: [
          { id: 'off_gold_1', title: 'Best Buy — $15 Back on $100+ Purchase', amount: 15, category: 'Shopping', expiresAt: getOffsetDateStr(5), notes: 'Enroll in Amex Offers first; valid online or in-store.', redeemed: false, redeemedDate: '' },
          { id: 'off_gold_2', title: 'Whole Foods / Amazon Fresh — 10% Back (Up to $10)', amount: 10, category: 'Groceries', expiresAt: '', notes: 'Sample offer without an expiration date set.', redeemed: true, redeemedDate: getTodayIsoDate() }
        ]
      },
      {
        id: 'card_chase_csr',
        name: 'Chase Sapphire Reserve®',
        issuer: 'Chase',
        annualFee: 550,
        creditLimit: 25000,
        feePaidDate: getOffsetDateStr(-195),
        currencyId: 'chase_ur',
        color: 'from-blue-900 to-slate-900',
        balanceTransfer: createDefaultBalanceTransfer(),
        pointsHistory: { [prevYm]: 59000, [activeYm]: 64000 },
        benefits: [
          { id: 'b_csr_travel', title: '$300 Annual Travel Credit', amount: 300, frequency: 'annual', category: 'Travel', instructions: 'Automatically reimbursed on your statement for flights, hotels, transit, parking, tolls, and rideshares.', claimedPeriods: { [yKey]: true } },
          { id: 'b_csr_dining', title: '$150 Semi-Annual Exclusive Tables Dining Credit', amount: 150, frequency: 'semiannual', category: 'Dining', instructions: 'Dine at participating Sapphire Reserve Exclusive Tables restaurants via OpenTable.', claimedPeriods: {} },
          { id: 'b_csr_stubhub', title: '$150 Semi-Annual StubHub Credit', amount: 150, frequency: 'semiannual', category: 'Entertainment', instructions: 'Activate benefit in Chase Ultimate Rewards portal and purchase tickets on StubHub.', claimedPeriods: { [hKey]: true } },
          { id: 'b_csr_doordash', title: '$15 Monthly DoorDash Restaurant Credit', amount: 15, frequency: 'monthly', category: 'Dining', instructions: 'Link your Sapphire Reserve to DashPass and apply monthly promo credits at checkout.', claimedPeriods: { [activeYm]: true } }
        ],
        offers: [
          { id: 'off_csr_1', title: 'ExxonMobil — 10% Cash Back (Up to $8)', amount: 8, category: 'Gas & Transit', expiresAt: getOffsetDateStr(18), notes: 'Activate in Chase Offers before paying at the pump.', redeemed: false, redeemedDate: '' }
        ]
      },
      {
        id: 'card_cap1_vx',
        name: 'Capital One Venture X',
        issuer: 'Capital One',
        annualFee: 395,
        creditLimit: 20000,
        feePaidDate: getOffsetDateStr(-320),
        currencyId: 'cap1',
        color: 'from-slate-800 to-zinc-950',
        balanceTransfer: createDefaultBalanceTransfer(),
        pointsHistory: { [prevYm]: 48000, [activeYm]: 51000 },
        benefits: [
          { id: 'b_vx_travel', title: '$300 Annual Capital One Travel Credit', amount: 300, frequency: 'annual', category: 'Travel', instructions: 'Apply your $300 travel credit at checkout in Capital One Travel.', claimedPeriods: { [yKey]: true } },
          { id: 'b_vx_anniv', title: '10,000 Anniversary Bonus Miles ($100 Value)', amount: 100, frequency: 'annual', category: 'Travel', instructions: 'Automatically deposited every account anniversary year.', claimedPeriods: {} }
        ],
        offers: []
      }
    ];
  }

  const state = {
    activeMonth: getCurrentYm(),
    selectedView: 'actions',
    benefitFilter: 'all',
    offerFilter: 'all',
    showOfferExpirations: true,
    excludedPoolCurrencies: [],
    poolBonusPct: 0,
    poolCategoryFilter: 'all',
    analyticsGranularity: 'monthly',
    analyticsCardFilter: 'all',
    snapshots: {},
    cards: []
  };

  let activePageName = 'wallet';
  let onStateUpdated = () => {};
  let linkedFileHandle = null;
  let pendingAiCard = null;
  let firebaseRef = null;
  let isRemoteUpdate = false;

  function detectOfferUnit(o) {
    if (o.unit === 'pts' || o.unit === 'usd') return o.unit;
    const txt = `${o.title || ''} ${o.notes || ''}`;
    const amt = Number(o.amount) || 0;
    if (amt >= 500 && /\b(points?|miles|pts)\b/i.test(txt)) return 'pts';
    return 'usd';
  }

  function detectBenefitMeta(b) {
    const txt = `${b.title || ''} ${b.instructions || ''}`;
    let sharedGroup = typeof b.sharedGroup === 'string' ? b.sharedGroup : '';
    let periodYears = Number(b.periodYears) || 0;
    if (/global\s*entry|tsa\s*pre/i.test(txt)) {
      sharedGroup = sharedGroup || 'global_entry';
      periodYears = periodYears || 4;
    } else if (!periodYears && /every\s+(?:4|four|5|five)(?:\.5)?\s+years?/i.test(txt)) {
      periodYears = 4;
    }
    return { sharedGroup, periodYears: Math.max(1, Math.round(periodYears || 1)) };
  }

  function normalizeCards(cards) {
    return (Array.isArray(cards) ? cards : []).map(c => {
      let currencyId = c.currencyId;
      if (/british airways/i.test(c.name || '') && (!currencyId || currencyId === 'chase_ur')) currencyId = 'avios';
      return {
        ...c,
        currencyId,
        creditLimit: Math.max(0, Number(c.creditLimit) || 0),
        feePaidDate: typeof c.feePaidDate === 'string' ? c.feePaidDate : '',
        openedOn: typeof c.openedOn === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(c.openedOn) ? c.openedOn : '',
        balanceTransfer: normalizeBalanceTransfer(c.balanceTransfer),
        pointsHistory: c.pointsHistory && typeof c.pointsHistory === 'object' ? c.pointsHistory : {},
        benefits: Array.isArray(c.benefits) ? c.benefits.map(b => ({
          ...b,
          ...detectBenefitMeta(b),
          claimedPeriods: b.claimedPeriods && typeof b.claimedPeriods === 'object' ? b.claimedPeriods : {}
        })) : [],
        offers: Array.isArray(c.offers) ? c.offers.map(o => ({
          ...o,
          unit: detectOfferUnit(o),
          likelyAmount: (o.likelyAmount === '' || o.likelyAmount == null) ? '' : Math.max(0, Number(o.likelyAmount) || 0),
          redeemed: Boolean(o.redeemed),
          redeemedDate: typeof o.redeemedDate === 'string' ? o.redeemedDate : (o.redeemed ? getTodayIsoDate() : '')
        })) : []
      };
    });
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.cards)) {
          state.cards = normalizeCards(parsed.cards);
          if (parsed.activeMonth) state.activeMonth = parsed.activeMonth;
          if (parsed.selectedView) state.selectedView = parsed.selectedView;
          if (typeof parsed.showOfferExpirations === 'boolean') state.showOfferExpirations = parsed.showOfferExpirations;
          if (Array.isArray(parsed.excludedPoolCurrencies)) state.excludedPoolCurrencies = parsed.excludedPoolCurrencies;
          if (typeof parsed.poolBonusPct === 'number') state.poolBonusPct = parsed.poolBonusPct;
          if (parsed.analyticsGranularity === 'yearly' || parsed.analyticsGranularity === 'monthly') {
            state.analyticsGranularity = parsed.analyticsGranularity;
          }
          if (parsed.snapshots && typeof parsed.snapshots === 'object') state.snapshots = parsed.snapshots;
          // First launch of this version lands on the Action Center
          if (parsed.uiVersion !== UI_VERSION) state.selectedView = 'actions';
          return;
        }
      }
    } catch (err) {
      console.warn('localStorage read warning:', err);
    }
    state.cards = buildStarterCards(state.activeMonth);
    saveState(false);
  }

  function updateSavedBadge(statusText) {
    const el = document.getElementById('last-saved-text');
    if (!el) return;
    if (statusText) {
      el.textContent = statusText;
      return;
    }
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    el.textContent = firebaseRef ? `Synced ${timeStr}` : `Saved ${timeStr}`;
  }

  async function writeToLinkedFile() {
    if (!linkedFileHandle) return;
    const writable = await linkedFileHandle.createWritable();
    await writable.write(JSON.stringify({
      app: 'PerkPulse',
      exportedAt: new Date().toISOString(),
      cards: state.cards,
      snapshots: state.snapshots
    }, null, 2));
    await writable.close();
  }

  function saveState(manualToast = false) {
    if (!isRemoteUpdate) recordSnapshot();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        uiVersion: UI_VERSION,
        snapshots: state.snapshots,
        activeMonth: state.activeMonth,
        selectedView: state.selectedView,
        showOfferExpirations: state.showOfferExpirations,
        excludedPoolCurrencies: state.excludedPoolCurrencies,
        poolBonusPct: state.poolBonusPct,
        analyticsGranularity: state.analyticsGranularity,
        cards: state.cards,
        updatedAt: new Date().toISOString()
      }));
      updateSavedBadge();
    } catch (err) {
      console.error('localStorage save error:', err);
    }

    if (linkedFileHandle) {
      writeToLinkedFile().catch(err => console.warn('Linked file write error:', err));
    }

    if (firebaseRef && !isRemoteUpdate) {
      firebaseRef.set({
        cards: state.cards,
        snapshots: state.snapshots,
        updatedAt: new Date().toISOString()
      }).then(() => {
        updateSavedBadge();
        if (manualToast) showToast('Saved & synced across devices!');
      }).catch(err => {
        console.warn('Firebase push error:', err);
        if (manualToast) showToast('Saved locally (Cloud sync offline)', 'info');
      });
    } else if (manualToast) {
      showToast(linkedFileHandle ? 'Saved to browser & linked file!' : 'All changes saved locally!');
    }
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const colors = {
      success: 'bg-slate-900 text-white border-slate-700',
      error: 'bg-rose-600 text-white border-rose-500',
      info: 'bg-indigo-900 text-white border-indigo-700'
    };
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto px-4 py-3 rounded-xl border shadow-xl text-xs sm:text-sm font-medium transition-all duration-200 ${colors[type] || colors.success}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  // -------------------------------------------------------------------------
  // 6. GEMINI API CALLER & BALANCE TRANSFER PARSER
  // -------------------------------------------------------------------------
  const GROUNDING_COOLDOWN_MS = 10 * 60 * 1000;
  let groundingBlockedUntil = 0;

  // fetch with a time limit and optional cancel, so a stalled provider can never leave the UI spinning.
  const AI_TIMEOUT_MS = 40 * 1000;
  async function aiFetch(url, init, o = {}) {
    const ms = o.ms || AI_TIMEOUT_MS;
    const label = o.label || 'The AI service';
    if (o.signal && o.signal.aborted) { const e = new Error('Cancelled.'); e.kind = 'cancelled'; throw e; }
    const ctl = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; ctl.abort(); }, ms);
    const onAbort = () => ctl.abort();
    if (o.signal) o.signal.addEventListener('abort', onAbort);
    try {
      return await fetch(url, Object.assign({}, init, { signal: ctl.signal }));
    } catch (err) {
      if (timedOut) { const e = new Error(`${label} did not answer within ${Math.round(ms / 1000)} seconds.`); e.kind = 'timeout'; throw e; }
      if (o.signal && o.signal.aborted) { const e = new Error('Cancelled.'); e.kind = 'cancelled'; throw e; }
      throw err;
    } finally {
      clearTimeout(timer);
      if (o.signal) o.signal.removeEventListener('abort', onAbort);
    }
  }

  // Returns { text, grounded }. With opts.grounded the call asks Gemini to use Google Search so
  // benefit details are current instead of recalled from training data; falls back gracefully.
  async function callGeminiPromptEx(promptText, opts = {}) {
    const apiKey = (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim();
    if (!apiKey) throw new Error('NO_API_KEY');

    const modelsToTry = [
      'gemini-3.5-flash-lite',
      'gemini-3.1-flash-lite',
      'gemini-3-flash-preview',
      'gemini-3.8-flash'
    ];
    const post = (modelName, withSearch) => {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const body = { contents: [{ parts: [{ text: promptText }] }] };
      if (withSearch) body.tools = [{ google_search: {} }];
      return aiFetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
        { ms: withSearch ? 55000 : 40000, signal: opts.signal, label: 'Gemini' });
    };

    let res = null;
    let lastErrBody = '';
    let grounded = false;
    let sawQuota = false;
    const groundingAllowed = opts.grounded && Date.now() >= groundingBlockedUntil;

    for (const modelName of modelsToTry) {
      // 1) Try live Google Search first, but never let a grounding-only limit block the plain request.
      if (groundingAllowed && Date.now() >= groundingBlockedUntil) {
        res = await post(modelName, true);
        if (res.ok) { grounded = true; break; }
        lastErrBody = await res.text();
        if (res.status === 429) sawQuota = true;
        // Search grounding has its own (often tighter) quota or is unsupported on this plan or model.
        // Pause grounding for a while so the next calls go straight to the plain request.
        if ([429, 400, 403].includes(res.status)) groundingBlockedUntil = Date.now() + GROUNDING_COOLDOWN_MS;
      }
      // 2) Plain request (this is what worked before live search was added)
      res = await post(modelName, false);
      if (res.ok) break;
      lastErrBody = await res.text();
      if (res.status === 429) sawQuota = true;
      if (res.status !== 404 && res.status !== 429) break;
    }

    if (!res || !res.ok) {
      const status = res ? res.status : 'ERR';
      if (status === 429 || sawQuota) {
        const err = new Error('Gemini quota reached (HTTP 429). Your free-tier limit for these models is used up for now. Wait a minute and try again, or check your plan and billing in Google AI Studio.');
        err.code = 'QUOTA';
        throw err;
      }
      const ge = new Error(`Gemini HTTP ${status}: ${lastErrBody.replace(/\s+/g, ' ').slice(0, 140)}`);
      ge.kind = classifyAiError(null, Number(status) || 0);
      throw ge;
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    return { text, grounded };
  }

  async function callGeminiPrompt(promptText, opts = {}) {
    // Name kept for older callers: this now goes through the multi-provider fallback chain.
    return (await callAI(promptText, opts)).text;
  }

  // -------------------------------------------------------------------------
  // 6b. MULTI-PROVIDER AI FALLBACK (Gemini first, then other free tiers)
  // -------------------------------------------------------------------------
  const AI_CFG_STORAGE = 'perkpulse_ai_providers';
  const AI_PROVIDERS = {
    gemini:     { label: 'Gemini',     native: true, keyUrl: 'https://aistudio.google.com/apikey', models: [] },
    groq:       { label: 'Groq',       url: 'https://api.groq.com/openai/v1/chat/completions',
                  keyUrl: 'https://console.groq.com/keys', hint: 'gsk_...',
                  models: ['llama-3.3-70b-versatile', 'openai/gpt-oss-20b', 'llama-3.1-8b-instant', 'openai/gpt-oss-120b'] },
    openrouter: { label: 'OpenRouter', url: 'https://openrouter.ai/api/v1/chat/completions',
                  keyUrl: 'https://openrouter.ai/settings/keys', hint: 'sk-or-...',
                  models: ['openrouter/free'] }
  };
  const AI_DEFAULT_ORDER = ['gemini', 'groq', 'openrouter'];
  const AI_COOLDOWN_BASE_MS = 60 * 1000;
  const AI_COOLDOWN_MAX_MS = 30 * 60 * 1000;
  const aiBlock = {};      // id -> { until, strikes }
  let lastAiProvider = '';

  function loadAiConfig() {
    let cfg = {};
    try { cfg = JSON.parse(localStorage.getItem(AI_CFG_STORAGE) || '{}') || {}; } catch (e) { cfg = {}; }
    const order = Array.isArray(cfg.order) ? cfg.order.filter(id => AI_PROVIDERS[id]) : [];
    AI_DEFAULT_ORDER.forEach(id => { if (!order.includes(id)) order.push(id); });
    return { order, keys: cfg.keys || {}, models: cfg.models || {} };
  }
  function saveAiConfig(cfg) {
    try { localStorage.setItem(AI_CFG_STORAGE, JSON.stringify(cfg)); } catch (e) { /* ignore */ }
  }
  function getAiKey(id, cfg) {
    if (id === 'gemini') return (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim();
    return String((cfg || loadAiConfig()).keys[id] || '').trim();
  }
  function getAiProviderStatus() {
    const cfg = loadAiConfig();
    const now = Date.now();
    return cfg.order.map(id => ({
      id, label: AI_PROVIDERS[id].label, hasKey: Boolean(getAiKey(id, cfg)),
      cooldownSec: aiBlock[id] && aiBlock[id].until > now ? Math.ceil((aiBlock[id].until - now) / 1000) : 0
    }));
  }
  function blockProvider(id, ms) {
    const prev = aiBlock[id] || { strikes: 0 };
    const strikes = prev.strikes + 1;
    const wait = ms || Math.min(AI_COOLDOWN_MAX_MS, AI_COOLDOWN_BASE_MS * Math.pow(2, strikes - 1));
    aiBlock[id] = { until: Date.now() + wait, strikes };
  }
  function clearAiCooldowns() { Object.keys(aiBlock).forEach(k => delete aiBlock[k]); }

  function classifyAiError(err, status) {
    if (err && err.code === 'QUOTA') return 'quota';
    if (status === 429 || status === 402) return 'quota';
    if (status === 401 || status === 403) return 'auth';
    if (status >= 500 || status === 408 || status === 413) return 'down';
    if (err && err.name === 'TypeError') return 'network';
    return 'error';
  }

  // Asks the provider which models this key can actually use (names change and access can differ per account).
  const aiModelCache = {};
  const NOT_CHAT_MODEL = /whisper|guard|orpheus|tts|embed|moderation|safeguard|transcri|speech|rerank|ocr|image|vision-preview/i;
  async function discoverChatModels(id, cfg) {
    if (aiModelCache[id]) return aiModelCache[id];
    const def = AI_PROVIDERS[id];
    const url = def.url.replace(/\/chat\/completions$/, '/models');
    try {
      const res = await aiFetch(url, { headers: { 'Authorization': `Bearer ${getAiKey(id, cfg)}` } }, { ms: 15000, label: def.label });
      if (!res.ok) return [];
      const data = await res.json();
      let list = (data.data || []).map(m => m.id).filter(m => m && !NOT_CHAT_MODEL.test(m));
      if (id === 'openrouter') list = list.filter(m => /:free$/.test(m));
      const pref = ['llama-3.3-70b', 'gpt-oss-120b', 'gpt-oss-20b', 'llama-3.1-8b', 'mistral-small', 'qwen', 'llama'];
      const rank = (m) => { const k = pref.findIndex(p => m.includes(p)); return k < 0 ? 99 : k; };
      list.sort((a, b) => rank(a) - rank(b));
      aiModelCache[id] = list;
      return list;
    } catch (e) { return []; }
  }

  // OpenAI-style chat completions (Groq, OpenRouter). Tries each model until one answers.
  async function callOpenAiCompatible(id, promptText, cfg, opts = {}) {
    const def = AI_PROVIDERS[id];
    const key = getAiKey(id, cfg);
    const custom = String(cfg.models[id] || '').trim();
    const tried = new Set();
    let lastStatus = 0, lastBody = '', discovered = false;
    let queue = custom ? [custom] : def.models.slice();
    while (queue.length) {
      const model = queue.shift();
      if (tried.has(model)) continue;
      tried.add(model);
      let res;
      try {
        res = await aiFetch(def.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
          body: JSON.stringify({ model, messages: [{ role: 'user', content: promptText }], temperature: 0.2 })
        }, { ms: AI_TIMEOUT_MS, signal: opts.signal, label: def.label });
      } catch (e) {
        if (e.kind === 'timeout' || e.kind === 'cancelled') throw e;
        const err = new Error(`${def.label}: could not connect (offline, or the browser blocked the call).`);
        err.kind = 'network';
        throw err;
      }
      if (res.ok) {
        const data = await res.json();
        if (data && data.error) { lastStatus = Number(data.error.code) || 500; lastBody = JSON.stringify(data.error); }
        else {
          const text = String(data?.choices?.[0]?.message?.content || '').trim();
          if (text) return { text, model };
          lastStatus = 502; lastBody = 'empty response';
        }
      } else {
        lastStatus = res.status;
        try { lastBody = await res.text(); } catch (e) { lastBody = ''; }
      }
      const modelProblem = lastStatus === 404 || lastStatus === 400 || lastStatus === 502 ||
        (lastStatus === 403 && /model/i.test(lastBody));
      if (!modelProblem) break;
      // Our preset names did not work for this key: ask the provider what it does allow (once).
      if (!queue.length && !discovered && !custom) {
        discovered = true;
        const avail = await discoverChatModels(id, cfg);
        queue = avail.filter(m => !tried.has(m)).slice(0, 3);
        if (!avail.length) lastBody += ' (could not list your available models)';
      }
    }
    const err = new Error(`${def.label} HTTP ${lastStatus}: ${String(lastBody).slice(0, 120)}`);
    err.kind = classifyAiError(null, lastStatus);
    if ([400, 403, 404].includes(lastStatus) && /model/i.test(lastBody) && aiModelCache[id] && aiModelCache[id].length) {
      err.message = `${def.label}: none of the models I tried are enabled for your key. Models it can use: ${aiModelCache[id].slice(0, 6).join(', ')}. Type one in the model box and save.`;
    }
    throw err;
  }

  // Tries providers in your saved order. Returns { text, grounded, provider }.
  // Only Gemini can use live Google Search, so answers from the others are marked "from memory".
  async function callAI(promptText, opts = {}) {
    const cfg = loadAiConfig();
    const configured = cfg.order.filter(id => getAiKey(id, cfg));
    if (!configured.length) throw new Error('NO_API_KEY');

    const tried = [];
    let soonest = Infinity;
    for (const id of configured) {
      const blk = aiBlock[id];
      if (blk && blk.until > Date.now()) {
        tried.push({ id, kind: 'cooldown' });
        soonest = Math.min(soonest, blk.until - Date.now());
        continue;
      }
      try {
        if (opts.signal && opts.signal.aborted) { const ce = new Error('Cancelled.'); ce.kind = 'cancelled'; throw ce; }
        if (typeof opts.onStatus === 'function') {
          try { opts.onStatus(tried.some(t => t.kind !== 'cooldown') ? `${AI_PROVIDERS[tried.filter(t => t.kind !== 'cooldown').pop().id].label} failed, trying ${AI_PROVIDERS[id].label}...` : `Asking ${AI_PROVIDERS[id].label}...`); } catch (e) { /* ignore */ }
        }
        let out;
        if (id === 'gemini') {
          out = await callGeminiPromptEx(promptText, opts);
          out = { text: out.text, grounded: out.grounded };
        } else {
          const p = opts.grounded
            ? promptText + '\n\n(You cannot browse the web. Use only details you are confident about for this exact card and leave out anything uncertain.)'
            : promptText;
          const r = await callOpenAiCompatible(id, p, cfg, opts);
          out = { text: r.text, grounded: false };
        }
        if (!String(out.text || '').trim()) { const e = new Error(`${AI_PROVIDERS[id].label}: empty answer`); e.kind = 'error'; throw e; }
        if (aiBlock[id]) aiBlock[id].strikes = 0;
        lastAiProvider = id;
        if (tried.some(t => t.kind !== 'cooldown')) {
          const first = AI_PROVIDERS[tried.find(t => t.kind !== 'cooldown').id].label;
          showToast(`${first} unavailable, answered by ${AI_PROVIDERS[id].label}.`, 'info');
        }
        return { text: out.text, grounded: out.grounded, provider: id };
      } catch (err) {
        if (err.kind === 'cancelled') throw err;
        if (err.message === 'NO_API_KEY') { tried.push({ id, kind: 'auth' }); continue; }
        const kind = err.kind || classifyAiError(err, 0);
        tried.push({ id, kind, msg: err.message });
        if (kind === 'timeout') { blockProvider(id, 90 * 1000); continue; }
        if (kind === 'quota' || kind === 'down') blockProvider(id);
        else if (kind === 'auth') blockProvider(id, AI_COOLDOWN_MAX_MS);
        else if (kind === 'network') blockProvider(id, 5 * 60 * 1000);
        else blockProvider(id, 2 * 60 * 1000);
      }
    }

    const allQuota = tried.every(t => t.kind === 'quota' || t.kind === 'cooldown');
    const names = (k) => tried.filter(t => k.includes(t.kind)).map(t => AI_PROVIDERS[t.id].label).join(', ');
    const parts = [];
    if (names(['quota', 'cooldown'])) parts.push(`${names(['quota', 'cooldown'])}: free limit reached`);
    if (names(['auth'])) parts.push(`${names(['auth'])}: key rejected`);
    if (names(['network'])) parts.push(`${names(['network'])}: blocked by the browser or offline`);
    if (names(['down', 'error'])) parts.push(`${names(['down', 'error'])}: service error`);
    if (names(['timeout'])) parts.push(`${names(['timeout'])}: too slow to answer`);
    let e;
    if (allQuota) {
      e = new Error(`All your AI providers are at their free limit right now (${configured.map(i => AI_PROVIDERS[i].label).join(', ')}). Wait a few minutes and try again, or add another free provider in API & Sync.`);
      e.code = 'QUOTA';
      e.retryInMs = Number.isFinite(soonest) ? soonest : AI_COOLDOWN_BASE_MS;
    } else {
      const detail = tried.filter(t => t.msg).map(t => t.msg.replace(/\s+/g, ' ').slice(0, 110)).join(' | ');
      e = new Error(`AI request failed. ${parts.join('; ')}.${detail ? ' Details: ' + detail : ''}`);
      e.code = tried.some(t => t.kind === 'quota' || t.kind === 'cooldown') ? 'QUOTA' : 'FAILED';
      e.retryInMs = Number.isFinite(soonest) ? soonest : AI_COOLDOWN_BASE_MS;
    }
    throw e;
  }

  // Settings-screen helper: one tiny request to a single provider.
  async function testAiProvider(id) {
    const cfg = loadAiConfig();
    if (!getAiKey(id, cfg)) return { ok: false, message: 'No key saved.' };
    try {
      if (id === 'gemini') {
        const r = await callGeminiPromptEx('Reply with the single word OK.', {});
        return { ok: Boolean(r.text), message: 'Working.' };
      }
      const r = await callOpenAiCompatible(id, 'Reply with the single word OK.', cfg);
      return { ok: true, message: `Working (${r.model}).` };
    } catch (err) {
      const msg = err.code === 'QUOTA' ? 'Key works but the free limit is used up right now.'
        : err.kind === 'network' ? 'Could not connect. Either you are offline or this provider blocks calls from a web page (CORS).'
        : err.kind === 'auth' ? 'Key was rejected. Re-copy it from the provider.'
        : err.message;
      return { ok: false, message: msg };
    }
  }

  function extractJsonArray(resp) {
    const cleaned = String(resp || '').replace(/```json/gi, '').replace(/```/g, '').trim();
    const m = cleaned.match(/\[[\s\S]*\]/);
    if (!m) throw new Error('Could not find JSON array in AI response.');
    const arr = JSON.parse(m[0]);
    if (!Array.isArray(arr)) throw new Error('AI response was not a list.');
    return arr;
  }

  function stampSource(grounded) {
    return { source: grounded ? 'ai-web' : 'ai-memory', verifiedAt: getTodayIsoDate() };
  }

  async function aiFetchEarningRates(card) {
    const prompt = `Today is ${getTodayIsoDate()}. Use the issuer's current official card page or benefits guide if you can search.
List the standard U.S. cash back / points earning rates for the credit card "${card.name}" (${card.issuer || ''}).
Do NOT include promotional rates whose end date has already passed.
Return ONLY a valid JSON array (no markdown fences) where each item has:
{"category": "Short category name (e.g. Dining, Groceries, Travel, Everything Else)", "rate": "Short rate (e.g. 4x pts or 3% cash back)", "notes": "Any annual/quarterly caps, portal requirements, or exclusions"}
Include every ongoing bonus rate on the issuer's page, up to 12: broad categories (dining, groceries, gas, travel, streaming) AND partner or portal rates (for example a rideshare, fitness or travel-portal multiplier). If you are unsure about this exact card, include only well-established rates.`;
    const { text, grounded } = await callAI(prompt, { grounded: true });
    const arr = extractJsonArray(text);
    if (!Array.isArray(card.earningRates)) card.earningRates = [];
    const existing = new Set(card.earningRates.map(r => String(r.category || '').toLowerCase()));
    let added = 0;
    arr.forEach((item, idx) => {
      const cat = String(item.category || '').trim();
      const rate = String(item.rate || '').trim();
      if (!cat || !rate || existing.has(cat.toLowerCase())) return;
      card.earningRates.push({
        id: `rate_${Date.now()}_${idx}_${Math.floor(Math.random() * 1000)}`,
        category: cat, rate, notes: String(item.notes || '').trim(), ...stampSource(grounded)
      });
      existing.add(cat.toLowerCase());
      added++;
    });
    return { added, grounded };
  }

  async function aiFetchProtections(card) {
    const prompt = `Today is ${getTodayIsoDate()}. Use the issuer's current official Guide to Benefits if you can search.
List the key purchase, travel, rental car, warranty, return, and cell phone protection benefits included with the U.S. credit card "${card.name}" (${card.issuer || ''}).
Return ONLY a valid JSON array (no markdown fences) where each item has:
{"type": "Benefit name (e.g. Rental Car Insurance, Extended Warranty, Return Protection, Purchase Protection, Cell Phone Protection, Trip Delay Reimbursement, No Foreign Transaction Fee)", "coverageLevel": "Short qualifier (e.g. Primary, Secondary, +1 Year, 90 Days, or empty string)", "maxAmount": "Limit/cap (e.g. $75,000, $10,000/claim, $300/item, or empty string)", "notes": "Important requirements or exclusions"}
Only include benefits this card actually offers. If the card has none, return an empty array [].`;
    const { text, grounded } = await callAI(prompt, { grounded: true });
    const arr = extractJsonArray(text);
    if (!Array.isArray(card.protections)) card.protections = [];
    const existing = new Set(card.protections.map(p => String(p.type || '').toLowerCase()));
    let added = 0;
    arr.forEach((item, idx) => {
      const type = String(item.type || '').trim();
      if (!type || existing.has(type.toLowerCase())) return;
      card.protections.push({
        id: `prot_${Date.now()}_${idx}_${Math.floor(Math.random() * 1000)}`,
        type,
        coverageLevel: String(item.coverageLevel || '').trim(),
        maxAmount: String(item.maxAmount || '').trim(),
        notes: String(item.notes || '').trim(),
        ...stampSource(grounded)
      });
      existing.add(type.toLowerCase());
      added++;
    });
    return { added, grounded };
  }

  const PERK_TYPES = ['Membership', 'Access', 'Status', 'Discount', 'Other'];

  async function aiFetchPerks(card) {
    const prompt = `Today is ${getTodayIsoDate()}. Use the issuer's current official benefits page if you can search.
List the ongoing non-statement-credit perks of the U.S. credit card "${card.name}" (${card.issuer || ''}): free memberships and subscriptions (for example a food-delivery or fitness membership), airport lounge access, elite status, partner discounts, free checked bags, travel-booking perks, and similar. Do NOT list earning rates, insurance or protections, or recurring dollar statement credits (those are tracked elsewhere).
Return ONLY a valid JSON array (no markdown fences) where each item has:
{"name": "Short perk name (e.g. Complimentary DashPass membership)", "type": "one of Membership, Access, Status, Discount, Other", "activation": "needed if the cardholder must enroll or activate it, otherwise none", "notes": "One short line: how it works, term or expiry, key limits"}
Only include perks this card actually offers. If it has none, return an empty array [].`;
    const { text, grounded } = await callAI(prompt, { grounded: true });
    const arr = extractJsonArray(text);
    if (!Array.isArray(card.perks)) card.perks = [];
    const existing = new Set(card.perks.map(p => String(p.name || '').toLowerCase()));
    let added = 0;
    arr.forEach((item, idx) => {
      const name = String(item.name || '').trim();
      if (!name || existing.has(name.toLowerCase())) return;
      const type = PERK_TYPES.find(t => t.toLowerCase() === String(item.type || '').trim().toLowerCase()) || 'Other';
      card.perks.push({
        id: `perk_${Date.now()}_${idx}_${Math.floor(Math.random() * 1000)}`,
        name,
        type,
        activation: String(item.activation || '').trim().toLowerCase() === 'needed' ? 'needed' : 'none',
        notes: String(item.notes || '').trim(),
        ...stampSource(grounded)
      });
      existing.add(name.toLowerCase());
      added++;
    });
    card.perksCheckedAt = getTodayIsoDate();
    return { added, grounded };
  }

  // One click: fill every missing earning-rate / protection list across the wallet.
  const BULK_DELAY_MS = 4500; // stays under typical free-tier requests-per-minute limits

  async function aiFillAllGaps(onProgress) {
    const todo = [];
    for (const card of state.cards) {
      if (!(card.earningRates || []).length) todo.push({ card, kind: 'rates' });
      if (!(card.protections || []).length) todo.push({ card, kind: 'prots' });
      if (!(card.perks || []).length && !card.perksCheckedAt) todo.push({ card, kind: 'perks' });
    }
    const result = { total: todo.length, done: 0, added: 0, failed: [], grounded: false, quotaHit: false, note: '' };
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    const runJob = (job) => job.kind === 'rates' ? aiFetchEarningRates(job.card) : job.kind === 'perks' ? aiFetchPerks(job.card) : aiFetchProtections(job.card);

    for (const job of todo) {
      result.note = '';
      if (onProgress) onProgress(result, job);
      try {
        let r;
        try {
          r = await runJob(job);
        } catch (err) {
          if (err.code !== 'QUOTA') throw err;
          // Free-tier requests-per-minute limit: wait once and retry before giving up
          const waitMs = Math.min(90000, Math.max(30000, err.retryInMs || 0));
          result.note = `Rate limit hit on every provider. Waiting ${Math.round(waitMs / 1000)} seconds, then retrying...`;
          if (onProgress) onProgress(result, job);
          await sleep(waitMs);
          result.note = '';
          r = await runJob(job);
        }
        result.added += r.added;
        if (r.grounded) result.grounded = true;
        saveState(false);
      } catch (err) {
        if (err.message === 'NO_API_KEY') throw err;
        if (err.code === 'QUOTA' || err.code === 'FAILED') {
          result.quotaHit = err.code === 'QUOTA';
          if (err.code === 'FAILED') result.aiDown = true;
          result.failed.push(err.message);
          break; // no point burning the remaining requests
        }
        result.failed.push(`${job.card.name} (${job.kind === 'rates' ? 'rates' : job.kind === 'perks' ? 'perks' : 'protections'}): ${err.message}`);
      }
      result.done++;
      await sleep(BULK_DELAY_MS);
    }
    if (onProgress) onProgress(result, null);
    return result;
  }

  function readBalanceTransferFromForm(prefix) {
    const expiresAt = (document.getElementById(`${prefix}-bt-expires`)?.value || '').trim();
    const feePct = Math.max(0, Number(document.getElementById(`${prefix}-bt-fee-pct`)?.value) || 0);
    const promoApr = Math.max(0, Number(document.getElementById(`${prefix}-bt-promo-apr`)?.value) || 0);
    const months = Math.max(0, Math.round(Number(document.getElementById(`${prefix}-bt-months`)?.value) || 0));
    const stdApr = Math.max(0, Number(document.getElementById(`${prefix}-bt-std-apr`)?.value) || 0);
    const active = Boolean(document.getElementById(`${prefix}-bt-active`)?.checked);
    const balance = Math.max(0, Number(document.getElementById(`${prefix}-bt-balance`)?.value) || 0);
    const rawTransferDate = (document.getElementById(`${prefix}-bt-transfer-date`)?.value || '').trim();
    const deferred = Boolean(document.getElementById(`${prefix}-bt-deferred`)?.checked);
    const deferredEnds = (document.getElementById(`${prefix}-bt-def-ends`)?.value || '').trim();
    const deferredInterest = Math.max(0, Number(document.getElementById(`${prefix}-bt-def-interest`)?.value) || 0);
    const deferredMonthly = Math.max(0, Number(document.getElementById(`${prefix}-bt-def-monthly`)?.value) || 0);

    return normalizeBalanceTransfer({
      expiresAt,
      feePct,
      promoApr,
      months,
      stdApr,
      active,
      balance,
      transferDate: active && !rawTransferDate ? getTodayIsoDate() : rawTransferDate,
      deferred, deferredEnds, deferredInterest, deferredMonthly
    });
  }

  function populateBalanceTransferForm(prefix, bt) {
    const norm = normalizeBalanceTransfer(bt);
    const rawEl = document.getElementById(`${prefix}-bt-raw-text`);
    const fbEl = document.getElementById(`${prefix}-bt-feedback`);
    if (rawEl) rawEl.value = '';
    if (fbEl) fbEl.textContent = '';

    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v;
    };
    setVal(`${prefix}-bt-expires`, norm.expiresAt);
    setVal(`${prefix}-bt-fee-pct`, norm.feePct > 0 ? String(norm.feePct) : '');
    setVal(`${prefix}-bt-promo-apr`, norm.months > 0 || norm.promoApr > 0 ? String(norm.promoApr) : '');
    setVal(`${prefix}-bt-months`, norm.months > 0 ? String(norm.months) : '');
    setVal(`${prefix}-bt-std-apr`, norm.stdApr > 0 ? String(norm.stdApr) : '');
    setVal(`${prefix}-bt-balance`, norm.balance > 0 ? String(norm.balance) : '');
    setVal(`${prefix}-bt-transfer-date`, norm.transferDate);

    const chk = document.getElementById(`${prefix}-bt-active`);
    if (chk) chk.checked = norm.active;
    setVal(`${prefix}-bt-def-ends`, norm.deferredEnds);
    setVal(`${prefix}-bt-def-interest`, norm.deferredInterest > 0 ? String(norm.deferredInterest) : '');
    setVal(`${prefix}-bt-def-monthly`, norm.deferredMonthly > 0 ? String(norm.deferredMonthly) : '');
    const dchk = document.getElementById(`${prefix}-bt-deferred`);
    if (dchk) dchk.checked = norm.deferred;
  }

  async function runGeminiBalanceTransferParse(prefix) {
    const rawEl = document.getElementById(`${prefix}-bt-raw-text`);
    const fbEl = document.getElementById(`${prefix}-bt-feedback`);
    const btnEl = document.getElementById(`btn-parse-${prefix}-bt`);
    const labelEl = document.getElementById(`${prefix}-bt-btn-label`);
    const rawText = (rawEl?.value || '').trim();

    if (!rawText) {
      showToast('Paste balance transfer email or mailer terms first.', 'error');
      return;
    }

    if (btnEl) btnEl.disabled = true;
    if (labelEl) labelEl.textContent = 'Parsing...';
    if (fbEl) fbEl.textContent = '';

    const prompt = `Extract credit card balance transfer promotional terms from the pasted email or mailer text below.
Return ONLY a valid JSON object (no markdown fences) with this exact structure:
{
  "expiresAt": "YYYY-MM-DD expiration/transfer-by deadline date, or empty string if not stated",
  "feePct": 3.0,
  "promoApr": 0,
  "months": 18,
  "stdApr": 22.99
}
Today's date is ${getTodayIsoDate()}. If a deadline lacks a year, infer the next upcoming occurrence. Set feePct, promoApr, months, and stdApr to numeric values (0 if not stated).

Pasted promotional terms:
${rawText}`;

    try {
      const responseText = await callGeminiPrompt(prompt);
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('Could not parse balance transfer JSON from Gemini.');

      const parsed = JSON.parse(jsonMatch[0]);
      document.getElementById(`${prefix}-bt-expires`).value = /^\d{4}-\d{2}-\d{2}$/.test(String(parsed.expiresAt || '').trim()) ? String(parsed.expiresAt).trim() : '';
      document.getElementById(`${prefix}-bt-fee-pct`).value = String(Math.max(0, Number(parsed.feePct) || 0));
      document.getElementById(`${prefix}-bt-promo-apr`).value = String(Math.max(0, Number(parsed.promoApr) || 0));
      const m = Math.max(0, Math.round(Number(parsed.months) || 0));
      document.getElementById(`${prefix}-bt-months`).value = m > 0 ? String(m) : '';
      const s = Math.max(0, Number(parsed.stdApr) || 0);
      document.getElementById(`${prefix}-bt-std-apr`).value = s > 0 ? String(s) : '';

      if (fbEl) {
        fbEl.className = 'text-[11px] font-bold text-emerald-700';
        fbEl.textContent = `Parsed: ${parsed.promoApr || 0}% APR for ${m} mo, ${parsed.feePct || 0}% fee${s > 0 ? `, ${s}% std APR` : ''}.`;
      }
      showToast('Balance transfer terms parsed & auto-filled!');
    } catch (err) {
      if (fbEl) {
        fbEl.className = 'text-[11px] font-bold text-rose-700';
        fbEl.textContent = err.message === 'NO_API_KEY' ? 'Add an AI key (Gemini or a backup provider) in API & Sync first.' : `Parse error: ${err.message}`;
      }
      showToast(err.message === 'NO_API_KEY' ? 'Add an AI key in API & Sync first.' : 'Could not parse offer terms.', 'error');
    } finally {
      if (btnEl) btnEl.disabled = false;
      if (labelEl) labelEl.textContent = 'Parse Offer with AI';
    }
  }

  async function runGeminiCardLookup(cardQuery) {
    const feedbackEl = document.getElementById('ai-lookup-feedback');
    const previewEl = document.getElementById('ai-preview-container');
    const btnLabel = document.getElementById('ai-lookup-btn-label');
    const btn = document.getElementById('btn-run-ai-lookup');

    if (!cardQuery) {
      showToast('Enter a credit card name first.', 'error');
      return;
    }

    btn.disabled = true;
    btnLabel.textContent = 'Searching...';
    feedbackEl.classList.add('hidden');
    previewEl.classList.add('hidden');

    const prompt = `Look up the current US credit card "${cardQuery}".
Return ONLY a valid JSON object (no markdown fences) with this exact structure:
{
  "name": "Official Credit Card Name",
  "issuer": "Bank / Issuer Name",
  "annualFee": 695,
  "suggestedCreditLimit": 15000,
  "currencyId": "one of: amex_mr, chase_ur, cap1, citi_ty, bilt, united, aa, delta, southwest, hyatt, marriott, hilton, avios, cashback",
  "benefits": [
    {
      "title": "$15 Monthly Uber Cash",
      "amount": 15,
      "frequency": "monthly",
      "category": "Rideshare",
      "instructions": "Short explanation of how to enroll and use this credit."
    }
  ],
  "earningRates": [
    { "category": "Dining", "rate": "4x pts", "notes": "caps or exclusions" }
  ],
  "protections": [
    { "type": "Rental Car Insurance", "coverageLevel": "Primary or Secondary", "maxAmount": "$75,000", "notes": "key requirements" }
  ]
}
Use current information from the issuer's official page if you can search. Include up to 10 earning rate categories (broad categories plus partner or portal rates) and only protections this card really offers. Do not include expired promotional rates.
Include all recurring statement credits and annual/semi-annual/quarterly/monthly dollar perks. Set frequency strictly to one of: "monthly", "quarterly", "semiannual", "annual". Set amount to the per-period dollar amount.`;

    try {
      const { text: rawText, grounded } = await callAI(prompt, { grounded: true });
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('Could not parse structured card data from AI response.');

      const parsed = JSON.parse(jsonMatch[0]);
      const validCurrency = LOYALTY_PROGRAMS[parsed.currencyId] ? parsed.currencyId : 'chase_ur';

      pendingAiCard = {
        id: `card_${Date.now()}`,
        name: parsed.name || cardQuery,
        issuer: parsed.issuer || 'Card Issuer',
        annualFee: Number(parsed.annualFee) || 0,
        creditLimit: Math.max(0, Number(parsed.suggestedCreditLimit) || 10000),
        feePaidDate: '',
        balanceTransfer: createDefaultBalanceTransfer(),
        currencyId: validCurrency,
        color: 'from-indigo-800 to-slate-900',
        pointsHistory: { [state.activeMonth]: 0 },
        benefits: (Array.isArray(parsed.benefits) ? parsed.benefits : []).map((b, i) => ({
          id: `ben_${Date.now()}_${i}`,
          title: b.title || 'Statement Credit',
          amount: Number(b.amount) || 0,
          frequency: ['monthly', 'quarterly', 'semiannual', 'annual'].includes(b.frequency) ? b.frequency : 'annual',
          category: b.category || 'Benefit',
          instructions: b.instructions || '',
          claimedPeriods: {}
        })),
        earningRates: (Array.isArray(parsed.earningRates) ? parsed.earningRates : [])
          .filter(r => r && String(r.category || '').trim() && String(r.rate || '').trim())
          .map((r, i) => ({
            id: `rate_${Date.now()}_${i}`,
            category: String(r.category).trim(),
            rate: String(r.rate).trim(),
            notes: String(r.notes || '').trim(),
            ...stampSource(grounded)
          })),
        protections: (Array.isArray(parsed.protections) ? parsed.protections : [])
          .filter(p => p && String(p.type || '').trim())
          .map((p, i) => ({
            id: `prot_${Date.now()}_${i}`,
            type: String(p.type).trim(),
            coverageLevel: String(p.coverageLevel || '').trim(),
            maxAmount: String(p.maxAmount || '').trim(),
            notes: String(p.notes || '').trim(),
            ...stampSource(grounded)
          })),
        offers: []
      };
      pendingAiCard = normalizeCards([pendingAiCard])[0];

      document.getElementById('ai-prev-issuer').textContent = pendingAiCard.issuer;
      document.getElementById('ai-prev-name').textContent = pendingAiCard.name;
      document.getElementById('ai-prev-fee').textContent = `$${pendingAiCard.annualFee}`;
      document.getElementById('ai-prev-currency').textContent = getProgram(pendingAiCard.currencyId).name;
      document.getElementById('ai-prev-credit-limit').value = String(pendingAiCard.creditLimit);
      document.getElementById('ai-prev-points').value = '0';
      document.getElementById('ai-prev-fee-date').value = '';
      const aiOp = document.getElementById('ai-prev-opened'); if (aiOp) aiOp.value = '';
      populateBalanceTransferForm('ai', null);

      document.getElementById('ai-prev-benefits-list').innerHTML = pendingAiCard.benefits.length === 0
        ? `<p class="text-xs text-slate-500">No recurring dollar credits found—you can still save the card and add custom perks.</p>`
        : pendingAiCard.benefits.map(b => `
            <div class="p-3 rounded-xl bg-white border border-slate-200 flex items-start justify-between gap-2 text-xs">
              <div>
                <div class="font-bold text-slate-900">${escapeHtml(b.title)}</div>
                <div class="text-slate-500 mt-0.5">${escapeHtml(b.instructions)}</div>
              </div>
              <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-mono-num font-bold shrink-0">$${b.amount} (${b.frequency})</span>
            </div>
          `).join('');

      previewEl.classList.remove('hidden');
    } catch (err) {
      if (err.message === 'NO_API_KEY') {
        feedbackEl.className = 'p-3.5 rounded-xl text-xs bg-amber-50 border border-amber-200 text-amber-900';
        feedbackEl.innerHTML = '<strong>API Key Needed:</strong> Click <strong>API &amp; Sync</strong> in the top header and paste an AI key (Gemini or a free backup provider) first—or switch to <strong>Manual Entry</strong>.';
      } else {
        feedbackEl.className = 'p-3.5 rounded-xl text-xs bg-rose-50 border border-rose-200 text-rose-800';
        feedbackEl.textContent = `Lookup error: ${err.message}`;
      }
      feedbackEl.classList.remove('hidden');
    } finally {
      btn.disabled = false;
      btnLabel.textContent = 'Pull Benefits';
    }
  }

  // -------------------------------------------------------------------------
  // 7. SHARED HEADER, NAVIGATION SWITCHER & MODALS HTML
  // -------------------------------------------------------------------------
  function renderSharedChrome() {
    const isWallet = activePageName === 'wallet';
    const isInsights = activePageName === 'insights';

    const headerMount = document.getElementById('shared-header-mount');
    if (headerMount) {
      headerMount.innerHTML = `
        <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3 flex-wrap">
              <a href="index.html" class="flex items-center gap-2.5">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-emerald-900 flex items-center justify-center text-emerald-400 shadow-sm shrink-0">
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="3" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                    <path d="M7 15h3" />
                  </svg>
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">PerkPulse</span>
                    <span id="last-saved-badge" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span id="last-saved-text">Auto-Saved</span>
                    </span>
                  </div>
                </div>
              </a>

              <!-- 2-Page App Switcher -->
              <nav aria-label="Primary Pages" class="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1 ml-1">
                <a href="index.html" class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition ${
                  isWallet ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }">
                  Wallet &amp; Daily Perks
                </a>
                <a href="insights.html" class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition ${
                  isInsights ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }">
                  Points &amp; Analytics
                </a>
              </nav>
            </div>

            <div class="flex items-center gap-2 flex-wrap">
              <div class="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1">
                <button type="button" id="btn-prev-month" title="Previous Month" class="p-1.5 rounded-lg text-slate-600 hover:bg-white hover:text-slate-900 transition">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <div class="flex items-center gap-1.5 px-2.5">
                  <span id="active-month-label" class="text-xs sm:text-sm font-bold text-slate-900 whitespace-nowrap">${formatYmLabel(state.activeMonth)}</span>
                </div>
                <button type="button" id="btn-next-month" title="Next Month" class="p-1.5 rounded-lg text-slate-600 hover:bg-white hover:text-slate-900 transition">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
                <button type="button" id="btn-today-month" class="ml-1 px-2 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-white rounded-lg transition">
                  Today
                </button>
              </div>

              <button type="button" id="btn-force-save-sync" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition shadow-2xs">
                <span>Save &amp; Sync</span>
              </button>

              <button type="button" id="btn-open-bank" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100 transition">
                <span>Bank update</span>
              </button>

              <button type="button" id="btn-open-backup" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100 transition">
                <span id="backup-btn-text">Backup / Link</span>
              </button>

              <button type="button" id="btn-open-settings" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 transition shadow-2xs">
                <span>API &amp; Sync</span>
                <span id="sync-status-pill" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">Local</span>
              </button>
            </div>
          </div>
          <div id="sub-header-slot"></div>
        </header>
      `;
    }

    const modalsMount = document.getElementById('shared-modals-mount');
    if (modalsMount) {
      modalsMount.innerHTML = `
        <!-- MODAL: MONTHLY BANK UPDATE -->
        <div id="modal-bank" class="modal-backdrop hidden" role="dialog" aria-modal="true">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden my-auto">
            <div class="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h2 class="text-lg font-bold">Monthly Bank Update</h2>
                <p class="text-xs text-slate-300">Due dates, statement balances and payments from your linked accounts</p>
              </div>
              <button type="button" data-close-modal="modal-bank" class="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition">&#10005;</button>
            </div>
            <div class="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <section class="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200">
                <h3 class="text-sm font-bold text-indigo-950">When to run it</h3>
                <div id="bank-plan" class="mt-1.5"></div>
              </section>
              <section class="space-y-2">
                <h3 class="text-sm font-bold text-slate-900">1. Get the JSON</h3>
                <p class="text-xs text-slate-600">Copy this prompt, paste it into a Claude chat that can read your linked bank accounts (start a new chat without a computer or folder selected), then copy its answer.</p>
                <button type="button" id="bank-copy-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700">Copy prompt</button>
                <textarea id="bank-prompt-text" readonly rows="6" class="hidden w-full text-[11px] font-mono p-2 rounded-lg border border-slate-200 bg-slate-50"></textarea>
              </section>
              <section class="space-y-2">
                <h3 class="text-sm font-bold text-slate-900">2. Paste it here</h3>
                <textarea id="bank-input" rows="5" placeholder="Paste the JSON object here" class="w-full text-xs font-mono p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"></textarea>
                <div class="flex items-center gap-2">
                  <button type="button" id="bank-preview-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-indigo-600">Preview changes</button>
                  <button type="button" id="bank-apply-btn" class="hidden px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700">Apply</button>
                </div>
                <div id="bank-preview"></div>
                <p class="text-[11px] text-slate-500">Only due dates, statement balances, credit limits and paid marks are changed. Offers, benefits, points and perks are never touched. A payment you marked yourself is never un-marked.</p>
              </section>
              <section class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 class="text-sm font-bold text-slate-900 mb-2">Still manual</h3>
                <div id="bank-manual"></div>
              </section>
            </div>
          </div>
        </div>

        <!-- MODAL: CREDIT REPORT IMPORT -->
        <div id="modal-creport" class="modal-backdrop hidden" role="dialog" aria-modal="true">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full overflow-hidden my-auto">
            <div class="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h2 class="text-lg font-bold">Import from credit report</h2>
                <p class="text-xs text-slate-300">One-time: fill in opened dates and credit limits, and add cards you are missing</p>
              </div>
              <button type="button" data-close-modal="modal-creport" class="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition">&#10005;</button>
            </div>
            <div class="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <section class="space-y-2">
                <h3 class="text-sm font-bold text-slate-900">1. Paste the JSON</h3>
                <textarea id="creport-input" rows="4" placeholder="Paste the credit report JSON here" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono-num"></textarea>
                <div class="flex justify-end"><button type="button" id="creport-read-btn" class="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700">Read accounts</button></div>
              </section>
              <section id="creport-rows" class="space-y-2"></section>
            </div>
            <div class="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2">
              <span id="creport-status" class="text-xs font-semibold text-slate-500"></span>
              <div class="flex gap-2">
                <button type="button" data-close-modal="modal-creport" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200">Close</button>
                <button type="button" id="creport-apply-btn" class="hidden px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700">Apply</button>
              </div>
            </div>
          </div>
        </div>

        <!-- MODAL: API & SYNC -->
        <div id="modal-settings" class="modal-backdrop hidden" role="dialog" aria-modal="true">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden my-auto">
            <div class="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h2 class="text-lg font-bold">API Key &amp; Cross-Device Sync Settings</h2>
                <p class="text-xs text-slate-300">Enable live AI lookups &amp; real-time Firebase sync</p>
              </div>
              <button type="button" data-close-modal="modal-settings" class="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition">&#10005;</button>
            </div>
            <div class="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <label for="input-gemini-key" class="text-sm font-bold text-slate-900">1. Google AI Studio Gemini API Key</label>
                  <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-indigo-600 underline">Get Free Key &rarr;</a>
                </div>
                <div class="flex gap-2">
                  <input type="password" id="input-gemini-key" placeholder="Paste AIzaSy... key here" class="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-num" />
                  <button type="button" id="btn-toggle-key-vis" class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Show</button>
                </div>
                <div class="flex items-center justify-between pt-1">
                  <span id="gemini-key-status" class="text-xs font-semibold text-slate-500">Status: Not configured</span>
                  <div class="flex gap-2">
                    <button type="button" id="btn-clear-gemini-key" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50">Clear</button>
                    <button type="button" id="btn-save-gemini-key" class="px-4 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700">Save API Key</button>
                  </div>
                </div>
              </div>

              <hr class="border-slate-200" />

              <div class="space-y-3" id="ai-fallback-section">
                <div>
                  <h3 class="text-sm font-bold text-slate-900">1b. Backup AI providers (free tiers)</h3>
                  <p class="text-xs text-slate-500 mt-0.5">If the first provider hits its free limit, the app tries the next one automatically. Only Gemini can search the web live; answers from the others come from the model&rsquo;s memory and are labelled that way. Keys stay in this browser only and are never synced.</p>
                </div>
                <div id="ai-fallback-rows" class="space-y-2"></div>
                <div class="flex items-center justify-between pt-1">
                  <span id="ai-fallback-status" class="text-xs font-semibold text-slate-500"></span>
                  <button type="button" id="btn-save-ai-fallback" class="px-4 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700">Save backup keys</button>
                </div>
              </div>

              <hr class="border-slate-200" />

              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <h3 class="text-sm font-bold text-slate-900">2. Automatic iPhone &harr; Mac Sync (Firebase)</h3>
                  <span id="firebase-conn-badge" class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">Disconnected</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-600 mb-1">Firebase API Key</label>
                    <input type="text" id="fb-api-key" placeholder="AIzaSy..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-600 mb-1">Project ID</label>
                    <input type="text" id="fb-project-id" placeholder="my-perkpulse-app" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono-num" />
                  </div>
                  <div class="sm:col-span-2">
                    <label class="block text-[11px] font-semibold text-slate-600 mb-1">Database URL</label>
                    <input type="text" id="fb-database-url" placeholder="https://my-perkpulse-app-default-rtdb.firebaseio.com" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono-num" />
                  </div>
                  <div class="sm:col-span-2">
                    <label class="block text-[11px] font-semibold text-slate-600 mb-1">Secret Sync Room Passphrase</label>
                    <input type="text" id="fb-passphrase" placeholder="e.g., rashid-rewards-vault-2026" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono-num" />
                  </div>
                </div>
                <div class="flex justify-end gap-2 pt-1">
                  <button type="button" id="btn-fb-disconnect" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100">Disconnect</button>
                  <button type="button" id="btn-fb-connect" class="px-4 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700">Connect &amp; Sync</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- MODAL: BACKUP & JSON -->
        <div id="modal-backup" class="modal-backdrop hidden" role="dialog" aria-modal="true">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden my-auto">
            <div class="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h2 class="text-lg font-bold">iCloud Drive Backup &amp; Local File Sync</h2>
                <p class="text-xs text-slate-300">Export, restore, or link a local JSON file</p>
              </div>
              <button type="button" data-close-modal="modal-backup" class="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800">&#10005;</button>
            </div>
            <div class="p-6 space-y-4">
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <h3 class="text-sm font-bold text-slate-900">Export JSON Backup</h3>
                  <p class="text-xs text-slate-500 mt-0.5">Download a snapshot file to iCloud Drive.</p>
                </div>
                <button type="button" id="btn-export-json" class="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shrink-0">Download JSON</button>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <h3 class="text-sm font-bold text-slate-900">Import / Restore JSON</h3>
                  <p class="text-xs text-slate-500 mt-0.5">Load a backup file from iCloud Drive.</p>
                </div>
                <label class="px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:bg-slate-100 cursor-pointer shrink-0">
                  Choose File
                  <input type="file" id="input-import-json" accept=".json,application/json" class="hidden" />
                </label>
              </div>
              <div class="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2">
                <div class="flex items-center justify-between gap-4">
                  <div>
                    <h3 class="text-sm font-bold text-sky-950">Link Auto-Save File (Mac Chrome/Edge)</h3>
                    <p class="text-xs text-sky-800/80 mt-0.5">Auto-save every edit to disk.</p>
                  </div>
                  <button type="button" id="btn-link-file-picker" class="px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 shrink-0">Link File</button>
                </div>
                <p id="linked-file-status" class="text-xs font-semibold text-sky-900">No file currently linked.</p>
              </div>
              <div class="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                <button type="button" id="btn-load-sample" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100">Restore 3 Sample Cards</button>
                <button type="button" id="btn-clear-all" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50">Clear All Data</button>
              </div>
            </div>
          </div>
        </div>

        <!-- MODAL: ADD CARD (WITH TOTAL CREDIT LIMIT & BALANCE TRANSFER PARSER) -->
        <div id="modal-add-card" class="modal-backdrop hidden" role="dialog" aria-modal="true">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden my-auto">
            <div class="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h2 class="text-lg font-bold">Add Credit Card to Wallet</h2>
                <p class="text-xs text-slate-300">Fetch perks with AI, set Total Credit Limit &amp; parse Balance Transfers</p>
              </div>
              <button type="button" data-close-modal="modal-add-card" class="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800">&#10005;</button>
            </div>
            <div class="px-6 pt-4 border-b border-slate-200 flex gap-2">
              <button type="button" id="tab-add-ai" class="px-4 py-2 text-xs sm:text-sm font-bold border-b-2 border-indigo-600 text-indigo-600">AI Card Benefits Lookup</button>
              <button type="button" id="tab-add-manual" class="px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800">Manual Entry</button>
            </div>

            <div id="panel-add-ai" class="p-6 space-y-4 max-h-[78vh] overflow-y-auto">
              <div class="flex flex-col sm:flex-row gap-2">
                <input type="text" id="input-ai-card-name" placeholder="e.g., American Express Platinum Card" class="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <button type="button" id="btn-run-ai-lookup" class="px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shrink-0">
                  <span id="ai-lookup-btn-label">Pull Benefits</span>
                </button>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] font-semibold text-slate-400 mr-1">Quick try:</span>
                <button type="button" data-quick-card="American Express Platinum Card" class="quick-card-pill px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-indigo-50 text-slate-700">Amex Platinum</button>
                <button type="button" data-quick-card="Chase Sapphire Preferred Card" class="quick-card-pill px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-indigo-50 text-slate-700">Chase Sapphire Preferred</button>
                <button type="button" data-quick-card="Citi Simplicity Card" class="quick-card-pill px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-indigo-50 text-slate-700">Citi Simplicity</button>
                <button type="button" data-quick-card="Discover it Balance Transfer" class="quick-card-pill px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-indigo-50 text-slate-700">Discover it</button>
              </div>

              <div id="ai-lookup-feedback" class="hidden p-3.5 rounded-xl text-xs"></div>

              <div id="ai-preview-container" class="hidden space-y-4 border-t border-slate-200 pt-4">
                <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <div>
                    <span id="ai-prev-issuer" class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">ISSUER</span>
                    <h3 id="ai-prev-name" class="text-base font-extrabold text-slate-900">Card Name</h3>
                    <p class="text-xs text-slate-500 mt-0.5">Annual Fee: <strong id="ai-prev-fee" class="font-mono-num text-slate-900">$0</strong> &bull; Currency: <strong id="ai-prev-currency">Points</strong></p>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-600 mb-1">Total Credit Limit ($)</label>
                      <input type="number" id="ai-prev-credit-limit" value="15000" min="0" step="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono-num font-bold bg-white" />
                    </div>
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-600 mb-1">Fee Paid Date</label>
                      <input type="date" id="ai-prev-fee-date" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono-num bg-white" />
                    </div>
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-600 mb-1">Opened On</label>
                      <input type="date" id="ai-prev-opened" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono-num bg-white" />
                    </div>
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-600 mb-1">Starting Points</label>
                      <input type="number" id="ai-prev-points" value="0" min="0" step="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono-num font-bold bg-white" />
                    </div>
                  </div>
                </div>

                <div class="space-y-2">
                  <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500">Fetched Recurring Credits &amp; Perks</h4>
                  <div id="ai-prev-benefits-list" class="space-y-2 max-h-44 overflow-y-auto pr-1"></div>
                </div>

                <div class="p-4 rounded-xl bg-sky-50/60 border border-sky-200 space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold uppercase tracking-wider text-sky-900">Balance Transfer Offer &amp; Active Usage (Optional)</span>
                    <button type="button" id="btn-parse-ai-bt" class="px-3 py-1 rounded-lg text-xs font-bold bg-sky-700 text-white hover:bg-sky-800">
                      <span id="ai-bt-btn-label">Parse Offer with AI</span>
                    </button>
                  </div>
                  <textarea id="ai-bt-raw-text" rows="2" placeholder="Paste email or mailer promotional terms..." class="w-full px-3 py-2 rounded-xl border border-sky-200 bg-white text-xs"></textarea>
                  <span id="ai-bt-feedback" class="block text-[11px] font-semibold text-sky-900"></span>
                  <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-700 mb-1">Offer Expiration</label>
                      <input type="date" id="ai-bt-expires" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                    </div>
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transfer Fee (%)</label>
                      <input type="number" id="ai-bt-fee-pct" step="0.1" min="0" placeholder="3.0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                    </div>
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-700 mb-1">Promo APR (%)</label>
                      <input type="number" id="ai-bt-promo-apr" step="0.01" min="0" placeholder="0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                    </div>
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-700 mb-1">Duration (Months)</label>
                      <input type="number" id="ai-bt-months" step="1" min="0" placeholder="18" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                    </div>
                    <div class="col-span-2">
                      <label class="block text-[11px] font-semibold text-slate-700 mb-1">Standard Comparison APR (%)</label>
                      <input type="number" id="ai-bt-std-apr" step="0.01" min="0" placeholder="22.99" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                    </div>
                  </div>
                  <div class="pt-2 border-t border-sky-200/70 grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
                    <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer pb-1.5">
                      <input type="checkbox" id="ai-bt-active" class="w-4 h-4 rounded border-slate-300 text-sky-600" />
                      <span>Active Transfer In Use</span>
                    </label>
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transferred Balance ($)</label>
                      <input type="number" id="ai-bt-balance" step="1" min="0" placeholder="5000" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                    </div>
                    <div>
                      <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transfer Date</label>
                      <input type="date" id="ai-bt-transfer-date" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                    </div>
                  </div>
                <div class="pt-2 border-t border-sky-200/70 grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-end">
                  <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer pb-1.5 col-span-2 sm:col-span-4">
                    <input type="checkbox" id="ai-bt-deferred" class="w-4 h-4 rounded border-slate-300 text-amber-600" />
                    <span>Deferred interest ("no interest if paid in full"): the whole balance must be paid by the end date</span>
                  </label>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">Must be paid by</label><input type="date" id="ai-bt-def-ends" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">Back interest accrued ($)</label><input type="number" id="ai-bt-def-interest" step="0.01" min="0" placeholder="141.52" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">My monthly payment ($)</label><input type="number" id="ai-bt-def-monthly" step="0.01" min="0" placeholder="200" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                </div>
                </div>

                <div class="flex justify-end gap-2 pt-2">
                  <button type="button" data-close-modal="modal-add-card" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
                  <button type="button" id="btn-confirm-ai-card" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700">Save Card to Wallet</button>
                </div>
              </div>
            </div>

            <form id="form-add-manual" class="hidden p-6 space-y-4 max-h-[78vh] overflow-y-auto">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Card Name *</label>
                  <input type="text" id="man-card-name" required placeholder="e.g., Chase Sapphire Preferred" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Issuer *</label>
                  <input type="text" id="man-card-issuer" required placeholder="e.g., Chase" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Total Credit Limit ($)</label>
                  <input type="number" id="man-card-credit-limit" value="15000" min="0" step="1" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Annual Fee ($)</label>
                  <input type="number" id="man-card-fee" value="95" min="0" step="1" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Annual Fee Paid Date</label>
                  <input type="date" id="man-card-fee-date" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Opened On (date you got the card)</label>
                  <input type="date" id="man-card-opened" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Starting Points Balance</label>
                  <input type="number" id="man-card-points" value="0" min="0" step="1" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Points Currency</label>
                  <select id="man-card-currency" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"></select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Card Color Theme</label>
                  <select id="man-card-color" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                    <option value="from-blue-900 to-slate-900">Sapphire Blue</option>
                    <option value="from-amber-700 to-stone-900">Gold / Bronze</option>
                    <option value="from-slate-800 to-zinc-950">Obsidian Black</option>
                    <option value="from-emerald-800 to-slate-900">Emerald Green</option>
                    <option value="from-indigo-800 to-slate-900">Royal Indigo</option>
                    <option value="from-rose-800 to-slate-900">Crimson Red</option>
                  </select>
                </div>
              </div>

              <div class="p-4 rounded-xl bg-sky-50/60 border border-sky-200 space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold uppercase tracking-wider text-sky-900">Balance Transfer Offer &amp; Active Usage (Optional)</span>
                  <button type="button" id="btn-parse-man-bt" class="px-3 py-1 rounded-lg text-xs font-bold bg-sky-700 text-white hover:bg-sky-800">
                    <span id="man-bt-btn-label">Parse Offer with AI</span>
                  </button>
                </div>
                <textarea id="man-bt-raw-text" rows="2" placeholder="Paste email or mailer promotional terms..." class="w-full px-3 py-2 rounded-xl border border-sky-200 bg-white text-xs"></textarea>
                <span id="man-bt-feedback" class="block text-[11px] font-semibold text-sky-900"></span>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Offer Expiration</label>
                    <input type="date" id="man-bt-expires" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transfer Fee (%)</label>
                    <input type="number" id="man-bt-fee-pct" step="0.1" min="0" placeholder="3.0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Promo APR (%)</label>
                    <input type="number" id="man-bt-promo-apr" step="0.01" min="0" placeholder="0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Duration (Months)</label>
                    <input type="number" id="man-bt-months" step="1" min="0" placeholder="18" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div class="col-span-2">
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Standard Comparison APR (%)</label>
                    <input type="number" id="man-bt-std-apr" step="0.01" min="0" placeholder="22.99" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                </div>
                <div class="pt-2 border-t border-sky-200/70 grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
                  <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer pb-1.5">
                    <input type="checkbox" id="man-bt-active" class="w-4 h-4 rounded border-slate-300 text-sky-600" />
                    <span>Active Transfer In Use</span>
                  </label>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transferred Balance ($)</label>
                    <input type="number" id="man-bt-balance" step="1" min="0" placeholder="5000" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transfer Date</label>
                    <input type="date" id="man-bt-transfer-date" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                </div>
                <div class="pt-2 border-t border-sky-200/70 grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-end">
                  <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer pb-1.5 col-span-2 sm:col-span-4">
                    <input type="checkbox" id="man-bt-deferred" class="w-4 h-4 rounded border-slate-300 text-amber-600" />
                    <span>Deferred interest ("no interest if paid in full"): the whole balance must be paid by the end date</span>
                  </label>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">Must be paid by</label><input type="date" id="man-bt-def-ends" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">Back interest accrued ($)</label><input type="number" id="man-bt-def-interest" step="0.01" min="0" placeholder="141.52" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">My monthly payment ($)</label><input type="number" id="man-bt-def-monthly" step="0.01" min="0" placeholder="200" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                </div>
              </div>

              <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button type="button" data-close-modal="modal-add-card" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
                <button type="submit" class="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 text-white hover:bg-slate-800">Add Card</button>
              </div>
            </form>
          </div>
        </div>

        <!-- MODAL: EDIT EXISTING CARD (WITH TOTAL CREDIT LIMIT & BALANCE TRANSFER) -->
        <div id="modal-edit-card" class="modal-backdrop hidden" role="dialog" aria-modal="true">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden my-auto">
            <div class="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h2 class="text-lg font-bold">Edit Credit Card, Limit &amp; Balance Transfer</h2>
                <p class="text-xs text-slate-300">Update card details, credit limit, renewal date, or balance transfer terms</p>
              </div>
              <button type="button" data-close-modal="modal-edit-card" class="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800">&#10005;</button>
            </div>

            <form id="form-edit-card" class="p-6 space-y-4 max-h-[78vh] overflow-y-auto">
              <input type="hidden" id="edit-card-id" />
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div class="sm:col-span-2">
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Card Name</label>
                  <input type="text" id="edit-card-name" required class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Issuer</label>
                  <input type="text" id="edit-card-issuer" required class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Total Credit Limit ($)</label>
                  <input type="number" id="edit-card-credit-limit" min="0" step="1" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Annual Fee ($)</label>
                  <input type="number" id="edit-card-fee" min="0" step="1" required class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Annual Fee Paid Date</label>
                  <input type="date" id="edit-card-fee-date" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Opened On (date you got the card)</label>
                  <input type="date" id="edit-card-opened" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Points / Miles Currency</label>
                  <select id="edit-card-currency" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"></select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Card Color Theme</label>
                  <select id="edit-card-color" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                    <option value="from-amber-700 to-stone-900">Gold / Bronze</option>
                    <option value="from-blue-900 to-slate-900">Sapphire Blue</option>
                    <option value="from-slate-800 to-zinc-950">Obsidian Black</option>
                    <option value="from-emerald-800 to-slate-900">Emerald Green</option>
                    <option value="from-indigo-800 to-slate-900">Royal Indigo</option>
                    <option value="from-rose-800 to-slate-900">Crimson Red</option>
                  </select>
                </div>
              </div>

              <div class="p-4 rounded-xl bg-sky-50/60 border border-sky-200 space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold uppercase tracking-wider text-sky-900">Balance Transfer Offer &amp; Active Usage</span>
                  <button type="button" id="btn-parse-edit-bt" class="px-3 py-1 rounded-lg text-xs font-bold bg-sky-700 text-white hover:bg-sky-800">
                    <span id="edit-bt-btn-label">Parse Offer with AI</span>
                  </button>
                </div>
                <textarea id="edit-bt-raw-text" rows="2" placeholder="Paste raw email or mailer promotional terms..." class="w-full px-3 py-2 rounded-xl border border-sky-200 bg-white text-xs"></textarea>
                <span id="edit-bt-feedback" class="block text-[11px] font-semibold text-sky-900"></span>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Offer Expiration</label>
                    <input type="date" id="edit-bt-expires" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transfer Fee (%)</label>
                    <input type="number" id="edit-bt-fee-pct" step="0.1" min="0" placeholder="3.0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Promo APR (%)</label>
                    <input type="number" id="edit-bt-promo-apr" step="0.01" min="0" placeholder="0" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Duration (Months)</label>
                    <input type="number" id="edit-bt-months" step="1" min="0" placeholder="18" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div class="col-span-2">
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Standard Comparison APR (%)</label>
                    <input type="number" id="edit-bt-std-apr" step="0.01" min="0" placeholder="22.99" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                </div>
                <div class="pt-2 border-t border-sky-200/70 grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
                  <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer pb-1.5">
                    <input type="checkbox" id="edit-bt-active" class="w-4 h-4 rounded border-slate-300 text-sky-600" />
                    <span>Active Transfer In Use</span>
                  </label>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transferred Balance ($)</label>
                    <input type="number" id="edit-bt-balance" step="1" min="0" placeholder="5000" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-700 mb-1">Transfer Date</label>
                    <input type="date" id="edit-bt-transfer-date" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" />
                  </div>
                </div>
                <div class="pt-2 border-t border-sky-200/70 grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-end">
                  <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer pb-1.5 col-span-2 sm:col-span-4">
                    <input type="checkbox" id="edit-bt-deferred" class="w-4 h-4 rounded border-slate-300 text-amber-600" />
                    <span>Deferred interest ("no interest if paid in full"): the whole balance must be paid by the end date</span>
                  </label>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">Must be paid by</label><input type="date" id="edit-bt-def-ends" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">Back interest accrued ($)</label><input type="number" id="edit-bt-def-interest" step="0.01" min="0" placeholder="141.52" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                  <div><label class="block text-[11px] font-semibold text-slate-700 mb-1">My monthly payment ($)</label><input type="number" id="edit-bt-def-monthly" step="0.01" min="0" placeholder="200" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-num" /></div>
                </div>
              </div>

              <div class="flex items-center justify-between pt-4 border-t border-slate-100">
                <button type="button" id="btn-delete-card" class="px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50">Delete Card</button>
                <div class="flex gap-2">
                  <button type="button" data-close-modal="modal-edit-card" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
                  <button type="submit" class="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700">Save Changes</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      `;
    }
  }

  // -------------------------------------------------------------------------
  // 8. MODAL OPENERS, FIREBASE SYNC & SHARED EVENT WIRING
  // -------------------------------------------------------------------------
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.add('hidden'));
    document.body.style.overflow = '';
  }

  function populateCurrencySelect(selectEl, selectedId) {
    if (!selectEl) return;
    selectEl.innerHTML = Object.values(LOYALTY_PROGRAMS)
      .map(p => `<option value="${p.id}" ${p.id === selectedId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`)
      .join('');
  }

  function openAddCardModal() {
    pendingAiCard = null;
    document.getElementById('input-ai-card-name').value = '';
    document.getElementById('ai-lookup-feedback').classList.add('hidden');
    document.getElementById('ai-preview-container').classList.add('hidden');
    populateCurrencySelect(document.getElementById('man-card-currency'), 'chase_ur');
    populateBalanceTransferForm('ai', null);
    populateBalanceTransferForm('man', null);
    openModal('modal-add-card');
  }

  function openEditCardModal(card) {
    document.getElementById('edit-card-id').value = card.id;
    document.getElementById('edit-card-name').value = card.name;
    document.getElementById('edit-card-issuer').value = card.issuer;
    document.getElementById('edit-card-credit-limit').value = card.creditLimit ?? 0;
    document.getElementById('edit-card-fee').value = card.annualFee;
    document.getElementById('edit-card-fee-date').value = card.feePaidDate || '';
    document.getElementById('edit-card-opened').value = card.openedOn || '';
    populateCurrencySelect(document.getElementById('edit-card-currency'), card.currencyId);
    document.getElementById('edit-card-color').value = card.color || 'from-blue-900 to-slate-900';
    populateBalanceTransferForm('edit', card.balanceTransfer);
    openModal('modal-edit-card');
  }

  function renderAiFallbackRows() {
    const host = document.getElementById('ai-fallback-rows');
    if (!host) return;
    const cfg = loadAiConfig();
    host.innerHTML = cfg.order.map((id, idx) => {
      const def = AI_PROVIDERS[id];
      const has = Boolean(getAiKey(id, cfg));
      const keyField = id === 'gemini'
        ? `<div class="text-[11px] text-slate-500 flex-1">Uses the Gemini key above.</div>`
        : `<input type="password" data-ai-key="${id}" value="${escapeHtml(cfg.keys[id] || '')}" placeholder="${escapeHtml(def.hint || 'API key')}" class="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono-num" />`;
      const modelField = id === 'gemini' ? '' :
        `<input type="text" data-ai-model="${id}" value="${escapeHtml(cfg.models[id] || '')}" placeholder="model (optional: ${escapeHtml(def.models[0])})" class="w-full mt-1.5 px-2.5 py-1 rounded-lg border border-slate-200 text-[11px] font-mono-num text-slate-600" />`;
      return `
        <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60">
          <div class="flex items-center gap-2">
            <span class="w-5 text-center text-[11px] font-bold text-slate-400">${idx + 1}</span>
            <span class="w-24 shrink-0 text-xs font-bold text-slate-800">${escapeHtml(def.label)}</span>
            ${keyField}
            <button type="button" data-ai-move="${id}:up" class="px-1.5 py-1 rounded-md border border-slate-200 text-[11px] text-slate-500" title="Try earlier">&uarr;</button>
            <button type="button" data-ai-move="${id}:down" class="px-1.5 py-1 rounded-md border border-slate-200 text-[11px] text-slate-500" title="Try later">&darr;</button>
            <button type="button" data-ai-test="${id}" ${has || id !== 'gemini' ? '' : 'disabled'} class="px-2 py-1 rounded-md border border-indigo-200 text-[11px] font-semibold text-indigo-700">Test</button>
          </div>
          <div class="flex items-center justify-between mt-1 pl-7">
            <span data-ai-result="${id}" class="text-[11px] font-semibold ${has ? 'text-emerald-700' : 'text-slate-400'}">${has ? 'Key saved' : 'No key'}</span>
            <a href="${def.keyUrl}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-indigo-600 underline">Get free key &rarr;</a>
          </div>
          ${modelField}
        </div>`;
    }).join('');
    const status = document.getElementById('ai-fallback-status');
    if (status) {
      const n = cfg.order.filter(id => getAiKey(id, cfg)).length;
      status.textContent = n > 1 ? `${n} providers ready. Tried in the order shown.` : (n === 1 ? 'Only 1 provider set up. Add another for automatic fallback.' : 'No provider keys yet.');
    }
  }

  function updateStatusIndicators() {
    const apiKey = localStorage.getItem(GEMINI_KEY_STORAGE) || '';
    const keyStatusEl = document.getElementById('gemini-key-status');
    if (keyStatusEl) {
      keyStatusEl.textContent = apiKey ? 'Status: Key Saved (Live Lookup Ready)' : 'Status: Not configured';
      keyStatusEl.className = apiKey ? 'text-xs font-bold text-emerald-700' : 'text-xs font-semibold text-slate-500';
    }
    const pill = document.getElementById('sync-status-pill');
    if (pill) {
      if (firebaseRef) {
        pill.textContent = 'Cloud Synced';
        pill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800';
      } else if (apiKey) {
        pill.textContent = 'AI Ready';
        pill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800';
      } else {
        pill.textContent = 'Local';
        pill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600';
      }
    }
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function connectFirebaseSync(cfg, showFeedback = true) {
    if (!cfg || !cfg.apiKey || !cfg.databaseURL || !cfg.projectId || !cfg.passphrase) return;
    try {
      await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js');

      const app = firebase.apps.length ? firebase.app() : firebase.initializeApp({
        apiKey: cfg.apiKey,
        databaseURL: cfg.databaseURL,
        projectId: cfg.projectId
      });

      const safeRoom = cfg.passphrase.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
      firebaseRef = firebase.database(app).ref(`perkpulse_rooms/${safeRoom}`);

      firebaseRef.on('value', (snapshot) => {
        const remoteData = snapshot.val();
        if (remoteData && Array.isArray(remoteData.cards)) {
          isRemoteUpdate = true;
          state.cards = normalizeCards(remoteData.cards);
          mergeSnapshots(remoteData.snapshots);
          saveState(false);
          onStateUpdated();
          isRemoteUpdate = false;
        }
      });

      const snap = await firebaseRef.once('value');
      if (!snap.exists() && state.cards.length > 0) {
        await firebaseRef.set({ cards: state.cards, snapshots: state.snapshots, updatedAt: new Date().toISOString() });
      }

      const badge = document.getElementById('firebase-conn-badge');
      if (badge) {
        badge.textContent = 'Connected';
        badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800';
      }
      updateStatusIndicators();
      updateSavedBadge();
      if (showFeedback) showToast('Connected to Firebase Cloud Sync!');
    } catch (err) {
      firebaseRef = null;
      updateStatusIndicators();
      if (showFeedback) showToast('Could not connect to Firebase. Check your Database URL & rules.', 'error');
    }
  }

  function generateAppleTouchIcon() {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 180;
      canvas.height = 180;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, 180, 180);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(0.55, '#1e1b4b');
      grad.addColorStop(1, '#065f46');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 180, 180);
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 8;
      ctx.strokeRect(32, 52, 116, 76);
      ctx.fillStyle = '#34d399';
      ctx.fillRect(32, 68, 116, 14);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('PP', 46, 114);
      const link = document.getElementById('apple-touch-icon-link');
      if (link) link.href = canvas.toDataURL('image/png');
    } catch (e) {}
  }

  function bindSharedChromeEvents() {
    document.getElementById('btn-force-save-sync')?.addEventListener('click', () => saveState(true));

    document.getElementById('btn-prev-month')?.addEventListener('click', () => {
      state.activeMonth = shiftYm(state.activeMonth, -1);
      document.getElementById('active-month-label').textContent = formatYmLabel(state.activeMonth);
      saveState(false);
      onStateUpdated();
    });
    document.getElementById('btn-next-month')?.addEventListener('click', () => {
      state.activeMonth = shiftYm(state.activeMonth, 1);
      document.getElementById('active-month-label').textContent = formatYmLabel(state.activeMonth);
      saveState(false);
      onStateUpdated();
    });
    document.getElementById('btn-today-month')?.addEventListener('click', () => {
      state.activeMonth = getCurrentYm();
      document.getElementById('active-month-label').textContent = formatYmLabel(state.activeMonth);
      saveState(false);
      onStateUpdated();
    });

    document.getElementById('btn-open-settings')?.addEventListener('click', () => openModal('modal-settings'));
    document.getElementById('btn-open-backup')?.addEventListener('click', () => openModal('modal-backup'));
    wireBankModal();
    wireCreditReportModal();

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });

    document.getElementById('btn-toggle-key-vis')?.addEventListener('click', (e) => {
      const inp = document.getElementById('input-gemini-key');
      const isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      e.target.textContent = isPass ? 'Hide' : 'Show';
    });

    document.getElementById('btn-save-gemini-key')?.addEventListener('click', () => {
      const val = document.getElementById('input-gemini-key').value.trim();
      if (!val) {
        showToast('Paste your Gemini API key first.', 'error');
        return;
      }
      localStorage.setItem(GEMINI_KEY_STORAGE, val);
      clearAiCooldowns();
      updateStatusIndicators();
      renderAiFallbackRows();
      showToast('Gemini API Key saved!');
    });

    document.getElementById('btn-clear-gemini-key')?.addEventListener('click', () => {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
      document.getElementById('input-gemini-key').value = '';
      updateStatusIndicators();
      renderAiFallbackRows();
      showToast('Gemini API Key cleared.', 'info');
    });

    renderAiFallbackRows();
    document.getElementById('btn-save-ai-fallback')?.addEventListener('click', () => {
      const cfg = loadAiConfig();
      document.querySelectorAll('#ai-fallback-rows [data-ai-key]').forEach(inp => {
        const id = inp.getAttribute('data-ai-key');
        const v = inp.value.trim();
        if (v) cfg.keys[id] = v; else delete cfg.keys[id];
      });
      document.querySelectorAll('#ai-fallback-rows [data-ai-model]').forEach(inp => {
        const id = inp.getAttribute('data-ai-model');
        const v = inp.value.trim();
        if (v) cfg.models[id] = v; else delete cfg.models[id];
      });
      saveAiConfig(cfg);
      clearAiCooldowns();
      renderAiFallbackRows();
      showToast('Backup AI keys saved.');
    });
    document.getElementById('ai-fallback-rows')?.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-ai-test],[data-ai-move]');
      if (!btn) return;
      const cfg = loadAiConfig();
      if (btn.hasAttribute('data-ai-move')) {
        const [id, dir] = btn.getAttribute('data-ai-move').split(':');
        const i = cfg.order.indexOf(id), j = i + (dir === 'up' ? -1 : 1);
        if (i < 0 || j < 0 || j >= cfg.order.length) return;
        [cfg.order[i], cfg.order[j]] = [cfg.order[j], cfg.order[i]];
        saveAiConfig(cfg);
        renderAiFallbackRows();
        return;
      }
      const id = btn.getAttribute('data-ai-test');
      // Save what is typed first so Test checks the key on screen
      const keyInp = document.querySelector(`#ai-fallback-rows [data-ai-key="${id}"]`);
      if (keyInp && keyInp.value.trim() && id !== 'gemini') { cfg.keys[id] = keyInp.value.trim(); saveAiConfig(cfg); }
      const out = document.querySelector(`#ai-fallback-rows [data-ai-result="${id}"]`);
      btn.disabled = true;
      if (out) { out.textContent = 'Testing...'; out.className = 'text-[11px] font-semibold text-slate-500'; }
      const r = await testAiProvider(id);
      btn.disabled = false;
      if (out) { out.textContent = r.message; out.className = 'text-[11px] font-semibold ' + (r.ok ? 'text-emerald-700' : 'text-rose-700'); }
    });

    document.getElementById('btn-fb-connect')?.addEventListener('click', () => {
      const cfg = {
        apiKey: document.getElementById('fb-api-key').value.trim(),
        projectId: document.getElementById('fb-project-id').value.trim(),
        databaseURL: document.getElementById('fb-database-url').value.trim(),
        passphrase: document.getElementById('fb-passphrase').value.trim()
      };
      if (!cfg.apiKey || !cfg.projectId || !cfg.databaseURL || !cfg.passphrase) {
        showToast('Please fill in all 4 Firebase Sync fields.', 'error');
        return;
      }
      localStorage.setItem(FIREBASE_CFG_STORAGE, JSON.stringify(cfg));
      connectFirebaseSync(cfg, true);
    });

    document.getElementById('btn-fb-disconnect')?.addEventListener('click', () => {
      localStorage.removeItem(FIREBASE_CFG_STORAGE);
      if (firebaseRef) firebaseRef.off();
      firebaseRef = null;
      const badge = document.getElementById('firebase-conn-badge');
      if (badge) {
        badge.textContent = 'Disconnected';
        badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600';
      }
      updateStatusIndicators();
      updateSavedBadge();
      showToast('Disconnected cloud sync.', 'info');
    });

    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const payload = JSON.stringify({ app: 'PerkPulse', exportedAt: new Date().toISOString(), cards: state.cards, snapshots: state.snapshots }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `perkpulse-backup-${getTodayIsoDate()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Downloaded JSON backup!');
    });

    document.getElementById('input-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const cardsArr = Array.isArray(parsed) ? parsed : parsed.cards;
          if (!Array.isArray(cardsArr)) throw new Error('Invalid JSON');
          state.cards = normalizeCards(cardsArr);
          if (!Array.isArray(parsed) && parsed.snapshots) mergeSnapshots(parsed.snapshots);
          state.selectedView = 'portfolio';
          saveState(false);
          onStateUpdated();
          closeModal('modal-backup');
          showToast(`Imported ${state.cards.length} credit cards!`);
        } catch (err) {
          showToast('Invalid backup JSON file.', 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btn-link-file-picker')?.addEventListener('click', async () => {
      if (!window.showSaveFilePicker) {
        showToast('Direct file linking works in desktop Chrome/Edge.', 'info');
        return;
      }
      try {
        linkedFileHandle = await window.showSaveFilePicker({
          suggestedName: 'perkpulse-icloud-sync.json',
          types: [{ description: 'JSON Backup', accept: { 'application/json': ['.json'] } }]
        });
        await writeToLinkedFile();
        document.getElementById('linked-file-status').textContent = `Linked & Auto-Saving: ${linkedFileHandle.name}`;
        document.getElementById('backup-btn-text').textContent = 'File Linked ✓';
        showToast(`Linked ${linkedFileHandle.name}!`);
      } catch (err) {
        if (err.name !== 'AbortError') showToast('Could not link file.', 'error');
      }
    });

    document.getElementById('btn-load-sample')?.addEventListener('click', () => {
      state.cards = buildStarterCards(state.activeMonth);
      state.selectedView = 'portfolio';
      saveState(false);
      onStateUpdated();
      closeModal('modal-backup');
      showToast('Restored 3 starter cards!');
    });

    document.getElementById('btn-clear-all')?.addEventListener('click', () => {
      if (!confirm('Clear all cards and start with a blank wallet?')) return;
      state.cards = [];
      state.selectedView = 'portfolio';
      saveState(false);
      onStateUpdated();
      closeModal('modal-backup');
      showToast('Wallet cleared.', 'info');
    });

    document.getElementById('tab-add-ai')?.addEventListener('click', () => {
      document.getElementById('tab-add-ai').className = 'px-4 py-2 text-xs sm:text-sm font-bold border-b-2 border-indigo-600 text-indigo-600';
      document.getElementById('tab-add-manual').className = 'px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800';
      document.getElementById('panel-add-ai').classList.remove('hidden');
      document.getElementById('form-add-manual').classList.add('hidden');
    });

    document.getElementById('tab-add-manual')?.addEventListener('click', () => {
      document.getElementById('tab-add-manual').className = 'px-4 py-2 text-xs sm:text-sm font-bold border-b-2 border-indigo-600 text-indigo-600';
      document.getElementById('tab-add-ai').className = 'px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800';
      document.getElementById('form-add-manual').classList.remove('hidden');
      document.getElementById('panel-add-ai').classList.add('hidden');
    });

    document.querySelectorAll('.quick-card-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const q = pill.dataset.quickCard;
        document.getElementById('input-ai-card-name').value = q;
        runGeminiCardLookup(q);
      });
    });

    document.getElementById('btn-run-ai-lookup')?.addEventListener('click', () => {
      runGeminiCardLookup(document.getElementById('input-ai-card-name').value.trim());
    });

    document.getElementById('btn-parse-ai-bt')?.addEventListener('click', () => runGeminiBalanceTransferParse('ai'));
    document.getElementById('btn-parse-man-bt')?.addEventListener('click', () => runGeminiBalanceTransferParse('man'));
    document.getElementById('btn-parse-edit-bt')?.addEventListener('click', () => runGeminiBalanceTransferParse('edit'));

    document.getElementById('btn-confirm-ai-card')?.addEventListener('click', () => {
      if (!pendingAiCard) return;
      pendingAiCard.creditLimit = Math.max(0, Number(document.getElementById('ai-prev-credit-limit').value) || 0);
      pendingAiCard.pointsHistory[state.activeMonth] = Math.max(0, Math.round(Number(document.getElementById('ai-prev-points').value) || 0));
      pendingAiCard.feePaidDate = document.getElementById('ai-prev-fee-date').value.trim();
      pendingAiCard.openedOn = document.getElementById('ai-prev-opened')?.value.trim() || '';
      pendingAiCard.balanceTransfer = readBalanceTransferFromForm('ai');
      state.cards.push(pendingAiCard);
      state.selectedView = pendingAiCard.id;
      pendingAiCard = null;
      saveState(false);
      onStateUpdated();
      closeModal('modal-add-card');
      showToast('Card added to your wallet!');
    });

    document.getElementById('form-add-manual')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const newCard = {
        id: `card_${Date.now()}`,
        name: document.getElementById('man-card-name').value.trim(),
        issuer: document.getElementById('man-card-issuer').value.trim(),
        creditLimit: Math.max(0, Number(document.getElementById('man-card-credit-limit').value) || 0),
        annualFee: Math.max(0, Number(document.getElementById('man-card-fee').value) || 0),
        feePaidDate: document.getElementById('man-card-fee-date').value.trim(),
        openedOn: document.getElementById('man-card-opened')?.value.trim() || '',
        balanceTransfer: readBalanceTransferFromForm('man'),
        currencyId: document.getElementById('man-card-currency').value,
        color: document.getElementById('man-card-color').value,
        pointsHistory: {
          [state.activeMonth]: Math.max(0, Math.round(Number(document.getElementById('man-card-points').value) || 0))
        },
        benefits: [],
        offers: []
      };
      state.cards.push(newCard);
      state.selectedView = newCard.id;
      saveState(false);
      onStateUpdated();
      closeModal('modal-add-card');
      e.target.reset();
      showToast(`Added ${newCard.name}!`);
    });

    document.getElementById('form-edit-card')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('edit-card-id').value;
      const card = state.cards.find(c => c.id === id);
      if (!card) return;
      card.name = document.getElementById('edit-card-name').value.trim();
      card.issuer = document.getElementById('edit-card-issuer').value.trim();
      card.creditLimit = Math.max(0, Number(document.getElementById('edit-card-credit-limit').value) || 0);
      card.annualFee = Math.max(0, Number(document.getElementById('edit-card-fee').value) || 0);
      card.feePaidDate = document.getElementById('edit-card-fee-date').value.trim();
      card.openedOn = document.getElementById('edit-card-opened')?.value.trim() || '';
      card.currencyId = document.getElementById('edit-card-currency').value;
      card.color = document.getElementById('edit-card-color').value;
      card.balanceTransfer = readBalanceTransferFromForm('edit');
      saveState(false);
      onStateUpdated();
      closeModal('modal-edit-card');
      showToast('Card updated!');
    });

    document.getElementById('btn-delete-card')?.addEventListener('click', () => {
      const id = document.getElementById('edit-card-id').value;
      if (!confirm('Delete this credit card and all its benefits?')) return;
      state.cards = state.cards.filter(c => c.id !== id);
      state.selectedView = 'portfolio';
      saveState(false);
      onStateUpdated();
      closeModal('modal-edit-card');
      showToast('Card removed.', 'info');
    });
  }

  function initPage(pageName, renderCallback) {
    activePageName = pageName || 'wallet';
    onStateUpdated = typeof renderCallback === 'function' ? renderCallback : () => {};

    generateAppleTouchIcon();
    loadState();
    saveState(false); // records this month's snapshot
    renderSharedChrome();

    const savedKey = localStorage.getItem(GEMINI_KEY_STORAGE) || '';
    const keyInp = document.getElementById('input-gemini-key');
    if (keyInp) keyInp.value = savedKey;

    try {
      const savedFb = JSON.parse(localStorage.getItem(FIREBASE_CFG_STORAGE) || 'null');
      if (savedFb) {
        document.getElementById('fb-api-key').value = savedFb.apiKey || '';
        document.getElementById('fb-project-id').value = savedFb.projectId || '';
        document.getElementById('fb-database-url').value = savedFb.databaseURL || '';
        document.getElementById('fb-passphrase').value = savedFb.passphrase || '';
        connectFirebaseSync(savedFb, false);
      }
    } catch (e) {}

    bindSharedChromeEvents();
    updateStatusIndicators();
    updateSavedBadge();
    onStateUpdated();
  }

  // -------------------------------------------------------------------------
  // 7b. MONTHLY BANK UPDATE
  // Paste JSON from a Claude chat that has the linked bank accounts, preview the
  // changes, apply them as a merge, and get a recommended schedule + manual list.
  // -------------------------------------------------------------------------
  const BANK_RUN_MARGIN = 2;   // a run must happen at least this many days before the due date
  const BANK_STMT_LEAD = 23;   // typical days between statement date and due date
  const BANK_STOP = new Set(['card', 'credit', 'the', 'by', 'a', 'of']);

  function bankNormName(s) {
    return String(s || '').toLowerCase().replace(/[\u00ae\u2122\u2120\u00a9]/g, '')
      .replace(/\bamex\b/g, 'american express').replace(/\bbofa\b/g, 'bank of america')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function bankTokens(s) { return bankNormName(s).split(' ').filter(t => t && !BANK_STOP.has(t)); }
  function ordinal(n) {
    const v = n % 100;
    if (v >= 11 && v <= 13) return `${n}th`;
    return `${n}${({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th'}`;
  }


  function parseBankJson(text) {
    let t = String(text || '').trim();
    if (!t) throw new Error('Paste the JSON from your finance chat first.');
    t = t.replace(/^```[a-z]*\s*/i, '').replace(/```\s*$/, '').trim();
    let data;
    try { data = JSON.parse(t); } catch (e) {
      const idx = [t.indexOf('['), t.indexOf('{')].filter(i => i >= 0).sort((x, y) => x - y);
      const end = Math.max(t.lastIndexOf(']'), t.lastIndexOf('}'));
      if (!idx.length || end <= idx[0]) throw new Error("That doesn't look like JSON.");
      try { data = JSON.parse(t.slice(idx[0], end + 1)); } catch (e2) { throw new Error("That JSON couldn't be read. Ask the chat to return only the JSON."); }
    }
    const arr = Array.isArray(data) ? data : (Array.isArray(data && data.cards) ? data.cards : (Array.isArray(data && data.accounts) ? data.accounts : null));
    const credits = (!Array.isArray(data) && data && Array.isArray(data.credits)) ? data.credits : [];
    if (!arr && !credits.length) throw new Error('Expected a "cards" list (and optionally a "credits" list) in the JSON.');
    return { entries: (arr || []).filter(e => e && typeof e === 'object'), credits: credits.filter(e => e && typeof e === 'object') };
  }

  // ---- incoming transactions: statement credits, offer cash back, refunds, payments ----
  const CREDIT_STOP = new Set(['credit', 'credits', 'statement', 'monthly', 'annual', 'yearly', 'payment', 'payments', 'card', 'the', 'and', 'back', 'offer', 'offers', 'purchase', 'purchases', 'cash', 'cashback', 'online', 'store', 'instore', 'for', 'with', 'from', 'your', 'bonus', 'points', 'percent', 'up', 'max', 'on', 'at', 'to', 'of', 'in', 'a', 'an']);
  function creditTokens(s) {
    return String(s || '').toLowerCase().replace(/[\u00ae\u2122\u2120\u00a9\u2019']/g, '').split(/[^a-z0-9]+/).filter(t => t.length >= 2 && !CREDIT_STOP.has(t) && !/^\d+$/.test(t));
  }
  function normCredit(e) {
    const k = String(bankPick(e, ['kind', 'type', 'category']) || '').toLowerCase();
    let kind = 'other';
    if (/offer|cash.?back|reward/.test(k)) kind = 'offer_cashback';
    if (/statement|benefit|perk|credit/.test(k) && !/offer|cash.?back/.test(k)) kind = 'statement_credit';
    if (/refund|return|reversal/.test(k)) kind = 'refund';
    if (/payment|pay/.test(k) && !/statement/.test(k)) kind = 'payment';
    const amt = bankNum(bankPick(e, ['amount', 'value']));
    return {
      id: bankPick(e, ['cardId']),
      name: String(bankPick(e, ['card', 'cardName', 'name', 'account']) || ''),
      date: bankIso(bankPick(e, ['date', 'posted', 'authorized_date'])),
      amount: amt === null ? null : Math.abs(amt),
      description: String(bankPick(e, ['description', 'merchant', 'merchant_name', 'name_raw']) || ''),
      kind,
      benefitId: bankPick(e, ['benefitId', 'matchBenefitId']),
      offerId: bankPick(e, ['offerId', 'matchOfferId'])
    };
  }

  function analyzeBankCredits(rawCredits) {
    const out = { claims: [], redeems: [], already: [], review: [], payments: 0, refunds: [], total: rawCredits.length };
    const claimedNow = new Set();
    const today = getTodayLocal();
    rawCredits.forEach(raw => {
      const cr = normCredit(raw);
      const label = `${cr.description || 'transaction'}${cr.amount !== null ? ' ' + formatMoneyExact(cr.amount) : ''}${cr.date ? ' on ' + cr.date : ''}`;
      const m = matchBankEntry({ id: cr.id, name: cr.name });
      if (cr.kind === 'payment') { out.payments++; return; }
      if (!m.card) { out.review.push({ label, cardName: cr.name || '(no card)', reason: 'Could not tell which card this belongs to.' }); return; }
      const card = m.card;
      if (cr.kind === 'refund') { out.refunds.push({ cardName: card.name, label }); return; }
      const d = parseIsoLocal(cr.date);
      if (!d || cr.amount === null || cr.amount <= 0) { out.review.push({ label, cardName: card.name, reason: 'Missing a valid date or amount.' }); return; }
      if (daysBetweenLocal(d, today) > 120 || daysBetweenLocal(d, today) < -3) { out.review.push({ label, cardName: card.name, cardId: card.id, reason: 'Date is outside the last 4 months, so it was skipped.' }); return; }
      const ym = cr.date.slice(0, 7);
      const toks = creditTokens(cr.description);

      if (cr.kind === 'offer_cashback') {
        let off = cr.offerId ? (card.offers || []).find(o => o.id === cr.offerId) : null;
        let how = off ? 'chat matched' : '';
        if (!off) {
          const scored = (card.offers || []).filter(o => o.unit !== 'pts').map(o => {
            const merchant = String(o.title || '').split(/\s[\u2014\u2013-]\s/)[0];
            const mt = new Set(creditTokens(merchant));
            let hit = 0; toks.forEach(t => { if (mt.has(t)) hit++; });
            return { o, hit };
          }).filter(x => x.hit > 0).sort((a, b) => b.hit - a.hit);
          if (scored.length === 1 || (scored.length > 1 && scored[0].hit > scored[1].hit)) { off = scored[0].o; how = 'name match'; }
          else if (scored.length > 1) { out.review.push({ label, cardName: card.name, reason: 'Matches more than one offer on this card.' }); return; }
        }
        if (!off) { out.review.push({ label, cardName: card.name, reason: 'No offer on this card matches it. Add the offer, or mark it by hand.' }); return; }
        if (off.redeemed) { out.already.push({ cardName: card.name, title: off.title, label }); return; }
        if (claimedNow.has('o:' + off.id)) return;
        claimedNow.add('o:' + off.id);
        out.redeems.push({ cardId: card.id, cardName: card.name, offId: off.id, title: off.title, amount: cr.amount, date: cr.date, how });
        return;
      }

      // statement credit or other credit: try a benefit first
      let ben = cr.benefitId ? (card.benefits || []).find(b => b.id === cr.benefitId) : null;
      let how = ben ? 'chat matched' : '';
      if (!ben && cr.kind !== 'other') {
        const scored = (card.benefits || []).map(b => {
          const bt = new Set(creditTokens(b.title));
          let hit = 0; toks.forEach(t => { if (bt.has(t)) hit++; });
          return { b, hit };
        }).filter(x => x.hit > 0).sort((a, b) => b.hit - a.hit);
        const topHit = scored.length ? scored[0].hit : 0;
        const tops = scored.filter(x => x.hit === topHit);
        const byAmt = tops.filter(x => Math.abs((Number(x.b.amount) || 0) - cr.amount) < 0.5);
        if (scored.length === 1 || tops.length === 1) { ben = scored[0].b; how = 'name match'; }
        else if (byAmt.length === 1) { ben = byAmt[0].b; how = 'name and amount match'; }
        else if (scored.length > 1) { out.review.push({ label, cardName: card.name, reason: 'Matches more than one credit on this card (' + scored.slice(0, 3).map(x => x.b.title).join(' / ') + ').' }); return; }
      }
      if (!ben) { out.review.push({ label, cardName: card.name, reason: 'No credit on this card matches it. It may be rewards cash back or an adjustment.' }); return; }
      const benAmt = Number(ben.amount) || 0;
      if (benAmt > 0 && cr.amount > benAmt + 0.5) { out.review.push({ label, cardName: card.name, reason: `Bigger than the ${formatMoneyExact(benAmt)} listed for "${ben.title}". Check the amount.` }); return; }
      const periodKey = getPeriodKey(ben.frequency, ym);
      const period = getPeriodDisplay(ben.frequency, ym);
      if ((ben.claimedPeriods && ben.claimedPeriods[periodKey]) || claimedNow.has(`b:${ben.id}:${periodKey}`)) { out.already.push({ cardName: card.name, title: `${ben.title} (${period})`, label }); return; }
      claimedNow.add(`b:${ben.id}:${periodKey}`);
      out.claims.push({ cardId: card.id, cardName: card.name, benId: ben.id, title: ben.title, periodKey, period, amount: cr.amount, benAmount: benAmt, date: cr.date, how });
    });
    return out;
  }

  function previewBankUpdate(text) {
    const parsed = parseBankJson(text);
    const today = getTodayLocal();
    const rows = [], unmatched = [], dupes = [], used = new Set();
    for (const e of parsed.entries) {
      const ne = normBankEntry(e);
      const m = matchBankEntry(ne);
      if (!m.card) { unmatched.push({ name: ne.name || '(no name)', ambiguous: !!m.ambiguous }); continue; }
      if (used.has(m.card.id)) { dupes.push(ne.name); continue; }
      used.add(m.card.id);
      rows.push(buildBankRow(m.card, ne, m.how, today));
    }
    const missing = parsed.entries.length ? state.cards.filter(c => !used.has(c.id)).map(c => c.name) : [];
    const credits = analyzeBankCredits(parsed.credits);
    credits.provided = parsed.credits.length > 0;
    return { rows, unmatched, dupes, missing, credits, hasCards: parsed.entries.length > 0, generatedAt: getTodayIsoDate() };
  }

  function applyBankUpdate(preview) {
    let cardsTouched = 0, fields = 0, claimed = 0, redeemed = 0;
    for (const r of (preview && preview.rows) || []) {
      const c = state.cards.find(x => x.id === r.cardId);
      if (!c) continue;
      Object.assign(c, r.patch);
      cardsTouched++;
      fields += r.changes.length;
    }
    const cr = preview && preview.credits;
    if (cr) {
      cr.claims.forEach(cl => {
        const c = state.cards.find(x => x.id === cl.cardId);
        const b = c && (c.benefits || []).find(x => x.id === cl.benId);
        if (!b) return;
        if (!b.claimedPeriods) b.claimedPeriods = {};
        if (!b.claimedPeriods[cl.periodKey]) { b.claimedPeriods[cl.periodKey] = true; claimed++; }
      });
      cr.redeems.forEach(rd => {
        const c = state.cards.find(x => x.id === rd.cardId);
        const o = c && (c.offers || []).find(x => x.id === rd.offId);
        if (!o || o.redeemed) return;
        o.redeemed = true;
        o.redeemedDate = rd.date || getTodayIsoDate();
        redeemed++;
      });
    }
    saveState(false);
    onStateUpdated();
    return { cardsTouched, fields, claimed, redeemed };
  }

  function getBankUpdatePrompt() {
    const today = getTodayLocal();
    let lastRun = '';
    state.cards.forEach(c => { if (c.bankSyncedAt && c.bankSyncedAt > lastRun) lastRun = c.bankSyncedAt; });
    const lr = parseIsoLocal(lastRun);
    const since = lr ? new Date(lr.getFullYear(), lr.getMonth(), lr.getDate() - 3) : new Date(today.getFullYear(), today.getMonth(), today.getDate() - 45);
    const sinceIso = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}-${String(since.getDate()).padStart(2, '0')}`;
    const names = state.cards.map(c => `- ${c.name}`).join('\n');
    const bens = [];
    const offs = [];
    state.cards.forEach(c => {
      (c.benefits || []).filter(b => (Number(b.amount) || 0) > 0).forEach(b => bens.push(`- ${c.name} | id ${b.id} | ${b.title} | $${b.amount} ${b.frequency}`));
      (c.offers || []).filter(o => !o.redeemed && o.unit !== 'pts' && (!o.expiresAt || o.expiresAt >= sinceIso)).forEach(o => offs.push(`- ${c.name} | id ${o.id} | ${o.title}`));
    });
    return `Today is ${getTodayIsoDate()}. Use my linked bank accounts to update my credit card tracker.

Return ONE JSON object and nothing else (no explanation, no markdown): {"cards": [...], "credits": [...]}

PART 1, "cards": one item for each credit card below, using these exact names in "name":
${names}

Item format: {"name": "", "statementBalance": 0, "nextDueDate": "YYYY-MM-DD", "minimumPayment": 0, "creditLimit": 0, "lastStatementIssueDate": "YYYY-MM-DD", "paidSinceStatement": 0, "lastPaymentDate": "YYYY-MM-DD", "lastPaymentAmount": 0}
- statementBalance is the most recent statement's balance, not today's balance.
- paidSinceStatement is the total of payments posted on or after lastStatementIssueDate (0 if none).
${(() => { const bt = state.cards.filter(c => getPayDueInfo(c).partial).map(c => c.name); return bt.length ? `- These cards have a promo balance transfer, so the full balance is not due: ${bt.join('; ')}. For them, set paidSinceStatement to the payments made since the statement and include minimumPayment.\n` : ''; })()}- Use null for anything you cannot find. Never guess. If a card is not linked, include only "name" and null for the rest.

PART 2, "credits": every INCOMING transaction (money coming back to a card) posted from ${sinceIso} to today, on any of these cards. Format: {"card": "exact card name", "date": "YYYY-MM-DD", "amount": 10.00, "description": "the merchant text as it appears", "kind": "...", "benefitId": null, "offerId": null}
- kind is one of: "payment" (I paid the card), "refund" (a merchant returned money), "statement_credit" (a card benefit credit such as a monthly streaming, dining, Uber or hotel credit), "offer_cashback" (cash back from a card offer such as Amex Offers, Chase Offers or Citi Merchant Offers), "other" (reward redemptions, interest or fee reversals, anything else).
- For a statement_credit, set benefitId to the id of the matching benefit from this list (or null if none fits):
${bens.join('\n') || '- (none)'}
- For an offer_cashback, set offerId to the id of the matching offer from this list (or null if none fits):
${offs.join('\n') || '- (none)'}
- Amounts are positive numbers. Dates are YYYY-MM-DD. Do not include purchases.`;
  }


  function bankPick(e, keys) {
    for (const k of keys) if (e[k] !== undefined && e[k] !== null && e[k] !== '') return e[k];
    return null;
  }
  function bankNum(v) {
    if (v === null || v === undefined) return null;
    if (typeof v === 'number') return Number.isFinite(v) ? v : null;
    const n = parseFloat(String(v).replace(/[$,\s]/g, ''));
    return Number.isFinite(n) ? n : null;
  }
  function bankIso(v) {
    if (v === null || v === undefined) return '';
    const s = String(v).trim();
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return `${m[1]}-${m[2]}-${m[3]}`;
    m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (m) return `${m[3]}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
    return '';
  }
  function normBankEntry(e) {
    return {
      id: bankPick(e, ['id', 'cardId']),
      name: String(bankPick(e, ['name', 'card', 'cardName', 'account', 'account_name']) || ''),
      statementBalance: bankNum(bankPick(e, ['statementBalance', 'last_statement_balance', 'statement_balance'])),
      nextDueDate: bankIso(bankPick(e, ['nextDueDate', 'next_payment_due_date', 'dueDate', 'due_date'])),
      minimumPayment: bankNum(bankPick(e, ['minimumPayment', 'minimum_payment_amount', 'minimum_payment'])),
      creditLimit: bankNum(bankPick(e, ['creditLimit', 'limit', 'credit_limit'])),
      lastStatementIssueDate: bankIso(bankPick(e, ['lastStatementIssueDate', 'last_statement_issue_date', 'statementDate'])),
      paidSinceStatement: bankNum(bankPick(e, ['paidSinceStatement', 'paid_since_statement'])),
      statementPaid: typeof e.statementPaid === 'boolean' ? e.statementPaid : null,
      lastPaymentDate: bankIso(bankPick(e, ['lastPaymentDate', 'last_payment_date'])),
      lastPaymentAmount: bankNum(bankPick(e, ['lastPaymentAmount', 'last_payment_amount']))
    };
  }

  function matchBankEntry(ne) {
    if (ne.id) {
      const byId = state.cards.find(x => x.id === ne.id);
      if (byId) return { card: byId, how: 'id' };
    }
    const nt = new Set(bankTokens(ne.name));
    if (!nt.size) return { card: null };
    let best = null, bestScore = 0, tie = false;
    for (const c of state.cards) {
      const ct = new Set(bankTokens(c.name));
      let inter = 0;
      nt.forEach(t => { if (ct.has(t)) inter++; });
      const union = nt.size + ct.size - inter;
      const jac = union ? inter / union : 0;
      const small = Math.min(nt.size, ct.size);
      const subset = small >= 2 && inter === small;
      const score = subset ? Math.max(jac, 0.7) : jac;
      if (score < 0.6) continue;
      if (score > bestScore + 1e-9) { best = c; bestScore = score; tie = false; }
      else if (Math.abs(score - bestScore) < 1e-9) tie = true;
    }
    if (best && !tie) return { card: best, how: bestScore >= 0.99 ? 'exact name' : 'similar name' };
    return { card: null, ambiguous: tie };
  }

  // true = full statement paid, false = not paid, null = cannot tell
  function bankPaidVerdict(ne, stmt, need) {
    // "need" is what has to be paid: the full statement, or only the minimum on a card with a promo balance transfer.
    const target = need !== undefined && need !== null ? need : stmt;
    if (ne.statementPaid === true) return true;
    if (ne.statementPaid === false) return false;
    if (ne.paidSinceStatement !== null) return ne.paidSinceStatement + 0.01 >= target && (target > 0 || ne.paidSinceStatement > 0);
    if (ne.lastPaymentAmount !== null && ne.lastPaymentDate) {
      if (ne.lastStatementIssueDate) {
        if (ne.lastPaymentDate < ne.lastStatementIssueDate) return false;
        return ne.lastPaymentAmount + 0.01 >= target && (target > 0 || ne.lastPaymentAmount > 0);
      }
    }
    return null;
  }

  function buildBankRow(card, ne, how, today) {
    const row = { cardId: card.id, cardName: card.name, how, changes: [], conflicts: [], notes: [], gaps: [], patch: {} };
    const p = row.patch;
    const fmtD = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    // due date
    if (ne.nextDueDate) {
      const d = parseIsoLocal(ne.nextDueDate);
      const delta = d ? daysBetweenLocal(today, d) : null;
      if (!d || delta < -20 || delta > 75) {
        row.notes.push(`Due date ${ne.nextDueDate} looks wrong, so it was ignored.`);
        row.gaps.push('due date');
      } else {
        p.dueDate = ne.nextDueDate;
        p.dueDay = d.getDate();
        if (card.dueDate !== ne.nextDueDate) {
          const was = card.dueDate ? fmtD(parseIsoLocal(card.dueDate) || today) : ((Number(card.dueDay) || 0) >= 1 ? `day ${card.dueDay} monthly` : 'not set');
          row.changes.push({ label: 'Due date', from: was, to: fmtD(d) });
        }
      }
    } else {
      row.gaps.push('due date');
    }

    // statement balance
    if (ne.statementBalance !== null) {
      const v = Math.round(Math.max(0, ne.statementBalance) * 100) / 100;
      p.statementBalance = v;
      if (Math.abs(v - (Number(card.statementBalance) || 0)) >= 0.005) {
        row.changes.push({ label: 'Statement balance', from: formatMoneyExact(Number(card.statementBalance) || 0), to: formatMoneyExact(v) });
      }
    } else {
      row.gaps.push('statement balance');
    }

    // credit limit
    if (ne.creditLimit !== null && ne.creditLimit > 0) {
      p.creditLimit = ne.creditLimit;
      if (Math.abs(ne.creditLimit - (Number(card.creditLimit) || 0)) >= 1) {
        row.changes.push({ label: 'Credit limit', from: (Number(card.creditLimit) || 0) > 0 ? formatMoney(Number(card.creditLimit)) : 'not set', to: formatMoney(ne.creditLimit) });
      }
    } else if (!(Number(card.creditLimit) > 0) && !isChargeCard(card)) {
      row.gaps.push('credit limit');
    }

    if (ne.minimumPayment !== null) p.minimumPayment = Math.max(0, ne.minimumPayment);
    if (ne.lastStatementIssueDate) p.lastStatementIssueDate = ne.lastStatementIssueDate;

    // paid status (never un-marks a payment you recorded yourself)
    const stmt = p.statementBalance !== undefined ? p.statementBalance : (Number(card.statementBalance) || 0);
    if (stmt > 0.005) {
      let cycleKey = '';
      if (p.dueDate) cycleKey = toCycleKey(parseIsoLocal(p.dueDate));
      else { const info = getCardDueDateInfo(Object.assign({}, card, p)); cycleKey = info ? info.cycleKey : ''; }
      const pd = getPayDueInfo(Object.assign({}, card, p));
      const verdict = bankPaidVerdict(ne, stmt, pd.partial ? pd.amount : undefined);
      if (pd.partial && verdict !== null) row.notes.push(`Promo balance transfer on this card, so paid status counts once ${pd.amount > 0 ? 'the ' + formatMoneyExact(pd.amount) + ' ' + pd.label.toLowerCase() : 'a payment'} is made.`);
      if (verdict === true && cycleKey) {
        if (card.lastPaidDueKey !== cycleKey) {
          p.lastPaidDueKey = cycleKey;
          row.changes.push({ label: 'Payment', from: 'not marked paid', to: 'marked paid' });
        }
      } else if (verdict === false) {
        if (cycleKey && card.lastPaidDueKey === cycleKey) {
          row.conflicts.push('You marked this paid, but the bank does not show the needed payment yet. Your mark was kept. Payments can take 1-3 days to post.');
        } else {
          row.notes.push('Statement not paid yet.');
        }
      } else {
        row.gaps.push('paid status');
      }
    }
    p.bankSyncedAt = getTodayIsoDate();
    return row;
  }




  // ---- when to run the update ----------------------------------------------
  function bankCardTiming(card) {
    let dueDay = 0;
    const ed = parseIsoLocal(card.dueDate);
    if (ed) dueDay = ed.getDate();
    else { const n = Math.floor(Number(card.dueDay) || 0); if (n >= 1 && n <= 31) dueDay = n; }
    if (!dueDay) return null;
    const sd = parseIsoLocal(card.lastStatementIssueDate);
    let stmtDay, exact = false;
    if (sd) { stmtDay = sd.getDate(); exact = true; }
    else stmtDay = ((dueDay - 1 - BANK_STMT_LEAD) % 30 + 30) % 30 + 1;
    return { dueDay: Math.min(dueDay, 30), stmtDay: Math.min(stmtDay, 30), exact };
  }

  function planBankRuns() {
    const today = getTodayLocal();
    const timed = [], unknown = [];
    state.cards.forEach(c => {
      const t = bankCardTiming(c);
      if (t) timed.push(Object.assign({ card: c }, t)); else unknown.push(c.name);
    });
    const plan = { total: state.cards.length, timedCount: timed.length, unknown, mode: 'none', days: [], coverage: 0, perRun: [], perCard: [], upcoming: [], lastRunIso: '' };
    state.cards.forEach(c => { if (c.bankSyncedAt && c.bankSyncedAt > plan.lastRunIso) plan.lastRunIso = c.bankSyncedAt; });
    if (!timed.length) return plan;

    const slackOf = (x, t) => {
      const span = (((t.dueDay - t.stmtDay) % 30) + 30) % 30 || 30;
      const delta = (((x - t.stmtDay) % 30) + 30) % 30;
      return (delta >= 1 && delta <= span - BANK_RUN_MARGIN) ? span - delta : 0;
    };
    const evalDays = (days) => {
      let cov = 0, cushion = 0;
      timed.forEach(t => {
        const best = Math.max(...days.map(x => slackOf(x, t)));
        if (best > 0) { cov++; cushion += Math.min(best, 12); }
      });
      return { cov, cushion };
    };
    const better = (a, b) => !b || a.cov > b.cov || (a.cov === b.cov && a.cushion > b.cushion) || (a.cov === b.cov && a.cushion === b.cushion && a.spread > b.spread);

    let bestOne = null;
    for (let x = 1; x <= 28; x++) {
      const e = evalDays([x]);
      const cand = { days: [x], cov: e.cov, cushion: e.cushion, spread: 0 };
      if (better(cand, bestOne)) bestOne = cand;
    }
    let chosen = bestOne;
    if (bestOne.cov < timed.length) {
      let bestTwo = null;
      for (let a = 1; a <= 28; a++) {
        for (let b = a + 1; b <= 28; b++) {
          if (b - a < 8 || (30 - b + a) < 8) continue;
          const e = evalDays([a, b]);
          const spread = -Math.abs((b - a) - 15);
          const cand = { days: [a, b], cov: e.cov, cushion: e.cushion, spread };
          if (better(cand, bestTwo)) bestTwo = cand;
        }
      }
      if (bestTwo && bestTwo.cov > bestOne.cov) chosen = bestTwo;
    }
    plan.days = chosen.days.slice().sort((a, b) => a - b);
    plan.mode = plan.days.length === 1 ? 'one' : 'two';
    plan.coverage = chosen.cov;

    plan.perRun = plan.days.map(day => ({ day, cards: [] }));
    timed.forEach(t => {
      let bestDay = null, bestSlack = 0;
      plan.days.forEach(x => { const s = slackOf(x, t); if (s > bestSlack) { bestSlack = s; bestDay = x; } });
      plan.perCard.push({ name: t.card.name, dueDay: t.dueDay, stmtDay: t.stmtDay, exact: t.exact, runDay: bestDay, slack: bestSlack });
      if (bestDay !== null) plan.perRun.find(r => r.day === bestDay).cards.push({ name: t.card.name, dueDay: t.dueDay, slack: bestSlack });
    });

    // next concrete dates strictly after today
    const dates = [];
    for (let m = 0; m < 3; m++) {
      plan.days.forEach(day => {
        const d = makeClampedDate(today.getFullYear(), today.getMonth() + m, day);
        if (daysBetweenLocal(today, d) > 0) dates.push(d);
      });
    }
    dates.sort((a, b) => a - b);
    plan.upcoming = dates.slice(0, 3).map(d => ({
      iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
      label: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      daysAway: daysBetweenLocal(today, d),
      runDay: d.getDate()
    }));
    return plan;
  }

  // ---- what the JSON can never fill in --------------------------------------
  function getBankManualGaps(preview) {
    const curYm = getCurrentYm();
    const names = (list) => list.map(c => c.name);
    const always = [];
    const noPts = state.cards.filter(c => !(c.pointsHistory && c.pointsHistory[curYm] !== undefined && c.pointsHistory[curYm] !== null));
    always.push({ title: 'Points and miles balances', detail: 'Banks do not report rewards balances. Enter them from each issuer app or site.', cards: names(noPts), doneText: 'All entered for this month.' });
    const noFee = state.cards.filter(c => (Number(c.annualFee) || 0) > 0 && !c.feePaidDate);
    if (noFee.length) always.push({ title: 'Annual fee paid date', detail: 'Not part of the update. Set it on the card (Edit).', cards: names(noFee) });
    const bt = state.cards.filter(c => c.balanceTransfer && c.balanceTransfer.active);
    if (bt.length) always.push({ title: 'Balance transfer promos', detail: 'Promo APR, end date and balance are not imported.', cards: names(bt) });
    const items = getActionItems().items;
    const nCredits = items.filter(i => i.kind === 'credit' || i.kind === 'multiyear').length;
    const nPerks = items.filter(i => i.kind === 'perk').length;
    always.push({ title: 'Credits that do not show as a bank credit', detail: (nCredits ? `${nCredits} open now. ` : '') + 'Credits that post late, or arrive as a discount at checkout instead of a statement credit, will not appear. Mark those claimed in the Action Center.', cards: [] });
    if (nPerks) always.push({ title: 'Perk activations', detail: `${nPerks} perk${nPerks === 1 ? '' : 's'} still need activating. Mark them activated in the Action Center.`, cards: [] });
    always.push({ title: 'Adding new offers', detail: 'New offers live in the issuer app, not in bank data. Add them on the card. Redeemed ones are marked from cash back credits.', cards: [] });
    always.push({ title: 'Rates, protections and perks changes', detail: 'Use Auto-Fetch on the card page. Not available from the bank.', cards: [] });

    const thisRun = [];
    if (preview) {
      if (preview.missing.length) thisRun.push({ title: 'Cards missing from the JSON, update by hand', detail: 'The finance chat returned nothing for these, or the name could not be matched.', cards: preview.missing });
      if (preview.unmatched.length) thisRun.push({ title: 'JSON entries I could not match to a card', detail: 'Rename them to match the card name in the app, then paste again.', cards: preview.unmatched.map(u => u.name + (u.ambiguous ? ' (ambiguous)' : '')) });
      const groups = {};
      preview.rows.forEach(r => r.gaps.forEach(g => { (groups[g] = groups[g] || []).push(r.cardName); }));
      const label = { 'due date': 'Due date', 'statement balance': 'Statement balance', 'paid status': 'Paid or not', 'credit limit': 'Credit limit' };
      const detail = { 'due date': 'Missing from the JSON. Set it on the card (Billing).', 'statement balance': 'Missing from the JSON. Enter it on the card.', 'paid status': 'The JSON had no payment info. Use Mark paid after you pay.', 'credit limit': 'Missing from the JSON. Enter it on the card.' };
      Object.keys(groups).forEach(g => thisRun.push({ title: label[g] || g, detail: detail[g] || '', cards: groups[g] }));
      preview.rows.forEach(r => r.conflicts.forEach(cf => thisRun.push({ title: `Check: ${r.cardName}`, detail: cf, cards: [] })));
      if (preview.credits && !preview.credits.provided) thisRun.push({ title: 'Incoming transactions', detail: 'The JSON had no "credits" list, so no benefits or offers were marked. Mark them by hand.', cards: [] });
      if (preview.credits && preview.credits.review.length) thisRun.push({ title: 'Credits that did not match', detail: 'Mark these by hand if they are real benefits or offers.', cards: preview.credits.review.map(c => `${c.cardName}: ${c.label}`) });
    }
    return { always, thisRun };
  }

  // ---- bank update modal -----------------------------------------------------
  let bankPreview = null;

  function renderBankPlanHtml() {
    const plan = planBankRuns();
    let html = '';
    if (plan.mode === 'none') {
      return '<p class="text-xs text-slate-600">No due dates are saved yet, so I cannot pick days. Run today\'s update first and this will fill in.</p>';
    }
    const runWord = plan.mode === 'one' ? 'Once a month' : 'Twice a month';
    const days = plan.days.map(ordinal).join(' and ');
    html += `<p class="text-sm font-bold text-slate-900">${runWord}: the ${PerkEsc(days)}</p>`;
    if (plan.coverage < plan.timedCount) {
      html += `<p class="text-xs text-amber-800 mt-0.5">These days refresh ${plan.coverage} of ${plan.timedCount} cards before their due dates. The rest may need a manual check.</p>`;
    } else {
      html += `<p class="text-xs text-slate-600 mt-0.5">Every card with a known due date gets a fresh statement balance at least ${BANK_RUN_MARGIN} days before it is due.</p>`;
    }
    if (plan.upcoming.length) {
      html += '<ul class="mt-2 space-y-1">' + plan.upcoming.map((u, i) => `<li class="text-xs text-slate-800"><span class="font-bold">${i === 0 ? 'Next' : 'Then'}: ${PerkEsc(u.label)}</span> <span class="text-slate-500">(in ${u.daysAway} day${u.daysAway === 1 ? '' : 's'})</span></li>`).join('') + '</ul>';
    }
    html += '<details class="mt-2"><summary class="text-xs font-semibold text-slate-600 cursor-pointer">Why these days</summary><div class="mt-1.5 space-y-1.5">';
    plan.perRun.forEach(r => {
      html += `<div class="text-xs"><span class="font-bold text-slate-800">The ${ordinal(r.day)} covers:</span> <span class="text-slate-600">${r.cards.map(c => `${PerkEsc(c.name)} (due ${ordinal(c.dueDay)}, ${c.slack} days ahead)`).join('; ') || 'nothing'}</span></div>`;
    });
    const estimated = plan.perCard.filter(c => !c.exact).length;
    if (estimated) html += `<p class="text-[11px] text-slate-500">${estimated} card${estimated === 1 ? '' : 's'} use an estimated statement date (about ${BANK_STMT_LEAD} days before the due date). Importing the bank JSON stores the real statement dates, and this plan then becomes exact.</p>`;
    html += '</div></details>';
    if (plan.unknown.length) {
      html += `<p class="text-[11px] text-slate-500 mt-2">${plan.timedCount} of ${plan.total} cards have a due date so far. Not counted yet: ${plan.unknown.map(PerkEsc).join(', ')}. Today's import recalculates this.</p>`;
    }
    if (plan.lastRunIso) html += `<p class="text-[11px] text-slate-500 mt-1">Last bank update: ${PerkEsc(plan.lastRunIso)}</p>`;
    return html;
  }
  function PerkEsc(s) { return escapeHtml(String(s)); }

  function renderBankManualHtml(preview) {
    const gaps = getBankManualGaps(preview);
    const block = (g) => `<li class="p-2.5 rounded-lg bg-white border border-slate-200"><div class="text-xs font-bold text-slate-900">${PerkEsc(g.title)}</div><div class="text-[11px] text-slate-600">${PerkEsc(g.detail)}</div>${g.cards && g.cards.length ? `<div class="text-[11px] text-slate-500 mt-0.5">${g.cards.map(PerkEsc).join(', ')}</div>` : (g.doneText ? `<div class="text-[11px] text-emerald-700 mt-0.5">${PerkEsc(g.doneText)}</div>` : '')}</li>`;
    let html = '';
    if (preview) {
      html += '<div class="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 mb-1">Missing from this JSON</div>';
      html += gaps.thisRun.length ? `<ul class="space-y-1.5 mb-3">${gaps.thisRun.map(block).join('')}</ul>` : '<p class="text-xs text-emerald-700 mb-3">Nothing missing: every card returned a due date, a statement balance and payment info.</p>';
    }
    html += '<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Never in bank data, always manual</div>';
    html += `<ul class="space-y-1.5">${gaps.always.map(block).join('')}</ul>`;
    return html;
  }

  function renderBankPreviewHtml(pv) {
    const changed = pv.rows.filter(r => r.changes.length);
    const same = pv.rows.length - changed.length;
    let html = pv.hasCards ? `<div class="text-xs font-bold text-slate-900">${pv.rows.length} card${pv.rows.length === 1 ? '' : 's'} matched, ${changed.length} with changes${same ? `, ${same} already up to date` : ''}.</div>` : '<div class="text-xs text-slate-600">No "cards" list in this JSON, so billing info is unchanged.</div>';
    html += '<ul class="mt-2 space-y-1.5">';
    changed.forEach(r => {
      html += `<li class="p-2.5 rounded-lg bg-white border border-slate-200"><div class="text-xs font-bold text-slate-900">${PerkEsc(r.cardName)}</div>` +
        r.changes.map(c => `<div class="text-[11px] text-slate-700">${PerkEsc(c.label)}: <span class="text-slate-400 line-through">${PerkEsc(c.from)}</span> &rarr; <span class="font-semibold">${PerkEsc(c.to)}</span></div>`).join('') +
        r.conflicts.map(c => `<div class="text-[11px] text-amber-800 mt-0.5">${PerkEsc(c)}</div>`).join('') + '</li>';
    });
    pv.rows.filter(r => !r.changes.length && r.conflicts.length).forEach(r => {
      html += `<li class="p-2.5 rounded-lg bg-amber-50 border border-amber-200"><div class="text-xs font-bold text-slate-900">${PerkEsc(r.cardName)}</div>${r.conflicts.map(c => `<div class="text-[11px] text-amber-800">${PerkEsc(c)}</div>`).join('')}</li>`;
    });
    html += '</ul>';
    html += renderBankCreditsHtml(pv.credits);
    return html;
  }

  function renderBankCreditsHtml(cr) {
    if (!cr || !cr.provided) return '<p class="text-[11px] text-slate-500 mt-3">No "credits" list in this JSON, so no benefits or offers were checked.</p>';
    const E = PerkEsc;
    let html = `<div class="mt-3 text-xs font-bold text-slate-900">Incoming transactions: ${cr.total} read</div>`;
    const sec = (title, cls, items, fn) => items.length ? `<div class="mt-2"><div class="text-[11px] font-extrabold uppercase tracking-wider ${cls}">${title} (${items.length})</div><ul class="space-y-1 mt-1">${items.map(fn).join('')}</ul></div>` : '';
    html += sec('Benefits to mark claimed', 'text-emerald-700', cr.claims, c => `<li class="p-2 rounded-lg bg-white border border-emerald-200 text-[11px] text-slate-800"><span class="font-bold">${E(c.cardName)}</span>: ${E(c.title)}, ${E(c.period)} <span class="text-slate-500">(${E(formatMoneyExact(c.amount))} on ${E(c.date)}, ${E(c.how)})</span></li>`);
    html += sec('Offers to mark redeemed', 'text-emerald-700', cr.redeems, c => `<li class="p-2 rounded-lg bg-white border border-emerald-200 text-[11px] text-slate-800"><span class="font-bold">${E(c.cardName)}</span>: ${E(c.title)} <span class="text-slate-500">(${E(formatMoneyExact(c.amount))} back on ${E(c.date)}, ${E(c.how)})</span></li>`);
    html += sec('Already marked, no change', 'text-slate-500', cr.already, c => `<li class="text-[11px] text-slate-600">${E(c.cardName)}: ${E(c.title)}</li>`);
    html += sec('Needs a look', 'text-amber-700', cr.review, c => `<li class="p-2 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900"><span class="font-bold">${E(c.cardName)}</span>: ${E(c.label)}<br>${E(c.reason)}</li>`);
    html += sec('Refunds (information only)', 'text-slate-500', cr.refunds, c => `<li class="text-[11px] text-slate-600">${E(c.cardName)}: ${E(c.label)}</li>`);
    if (cr.payments) html += `<p class="text-[11px] text-slate-500 mt-2">${cr.payments} payment${cr.payments === 1 ? '' : 's'} noted. Paid status comes from the cards list.</p>`;
    return html;
  }

  function renderBankModal() {
    const planEl = document.getElementById('bank-plan');
    if (planEl) planEl.innerHTML = renderBankPlanHtml();
    const manEl = document.getElementById('bank-manual');
    if (manEl) manEl.innerHTML = renderBankManualHtml(bankPreview);
    const pvEl = document.getElementById('bank-preview');
    const applyBtn = document.getElementById('bank-apply-btn');
    if (pvEl) pvEl.innerHTML = bankPreview ? renderBankPreviewHtml(bankPreview) : '';
    if (applyBtn) {
      const n = bankPreview ? bankPreview.rows.filter(r => r.changes.length || Object.keys(r.patch).length).length : 0;
      const k = bankPreview ? bankPreview.credits.claims.length + bankPreview.credits.redeems.length : 0;
      applyBtn.classList.toggle('hidden', !bankPreview || !(n || k));
      applyBtn.textContent = bankPreview ? `Apply${n ? ` ${n} card update${n === 1 ? '' : 's'}` : ''}${n && k ? ' and' : ''}${k ? ` ${k} credit${k === 1 ? '' : 's'}` : ''}` : 'Apply';
    }
  }

  function openBankUpdate() {
    const p = document.getElementById('bank-prompt-text');
    if (p) p.value = getBankUpdatePrompt();
    renderBankModal();
    openModal('modal-bank');
  }

  function wireBankModal() {
    document.getElementById('btn-open-bank')?.addEventListener('click', openBankUpdate);
    document.getElementById('bank-copy-btn')?.addEventListener('click', async () => {
      const ta = document.getElementById('bank-prompt-text');
      if (!ta) return;
      ta.value = getBankUpdatePrompt();
      try { await navigator.clipboard.writeText(ta.value); }
      catch (e) { ta.classList.remove('hidden'); ta.select(); try { document.execCommand('copy'); } catch (e2) { /* ignore */ } }
      showToast('Prompt copied. Paste it into your finance chat.');
    });
    document.getElementById('bank-preview-btn')?.addEventListener('click', () => {
      const text = document.getElementById('bank-input')?.value || '';
      try {
        bankPreview = previewBankUpdate(text);
      } catch (err) {
        bankPreview = null;
        showToast(err.message || 'Could not read that JSON.', 'error');
      }
      renderBankModal();
    });
    document.getElementById('bank-apply-btn')?.addEventListener('click', () => {
      if (!bankPreview) return;
      const res = applyBankUpdate(bankPreview);
      const bits = [];
      if (res.cardsTouched) bits.push(`${res.cardsTouched} card${res.cardsTouched === 1 ? '' : 's'}`);
      if (res.claimed) bits.push(`${res.claimed} benefit${res.claimed === 1 ? '' : 's'} claimed`);
      if (res.redeemed) bits.push(`${res.redeemed} offer${res.redeemed === 1 ? '' : 's'} redeemed`);
      showToast(`Updated ${bits.join(', ') || 'nothing'}.`);
      // keep the report: the plan recalculates from the new dates, the manual list stays
      renderBankModal();
      const applyBtn = document.getElementById('bank-apply-btn');
      if (applyBtn) applyBtn.classList.add('hidden');
    });
  }


  // ---- one-time credit report import -----------------------------------------
  let crRows = null;   // [{ acct, choice }]
  function parseCreditReportJson(text) {
    let t = String(text || '').trim();
    if (!t) throw new Error('Paste the credit report JSON first.');
    t = t.replace(/^```[a-z]*\s*/i, '').replace(/```\s*$/, '').trim();
    let data;
    try { data = JSON.parse(t); } catch (e) {
      const a = t.indexOf('{'), z = t.lastIndexOf('}');
      if (a < 0 || z <= a) throw new Error("That doesn't look like JSON.");
      try { data = JSON.parse(t.slice(a, z + 1)); } catch (e2) { throw new Error("That JSON couldn't be read."); }
    }
    const list = Array.isArray(data) ? data : (data && (data.accounts || data.creditReport));
    if (!Array.isArray(list) || !list.length) throw new Error('No accounts found. Expected an "accounts" list.');
    return list.filter(a => a && typeof a === 'object').map(a => {
      const limit = bankNum(a.limit);
      return {
        label: String(a.label || a.issuer || 'Account'),
        issuer: String(a.issuer || ''),
        opened: bankIso(a.opened),
        limit: limit !== null && limit > 0 ? limit : null,
        balance: bankNum(a.balance),
        status: /closed/i.test(String(a.status || '')) ? 'closed' : 'open',
        closedOn: bankIso(a.closedOn),
        type: String(a.type || ''),
        guess: String(a.guess || ''),
        hint: String(a.hint || ''),
        suggestedName: String(a.suggestedName || ''),
        setup: (a.setup && typeof a.setup === 'object') ? a.setup : null
      };
    });
  }
  function buildCreditReportRows(accts) {
    return accts.map(acct => {
      let choice = '';
      if (acct.guess) { const m = matchBankEntry({ id: null, name: acct.guess }); if (m.card) choice = m.card.id; }
      if (!choice && acct.status === 'open' && acct.suggestedName) choice = '__new__';
      return { acct, choice };
    });
  }
  function crRowChange(r) {
    const a = r.acct;
    if (!r.choice) return { text: 'Skipped', cls: 'text-slate-400' };
    if (r.choice === '__new__') return { text: `New card: ${a.suggestedName || a.label}${a.opened ? ', opened ' + a.opened : ''}${a.limit ? ', limit ' + formatMoney(a.limit) : ''}`, cls: 'text-indigo-700' };
    const c = state.cards.find(x => x.id === r.choice);
    if (!c) return { text: 'Card not found', cls: 'text-rose-700' };
    const bits = [];
    if (a.opened) bits.push(c.openedOn === a.opened ? 'opened date already set' : `opened ${c.openedOn ? c.openedOn + ' to ' : ''}${a.opened}`);
    if (a.limit) bits.push(Math.abs((Number(c.creditLimit) || 0) - a.limit) < 1 ? 'limit already set' : `limit ${(Number(c.creditLimit) || 0) > 0 ? formatMoney(Number(c.creditLimit)) + ' to ' : ''}${formatMoney(a.limit)}`);
    if (a.setup) bits.push('also sets ' + Object.keys(a.setup).map(k => k === 'balanceTransfer' ? 'deferred-interest plan' : k).join(', '));
    return { text: bits.join('; ') || 'nothing to change', cls: 'text-emerald-700' };
  }
  function renderCreditReportModal() {
    const box = document.getElementById('creport-rows');
    const apply = document.getElementById('creport-apply-btn');
    const status = document.getElementById('creport-status');
    if (!box) return;
    if (!crRows) { box.innerHTML = ''; apply && apply.classList.add('hidden'); if (status) status.textContent = ''; return; }
    const E = PerkEsc;
    const used = {};
    crRows.forEach(r => { if (r.choice && r.choice !== '__new__') used[r.choice] = (used[r.choice] || 0) + 1; });
    const dupes = Object.keys(used).filter(k => used[k] > 1);
    const opts = (sel) => `<option value="">Skip</option><option value="__new__"${sel === '__new__' ? ' selected' : ''}>+ Add as a new card</option>` +
      state.cards.map(c => `<option value="${E(c.id)}"${sel === c.id ? ' selected' : ''}>${E(c.name)}</option>`).join('');
    box.innerHTML = `<h3 class="text-sm font-bold text-slate-900">2. Match each account to your cards</h3>
      <p class="text-xs text-slate-600">The report has no card names, only issuer, open date and limit. Pick the card for each account, or leave it on Skip.</p>` +
      crRows.map((r, i) => {
        const a = r.acct, ch = crRowChange(r), dup = r.choice && r.choice !== '__new__' && dupes.includes(r.choice);
        return `<div class="p-3 rounded-xl border ${dup ? 'border-rose-300 bg-rose-50' : a.status === 'closed' ? 'border-slate-200 bg-slate-50' : 'border-slate-200 bg-white'}">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="text-xs font-bold text-slate-900">${E(a.label)} <span class="font-normal text-slate-500">${a.type ? E(a.type) : ''}</span>${a.status === 'closed' ? ' <span class="px-1.5 py-0.5 rounded bg-slate-200 text-[10px] font-bold text-slate-600">closed</span>' : ''}</div>
              <div class="text-[11px] text-slate-600 font-mono-num">opened ${E(a.opened || '?')} &bull; limit ${a.limit ? E(formatMoney(a.limit)) : 'none reported'}${a.balance !== null ? ' &bull; reported balance ' + E(formatMoney(a.balance)) : ''}</div>
              ${a.hint ? `<div class="text-[11px] text-amber-700 mt-0.5">${E(a.hint)}</div>` : ''}
            </div>
            <select data-creport-row="${i}" class="px-2 py-1.5 rounded-lg border border-slate-300 text-xs max-w-[15rem]">${opts(r.choice)}</select>
          </div>
          <div class="text-[11px] mt-1 font-semibold ${dup ? 'text-rose-700' : ch.cls}">${dup ? 'Two accounts are set to the same card. Change one.' : E(ch.text)}</div>
        </div>`;
      }).join('');
    const n = crRows.filter(r => r.choice).length;
    if (apply) { apply.classList.toggle('hidden', !n || dupes.length > 0); apply.textContent = `Apply ${n} account${n === 1 ? '' : 's'}`; }
    if (status) status.textContent = dupes.length ? 'Fix the highlighted rows first.' : `${n} of ${crRows.length} accounts will be used.`;
    box.querySelectorAll('[data-creport-row]').forEach(sel => sel.addEventListener('change', () => {
      crRows[Number(sel.dataset.creportRow)].choice = sel.value;
      renderCreditReportModal();
    }));
  }
  function applyCreditReport() {
    let updated = 0, added = 0;
    (crRows || []).forEach((r, i) => {
      const a = r.acct;
      if (!r.choice) return;
      if (r.choice === '__new__') {
        const name = a.suggestedName || `${a.label} card${a.opened ? ' (' + a.opened.slice(0, 4) + ')' : ''}`;
        state.cards.push({
          id: `card_${Date.now()}_${i}`, name, issuer: a.issuer || a.label, creditLimit: a.limit || 0, annualFee: 0, feePaidDate: '',
          openedOn: a.opened || '', balanceTransfer: createDefaultBalanceTransfer(), currencyId: 'cashback', color: 'from-slate-800 to-slate-950',
          pointsHistory: {}, benefits: [], offers: []
        });
        added++;
        return;
      }
      const c = state.cards.find(x => x.id === r.choice);
      if (!c) return;
      if (a.opened) c.openedOn = a.opened;
      if (a.limit) c.creditLimit = a.limit;
      if (a.setup) {
        const okKeys = ['statementBalance', 'dueDate', 'dueDay', 'minimumPayment', 'statementIncludesBt', 'lastStatementIssueDate', 'balanceTransfer'];
        okKeys.forEach(k => { if (a.setup[k] !== undefined) c[k] = a.setup[k]; });
      }
      updated++;
    });
    state.cards = normalizeCards(state.cards);
    saveState(false);
    onStateUpdated();
    return { updated, added };
  }
  function openCreditReportImport() {
    crRows = null;
    const ta = document.getElementById('creport-input'); if (ta) ta.value = '';
    try {
      const saved = localStorage.getItem('perkpulse_creport_last');
      if (saved) { if (ta) ta.value = saved; crRows = buildCreditReportRows(parseCreditReportJson(saved)); }
    } catch (e) { crRows = null; }
    renderCreditReportModal();
    openModal('modal-creport');
  }
  function wireCreditReportModal() {
    document.getElementById('creport-read-btn')?.addEventListener('click', () => {
      try {
        const txt = document.getElementById('creport-input')?.value || '';
        crRows = buildCreditReportRows(parseCreditReportJson(txt));
        try { localStorage.setItem('perkpulse_creport_last', txt); } catch (e) { /* ignore */ }
      }
      catch (err) { crRows = null; showToast(err.message || 'Could not read that JSON.', 'error'); }
      renderCreditReportModal();
    });
    document.getElementById('creport-apply-btn')?.addEventListener('click', () => {
      const res = applyCreditReport();
      showToast(`Updated ${res.updated} card${res.updated === 1 ? '' : 's'}${res.added ? `, added ${res.added}` : ''}. You can reopen the import to review it again.`);
      closeModal('modal-creport');
    });
  }

  window.PerkPulse = {
    LOYALTY_PROGRAMS,
    SHARED_TRANSFER_PARTNERS,
    state,
    initPage,
    saveState,
    showToast,
    openModal,
    closeModal,
    openAddCardModal,
    openEditCardModal,
    callGeminiPrompt,
    buildStarterCards,
    getTodayIsoDate,
    getCurrentYm,
    shiftYm,
    formatYmLabel,
    formatYmShort,
    formatShortDate,
    getPeriodKey,
    cardAgeMonths,
    formatAgeMonths,
    getCreditAgeSummary,
    getCardAgeBadge,
    getPeriodDisplay,
    getAnnualMultiplier,
    getOffsetDateStr,
    formatMoney,
    formatMoneyExact,
    formatNumber,
    escapeHtml,
    getOfferExpiryMeta,
    getCardBalanceTransferInfo,
    getCardUtilizationInfo,
    getPortfolioCreditSummary,
    getCardRenewalInfo,
    getCardPointsForMonth,
    getProgram,
    getCardPointsValuation,
    getCardBenefitBreakdown,
    getCardMaxAnnualCredits,
    // ---- v3
    NON_BONUS_CURRENCIES,
    DUE_ALERT_DAYS,
    getCardPointsMeta,
    getRealisticCpp,
    getOfferUsdValue,
    isCapOffer,
    formatOfferReward,
    getPortfolioMaxAnnualCredits,
    parseIsoLocal,
    getTodayLocal,
    daysBetweenLocal,
    getCardDueDateInfo,
    getEnhancedCardUtil,
    getEnhancedPortfolioCreditSummary,
    getPayDueInfo,
    populateBalanceTransferForm,
    readBalanceTransferFromForm,
    parseCreditReportJson,
    buildCreditReportRows,
    applyCreditReport,
    openCreditReportImport,
    getPaydownToTarget,
    formatUtilPct,
    getActionItems,
    getCardCoverage,
    getPortfolioCoverage,
    getDataQualityIssues,
    applyDataFix,
    computeSnapshotMetrics,
    recordSnapshot,
    getPortfolioPointsSeriesPoint,
    backfillBenefitPeriods,
    callGeminiPromptEx,
    callAI,
    getAiProviderStatus,
    getLastAiProvider: () => lastAiProvider,
    testAiProvider,
    extractJsonArray,
    aiFetchEarningRates,
    aiFetchProtections,
    aiFetchPerks,
    aiFillAllGaps,
    parseBankJson,
    previewBankUpdate,
    applyBankUpdate,
    getBankUpdatePrompt,
    planBankRuns,
    getBankManualGaps,
    openBankUpdate
  };
})();
