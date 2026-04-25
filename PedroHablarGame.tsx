import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic2, 
  Smile, 
  RotateCcw, 
  Sparkles, 
  Trophy,
  MessageSquare,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Question {
  id: number;
  subject: string;
  translation: string;
  correct: string;
}

const QUESTIONS: Question[] = [
  { id: 1, subject: "Yo", translation: "Ես խոսում եմ", correct: "hablo" },
  { id: 2, subject: "Tú", translation: "Դու խոսում ես", correct: "hablas" },
  { id: 3, subject: "Él", translation: "Նա խոսում է", correct: "habla" },
  { id: 4, subject: "Nosotros", translation: "Մենք խոսում ենք", correct: "hablamos" },
  { id: 5, subject: "Vosotros", translation: "Դուք խոսում եք (Իսպանիա)", correct: "habláis" },
  { id: 6, subject: "Ellos", translation: "Նրանք խոսում են", correct: "hablan" },
  { id: 7, subject: "Yo (Pasado)", translation: "Ես խոսեցի", correct: "hablé" },
  { id: 8, subject: "Tú (Pasado)", translation: "Դու խոսեցիր", correct: "hablaste" },
  { id: 9, subject: "Él (Pasado)", translation: "Նա խոսեց", correct: "habló" },
  { id: 10, subject: "Nosotros (Pasado)", translation: "Մենք խոսեցինք", correct: "hablamos" },
  { id: 11, subject: "Ellos (Pasado)", translation: "Նրանք խոսեցին", correct: "hablaron" },
  { id: 12, subject: "Ustedes", translation: "Դուք խոսում եք", correct: "hablan" },
  { id: 13, subject: "Ella", translation: "Նա (իգ.) խոսում է", correct: "habla" },
  { id: 14, subject: "Yo (Futuro)", translation: "Ես կխոսեմ", correct: "hablaré" },
  { id: 15, subject: "Tú (Futuro)", translation: "Դու կխոսես", correct: "hablarás" }
];

