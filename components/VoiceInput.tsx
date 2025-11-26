import React, { useState, useEffect, useRef } from 'react';
import { GameState, IWindow } from '../types';
import { Mic, MicOff, Send, Keyboard, Square } from 'lucide-react';

interface VoiceInputProps {
  gameState: GameState;
  onTranscriptChange: (text: string) => void;
  onSubmit: () => void;
  onRecordingStart: () => void;
  onRecordingStop: () => void;
  transcript: string;
}

export const VoiceInput: React.FC<VoiceInputProps> = ({
  gameState,
  onTranscriptChange,
  onSubmit,
  onRecordingStart,
  onRecordingStop,
  transcript
}) => {
  const [isListening, setIsListening] = useState(false);
  const [useKeyboard, setUseKeyboard] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const iWindow = window as unknown as IWindow;
    const SpeechRecognition = iWindow.SpeechRecognition || iWindow.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'zh-CN';

      recognition.onstart = () => {
        setIsListening(true);
        onRecordingStart();
      };

      recognition.onend = () => {
        setIsListening(false);
        onRecordingStop();
      };

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        // Simplest approach: Just join all results in the current session
        const currentText = Array.from(event.results)
            .map((result: any) => result[0].transcript)
            .join('');
        onTranscriptChange(currentText);
      };

      recognitionRef.current = recognition;
    }
  }, [onTranscriptChange, onRecordingStart, onRecordingStop]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      // Clear previous text if starting new? Maybe not, allow editing.
      onTranscriptChange(''); 
      recognitionRef.current?.start();
    }
  };

  const handleManualInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onTranscriptChange(e.target.value);
  };

  // Wrapper for submit to ensure mic is stopped properly
  const handleSubmitClick = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    }
    onSubmit();
  };

  const isProcessing = gameState === GameState.PROCESSING;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      
      {/* Input Area */}
      <div className="relative group">
        <div className={`absolute -inset-1 bg-gradient-to-r from-blue-300 to-purple-300 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 ${isListening ? 'animate-pulse opacity-75' : ''}`}></div>
        <div className="relative bg-white rounded-xl shadow-xl p-4 md:p-6 min-h-[160px] flex flex-col justify-between">
          
          <textarea
            className="w-full text-xl md:text-2xl text-gray-700 placeholder-gray-300 resize-none focus:outline-none bg-transparent"
            placeholder={isListening ? "正在聆听..." : "点击话筒开始说话，或者切换键盘输入..."}
            value={transcript}
            onChange={handleManualInput}
            rows={3}
            disabled={isProcessing}
          />
          
          <div className="flex items-center justify-between mt-4">
             <button
              onClick={() => setUseKeyboard(!useKeyboard)}
              className="text-gray-400 hover:text-blue-500 transition-colors"
              title="Toggle Keyboard"
            >
              <Keyboard className="w-6 h-6" />
            </button>

            {/* Main Action Button */}
            <div className="flex items-center gap-4">
                {!useKeyboard && (
                    <button
                        onClick={toggleListening}
                        disabled={isProcessing}
                        className={`
                        flex items-center justify-center w-16 h-16 rounded-full transition-all duration-300 shadow-md
                        ${isListening 
                            ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse ring-4 ring-red-200' 
                            : 'bg-blue-500 hover:bg-blue-600 text-white hover:scale-105'
                        }
                        `}
                    >
                        {isListening ? <Square className="w-6 h-6 fill-current" /> : <Mic className="w-8 h-8" />}
                    </button>
                )}
            </div>

            <button
              onClick={handleSubmitClick}
              // Disabled only if empty or processing. Listening does NOT disable it anymore.
              disabled={!transcript.trim() || isProcessing}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-full font-bold text-lg transition-all
                ${!transcript.trim() || isProcessing
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-green-500 text-white shadow-lg shadow-green-200 hover:bg-green-600 hover:-translate-y-1'
                }
              `}
            >
              <span>{isProcessing ? '批改中...' : '提交'}</span>
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {isListening && (
        <p className="text-center text-blue-500 animate-pulse font-medium">
          正在听你说话...
        </p>
      )}
    </div>
  );
};