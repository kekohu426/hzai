import React, { useState, useEffect, useCallback } from 'react';
import { getRandomWords } from './constants';
import { Word, GameState, EvaluationResult, ViewMode, LevelId } from './types';
import { WordCard } from './components/WordCard';
import { VoiceInput } from './components/VoiceInput';
import { ResultCard } from './components/ResultCard';
import { SettingsScreen } from './components/SettingsScreen';
import { LandingPage } from './components/LandingPage';
import { evaluateSentence } from './services/glmService';
import { storageService } from './services/storageService';
import { Sparkles, Home, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('LANDING');
  const [levelId, setLevelId] = useState<LevelId>('1');
  const [customWordList, setCustomWordList] = useState<string[]>([]);
  
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [currentWords, setCurrentWords] = useState<Word[]>([]);
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<EvaluationResult | null>(null);
  
  // Track matched words for immediate encouragement
  const [matchedWords, setMatchedWords] = useState<Set<string>>(new Set());
  const [encouragement, setEncouragement] = useState<string | null>(null);

  // Initialize game
  const startNewGame = useCallback(() => {
    // If practicing mistakes, we need to re-fetch potentially updated error list
    // OR if we just finished a round, we might want to continue with remaining errors.
    // However, simplicity: simply re-roll based on current list state passed in, 
    // but better to re-fetch from storage if in mistake mode to exclude just-mastered words.
    
    let wordsPool = customWordList;
    if (levelId === 'mistakes') {
         const errors = storageService.getErrors();
         wordsPool = errors.map(e => e.text);
         // If errors are cleared, we might need to fallback or alert. 
         // For now, let getRandomWords handle it (it will fill with randoms if empty/short)
    }

    const newWords = getRandomWords(levelId, wordsPool);
    setCurrentWords(newWords);
    setTranscript('');
    setResult(null);
    setMatchedWords(new Set());
    setGameState(GameState.IDLE);
    setEncouragement(null);
  }, [levelId, customWordList]);

  // Handle Start from Settings
  const handleStartGame = (selectedLevel: LevelId, customWords: string[]) => {
    setLevelId(selectedLevel);
    setCustomWordList(customWords);
    
    // Initial generation
    const newWords = getRandomWords(selectedLevel, customWords);
    setCurrentWords(newWords);
    setTranscript('');
    setResult(null);
    setMatchedWords(new Set());
    setGameState(GameState.IDLE);
    setView('GAME');
  };

  const handleBackToHome = () => {
    setView('HOME');
    setGameState(GameState.IDLE);
    setTranscript('');
  };

  const handleBackToLanding = () => {
    setView('LANDING');
  };

  const handleSubmit = async () => {
    if (!transcript.trim()) return;

    setGameState(GameState.PROCESSING);

    // Call GLM API
    const targetWordTexts = currentWords.map(w => w.text);
    const evaluation = await evaluateSentence(targetWordTexts, transcript);

    setResult(evaluation);
    setGameState(GameState.RESULT);

    // --- Storage Logic ---
    const now = Date.now();
    
    // 1. Save History
    storageService.saveHistory({
      id: `game-${now}`,
      timestamp: now,
      words: targetWordTexts,
      userSentence: transcript,
      result: evaluation
    });

    // 2. Handle Errors (Mistake Book)
    if (evaluation.missingWords && evaluation.missingWords.length > 0) {
      storageService.addErrors(evaluation.missingWords);
    }

    // 3. Handle Mastery (Remove from Mistake Book if correctly used)
    // Identify words that were TARGETS but are NOT in MISSING words.
    const missingList = evaluation.missingWords || [];
    const masteredWords = targetWordTexts.filter(w => !missingList.includes(w));
    if (masteredWords.length > 0) {
      // We always try to remove them. If they weren't in the error book, nothing happens.
      // If they were, they get removed. This supports "Practice Mistakes" mode automatically.
      storageService.removeErrors(masteredWords);
    }
  };

  const handleRecordingStart = () => {
    setGameState(GameState.RECORDING);
  };

  const handleRecordingStop = () => {
    setGameState(prev => prev === GameState.RECORDING ? GameState.IDLE : prev);
  };

  // Check for immediate matches and trigger encouragement
  useEffect(() => {
    if (gameState === GameState.IDLE || gameState === GameState.RECORDING) {
        const currentMatched = new Set(matchedWords);
        let hasNewMatch = false;
        let newMatchWord = '';

        currentWords.forEach(word => {
            if (transcript.includes(word.text) && !currentMatched.has(word.text)) {
                currentMatched.add(word.text);
                hasNewMatch = true;
                newMatchWord = word.text;
            }
        });

        if (hasNewMatch) {
            setMatchedWords(currentMatched);
            // Trigger encouragement
            const praises = ['太棒了！', '说对啦！', '真聪明！', '继续加油！', '好听！'];
            const randomPraise = praises[Math.floor(Math.random() * praises.length)];
            setEncouragement(`${randomPraise} 找到 "${newMatchWord}" 了！`);
            
            // Clear encouragement after 2 seconds
            setTimeout(() => setEncouragement(null), 2000);
        }
    }
  }, [transcript, currentWords, matchedWords, gameState]);

  return (
    <div className="min-h-screen pb-12 px-4 md:px-6 max-w-5xl mx-auto flex flex-col relative overflow-hidden">
       {/* Global Encouragement Toast */}
       {encouragement && (
         <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-10 zoom-in duration-300">
            <div className="bg-yellow-400 text-yellow-900 px-6 py-3 rounded-full shadow-2xl font-black text-xl flex items-center gap-2 border-4 border-white">
                <Sparkles className="fill-white text-white animate-spin-slow" />
                {encouragement}
            </div>
         </div>
       )}

      {/* Header */}
      <header className="py-6 flex items-center justify-between relative z-10">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => view !== 'LANDING' && handleBackToLanding()} 
        >
            <div className="bg-blue-600 text-white p-2 rounded-lg shadow-lg group-hover:bg-blue-700 transition-colors">
                <Sparkles className="w-6 h-6 fill-current" />
            </div>
            <div>
                <h1 className="text-2xl md:text-3xl font-black text-gray-800 font-fun tracking-tight leading-none">
                词语造句 <span className="text-blue-500">小达人</span>
                </h1>
                {view === 'GAME' && (
                    <span className="text-xs text-gray-400 font-bold ml-1">
                        {levelId === 'custom' ? '自定义练习' : levelId === 'mistakes' ? '错题本挑战' : `Level ${levelId}`}
                    </span>
                )}
            </div>
        </div>
        
        {view === 'GAME' && (
             <button 
             onClick={handleBackToHome}
             className="flex items-center gap-1 text-sm font-bold text-gray-500 hover:text-blue-600 bg-white px-3 py-2 rounded-full shadow-sm hover:shadow-md transition-all"
           >
             <Home className="w-4 h-4" />
             <span>返回选择</span>
           </button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center w-full relative z-0">
        
        {view === 'LANDING' ? (
           <LandingPage onEnter={() => setView('HOME')} />
        ) : view === 'HOME' ? (
          <SettingsScreen 
            onStartGame={handleStartGame} 
            onBack={handleBackToLanding}
          />
        ) : (
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
                
                {/* Encouragement text specific to game mode */}
                <p className="text-gray-500 mb-6 font-medium animate-in fade-in">
                    {gameState === GameState.RESULT 
                        ? "来看看 AI 老师的点评吧！" 
                        : levelId === 'mistakes' 
                            ? "消灭这些拦路虎，你行的！" 
                            : "用下面三个词，说一句完整通顺的话："
                    }
                </p>

                {/* Word Cards Area */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-10">
                {currentWords.map((word) => (
                    <WordCard 
                    key={word.id} 
                    word={word} 
                    isMatched={transcript.includes(word.text)} 
                    />
                ))}
                </div>

                {/* Interaction Area */}
                {gameState !== GameState.RESULT ? (
                <div className="w-full animate-in fade-in duration-700">
                    <VoiceInput
                    gameState={gameState}
                    transcript={transcript}
                    onTranscriptChange={setTranscript}
                    onSubmit={handleSubmit}
                    onRecordingStart={handleRecordingStart}
                    onRecordingStop={handleRecordingStop}
                    />
                </div>
                ) : (
                result && (
                    <ResultCard 
                    result={result} 
                    onReset={startNewGame} 
                    onNext={startNewGame}
                    />
                )
                )}
            </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-400 text-sm pb-8">
        <p>Powered by 娇姐</p>
      </footer>
    </div>
  );
};

export default App;
