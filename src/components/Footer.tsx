import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center text-center"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">🎮</span>
            <span className="text-white text-xl font-bold">Game Hub</span>
          </div>
          <p className="text-sm max-w-md">
            一个基于React和TypeScript构建的多游戏中心，包含翻牌记忆游戏和打字速度挑战游戏。
          </p>
          <p className="mt-4 text-sm opacity-75">
            © {currentYear} Game Hub. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;