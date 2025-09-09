import React from 'react';
import ScrollAnimation from './ScrollAnimation';
import NutritionChart from './NutritionChart';

const Nutrition = () => {
  return (
    <section id="nutrition" className="scroll-mt-20">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <ScrollAnimation animationType="fadeInUp">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white mr-4">
                <i className="fa fa-cutlery text-xl"></i>
              </div>
              <h2 className="font-serif font-bold text-3xl md:text-4xl text-dark">营养与美味：中秋佳选</h2>
            </div>
            
            <p className="text-lg mb-6">云腿月饼不仅美味可口，还富含多种营养成分，是中秋团圆时刻的理想选择。每一口都是云南高原的馈赠，承载着千年饮食文化的智慧。</p>
          </ScrollAnimation>
          
          <ScrollAnimation animationType="fadeInLeft" delay={200}>
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h3 className="font-bold text-xl mb-4 text-center">营养成分表（每100克）</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                  <div className="flex items-center">
                    <i className="fa fa-fire text-orange-500 mr-2"></i>
                    <span className="font-medium">能量</span>
                  </div>
                  <span className="text-dark">1917千焦</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                  <div className="flex items-center">
                    <i className="fa fa-cube text-red-500 mr-2"></i>
                    <span className="font-medium">蛋白质</span>
                  </div>
                  <span className="text-dark">9.4克</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                  <div className="flex items-center">
                    <i className="fa fa-tint text-yellow-500 mr-2"></i>
                    <span className="font-medium">脂肪</span>
                  </div>
                  <span className="text-dark">24.2克</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                  <div className="flex items-center">
                    <i className="fa fa-spoon text-amber-500 mr-2"></i>
                    <span className="font-medium">碳水化合物</span>
                  </div>
                  <span className="text-dark">50.7克</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                  <div className="flex items-center">
                    <i className="fa fa-thermometer-half text-blue-500 mr-2"></i>
                    <span className="font-medium">钠</span>
                  </div>
                  <span className="text-dark">420毫克</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <i className="fa fa-check-circle text-green-500 mr-2"></i>
                    <span className="font-medium text-green-600">反式脂肪（酸）</span>
                  </div>
                  <span className="font-medium text-green-600">0克</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                <p className="text-sm text-primary"><i className="fa fa-info-circle mr-2"></i>云腿月饼中的蛋白质主要来自优质宣威火腿，含有丰富的必需氨基酸，易于人体吸收。与传统甜月饼相比，云腿月饼的咸甜口味独特，脂肪含量适中，是中秋节健康美食的选择。</p>
              </div>
            </div>
          </ScrollAnimation>
          
          <ScrollAnimation animationType="fadeInUp" delay={400}>
            <p className="text-lg">在中秋团圆宴上，与家人分享这枚美味又有营养的云腿月饼，共享团圆的幸福滋味。月饼作为中秋节的传统食品，象征着团圆和美满，而云腿月饼则以其独特的风味，成为云南地区中秋文化的代表。</p>
          </ScrollAnimation>
        </div>
        <div className="md:w-1/2">
          <ScrollAnimation animationType="fadeInRight" delay={300}>
            <NutritionChart />
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default Nutrition;