const PedroCharacter = ({ state }: { state: 'idle' | 'happy' | 'thinking' | 'talking' }) => {
  return (
    <div className="relative w-48 h-80 flex flex-col items-center">
      {/* Sombrero */}
      <motion.div 
        animate={state === 'happy' ? { y: [-10, -30, -10], rotate: [0, 5, -5, 0] } : {}}
        className="text-6xl z-30 mb-[-1.5rem]"
      >
        👒
      </motion.div>

      {/* Head */}
      <div className="w-16 h-16 bg-[#ffd8a8] rounded-full border-4 border-slate-900 relative z-20">
        <div className="absolute top-4 left-3 w-2 h-2 bg-slate-900 rounded-full" />
        <div className="absolute top-4 right-3 w-2 h-2 bg-slate-900 rounded-full" />
        
        {/* Mouth */}
        <motion.div 
          animate={
            state === 'talking' ? { height: [4, 12, 4], borderRadius: ['50% 50% 0 0', '50%'] } : 
            state === 'happy' ? { height: 14, width: 20, borderRadius: '0 0 100px 100px' } : 
            { height: 2, width: 12 }
          }
          className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#5c1d1d] border border-slate-900 overflow-hidden"
        />
      </div>

      {/* Body */}
      <div className="w-12 h-24 bg-indigo-600 rounded-b-xl border-4 border-slate-900 relative mt-[-1px] z-10 overflow-hidden">
         {/* Poncho Pattern */}
         <div className="absolute top-2 w-full h-2 bg-yellow-400 opacity-50" />
         <div className="absolute top-6 w-full h-2 bg-red-500 opacity-50" />
         <div className="absolute top-10 w-full h-2 bg-emerald-500 opacity-50 rotate-6" />
      </div>

      {/* Arms */}
      <motion.div 
        animate={state === 'happy' ? { rotate: [0, 10, -10, 0] } : {}}
        className="absolute top-20 -left-6 w-8 h-4 bg-indigo-600 rounded-full border-4 border-slate-900 origin-right"
      />
      <motion.div 
        animate={state === 'happy' ? { rotate: [0, -10, 10, 0] } : {}}
        className="absolute top-20 -right-6 w-8 h-4 bg-indigo-600 rounded-full border-4 border-slate-900 origin-left"
      />

      {/* Legs */}
      <div className="flex gap-4 mt-[-4px]">
        <motion.div 
           animate={state === 'happy' ? { y: [0, -10, 0] } : {}}
           className="w-4 h-16 bg-slate-700 rounded-b-lg border-4 border-slate-900" 
        />
        <motion.div 
           animate={state === 'happy' ? { y: [0, -10, 0] } : {}}
           transition={{ delay: 0.1 }}
           className="w-4 h-16 bg-slate-700 rounded-b-lg border-4 border-slate-900" 
        />
      </div>

      {/* Mustache */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 text-xl font-black text-slate-800 z-30">
        〰️
      </div>
    </div>
  );
};

export default function PedroHablarGame() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'feedback' | 'finished'>('playing');
  const [characterState, setCharacterState] = useState<'idle' | 'happy' | 'thinking' | 'talking'>('idle');
  const [options, setOptions] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  const currentQ = QUESTIONS[currentIdx];

  useEffect(() => {
    if (gameState === 'playing') {
      const correct = currentQ.correct;
      const others = QUESTIONS
        .map(q => q.correct)
        .filter(c => c !== correct);
      
      const shuffledOthers = Array.from(new Set(others)).sort(() => Math.random() - 0.5);
      const selectedOptions = [correct, shuffledOthers[0], shuffledOthers[1]].sort(() => Math.random() - 0.5);
      
      setOptions(selectedOptions);
      setSelectedOpt(null);
      setCharacterState('talking');
      setTimeout(() => setCharacterState('idle'), 1500);
    }
  }, [currentIdx, gameState]);

  const handleSelect = (opt: string) => {
    if (gameState !== 'playing') return;

    setSelectedOpt(opt);
    setGameState('feedback');

    if (opt === currentQ.correct) {
      setScore(s => s + 1);
      setCharacterState('happy');
      if (currentIdx === QUESTIONS.length - 1) {
        confetti({ particleCount: 150, spread: 70 });
      }
    } else {
      setCharacterState('thinking');
    }
  };

  const next = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(i => i + 1);
      setGameState('playing');
    } else {
      setGameState('finished');
    }
  };

  const restart = () => {
    setCurrentIdx(0);
    setScore(0);
    setGameState('playing');
    setCharacterState('idle');
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col items-center overflow-x-hidden">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
         <div className="absolute top-0 left-0 w-[40vw] h-[40vw] bg-indigo-200 rounded-full blur-[100px]" />
         <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-yellow-200 rounded-full blur-[120px]" />
      </div>

      <header className="w-full max-w-5xl p-6 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
            <Mic2 size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black italic tracking-tighter uppercase leading-none">Parlanchín</h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Verbo: Hablar</p>
          </div>
        </div>
        <div className="px-6 py-2 bg-white rounded-full font-black border border-slate-200 shadow-sm flex items-center gap-2">
           <Trophy size={18} className="text-yellow-500" />
           {score}
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl flex flex-col items-center justify-center p-6 space-y-12 relative z-10">
        
        <AnimatePresence mode="wait">
          {gameState === 'finished' ? (
            <motion.div 
               key="finished"
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="text-center space-y-8"
            >
               <div className="w-32 h-32 bg-yellow-400 rounded-full mx-auto flex items-center justify-center shadow-2xl text-white">
                  <PartyPopper size={64} />
               </div>
               <h2 className="text-6xl font-black italic tracking-tighter uppercase">¡EXCELENTE!</h2>
               <p className="text-2xl font-bold text-slate-500 uppercase tracking-widest">Score: {score} / 15</p>
               <button onClick={restart} className="px-12 py-5 bg-indigo-600 text-white rounded-full font-black uppercase text-xl shadow-xl hover:bg-indigo-700 transition-colors">
                  Կրկին
               </button>
            </motion.div>
          ) : (
            <div className="w-full flex flex-col items-center space-y-12">
               
               <div className="relative group cursor-pointer hover:scale-105 transition-transform duration-500">
                 <PedroCharacter state={characterState} />
                 
                 {/* Speech Bubble */}
                 <motion.div 
                   initial={{ scale: 0, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   className="absolute -top-12 -right-40 bg-white border-4 border-slate-900 p-6 rounded-[2rem] shadow-2xl z-40 max-w-[200px]"
                 >
                    <div className="relative">
                      <p className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                         <MessageSquare size={16} className="text-indigo-600" />
                         {currentQ.translation}
                      </p>
                      <div className="absolute -left-10 bottom-0 w-8 h-8 bg-white border-4 border-slate-900 rotate-45 border-t-0 border-r-0" />
                    </div>
                 </motion.div>
               </div>

               <div className="w-full bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border-b-[12px] border-slate-100 space-y-10">
                  <h3 className="text-center text-4xl md:text-6xl font-black italic tracking-tighter uppercase">
                     {currentQ.subject} <span className="text-indigo-600">_______</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     {options.map(opt => (
                       <button
                         key={opt}
                         onClick={() => handleSelect(opt)}
                         disabled={gameState !== 'playing'}
                         className={`py-8 rounded-[2rem] border-4 font-black italic text-2xl uppercase transition-all shadow-lg
                           ${gameState === 'feedback' 
                             ? opt === currentQ.correct 
                               ? 'bg-emerald-500 border-emerald-600 text-white scale-105' 
                               : selectedOpt === opt ? 'bg-rose-500 border-rose-600 text-white' : 'bg-slate-50 border-slate-100 opacity-20'
                             : 'bg-white border-slate-100 hover:border-indigo-600 hover:text-indigo-600'
                           }
                         `}
                       >
                         {opt}
                       </button>
                     ))}
                  </div>

                  <AnimatePresence>
                     {gameState === 'feedback' && (
                       <motion.div 
                         initial={{ y: 20, opacity: 0 }}
                         animate={{ y: 0, opacity: 1 }}
                         className="flex flex-col items-center gap-6 pt-4"
                       >
                         <button 
                           onClick={next}
                           className="px-10 py-4 bg-slate-900 text-white rounded-full font-black uppercase text-sm tracking-widest flex items-center gap-2 hover:bg-indigo-600 transition-colors"
                         >
                           Հաջորդը <Sparkles size={16} />
                         </button>
                       </motion.div>
                     )}
                  </AnimatePresence>
               </div>

            </div>
          )}
        </AnimatePresence>

        {gameState !== 'finished' && (
           <div className="flex gap-2">
             {QUESTIONS.map((_, i) => (
               <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === currentIdx ? 'w-8 bg-indigo-600' : i < currentIdx ? 'bg-emerald-400' : 'bg-slate-200'}`} />
             ))}
           </div>
        )}

      </main>

      <footer className="p-8 text-center opacity-20 select-none">
         <p className="text-[10px] font-black uppercase tracking-[1.2em]">Pedro el Parlanchín Habla Challenge</p>
      </footer>

    </div>
  );
}
