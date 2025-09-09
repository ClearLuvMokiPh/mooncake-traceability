import React from 'react';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <header className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden min-h-[80vh] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-r from-dark/50 to-dark/30 z-10"></div>
      <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('./images/yb1.jpg')", filter: "brightness(0.6)"}}></div>
      
      {/* 装饰性月亮 */}
      <div className="absolute top-1/4 right-10 w-20 h-20 md:w-32 md:h-32 rounded-full bg-secondary/80 moon-animation z-0"></div>
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="text-light font-medium">中秋传统 · 匠心传承</span>
            </div>
            <h1 className="font-serif font-bold text-[clamp(2.5rem,6vw,4rem)] text-light mb-6 text-shadow leading-tight">
              云腿月饼溯源之旅
            </h1>
            <p className="text-[clamp(1.1rem,3vw,1.5rem)] text-light/90 mb-8 text-shadow">
              探寻云南宣威火腿的千年工艺，品味中秋团圆的传统味道
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="origin" 
                spy={true} 
                smooth={true} 
                offset={-80} 
                duration={500}
                className="inline-block bg-primary hover:bg-primary/90 text-white font-medium py-3 px-8 rounded-full shadow-lg transform transition hover:scale-105 hover:shadow-xl cursor-pointer text-center"
              >
                开始探索 <i className="fa fa-arrow-down ml-2"></i>
              </Link>
              <Link 
                to="craftsmanship" 
                spy={true} 
                smooth={true} 
                offset={-80} 
                duration={500}
                className="inline-block bg-transparent border-2 border-light hover:bg-light/10 text-white font-medium py-3 px-8 rounded-full shadow-lg transform transition hover:scale-105 hover:shadow-xl cursor-pointer text-center"
              >
                匠心工艺 <i className="fa fa-cogs ml-2"></i>
              </Link>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="relative z-10 bg-dark/30 backdrop-blur-md rounded-2xl p-8 border border-light/20 shadow-2xl">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mr-4">
                  <img src="/images/zq.png" alt="中秋元素" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-light">中秋传统美食</h3>
                  <p className="text-light/70">传承千年的味道</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <i className="fa fa-check-circle text-secondary mt-1 mr-3"></i>
                  <p className="text-light/90">精选云南宣威火腿，传统工艺制作</p>
                </div>
                <div className="flex items-start">
                  <i className="fa fa-check-circle text-secondary mt-1 mr-3"></i>
                  <p className="text-light/90">严格品控，全程溯源可追踪</p>
                </div>
                <div className="flex items-start">
                  <i className="fa fa-check-circle text-secondary mt-1 mr-3"></i>
                  <p className="text-light/90">中秋团圆，共享美味时光</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 装饰性月饼图形 */}
      <div className="hidden md:block absolute bottom-10 left-10 w-16 h-16 md:w-24 md:h-24 rounded-full bg-secondary/30 float"></div>
      <div className="hidden md:block absolute top-20 left-1/4 w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary/20 float" style={{animationDelay: "2s"}}></div>
    </header>
  );
};

export default Hero;