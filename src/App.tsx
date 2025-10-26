import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { MemoryGame, TypingGame } from './games';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans antialiased">
        {/* 全局导航栏 */}
        <Navbar />
        
        {/* 主要内容区域 */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/memory" element={<MemoryGame />} />
              <Route path="/typing" element={<TypingGame />} />
            </Routes>
          </AnimatePresence>
        </main>
        
        {/* 全局底部 */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
