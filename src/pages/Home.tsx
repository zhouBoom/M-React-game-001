import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GameCard from '../components/GameCard';

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // 游戏列表数据
  const games = [
    {
      id: 'memory',
      title: '翻牌记忆游戏',
      description: '挑战你的记忆力！翻开卡片，找到匹配的对子，尽可能用最少的步数完成游戏。',
      icon: '🎮',
      route: '/memory'
    },
    {
      id: 'typing',
      title: '打字速度挑战',
      description: '测试你的打字速度和准确度！在60秒内尽可能多地输入正确的文字。',
      icon: '⌨️',
      route: '/typing'
    }
  ];

  // 过滤游戏列表
  const filteredGames = games.filter(game =>
    game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    game.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12"
    >
      <div className="container mx-auto px-4">
        {/* 页面标题 */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500">
            🎮 Game Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            欢迎来到游戏中心！选择一个游戏开始挑战，提升你的技能并创造新纪录。
          </p>
        </motion.div>

        {/* 搜索框 */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-xl mx-auto mb-10"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="搜索游戏..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-5 py-3 pl-12 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 dark:text-white"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔍
            </div>
          </div>
        </motion.div>

        {/* 游戏列表网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            >
              <GameCard
                id={game.id}
                title={game.title}
                description={game.description}
                icon={game.icon}
                route={game.route}
              />
            </motion.div>
          ))}
        </div>

        {/* 无搜索结果提示 */}
        {filteredGames.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mt-12 py-12 bg-white dark:bg-gray-800 rounded-lg shadow"
          >
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              没有找到匹配的游戏 😔
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="mt-4 text-purple-600 dark:text-purple-400 hover:underline"
            >
              清除搜索
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Home;