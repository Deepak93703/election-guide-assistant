/**
 * Election Guide Assistant — AI Assistant Knowledge Base
 * Rule-based responses for common election questions
 */

const knowledgeBase = [
  {
    patterns: ['register', 'registration', 'sign up', 'enroll', 'पंजीकरण'],
    response: `**How to Register as a Voter 📋**\n\n1. **Online:** Visit voters.eci.gov.in and fill Form 6\n2. **Offline:** Visit your nearest BLO or Electoral Registration Officer\n3. **Documents needed:** Proof of Age + Proof of Address + Identity Proof\n\n**Key Points:**\n- Must be 18+ years old\n- Must be an Indian citizen\n- Registration is free!\n- Takes 4-6 weeks to process\n\nWould you like to know what documents are required? 😊`,
  },
  {
    patterns: ['document', 'id', 'proof', 'required', 'need', 'दस्तावेज़'],
    response: `**Documents Required 📄**\n\n**For Voter Registration:**\n✅ Proof of Age: Birth certificate, Matriculation certificate, Passport\n✅ Proof of Address: Aadhaar card, Utility bills, Bank passbook\n✅ Identity Proof: Aadhaar card, Passport, Driving license\n\n**For Voting Day:**\n✅ Voter ID Card (EPIC) — Primary document\n✅ Alternatives: Aadhaar, Passport, Driving License, PAN Card\n\n**Not Accepted:** Photocopies of any document`,
  },
  {
    patterns: ['when', 'date', 'schedule', 'election day', 'polling', 'कब', 'तारीख'],
    response: `**Election Dates & Schedule 📅**\n\nIndian elections are conducted in phases:\n\n📌 **Announcement:** Model Code of Conduct kicks in\n📌 **Voter Roll Revision:** 1-2 months before election\n📌 **Nomination Filing:** 2-3 weeks before polling\n📌 **Campaign Period:** Until 48 hours before polling\n📌 **Polling Day:** Usually April-May (Lok Sabha)\n📌 **Result Declaration:** 1-2 days after polling\n\nCheck our Timeline section for exact 2024 dates!`,
  },
  {
    patterns: ['evm', 'electronic voting', 'machine', 'how to vote', 'कैसे', 'मतदान'],
    response: `**How to Vote Using EVM 🗳️**\n\n1. **Arrive** at polling booth with your Voter ID\n2. **Verify** your name in electoral roll\n3. **Get marked** with indelible ink on left index finger\n4. **Receive** your permit slip\n5. **Enter** voting compartment\n6. **Find** your candidate on the EVM\n7. **Press** the blue button next to your choice\n8. **Hear** a beep — vote recorded!\n9. **Check** VVPAT slip for confirmation\n\nThe entire process takes about 5 minutes! 🕐`,
  },
  {
    patterns: ['nota', 'none of the above', 'reject', 'उपरोक्त'],
    response: `**What is NOTA? 🚫**\n\nNOTA = None Of The Above — introduced by the Supreme Court in 2013.\n\n**How to use:** It appears as the last option on EVM with a cross (✗) symbol.\n\n**Important facts:**\n- Your vote is still counted (as protest vote)\n- Available in all Indian elections since 2013\n- Expresses democratic dissatisfaction\n\nUsing NOTA is completely valid and your democratic right! ✊`,
  },
  {
    patterns: ['eligible', 'eligibility', 'qualify', 'can i vote', 'age', 'पात्र', 'उम्र'],
    response: `**Voter Eligibility Requirements ✅**\n\nTo vote in Indian elections:\n\n✅ Age: 18 years or older\n✅ Citizenship: Indian citizen\n✅ Residence: Ordinary resident of constituency\n✅ Registration: Enrolled in electoral rolls\n\n**Cannot vote if:**\n❌ Not an Indian citizen\n❌ Under 18 years\n❌ Declared of unsound mind by court\n\nUse our Eligibility Checker to verify your status! 🎯`,
  },
  {
    patterns: ['booth', 'polling station', 'where', 'location', 'find', 'बूथ', 'केंद्र'],
    response: `**Finding Your Polling Booth 📍**\n\n1. **Our App:** Use "Find Booth" with location detection\n2. **ECI Website:** voters.eci.gov.in → "Know Your Polling Station"\n3. **SMS:** Send "EPIC <Voter ID>" to 1950\n4. **Helpline:** Call 1950 (toll-free)\n\n**On Voting Day:**\n🕐 Booths open: 7 AM - 6 PM\n📋 Bring Voter ID or any approved alternative\n♿ Priority queues for elderly & disabled\n\nUse our Location Finder for live nearby booth detection! 🗺️`,
  },
  {
    patterns: ['result', 'count', 'winner', 'परिणाम', 'नतीजे'],
    response: `**How Election Results Work 📊**\n\n1. EVMs are sealed after polling\n2. On counting day, EVMs brought to counting center\n3. Votes counted round by round\n4. Results updated in real-time on ECI website\n\n📌 Counting starts at 8 AM on result day\n📌 Winner needs simple majority (most votes)\n\nFollow live results on ECI website and news channels! 📺`,
  },
  {
    patterns: ['help', 'hello', 'hi', 'hey', 'नमस्ते', 'मदद'],
    response: `**Hello! 👋 Welcome to Election Guide Assistant!**\n\nI can help you with:\n\n🗳️ **Voter Registration** — How to register\n📋 **Eligibility** — Check if you can vote\n📍 **Find Booth** — Locate polling station\n📅 **Dates** — When to vote\n🗳️ **Voting Process** — How to use EVM\n📄 **Documents** — What to bring\n\nJust type your question! 🇮🇳`,
  },
];

const fallbackResponse = `I'm not sure about that specific question, but I can help you with:\n\n🗳️ Voter registration\n📋 Required documents\n📍 Finding polling booths\n📅 Election dates\n🗳️ How to vote using EVM\n\nPlease try rephrasing your question or ask about one of these topics! 😊`;

export async function getAssistantResponse(input) {
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));
  const lowerInput = input.toLowerCase();
  for (const entry of knowledgeBase) {
    if (entry.patterns.some(pattern => lowerInput.includes(pattern))) {
      return entry.response;
    }
  }
  return fallbackResponse;
}
