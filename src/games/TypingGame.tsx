import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TYPING_GAME_CONFIG } from './types';
import { 
  getRandomSentence, 
  calculateAccuracy, 
  calculateWPM, 
  countCorrectChars,
  formatTime 
} from './typingUtils';
import { getTypingHighScore, updateTypingHighScore } from '../utils/localStorage';

const TypingGame: React.FC = () => {
  const [targetSentence, setTargetSentence] = useState('');
  const [userInput, setUserInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(TYPING_GAME_CONFIG.GAME_DURATION);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [stats, setStats] = useState({
    correctChars: 0,
    totalChars: 0,
    wpm: 0,
    accuracy: 0
  });
  const [highScore, setHighScore] = useState(0);
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // 初始化游戏
  const initializeGame = useCallback(() => {
    setTargetSentence(getRandomSentence());
    setUserInput('');
    setTimeLeft(TYPING_GAME_CONFIG.GAME_DURATION);
    setIsPlaying(false);
    setShowResults(false);
    setStats({
      correctChars: 0,
      totalChars: 0,
      wpm: 0,
      accuracy: 0
    });
    setIsNewHighScore(false);
  }, []);

  // 加载最高分
  useEffect(() => {
    setHighScore(getTypingHighScore());
  }, []);

  // 初始化游戏
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  // 游戏倒计时
  useEffect(() => {
    let timer: number;
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      // 游戏结束，计算最终结果
      const finalWPM = calculateWPM(stats.correctChars, TYPING_GAME_CONFIG.GAME_DURATION);
      const finalAccuracy = calculateAccuracy(stats.correctChars, stats.totalChars);
      
      setStats(prev => ({
        ...prev,
        wpm: finalWPM,
        accuracy: finalAccuracy
      }));
      
      const isNewRecord = updateTypingHighScore(finalWPM);
      setIsNewHighScore(isNewRecord);
      if (isNewRecord) {
        setHighScore(finalWPM);
      }
      
      setIsPlaying(false);
      setShowResults(true);
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, stats.correctChars, stats.totalChars]);

  // 实时更新统计信息
  useEffect(() => {
    if (isPlaying) {
      const correctCount = countCorrectChars(userInput, targetSentence);
      const elapsedSeconds = TYPING_GAME_CONFIG.GAME_DURATION - timeLeft;
      const currentWPM = calculateWPM(correctCount, elapsedSeconds);
      const currentAccuracy = calculateAccuracy(correctCount, userInput.length);
      
      setStats({
        correctChars: correctCount,
        totalChars: userInput.length,
        wpm: currentWPM,
        accuracy: currentAccuracy
      });
    }
  }, [userInput, targetSentence, isPlaying, timeLeft]);

  // 处理输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setUserInput(value);
    
    // 自动开始游戏
    if (!isPlaying && value.length > 0) {
      setIsPlaying(true);
    }
    
    // 自动换行到下一句
    if (value === targetSentence) {
      setTargetSentence(getRandomSentence());
      setUserInput('');
    }
  };

  // 开始游戏
  const handleStartGame = () => {
    setIsPlaying(true);
    inputRef.current?.focus();
  };

  // 比较输入和目标文本，高亮显示
  const renderHighlightedText = () => {
    return targetSentence.split('').map((char, index) => {
      const userChar = userInput[index];
      let className = 'px-0.5';
      
      if (userChar === undefined) {
        className += ' text-gray-400';
      } else if (userChar === char) {
        className += ' bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300';
      } else {
        className += ' bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300';
      }
      
      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 py-8 px-4">
      <div className="container mx-auto max-w-3xl">
        {/* 页面标题 */}
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">打字速度挑战</h1>
          <p className="text-gray-300">在60秒内尽可能准确地输入显示的句子</p>
        </header>

        {/* 游戏信息区域 */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-8 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-gray-300 text-sm">时间</p>
            <p className="text-white text-2xl font-bold">{formatTime(timeLeft)}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-300 text-sm">速度 (WPM)</p>
            <p className="text-white text-2xl font-bold">{stats.wpm}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-300 text-sm">准确率</p>
            <p className="text-white text-2xl font-bold">{stats.accuracy}%</p>
          </div>
        </div>

        {/* 倒计时进度条 */}
        <div className="mb-8">
          <div className="w-full bg-gray-700 rounded-full h-2.5 mb-2">
            <motion.div
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-2.5 rounded-full"
              initial={{ width: '100%' }}
              animate={{ width: `${(timeLeft / TYPING_GAME_CONFIG.GAME_DURATION) * 100}%` }}
              transition={{ duration: 1, ease: 'linear' }}
            />
          </div>
        </div>

        {/* 游戏区域 */}
        <div className="bg-white rounded-xl p-6 shadow-xl mb-8">
          {/* 目标句子 */}
          <div 
            className="text-xl md:text-2xl font-medium mb-6 p-4 bg-gray-50 dark:bg-gray-100 rounded-lg min-h-[120px] leading-relaxed"
            style={{ fontFamily: 'monospace' }}
          >
            {renderHighlightedText()}
          </div>

          {/* 输入区域 */}
          <textarea
            ref={inputRef}
            value={userInput}
            onChange={handleInputChange}
            placeholder="开始输入以启动游戏..."
            disabled={showResults}
            className={`w-full p-4 border-2 rounded-lg text-lg font-medium transition-all
              ${showResults
                ? 'border-gray-300 bg-gray-100 cursor-not-allowed'
                : 'border-purple-300 focus:border-purple-500 focus:ring-0'
              }
            `}
            style={{ fontFamily: 'monospace', resize: 'none', minHeight: '100px' }}
            onFocus={(e) => e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length)}
          />

          {/* 开始按钮 */}
          {!isPlaying && !showResults && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartGame}
              className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium text-lg transition-all"
            >
              开始游戏
            </motion.button>
          )}
        </div>

        {/* 最高分区域 */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center">
          <p className="text-gray-300 text-sm">最高速度 (WPM)</p>
          <p className="text-white text-2xl font-bold">{highScore}</p>
        </div>

        {/* 游戏结束结果对话框 */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white rounded-xl p-8 max-w-md w-full mx-4"
              >
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">🏆 游戏结束！</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">最终速度:</span>
                      <span className="font-bold text-purple-600 text-xl">{stats.wpm} WPM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">准确率:</span>
                      <span className="font-bold text-gray-900">{stats.accuracy}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">正确字符:</span>
                      <span className="font-bold text-gray-900">{stats.correctChars}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">总字符:</span>
                      <span className="font-bold text-gray-900">{stats.totalChars}</span>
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
                  
                  <div className="space-y-3">
                    <button
                      onClick={initializeGame}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-all"
                    >
                      再玩一次
                    </button>
                    <Link
                      to="/"
                      className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-medium text-center transition-all"
                    >
                      返回首页
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TypingGame;