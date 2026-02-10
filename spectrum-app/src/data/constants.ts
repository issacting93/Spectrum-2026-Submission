import type { Script, Resource } from '../types';

/** Categorised word bank for the client's constrained word-tap input mode. */
export const WORD_BANK: Record<string, string[]> = {
    "Housing": ["Apply for flat", "Check eligibility", "Housing loan", "Address change", "Rental scheme"],
    "Identity": ["Reset password", "Update details", "New card", "Lost card", "Verify account"],
    "Finance": ["Check balance", "Apply for aid", "Payment issue", "Refund request", "Fee waiver"],
};

/** Pre-written scripts grouped by category for the client's script input mode. */
export const SCRIPTS: Record<string, Script[]> = {
    "Favourites": [
        { text: "Hello, I need help with something.", icon: "👋" },
        { text: "Can you explain this to me?", icon: "❓" },
    ],
    "Greeting": [
        { text: "Good morning, nice to meet you.", icon: "🌅" },
        { text: "Hello, I'm here for an appointment.", icon: "📅" },
    ],
    "Request": [
        { text: "I need help with my application.", icon: "📝" },
        { text: "I want to check my account status.", icon: "🔍" },
        { text: "Can you help me update my address?", icon: "🏠" },
    ],
    "Response": [
        { text: "Yes, that's correct.", icon: "✅" },
        { text: "No, that's not what I mean.", icon: "❌" },
        { text: "I'm not sure, can you explain?", icon: "🤔" },
    ],
};

/** One-tap quick actions for common client responses. */
export const QUICK_ACTIONS: Script[] = [
    { text: "Yes", icon: "👍" },
    { text: "No", icon: "👎" },
    { text: "Wait", icon: "✋" },
    { text: "What do you mean?", icon: "🤔" },
    { text: "Thank you", icon: "😊" },
    { text: "That will be all", icon: "✅" },
];

/** Policy resources available to the officer, each with an original and AI-simplified version. */
export const OFFICER_RESOURCES: Resource[] = [
    {
        title: "Housing Assistance Program",
        original: "First-time applicants meeting the income ceiling of $14,000/month for families may apply for the Enhanced Housing Grant (EHG) of up to $80,000. Couples comprising a first-timer and second-timer may qualify for an EHG (Singles) of up to $40,000. Applicants must first qualify for the CPF Housing Grant for resale flats before applying for the EHG.",
        simplified: "If you're buying your first home, you may get up to $80,000 in grants. Couples where one person owned a home before may get up to $40,000. You need to qualify for the basic housing grant first.",
    },
    {
        title: "Identity Verification Process",
        original: "Multi-factor authentication requires presentation of a government-issued photo identification document in conjunction with biometric verification via fingerprint or facial recognition technology, followed by a one-time password transmitted to the registered mobile device.",
        simplified: "To verify who you are, you'll need: your ID card, your fingerprint or face scan, and a code sent to your phone.",
    },
];

/** AI-generated clarification suggestions keyed by normalised client message text. Falls back to "default". */
export const AI_CLARIFICATIONS: Record<string, string[]> = {
    "address change new place": [
        "Are you updating your registered address to a new residence?",
        "Would you like help with the address change form?",
        "Is this for your mailing address or residential address?",
    ],
    "help housing": [
        "Are you looking to apply for a new flat or inquiring about an existing application?",
        "Would you like information about housing grants and eligibility?",
        "Are you experiencing an issue with your current housing arrangement?",
    ],
    "default": [
        "Could you tell me more about what you need help with?",
        "Are you inquiring about an existing case or starting a new request?",
        "Would you like me to look up specific information for you?",
    ],
};

/** Demo scenario configuration shown on the home screen. */
export const DEMO_SCENARIO = {
    title: "Housing Assistance Inquiry",
    clientBrief: "You recently moved to a new address and need to update your records. You also want to ask about housing assistance programs you might be eligible for.",
    officerBrief: "A client needs help with address-related services. Use your tools to understand their needs and provide appropriate assistance.",
};
