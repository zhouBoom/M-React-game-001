import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface GameCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
  route: string;
}

const GameCard: React.FC<GameCardProps> = ({
  id,
  title,
  description,
  icon,
  route
}) => {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{
        scale: 1.03,
        boxShadow: '0 10px 25px -5px rgba(124, 58, 237, 0.1), 0 8px 10px -6px rgba(124, 58, 237, 0.1)'
      }}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      {/* 游戏图标区域 */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 py-8 flex items-center justify-center">
        <span className="text-5xl">{icon}</span>
      </div>
      
      {/* 游戏信息区域 */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">{description}</p>
        
        {/* 开始游戏按钮 */}
        <Link
          to={route}
          className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 inline-flex items-center justify-center gap-2"
        >
          <span>🎮</span>
          <span>开始游戏</span>
        </Link>
      </div>
    </motion.div>
  );
};

export default GameCard;