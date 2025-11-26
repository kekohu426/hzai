
import React, { useState, useEffect } from 'react';
import { LEVELS } from '../constants';
import { LevelId } from '../types';
import { storageService } from '../services/storageService';
import { Edit3, Play, BookX, AlertCircle, ArrowLeft, Sparkles } from 'lucide-react';

interface SettingsScreenProps {
  onStartGame: (levelId: LevelId, customWords: string[]) => void;
  onBack: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onStartGame, onBack }) => {
  const [selectedLevel, setSelectedLevel] = useState<LevelId>('1');
  const [customText, setCustomText] = useState('');
  const [errorCount, setErrorCount] = useState(0);

  useEffect(() => {
    setErrorCount(storageService.getErrorCount());
  }, []);

  const handleStart = () => {
    let customWordsList: string[] = [];
    
    if (selectedLevel === 'custom') {
      customWordsList = customText
        .split(/[,，\s\n]+/)
        .map(w => w.trim())
        .filter(w => w.length > 0);
      
      if (customWordsList.length < 3) {
        alert("请至少输入3个词语来开始自定义练习哦！");
        return;
      }
    } else if (selectedLevel === 'mistakes') {
      const errors = storageService.getErrors();
      customWordsList = errors.map(e => e.text);
       if (customWordsList.length < 3) {
           if (customWordsList.length === 0) {
               alert("太棒了！错题本是空的！");
               return;
           }
       }
    }

    onStartGame(selectedLevel, customWordsList);
  };

  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in duration-500">
      
      <div className="flex items-center mb-8 relative">
        <button 
            onClick={onBack}
            className="absolute left-0 p-2 text-gray-400 hover:text-blue-500 hover:bg-gray-100 rounded-full transition-all"
            title="返回介绍页"
        >
            <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="text-center w-full">
            <h2 className="text-3xl font-black text-gray-800 font-fun mb-2">选择练习难度</h2>
            <p className="text-gray-500">根据孩子的阶段选择合适的词汇</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {(Object.keys(LEVELS) as LevelId[]).map((levelId) => (
          <button
            key={levelId}
            onClick={() => setSelectedLevel(levelId)}
            className={`
              relative p-6 rounded-2xl border-2 text-left transition-all duration-300
              flex flex-col gap-3
              ${selectedLevel === levelId 
                ? 'border-blue-500 bg-blue-50 shadow-lg scale-105' 
                : 'border-white bg-white hover:border-blue-200 shadow-sm'
              }
            `}
          >
            <div className={`
              w-10 h-10 rounded-full flex items-center justify-center
              ${selectedLevel === levelId ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-400'}
            `}>
              <span className="font-black text-lg">{levelId}</span>
            </div>
            <div>
              <h3 className={`font-bold ${selectedLevel === levelId ? 'text-blue-700' : 'text-gray-700'}`}>
                {LEVELS[levelId].name}
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {LEVELS[levelId].description}
              </p>
            </div>
            <div className="flex flex-wrap gap-1 mt-auto pt-2">
               {LEVELS[levelId].words.nouns.slice(0, 3).map(w => (
                 <span key={w.text} className="text-[10px] px-1.5 py-0.5 bg-white rounded border text-gray-400">
                   {w.text}
                 </span>
               ))}
               <span className="text-[10px] text-gray-400">...</span>
            </div>
          </button>
        ))}

        {/* Custom Card */}
        <button
            onClick={() => setSelectedLevel('custom')}
            className={`
              relative p-6 rounded-2xl border-2 text-left transition-all duration-300
              flex flex-col gap-3
              ${selectedLevel === 'custom' 
                ? 'border-purple-500 bg-purple-50 shadow-lg scale-105' 
                : 'border-white bg-white hover:border-purple-200 shadow-sm'
              }
            `}
          >
             <div className={`
              w-10 h-10 rounded-full flex items-center justify-center
              ${selectedLevel === 'custom' ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-400'}
            `}>
              <Edit3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`font-bold ${selectedLevel === 'custom' ? 'text-purple-700' : 'text-gray-700'}`}>
                自定义练习
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                输入你想练习的词语。
              </p>
            </div>
        </button>

         {/* Mistake Book Card */}
         <button
            onClick={() => setSelectedLevel('mistakes')}
            className={`
              relative p-6 rounded-2xl border-2 text-left transition-all duration-300
              flex flex-col gap-3
              ${selectedLevel === 'mistakes' 
                ? 'border-red-500 bg-red-50 shadow-lg scale-105' 
                : 'border-white bg-white hover:border-red-200 shadow-sm'
              }
            `}
          >
            {errorCount > 0 && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md animate-pulse">
                    {errorCount}
                </div>
            )}
             <div className={`
              w-10 h-10 rounded-full flex items-center justify-center
              ${selectedLevel === 'mistakes' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400'}
            `}>
              <BookX className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`font-bold ${selectedLevel === 'mistakes' ? 'text-red-700' : 'text-gray-700'}`}>
                错题本
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                复习没用对的词语，消灭它们！
              </p>
            </div>
        </button>
      </div>

      {selectedLevel === 'custom' && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-purple-100 mb-8 animate-in slide-in-from-top-4">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            请输入词语（用逗号或空格隔开）：
          </label>
          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="例如：长城，奔跑，雄伟，天空..."
            className="w-full h-32 p-4 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none resize-none text-lg"
          />
          <p className="text-xs text-gray-400 mt-2 text-right">已输入 {customText.split(/[,，\s\n]+/).filter(w=>w.trim()).length} 个词</p>
        </div>
      )}

      {selectedLevel === 'mistakes' && errorCount === 0 && (
           <div className="bg-green-50 p-6 rounded-2xl shadow-sm border border-green-100 mb-8 animate-in slide-in-from-top-4 flex items-center gap-4">
             <Sparkles className="text-green-500 w-8 h-8" />
             <div className="text-green-800">
                 <p className="font-bold">太棒了！</p>
                 <p className="text-sm">错题本是空的，你已经掌握了所有词汇！</p>
             </div>
           </div>
      )}

      {selectedLevel === 'mistakes' && errorCount > 0 && errorCount < 3 && (
           <div className="bg-yellow-50 p-6 rounded-2xl shadow-sm border border-yellow-100 mb-8 animate-in slide-in-from-top-4 flex items-center gap-4">
             <AlertCircle className="text-yellow-500 w-8 h-8" />
             <div className="text-yellow-800">
                 <p className="font-bold">数量较少</p>
                 <p className="text-sm">错题本只有 {errorCount} 个词，我们会随机补充一些新词一起练习。</p>
             </div>
           </div>
      )}

      <div className="flex justify-center">
        <button
          onClick={handleStart}
          disabled={selectedLevel === 'mistakes' && errorCount === 0}
          className={`
            flex items-center gap-3 px-10 py-4 text-xl font-bold rounded-full shadow-xl transition-all duration-300
            ${selectedLevel === 'mistakes' && errorCount === 0 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-2xl hover:-translate-y-1'
            }
          `}
        >
          <span>开始练习</span>
          <Play className="w-6 h-6 fill-current" />
        </button>
      </div>
    </div>
  );
};
