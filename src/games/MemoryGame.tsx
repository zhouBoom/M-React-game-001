import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Card } from './types';
import { MEMORY_GAME_CONFIG } from './types';
import { generateCards, shuffleCards, checkMatch, checkGameComplete } from './memoryUtils';
import { getMemoryHighScore, updateMemoryHighScore } from '../utils/localStorage';

const MemoryGame: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [steps, setSteps] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPreviewing, setIsPreviewing] = useState(true);
  const [locked, setLocked] = useState(false);
  const [selected, setSelected] = useState<Card[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [previewCountdown, setPreviewCountdown] = useState(MEMORY_GAME_CONFIG.PREVIEW_DURATION / 1000);
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);
  const [gameTime, setGameTime] = useState<number>(0);

  // 初始化游戏
  const initializeGame = useCallback(() => {
    const newCards = shuffleCards(generateCards());
    setCards(newCards.map(card => ({ ...card, flipped: true })));
    setSteps(0);
    setScore(0);
    setSelected([]);
    setIsPreviewing(true);
    setLocked(true);
    setShowDialog(false);
    setPreviewCountdown(MEMORY_GAME_CONFIG.PREVIEW_DURATION / 1000);
    setIsNewHighScore(false);
    setStartTime(Date.now());
    setGameTime(0);
  }, []);

  // 加载最高分
  useEffect(() => {
    setHighScore(getMemoryHighScore());
  }, []);

  // 初始化游戏
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  // 游戏计时
  useEffect(() => {
    if (!isPreviewing && !showDialog) {
      const timer = setInterval(() => {
        setGameTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isPreviewing, showDialog, startTime]);

  // 预览倒计时
  useEffect(() => {
    if (isPreviewing && previewCountdown > 0) {
      const timer = setTimeout(() => {
        setPreviewCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isPreviewing, previewCountdown]);

  // 预览结束后翻回卡片
  useEffect(() => {
    if (isPreviewing && previewCountdown === 0) {
      const timer = setTimeout(() => {
        setCards(cards.map(card => ({ ...card, flipped: false })));
        setIsPreviewing(false);
        setLocked(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isPreviewing, previewCountdown, cards]);

  // 检查游戏是否完成
  useEffect(() => {
    const allMatched = checkGameComplete(cards);
    if (allMatched && cards.length > 0 && !isPreviewing) {
      const isNewRecord = updateMemoryHighScore(score);
      setIsNewHighScore(isNewRecord);
      setHighScore(getMemoryHighScore());
      setShowDialog(true);
    }
  }, [cards, score, isPreviewing]);

  // 处理卡片点击
  const handleCardClick = useCallback((clickedCard: Card) => {
    // 防止在锁定状态、卡片已翻转或已匹配时点击
    if (locked || clickedCard.flipped || clickedCard.matched) return;

    // 翻开卡片
    const newCards = cards.map(card =>
      card.id === clickedCard.id ? { ...card, flipped: true } : card
    );
    setCards(newCards);

    // 更新选中的卡片
    const newSelected = [...selected, clickedCard];
    setSelected(newSelected);

    // 如果选中了两张卡片，进行匹配检查
    if (newSelected.length === 2) {
      setLocked(true);
      setSteps(prev => prev + 1);

      const [first, second] = newSelected;
      if (checkMatch(first, second)) {
        // 匹配成功
        setTimeout(() => {
          setCards(prevCards => prevCards.map(card =>
            card.id === first.id || card.id === second.id
              ? { ...card, matched: true }
              : card
          ));
          setScore(prev => prev + MEMORY_GAME_CONFIG.MATCH_SCORE);
          setSelected([]);
          setLocked(false);
        }, 300);
      } else {
        // 匹配失败，延迟后翻回
        setTimeout(() => {
          setCards(prevCards => prevCards.map(card =>
            card.id === first.id || card.id === second.id
              ? { ...card, flipped: false }
              : card
          ));
          setSelected([]);
          setLocked(false);
        }, MEMORY_GAME_CONFIG.MISMATCH_DELAY);
      }
    }
  }, [cards, selected, locked]);

  // 格式化游戏时间
  const formatGameTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* 顶部区域 */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">翻牌记忆游戏</h1>
          <button
            onClick={initializeGame}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg transition-all transform hover:scale-105 font-medium"
          >
            重新开始
          </button>
        </header>

        {/* 游戏信息区域 */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-8 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-gray-300 text-sm">步数</p>
            <p className="text-white text-2xl font-bold">{steps}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-300 text-sm">得分</p>
            <p className="text-white text-2xl font-bold">{score}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-300 text-sm">时间</p>
            <p className="text-white text-2xl font-bold">{formatGameTime(gameTime)}</p>
          </div>
        </div>

        {/* 中部卡片区域 */}
        <main className="relative mb-8">
          {/* 预览提示 */}
          <AnimatePresence>
            {isPreviewing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
              >
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-center bg-purple-800/90 backdrop-blur-md p-8 rounded-xl"
                >
                  <h2 className="text-white text-2xl font-bold mb-4">记住这些卡片...</h2>
                  <p className="text-white text-6xl font-bold">{previewCountdown}</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 卡片网格 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {cards.map(card => (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                whileHover={!card.matched && !locked ? { scale: 1.05 } : {}}
                className={`
                  aspect-square rounded-xl shadow-lg cursor-pointer transition-all duration-300
                  flex items-center justify-center
                  ${card.matched || locked ? 'cursor-default' : 'cursor-pointer'}
                `}
                style={{
                  backgroundColor: card.flipped || card.matched ? 'white' : 'linear-gradient(135deg, #c084fc, #ec4899)',
                  opacity: card.matched ? 0.8 : 1,
                  transform: card.flipped || card.matched ? 'rotateY(0deg)' : 'rotateY(180deg)',
                }}
                onClick={() => handleCardClick(card)}
                onDragStart={(e) => e.preventDefault()} // 防止拖动导致的问题
              >
                {card.flipped || card.matched && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-4xl"
                  >
                    {card.value}
                  </motion.span>
                )}
              </motion.div>
            ))}
          </div>
        </main>

        {/* 底部最高分区域 */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center">
          <p className="text-gray-300 text-sm">最高分</p>
          <p className="text-white text-2xl font-bold">{highScore}</p>
        </div>

        {/* 游戏完成对话框 */}
        <AnimatePresence>
          {showDialog && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
              onClick={() => setShowDialog(false)}
            >
              <motion.div
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white rounded-xl p-8 max-w-md w-full mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">🎉 游戏完成！</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">总步数:</span>
                      <span className="font-bold text-gray-900">{steps}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">耗时:</span>
                      <span className="font-bold text-gray-900">{formatGameTime(gameTime)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">最终得分:</span>
                      <span className="font-bold text-purple-600">{score}</span>
                    </div>
                    {isNewHighScore && (
                      <motion.div
                        initial={{ scale: 1 }}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.5, repeat: 2 }}
                        className="bg-green-100 text-green-700 py-2 rounded-lg mt-4"
                      >
                        🎉 新纪录！
                      </motion.div>
                    )}
                  </div>
                  
                  <button
                    onClick={initializeGame}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg w-full font-medium transition-all"
                  >
                    再玩一次
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MemoryGame;