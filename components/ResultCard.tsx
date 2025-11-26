
import React from 'react';
import { EvaluationResult } from '../types';
import { RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';
import { RefreshCw, Star, ThumbsUp, Lightbulb, Volume2, ArrowRight } from 'lucide-react';
import { audioService } from '../services/audioService';

interface ResultCardProps {
  result: EvaluationResult;
  onReset: () => void;
  onNext: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onReset, onNext }) => {
  const data = [{ name: 'Score', value: result.score, fill: result.score >= 80 ? '#4ade80' : '#fbbf24' }];

  const playAudio = (text: string) => {
    audioService.speak(text);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 animate-in slide-in-from-bottom-10 fade-in duration-500 mb-20">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        
        {/* Header Banner */}
        <div className={`h-4 w-full ${result.score >= 90 ? 'bg-green-400' : result.score >= 70 ? 'bg-yellow-400' : 'bg-orange-400'}`}></div>
        
        <div className="p-6 md:p-8 space-y-8">
          
          {/* Top Section: Score & Comment */}
          <div className="flex flex-col md:flex-row items-center gap-8 border-b border-gray-100 pb-8">
            {/* Score Chart */}
            <div className="relative w-36 h-36 flex-shrink-0">
               <RadialBarChart 
                 width={144}
                 height={144}
                 innerRadius="70%" 
                 outerRadius="100%" 
                 barSize={10} 
                 data={data} 
                 startAngle={90} 
                 endAngle={-270}
               >
                 <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                 <RadialBar background dataKey="value" cornerRadius={30} />
               </RadialBarChart>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-700">
                <span className="text-4xl font-black font-fun">{result.score}</span>
                <span className="text-xs uppercase font-bold text-gray-400">分</span>
              </div>
            </div>

            {/* Feedback Text */}
            <div className="flex-1 space-y-3 text-center md:text-left w-full">
              <div className="flex items-center justify-center md:justify-start gap-2 text-xl font-bold text-gray-800">
                 {result.score >= 90 ? (
                    <><Star className="w-6 h-6 text-yellow-400 fill-current" /> <span>太棒了！</span></>
                 ) : result.score >= 60 ? (
                    <><ThumbsUp className="w-6 h-6 text-blue-400" /> <span>做得好！</span></>
                 ) : (
                    <span>继续加油！</span>
                 )}
              </div>
              <div className="relative group">
                <p className="text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm md:text-base italic pr-10">
                  "{result.comment}"
                </p>
                <button 
                  onClick={() => playAudio(result.comment)}
                  className="absolute bottom-2 right-2 p-2 text-gray-400 hover:text-blue-500 hover:bg-white rounded-full transition-colors shadow-sm"
                  title="朗读点评"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Missing Words Warning */}
          {Array.isArray(result.missingWords) && result.missingWords.length > 0 && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl flex flex-wrap gap-2 items-center border border-red-100">
                  <span className="font-bold text-sm">别忘了用这些词：</span>
                  {result.missingWords.map(w => (
                      <span key={w} className="px-2 py-1 bg-white rounded border border-red-200 text-xs shadow-sm font-medium">{w}</span>
                  ))}
              </div>
          )}

          {/* AI Magic Features Grid */}
          <div className="grid grid-cols-1 gap-6">
             {/* 仅保留参考例句，暂时隐藏润色/提问 */}
             <div className="relative bg-gray-50 rounded-xl p-5 border border-gray-200 shadow-sm pr-12">
                 <div className="flex items-center gap-2 mb-3 text-gray-500">
                    <Lightbulb className="w-5 h-5" />
                    <h3 className="font-bold text-sm uppercase tracking-wide">参考例句</h3>
                 </div>
                 <p className="text-gray-600 text-base leading-relaxed">
                    {result.exampleSentence}
                 </p>
                 <button 
                    onClick={() => playAudio(result.exampleSentence)}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
              </div>

          </div>

          <div className="pt-4 flex justify-center gap-3 flex-wrap">
            <button
              onClick={onNext}
              className="flex items-center gap-2 px-8 py-4 bg-white text-gray-800 rounded-full font-bold border border-gray-200 hover:border-blue-200 hover:text-blue-600 transition-all shadow-sm hover:shadow-md"
            >
              <ArrowRight className="w-5 h-5" />
              <span>换一组</span>
            </button>
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-10 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-gray-800 hover:scale-105 transition-all shadow-xl hover:shadow-2xl"
            >
              <RefreshCw className="w-5 h-5" />
              <span>再玩一次</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
