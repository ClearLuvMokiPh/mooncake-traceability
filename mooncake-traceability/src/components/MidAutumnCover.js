import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MidAutumnCover = () => {
  const [showAnimation, setShowAnimation] = useState(false);
  
  useEffect(() => {
    // 组件加载后触发动画
    setShowAnimation(true);
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-amber-50 to-orange-100">
      {/* 视频背景 - 只在移动设备显示 */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 md:hidden"
      >
        <source src={`${process.env.PUBLIC_URL}/images/welcome.mp4`} type="video/mp4" />
        您的浏览器不支持视频标签。
      </video>
      
      {/* 半透明遮罩 - 只在移动设备显示 */}
      <div className="absolute inset-0 bg-black/30 z-1 md:hidden"></div>
      
      {/* 装饰元素 - 只在大屏幕显示 */}
      <div className="hidden md:block absolute top-10 right-10 w-24 h-24 bg-yellow-200 rounded-full opacity-30 z-0"></div>
      <div className="hidden md:block absolute bottom-20 left-16 w-16 h-16 bg-orange-200 rounded-full opacity-40 z-0"></div>
      <div className="hidden md:block absolute top-1/3 right-1/4 w-12 h-12 bg-amber-200 rounded-full opacity-50 z-0"></div>
      
      {/* 月亮装饰 - 只在大屏幕显示 */}
      <div className="hidden md:block absolute top-16 right-16 w-32 h-32 bg-yellow-100 rounded-full opacity-60 z-0 shadow-lg">
        <div className="absolute top-4 right-4 w-24 h-24 bg-amber-50 rounded-full opacity-80"></div>
      </div>
      
      {/* 云朵装饰 - 只在大屏幕显示 */}
      <div className="hidden md:block absolute bottom-24 right-24 w-48 h-16 bg-white rounded-full opacity-70 z-0"></div>
      <div className="hidden md:block absolute bottom-20 right-32 w-32 h-12 bg-white rounded-full opacity-80 z-0"></div>
      <div className="hidden md:block absolute bottom-28 right-16 w-24 h-10 bg-white rounded-full opacity-90 z-0"></div>
      
      {/* 底部装饰渐变 - 只在大屏幕显示 */}
      <div className="hidden md:block absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-orange-200/30 to-transparent z-0"></div>
      
      {/* 左上角Logo */}
      <div className="absolute top-8 left-8 z-10">
        <img 
          src="./images/logo.png"
          alt="云腿月饼溯源" 
          className="h-16 w-auto"
        />
      </div>
      
      {/* 中秋节快乐文字 - 只在大屏幕显示 */}
      <div className={`hidden md:block text-center mb-12 transition-all duration-1000 z-10 ${showAnimation ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h1 className="font-serif font-bold text-6xl md:text-8xl md:text-orange-700 text-white mb-6 animate-pulse md:drop-shadow-none drop-shadow-lg">
          中秋节快乐
        </h1>
        <p className="text-xl md:text-2xl md:text-orange-600 text-white/90 max-w-2xl mx-auto md:drop-shadow-none drop-shadow-md">
          探索云腿月饼的传统工艺与溯源之旅
        </p>
      </div>
      
      {/* 进入溯源之旅按钮 */}
      <div className={`transition-all duration-1000 delay-700 z-10 ${showAnimation ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <Link 
          to="/home" 
          className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl backdrop-blur-sm"
        >
          进入溯源之旅
        </Link>
      </div>
    </div>
  );
};

export default MidAutumnCover;