import React from 'react';
import { Link } from 'react-router-dom';
import ScrollAnimation from './ScrollAnimation';

const Origin = () => {
  return (
    <section id="origin" className="mb-20 scroll-mt-20 relative py-16">
      {/* 装饰性背景元素 */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/5 rounded-full -ml-24 -mb-24"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollAnimation animationType="fadeInUp">
          <div className="text-center mb-16">
            <div className="inline-block bg-primary/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6">
              <span className="text-primary font-bold text-lg">食材溯源 · 云南宣威</span>
            </div>
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-dark mb-6">云腿月饼的故乡</h2>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto">每一块云腿月饼，都承载着云南宣威千年的火腿制作工艺与中秋文化的深厚底蕴</p>
          </div>
        </ScrollAnimation>
        
        <div className="space-y-16">
          <ScrollAnimation animationType="fadeInUp" delay={200}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <img 
                  src="./images/xwbj.png" 
                  alt="云南宣威火腿产地风光" 
                  className="w-full h-auto transform transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent flex items-end p-8">
                  <div className="text-light">
                    <h3 className="font-bold text-2xl mb-2">云南宣威</h3>
                    <p className="text-light/90">千年火腿产地 · 中秋美食之源</p>
                    <Link 
                      to="/map"
                      className="mt-4 bg-primary hover:bg-primary/90 text-white font-medium py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center inline-block"
                    >
                      <i className="fa fa-map-marker-alt mr-2"></i>
                      更多产地信息
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
          
          <ScrollAnimation animationType="fadeInLeft" delay={300}>
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-primary transform transition duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white">
                    <i className="fa fa-paw text-xl"></i>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-2xl text-dark mb-4">乌金猪肉质溯源</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-7">
                      <div className="flex items-start bg-primary/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-primary text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">云南特有品种，肉质鲜美</p>
                      </div>
                      <div className="flex items-start bg-primary/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-primary text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">科学饲养，品质保证</p>
                      </div>
                      <div className="flex items-start bg-primary/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-primary text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">肌理细腻，脂肪分布均匀</p>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden">
                      <img 
                        src="./images/hjz.png" 
                        alt="乌金猪" 
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
          
          <ScrollAnimation animationType="fadeInRight" delay={400}>
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-secondary transform transition duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-white">
                    <i className="fa fa-history text-xl"></i>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-2xl text-dark mb-4">千年火腿工艺</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-7">
                      <div className="flex items-start bg-secondary/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-secondary text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">明朝起源，六百年传承</p>
                      </div>
                      <div className="flex items-start bg-secondary/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-secondary text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">二十余道工序精制</p>
                      </div>
                      <div className="flex items-start bg-secondary/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-secondary text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">一年以上发酵周期</p>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden">
                      <img 
                        src="./images/ht.png" 
                        alt="宣威火腿制作工艺" 
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
          
          <ScrollAnimation animationType="fadeInLeft" delay={500}>
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-accent transform transition duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white">
                    <i className="fa fa-moon text-xl"></i>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-2xl text-dark mb-4">中秋文化传承</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-7">
                      <div className="flex items-start bg-accent/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-accent text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">汉族月饼与云南火腿融合</p>
                      </div>
                      <div className="flex items-start bg-accent/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-accent text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">中秋佳节必备美食</p>
                      </div>
                      <div className="flex items-start bg-accent/5 p-5 rounded-lg">
                        <i className="fa fa-check-circle text-accent text-xl mt-1 mr-3"></i>
                        <p className="text-dark font-medium text-lg">团圆美满的文化象征</p>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden">
                      <img 
                        src="./images/zqjj.png" 
                        alt="中秋团圆场景" 
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default Origin;