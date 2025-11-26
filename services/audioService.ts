
export const audioService = {
  speak: (text: string) => {
    if (!window.speechSynthesis) return;
    
    // Stop any current speech
    audioService.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.9; // Slightly slower for better clarity for children
    utterance.pitch = 1.0;
    
    // Attempt to select a Chinese voice if available
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find(v => v.lang.includes('zh'));
    if (zhVoice) {
      utterance.voice = zhVoice;
    }

    window.speechSynthesis.speak(utterance);
  },

  cancel: () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }
};
