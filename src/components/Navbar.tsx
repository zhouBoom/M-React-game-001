import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '首页', icon: '🏠' },
    { path: '/memory', label: '翻牌游戏', icon: '🎮' },
    { path: '/typing', label: '打字游戏', icon: '⌨️' }
  ];

  // 检查当前路由是否匹配
  const isActive = (path: string): boolean => {
    return location.pathname === path;
  };

  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-500 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <Link to="/" className="text-white text-2xl font-bold flex items-center gap-2">
              <span>🎮</span>
              <span>Game Hub</span>
            </Link>
          </motion.div>

          {/* 导航链接 - 桌面版 */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex items-center gap-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1
                  ${isActive(item.path)
                    ? 'bg-white text-purple-600 font-bold'
                    : 'text-white hover:bg-white/20'}
                `}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </motion.div>

          {/* 导航链接 - 移动版 */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex md:hidden items-center gap-2"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`p-2 rounded-full transition-all duration-300
                  ${isActive(item.path)
                    ? 'bg-white text-purple-600'
                    : 'text-white hover:bg-white/20'}
                `}
                title={item.label}
              >
                <span>{item.icon}</span>
              </Link>
            ))}
          </motion.div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;