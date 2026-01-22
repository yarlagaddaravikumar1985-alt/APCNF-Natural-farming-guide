
type Language = 'en' | 'te' | 'hi';
type LangCode = 'en-US' | 'te-IN' | 'hi-IN';

let voices: SpeechSynthesisVoice[] = [];

export const initSpeechService = () => {
    if ('speechSynthesis' in window) {
        const loadVoices = () => {
            voices = window.speechSynthesis.getVoices();
        };
        // Voices are loaded asynchronously.
        window.speechSynthesis.onvoiceschanged = loadVoices;
        loadVoices();
    }
};

export const getLangCode = (lang: Language): LangCode => {
    const langMap: Record<Language, LangCode> = {
        en: 'en-US',
        te: 'te-IN',
        hi: 'hi-IN',
    };
    return langMap[lang];
};

export const speak = (text: string, langCode: LangCode) => {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;

        // Find a matching voice
        const voice = voices.find(v => v.lang === langCode);
        if (voice) {
            utterance.voice = voice;
        } else {
            console.warn(`No voice found for language: ${langCode}. Using default.`);
        }
        
        window.speechSynthesis.cancel(); // Stop any previous speech
        window.speechSynthesis.speak(utterance);
    } else {
        alert('Text-to-speech is not supported in this browser.');
        console.error('Text-to-speech not supported in this browser.');
    }
};
