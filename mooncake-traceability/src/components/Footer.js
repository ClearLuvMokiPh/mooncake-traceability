import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-16 pb-8 mt-16 relative overflow-hidden">
      {/* 装饰性背景元素 */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full -ml-24 -mb-24"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mr-3">
                <i className="fa fa-moon text-light text-xl"></i>
              </div>
              <span className="font-serif font-bold text-2xl">云腿月饼溯源</span>
            </div>
            <p className="text-light/70 mb-6 max-w-md">
              中秋月圆，饼香情浓。通过这场溯源之旅，我们不仅了解了云腿月饼的食材、工艺与品质保障，更能在品尝它的那一刻，感受到中秋的团圆与美好。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-secondary hover:text-dark transition-colors">
                <i className="fa fa-weixin"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-secondary hover:text-dark transition-colors">
                <i className="fa fa-weibo"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-secondary hover:text-dark transition-colors">
                <i className="fa fa-phone"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li><a href="#origin" className="text-light/70 hover:text-light transition-colors">食材密码</a></li>
              <li><a href="#craftsmanship" className="text-light/70 hover:text-light transition-colors">工艺探秘</a></li>
              <li><a href="#quality" className="text-light/70 hover:text-light transition-colors">品质保障</a></li>
              <li><a href="#nutrition" className="text-light/70 hover:text-light transition-colors">营养美味</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">联系我们</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <i className="fa fa-map-marker text-secondary mt-1 mr-2"></i>
                <span className="text-light/70">云南省昆明市盘龙区北京路</span>
              </li>
              <li className="flex items-start">
                <i className="fa fa-phone text-secondary mt-1 mr-2"></i>
                <span className="text-light/70">400-888-8888</span>
              </li>
              <li className="flex items-start">
                <i className="fa fa-envelope text-secondary mt-1 mr-2"></i>
                <span className="text-light/70">contact@mooncake.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-light/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-light/70 text-sm mb-4 md:mb-0">© 2023 云腿月饼溯源平台 版权所有</p>
          <div className="flex space-x-6">
            <a href="#" className="text-light/70 hover:text-light transition-colors text-sm">隐私政策</a>
            <a href="#" className="text-light/70 hover:text-light transition-colors text-sm">使用条款</a>
            <a href="#" className="text-light/70 hover:text-light transition-colors text-sm">网站地图</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;