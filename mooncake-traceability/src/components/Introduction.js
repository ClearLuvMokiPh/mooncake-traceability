import React from 'react';
import ScrollAnimation from './ScrollAnimation';

const Introduction = () => {
  return (
    <section className="max-w-4xl mx-auto mb-16">
      <ScrollAnimation animationType="fadeInUp">
        <div className="bg-light/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-lg border border-light/20">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <ScrollAnimation animationType="fadeInLeft" delay={200}>
                <h2 className="font-serif font-bold text-3xl text-dark mb-4">中秋传统 · 云腿月饼</h2>
              </ScrollAnimation>
              <ScrollAnimation animationType="fadeInLeft" delay={300}>
                <p className="text-lg text-dark/80 leading-relaxed mb-6">
                  中秋佳节，月色皎洁，正是阖家团圆、共享美食之时。云腿月饼，作为中秋餐桌上的经典美味，承载着人们对团圆的期盼与对传统风味的眷恋。
                </p>
              </ScrollAnimation>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <ScrollAnimation animationType="fadeInUp" delay={400}>
                  <div className="text-center p-4 bg-primary/10 rounded-lg">
                    <i className="fa fa-map-marker text-primary text-2xl mb-2"></i>
                    <h3 className="font-bold text-dark">云南宣威</h3>
                    <p className="text-sm text-dark/70">千年火腿产地</p>
                  </div>
                </ScrollAnimation>
                <ScrollAnimation animationType="fadeInUp" delay={500}>
                  <div className="text-center p-4 bg-secondary/10 rounded-lg">
                    <i className="fa fa-history text-secondary text-2xl mb-2"></i>
                    <h3 className="font-bold text-dark">传统工艺</h3>
                    <p className="text-sm text-dark/70">匠心制作传承</p>
                  </div>
                </ScrollAnimation>
                <ScrollAnimation animationType="fadeInUp" delay={600}>
                  <div className="text-center p-4 bg-accent/10 rounded-lg">
                    <i className="fa fa-heart text-accent text-2xl mb-2"></i>
                    <h3 className="font-bold text-dark">中秋团圆</h3>
                    <p className="text-sm text-dark/70">共享美味时光</p>
                  </div>
                </ScrollAnimation>
              </div>
            </div>
            <div className="flex-1">
              <ScrollAnimation animationType="fadeInRight" delay={300}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl transform rotate-3"></div>
                  <div className="relative bg-dark rounded-2xl overflow-hidden shadow-xl">
                    <img 
                      src="./images/yb2.jpg" 
                      alt="云腿月饼" 
                      className="w-full h-auto"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark/90 to-transparent p-6">
                      <p className="text-light font-serif italic">"一枚月饼，承载千年文化；一口美味，品味中秋团圆"</p>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </ScrollAnimation>
    </section>
  );
};

export default Introduction;