import React, { useState, useRef } from 'react';
import '../../style/Home.scss';
import { showDynamic } from '../../app/ComponentSupport/functions';
import { useDispatch } from 'react-redux';
import DynamicIsland from './DynamicIsland';

const Home = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const phoneRef = useRef(null);
  const dispatch = useDispatch();
  const toggleFullscreen = () => {
    // if (!isFullscreen) {
    //   if (phoneRef.current.requestFullscreen) {
    //     phoneRef.current.requestFullscreen();
    //   }
    // } else {
    //   if (document.exitFullscreen) {
    //     document.exitFullscreen();
    //   }
    // }
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className="container">
      <DynamicIsland  isFullscreen={isFullscreen}/>
      
      <button className="expand-btn" onClick={toggleFullscreen}>
        {isFullscreen ? 'Thoát toàn màn hình' : 'Xem chế độ iPhone 17'}
      </button>

      <div className={`iphone-17 ${isFullscreen ? 'fullscreen' : ''}`} ref={phoneRef}>
        {/* Khung máy và các chi tiết vật lý */}
        <div className="speaker"></div>
        <div className="dynamic-island"></div>
        
        {/* Màn hình hiển thị */}
        <div className="screen-content">
          <header className="status-bar">
            <span className="time">9:41</span>
            <div className="status-icons">
              <i className="wifi">📶</i>
              <i className="battery">🔋</i>
            </div>
          </header>

          <main className="app-grid">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="app-icon">
                <div className={`icon icon-${i}`} onClick={() => {
                  showDynamic(dispatch,"Chào mừng bạn đến với Almo English Basic")
                }}></div>
                <span className="app-label">App {i + 1}</span>
              </div>
            ))}
          </main>

          <footer className="dock">
            <div className="dock-icon"></div>
            <div className="dock-icon"></div>
            <div className="dock-icon"></div>
            <div className="dock-icon"></div>
          </footer>
        </div>

        <div className="home-indicator"></div>
      </div>
    </div>
  );
};

export default Home;