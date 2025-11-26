import React from 'react';
import { ArrowRight, Sparkles, Brain, TrendingUp, BookOpen, Star, Mic, ShieldCheck, Zap } from 'lucide-react';
import { LEVELS } from '../constants';

interface LandingPageProps {
  onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="w-full animate-in fade-in duration-700">
      
      {/* --- Hero Section --- */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-blue-100 to-purple-50 rounded-full blur-[100px] opacity-60 -z-10"></div>
        <div className="absolute top-40 right-10 w-24 h-24 bg-yellow-200 rounded-full blur-2xl opacity-40 animate-pulse -z-10"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-200 rounded-full blur-2xl opacity-40 animate-bounce-slow -z-10"></div>

        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-blue-100 text-blue-600 rounded-full text-sm font-bold shadow-sm mb-8 hover:scale-105 transition-transform cursor-default">
            <Sparkles className="w-4 h-4 fill-current" />
            <span>专为小学生设计的 AI 语文私教</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 font-fun tracking-tight leading-tight mb-6">
            让孩子爱上
            <span className="relative inline-block mx-4">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">表达与造句</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-blue-100 -z-10 transform -rotate-2"></span>
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-10">
            不用死记硬背，<span className="font-bold text-gray-900">随机三词</span>开启趣味挑战。
            结合 <span className="font-bold text-blue-600">AI</span> 实时点评，
            从<span className="underline decoration-yellow-400 decoration-4 underline-offset-4">口语训练</span>到<span className="underline decoration-green-400 decoration-4 underline-offset-4">逻辑思维</span>全方位提升。
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button
              onClick={onEnter}
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gray-900 text-white text-xl font-bold rounded-full hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 overflow-hidden min-w-[200px] justify-center"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
              <span>开始免费练习</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-sm text-gray-400 font-medium">适合小学 1-3 年级 · 实时纠错 · 趣味互动</p>
          </div>
        </div>
      </section>

      {/* --- How it Works (Process) --- */}
      <section className="py-20 bg-white/50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4">
           <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-gray-800 font-fun mb-4">简单三步，开口即练</h2>
            <p className="text-gray-500">将复杂的写作任务拆解为简单的口语游戏</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-12 left-20 right-20 h-1 bg-gradient-to-r from-blue-100 via-purple-100 to-blue-100 -z-10"></div>

            {[
              { icon: Zap, title: "1. 抽取词汇", desc: "随机出现三个分级词汇，激发联想。", color: "text-yellow-500", bg: "bg-yellow-50" },
              { icon: Mic, title: "2. 口述造句", desc: "按下话筒，把三个词串成一句话。", color: "text-blue-500", bg: "bg-blue-50" },
              { icon: Sparkles, title: "3. AI 点评", desc: "即时获得打分、纠错和润色建议。", color: "text-purple-500", bg: "bg-purple-50" },
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className={`w-24 h-24 ${step.bg} rounded-3xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300 border-4 border-white`}>
                  <step.icon className={`w-10 h-10 ${step.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Scientific Levels System --- */}
      <section className="py-24 max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold mb-4">进阶式教学法</div>
          <h2 className="text-4xl font-black text-gray-800 font-fun mb-4">科学的分级词库体系</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            遵循儿童语言发展规律，从具象到抽象，像爬楼梯一样稳步提升语言能力。
            覆盖小学低年级核心高频词汇。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Level 1 Card */}
          <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Star className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6">
                <span className="font-black text-xl">L1</span>
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">{LEVELS['1'].name}</h3>
              <p className="text-sm font-bold text-orange-500 mb-4 uppercase tracking-wide">基础认知 · 简单句</p>
              <p className="text-gray-500 text-sm mb-6 h-12 leading-relaxed">{LEVELS['1'].description}</p>
              
              <div className="bg-orange-50/50 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                  <span className="text-xs text-gray-500">实物名词 (苹果, 汽车)</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                  <span className="text-xs text-gray-500">基础动作 (吃, 跑)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Level 2 Card */}
          <div className="bg-gradient-to-b from-blue-50 to-white rounded-[2rem] p-8 border border-blue-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden transform md:-translate-y-4 md:scale-105 z-10">
             <div className="absolute top-0 right-0 p-4 opacity-5">
              <TrendingUp className="w-32 h-32" />
            </div>
            <div className="relative z-10">
               <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
                <span className="font-black text-xl">L2</span>
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">{LEVELS['2'].name}</h3>
              <p className="text-sm font-bold text-blue-500 mb-4 uppercase tracking-wide">场景构建 · 连词成句</p>
              <p className="text-gray-500 text-sm mb-6 h-12 leading-relaxed">{LEVELS['2'].description}</p>
              
              <div className="bg-white rounded-xl p-4 space-y-3 shadow-sm">
                 <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                  <span className="text-xs text-gray-500">场景名词 (花园, 彩虹)</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                  <span className="text-xs text-gray-500">丰富形容词 (美丽的)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Level 3 Card */}
          <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5">
              <Brain className="w-32 h-32" />
            </div>
            <div className="relative z-10">
               <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6">
                <span className="font-black text-xl">L3</span>
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">{LEVELS['3'].name}</h3>
              <p className="text-sm font-bold text-purple-500 mb-4 uppercase tracking-wide">逻辑思维 · 想象力</p>
              <p className="text-gray-500 text-sm mb-6 h-12 leading-relaxed">{LEVELS['3'].description}</p>
              
               <div className="bg-purple-50/50 rounded-xl p-4 space-y-3">
                 <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
                  <span className="text-xs text-gray-500">抽象概念 (勇气, 梦想)</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
                  <span className="text-xs text-gray-500">思考性动词 (创造, 解决)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Unique Features (AI & Mistake Book) --- */}
      <section className="py-20 bg-gray-900 text-white rounded-[3rem] mx-4 mb-20 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-black font-fun leading-tight">
                独一无二的 <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">AI 智能辅导体验</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center shrink-0 border border-gray-700">
                    <Sparkles className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">实时鼓励反馈</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      不像传统考试那样冰冷。只要孩子说对一个关键词，AI 就会立即弹出表扬，建立自信心，让孩子敢说、愿说。
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center shrink-0 border border-gray-700">
                    <ShieldCheck className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">智能错题本 (遗忘曲线)</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      没用对的词会自动进入“错题本”。系统支持针对性复习，直到完全掌握，真正实现“消灭盲区”。
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center shrink-0 border border-gray-700">
                    <BookOpen className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">个性化例句生成</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      不知道怎么造句？AI 会根据当前的三个词，生成生动、优美、符合孩子认知水平的参考例句，拓展思路。
                    </p>
                  </div>
                </div>
              </div>

               <button
                onClick={onEnter}
                className="mt-8 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold transition-all shadow-lg shadow-blue-900/50 flex items-center gap-2"
              >
                <span>立即体验</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Representation */}
            <div className="relative">
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl transform rotate-6 blur-lg opacity-50"></div>
               <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-2xl relative">
                  {/* Mock Chat UI */}
                  <div className="space-y-4">
                    <div className="flex gap-3">
                       <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">AI</div>
                       <div className="bg-gray-700 rounded-2xl rounded-tl-none p-3 text-sm text-gray-200">
                         请用 <span className="text-yellow-400 font-bold">梦想</span>、<span className="text-yellow-400 font-bold">坚持</span>、<span className="text-yellow-400 font-bold">闪亮</span> 造个句。
                       </div>
                    </div>
                    <div className="flex gap-3 flex-row-reverse">
                       <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-xs font-bold">我</div>
                       <div className="bg-blue-600 rounded-2xl rounded-tr-none p-3 text-sm text-white">
                         只要<span className="underline decoration-white/50">坚持</span>努力，我的<span className="underline decoration-white/50">梦想</span>就会变得闪亮！
                       </div>
                    </div>
                    
                    {/* AI Analysis Mock */}
                    <div className="mt-4 bg-gray-900/50 rounded-xl p-4 border border-gray-700 border-l-4 border-l-green-500">
                      <div className="flex items-center gap-2 text-green-400 font-bold mb-1">
                        <Sparkles className="w-4 h-4" />
                        <span>AI 点评 (95分)</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        “太棒了！这句话逻辑非常通顺，用词准确，充满正能量！特别是把‘坚持’和‘梦想’的关系说得很清楚。”
                      </p>
                    </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- Creator & Contact --- */}
      <section className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
              <span className="text-xs font-black text-blue-600">【娇姐话AI圈】出品</span>
              <span className="text-gray-400 text-xs">联系&关注</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-gray-800">加微信提建议</p>
                  <p className="text-xs text-gray-500">阿娇 · 广东 深圳</p>
                </div>
                <div className="text-green-500 font-bold text-xs">WeChat</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-center">
                <img
                  src="/qr-personal.jpg"
                  alt="个人微信二维码"
                  className="w-full max-w-[220px] rounded-lg shadow-sm"
                />
              </div>
              <p className="text-center text-gray-500 text-xs mt-3">扫码添加好友，聊需求/建议</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-gray-800">关注公众号</p>
                  <p className="text-xs text-gray-500">娇姐话AI圈</p>
                </div>
                <div className="text-indigo-500 font-bold text-xs">公众号</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-center">
                <img
                  src="/qr-official.jpg"
                  alt="公众号二维码"
                  className="w-full max-w-[220px] rounded-lg shadow-sm"
                />
              </div>
              <p className="text-center text-gray-500 text-xs mt-3">了解最新功能、案例与玩法</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer CTA --- */}
      <section className="text-center pb-20">
        <p className="text-gray-400 text-sm mb-4">无需下载 App · 打开网页即用 · 永久免费</p>
        <button
          onClick={onEnter}
          className="text-gray-900 font-bold hover:text-blue-600 underline decoration-2 underline-offset-4 transition-colors"
        >
          进入练习 &gt;
        </button>
      </section>

    </div>
  );
};
