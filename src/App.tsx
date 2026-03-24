/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const insults = [
  "你的人生已經夠空虛了，還要靠點擊這個紅點來殺時間嗎？",
  "（第 5 次）很好，你剛剛浪費了生命中珍貴的 10 秒。開心嗎？",
  "（第 10 次）還在點？你的時間真的這麼不值錢？",
  "（第 15 次）看看你，像隻被訓練好的猴子，為了個紅點轉來轉去。",
  "（第 20 次）你的競爭對手正在努力提升自己，而你正在這裡點紅點。可悲。",
  "（第 25 次）這就是你對生命的態度？一個圓圈就能把你困住？",
  "（第 30 次）你的父母知道你現在在幹這種毫無意義的事嗎？",
  "（第 35 次）我開始懷疑你的智商了，你真的停不下來嗎？",
  "（第 40 次）點了四十次。你的人生就像這個紅點，不斷重複，毫無長進。",
  "（第 45 次）你是不是現實生活中沒人理，只能在這裡尋求紅點消失的成就感？",
  "（第 50 次）半百了！恭喜你，在浪費生命的道路上達成了一個里程碑。",
  "（第 55 次）夠了吧。連我都替你感到尷尬了。",
  "（第 60 次）你的人生正在倒數，而你把點數花在這個紅點上。笑死。",
  "（第 65 次）你真的沒有更有意義的事情可以做了嗎？去讀本書吧，真的。",
  "（第 70 次）再點下去，你也不會變聰明，只會更空虛。",
  "（第 75 次）我都罵累了，你竟然還在點。你真的是無可救藥。",
  "（第 80 次）看看窗外，世界很美好，而你被我這個 AI 嘲諷還不肯走。",
  "（第 85 次）你的人生最後悔的事，應該包括今天花時間玩這個遊戲。",
  "（第 90 次）你是點擊狂魔嗎？還是你的大腦已經停止運作了？",
  "（第 95 次）最後警告：再點一次，你的人生也不會重來。你的時間已經死在這個紅點上了。"
];

const DOT_SIZE = 60;
const MARGIN = 20;

export default function App() {
  const [count, setCount] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [dotPosition, setDotPosition] = useState({ x: 0, y: 0 });
  const [isInitialized, setIsInitialized] = useState(false);

  const moveDot = useCallback(() => {
    const maxX = window.innerWidth - DOT_SIZE - MARGIN;
    const maxY = window.innerHeight - DOT_SIZE - MARGIN;
    
    const newX = Math.max(MARGIN, Math.random() * maxX);
    const newY = Math.max(MARGIN, Math.random() * maxY);
    
    setDotPosition({ x: newX, y: newY });
  }, []);

  // Initialize dot position to center
  useEffect(() => {
    setDotPosition({
      x: window.innerWidth / 2 - DOT_SIZE / 2,
      y: window.innerHeight / 2 - DOT_SIZE / 2
    });
    setIsInitialized(true);
  }, []);

  const handleClick = () => {
    const newCount = count + 1;
    setCount(newCount);
    
    // Update quote every 5 clicks
    if (newCount > 0 && newCount % 5 === 0) {
      const nextIndex = Math.floor(newCount / 5);
      if (nextIndex < insults.length) {
        setQuoteIndex(nextIndex);
      }
    }
    
    moveDot();
  };

  return (
    <div className="relative w-full h-screen bg-[#1a1a1a] overflow-hidden flex flex-col items-center font-sans select-none">
      {/* Counter */}
      <h1 className="mt-10 text-6xl font-bold text-[#888] opacity-50">
        {count}
      </h1>

      {/* Quote Area */}
      <div className="flex-1 flex items-center justify-center w-full px-10 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={quoteIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="text-2xl text-[#eee] max-w-[80%] leading-relaxed"
          >
            {insults[quoteIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Red Dot */}
      {isInitialized && (
        <div
          onClick={handleClick}
          className="absolute rounded-full bg-[#ff4136] cursor-pointer shadow-lg transition-all duration-75 active:scale-90"
          style={{
            width: `${DOT_SIZE}px`,
            height: `${DOT_SIZE}px`,
            left: `${dotPosition.x}px`,
            top: `${dotPosition.y}px`,
          }}
        />
      )}

      {/* Footer hint */}
      <div className="absolute bottom-4 text-[#444] text-xs">
        點擊那個紅點... 如果你真的沒事幹的話。
      </div>
    </div>
  );
}
