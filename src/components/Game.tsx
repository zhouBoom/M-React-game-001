import React, { useState, useEffect, useCallback } from 'react';
import type { Card } from '../types';
import { MATCH_SCORE, MISMATCH_DELAY, PREVIEW_DURATION } from '../types';
import { generateCards, shuffleCards, getHighScore, updateHighScore } from '../utils';

// 简单的Button组件
const Button: React.FC<{
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}> = ({ onClick, children, className = '' }) => (
  <button
    onClick={onClick}
    className={`
      bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg
      transition-all transform hover:scale-105 ${className}
    `}
    style={{
      backgroundColor: '#ec4899',
      color: 'white',
      padding: '8px 24px',
      borderRadius: '8px',
      border: 'none',
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    }}
  >
    {children}
  </button>
);

// 简单的Dialog组件
const Dialog: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}> = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  
  return (
    <div onClick={() => onOpenChange(false)} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '24px',
        width: '90%',
        maxWidth: '400px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)'
      }}>
        {children}
      </div>
    </div>
  );
};

const Game: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [steps, setSteps] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPreviewing, setIsPreviewing] = useState(true);
  const [locked, setLocked] = useState(false);
  const [selected, setSelected] = useState<Card[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [previewCountdown, setPreviewCountdown] = useState(PREVIEW_DURATION / 1000);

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
    setPreviewCountdown(PREVIEW_DURATION / 1000);
  }, []);

  // 加载最高分
  useEffect(() => {
    setHighScore(getHighScore());
  }, []);

  // 初始化游戏
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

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
    const allMatched = cards.every(card => card.matched);
    if (allMatched && cards.length > 0 && !isPreviewing) {
      updateHighScore(score);
      setHighScore(getHighScore());
      setShowDialog(true);
    }
  }, [cards, score, isPreviewing]);

  // 处理卡片点击
  const handleCardClick = useCallback((clickedCard: Card) => {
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
      if (first.value === second.value) {
        // 匹配成功
        setTimeout(() => {
          setCards(cards.map(card =>
            card.id === first.id || card.id === second.id
              ? { ...card, matched: true }
              : card
          ));
          setScore(prev => prev + MATCH_SCORE);
          setSelected([]);
          setLocked(false);
        }, 300);
      } else {
        // 匹配失败，延迟后翻回
        setTimeout(() => {
          setCards(cards.map(card =>
            card.id === first.id || card.id === second.id
              ? { ...card, flipped: false }
              : card
          ));
          setSelected([]);
          setLocked(false);
        }, MISMATCH_DELAY);
      }
    }
  }, [cards, selected, locked]);

  // 重新开始游戏
  const handleRestart = useCallback(() => {
    initializeGame();
  }, [initializeGame]);

  return (
    <div style={{
      minHeight: '100vh',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {/* 顶部区域 */}
      <header style={{
        width: '100%',
        maxWidth: '600px',
        marginBottom: '32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <h1 style={{
          fontSize: '36px',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '16px'
        }}>Match Game</h1>
        <Button onClick={handleRestart}>
          重新开始
        </Button>
      </header>

      {/* 中部卡片区域 */}
      <main style={{
        width: '100%',
        maxWidth: '600px',
        position: 'relative'
      }}>
        {/* 预览提示 */}
        {isPreviewing && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50
          }}>
            <div style={{
              textAlign: 'center' as const,
              color: 'white',
              padding: '32px',
              borderRadius: '8px'
            }}>
              <h2 style={{
                fontSize: '24px',
                fontWeight: 'bold',
                marginBottom: '16px'
              }}>记住这些卡片...</h2>
              <p style={{ fontSize: '48px' }}>{previewCountdown}</p>
            </div>
          </div>
        )}

        <div className="grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          position: 'relative'
        }}>
          {cards.map(card => (
            <div
              key={card.id}
              style={{
                aspectRatio: '1',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.4s ease-in-out',
                transform: card.flipped || card.matched 
                  ? 'rotateY(0deg) scale(1)' 
                  : 'rotateY(180deg) scale(0.95)',
                opacity: card.matched ? 0.8 : 1,
                cursor: card.matched || locked ? 'default' : 'pointer',
                backgroundColor: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
              onClick={() => handleCardClick(card)}
            >
              <div style={{
                fontSize: '32px',
                opacity: card.flipped || card.matched ? 1 : 0,
                backfaceVisibility: 'hidden'
              }}>
                {card.value}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 底部信息区域 */}
      <footer style={{
        width: '100%',
        maxWidth: '600px',
        marginTop: '32px',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '8px',
        padding: '16px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          color: 'white'
        }}>
          <div>
            <p style={{
              fontSize: '18px',
              fontWeight: '500'
            }}>步数: {steps}</p>
          </div>
          <div>
            <p style={{
              fontSize: '18px',
              fontWeight: '500'
            }}>得分: {score}</p>
          </div>
          <div>
            <p style={{
              fontSize: '18px',
              fontWeight: '500'
            }}>最高分: {highScore}</p>
          </div>
        </div>
      </footer>

      {/* 游戏完成对话框 */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <div>
          <div style={{
            textAlign: 'center' as const,
            marginBottom: '16px'
          }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#1f2937'
            }}>
              🎉 游戏完成！
            </h2>
          </div>
          <div style={{
            textAlign: 'center' as const,
            padding: '16px 0',
            color: '#4b5563'
          }}>
            <p style={{ marginBottom: '8px' }}>总步数: <strong>{steps}</strong></p>
            <p style={{ marginBottom: '8px' }}>最终得分: <strong>{score}</strong></p>
            {score === highScore && score !== 0 && (
              <p style={{
                color: '#10b981',
                fontWeight: 'bold',
                marginTop: '8px'
              }}>🎉 新纪录！</p>
            )}
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '16px'
          }}>
            <Button onClick={handleRestart}>
              再玩一次
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Game;