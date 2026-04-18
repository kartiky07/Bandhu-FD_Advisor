/**
 * Voice Integration Utility (Optimized for Human-like Premium Speech)
 */

// Speech Recognition (STT) - Browser native
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;

if (recognition) {
  recognition.continuous = false;
  recognition.interimResults = false;
}

/**
 * Stop any ongoing speech
 */
export function stopSpeaking() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Speech to Text (STT)
 */
export function startListening(onResult, onError, onEnd, language = 'hinglish') {
  if (!recognition) {
    onError("Aapka browser voice support nahi karta.");
    return;
  }

  const langMap = {
    'telugu': 'te-IN',
    'hindi': 'hi-IN',
    'bhojpuri': 'hi-IN', 
    'hinglish': 'en-IN'  
  };

  recognition.lang = langMap[language] || 'en-IN';

  try { recognition.abort(); } catch (e) {}

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    onResult(text);
  };

  recognition.onerror = (event) => {
    if (event.error === 'aborted') return;
    let msg = `Mic mein dikkat hai: ${event.error}`;
    if (event.error === 'not-allowed') msg = "Mic permission nahi mili.";
    if (event.error === 'no-speech') msg = "Awaaz nahi sunayi di.";
    onError(msg);
  };

  if (onEnd) recognition.onend = onEnd;
  recognition.start();
}

export function stopListening() {
  if (recognition) recognition.stop();
}

export function isVoiceSupported() {
  return !!recognition;
}

/**
 * Enhanced Human-like Speech Utility
 */
export function speak(text, language = 'hi') {
  if (!text || !window.speechSynthesis) return;

  stopSpeaking();

  // Strip emojis and cleaning URLs
  let speechText = text.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}]/gu, '');
  speechText = speechText.replace(/https?:\/\/\S+/g, '');

  // Determine the best voice category
  // Reverting hinglish to hi-IN (Hindi engine) as it handles Hinglish script phonetics better than en-IN.
  let langCode = 'hi-IN';
  if (language === 'telugu') langCode = 'te-IN';
  else if (language === 'hinglish') langCode = 'hi-IN';

  // Find the best voice
  const voices = window.speechSynthesis.getVoices();
  const priorityKeywords = ['Google', 'Lekha', 'Rishi', 'Geeta', 'Natural', 'Enhanced', 'Male'];
  
  const langVoices = voices.filter(v => v.lang.startsWith(langCode.split('-')[0]));
  const selectedVoice = langVoices.sort((a, b) => {
    const aScore = priorityKeywords.reduce((acc, kw) => acc + (a.name.includes(kw) ? 1 : 0), 0);
    const bScore = priorityKeywords.reduce((acc, kw) => acc + (b.name.includes(kw) ? 1 : 0), 0);
    return bScore - aScore;
  })[0];

  // Prosody Engine: Split text into natural chunks for "breathing" pauses
  const chunks = speechText.split(/[,.!?;:]/g).filter(c => c.trim().length > 0);

  const speakChunk = (index) => {
    if (index >= chunks.length || !window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(chunks[index].trim());
    if (selectedVoice) utterance.voice = selectedVoice;
    
    utterance.lang = langCode;
    utterance.rate = 0.9; // Slightly slower for empathy and clarity
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onend = () => {
      // Small pause between utterances simulating natural breath (250ms)
      setTimeout(() => speakChunk(index + 1), 250);
    };

    window.speechSynthesis.speak(utterance);
  };

  speakChunk(0);
}

// Ensure voices are loaded
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
}
