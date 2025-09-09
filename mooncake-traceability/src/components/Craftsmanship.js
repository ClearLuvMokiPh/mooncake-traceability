import React from 'react';
import ScrollAnimation from './ScrollAnimation';

const Craftsmanship = () => {
  return (
    <section id="craftsmanship" className="mb-20 scroll-mt-20">
      <ScrollAnimation animationType="fadeInUp">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-dark mr-4">
              <i className="fa fa-fire text-xl"></i>
            </div>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-dark">匠心制作：工艺探秘</h2>
          </div>
          <p className="text-lg max-w-3xl mx-auto">云腿月饼采用热加工工艺，每一个环节都凝聚着匠人的心血，传承着云南百年烘焙技艺。</p>
        </div>
      </ScrollAnimation>
      
      <div className="space-y-16">
        {/* 食材挑选 */}
        <ScrollAnimation animationType="fadeInLeft" delay={200}>
          <div className="flex flex-col md:flex-row items-center gap-8 bg-white rounded-xl shadow-lg p-6">
            <div className="md:w-1/3">
              <img 
                src="./images/ht1.png" 
                alt="食材挑选" 
                className="rounded-lg w-full h-64 object-cover"
              />
            </div>
            <div className="md:w-2/3">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-3">
                  <i className="fa fa-check text-xl"></i>
                </div>
                <h3 className="font-bold text-2xl text-dark">食材挑选</h3>
              </div>
              <p className="text-lg text-gray-700">严格筛选优质宣威火腿与其他原材料，确保每一种食材都达到最佳品质标准。云腿选用经过至少一年发酵的优质火腿，肉质紧实，咸香适中。</p>
            </div>
          </div>
        </ScrollAnimation>
        
        {/* 馅料调配 */}
        <ScrollAnimation animationType="fadeInRight" delay={300}>
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 bg-white rounded-xl shadow-lg p-6">
            <div className="md:w-1/3">
              <img 
                src="./images/xltp.png" 
                alt="馅料调配" 
                className="rounded-lg w-full h-64 object-cover"
              />
            </div>
            <div className="md:w-2/3">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mr-3">
                  <i className="fa fa-check text-xl"></i>
                </div>
                <h3 className="font-bold text-2xl text-dark">馅料调配</h3>
              </div>
              <p className="text-lg text-gray-700">按照传统配方精确配比，将云腿丁切成均匀小块，与白砂糖、蜂蜜等配料完美融合，形成咸甜适中的独特风味。馅料需静置一段时间，让各种味道充分融合。</p>
            </div>
          </div>
        </ScrollAnimation>
        
        {/* 饼皮擀制 */}
        <ScrollAnimation animationType="fadeInLeft" delay={400}>
          <div className="flex flex-col md:flex-row items-center gap-8 bg-white rounded-xl shadow-lg p-6">
            <div className="md:w-1/3">
              <img 
                src="./images/bpgz.png" 
                alt="饼皮擀制" 
                className="rounded-lg w-full h-64 object-cover"
              />
            </div>
            <div className="md:w-2/3">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent mr-3">
                  <i className="fa fa-check text-xl"></i>
                </div>
                <h3 className="font-bold text-2xl text-dark">饼皮擀制</h3>
              </div>
              <p className="text-lg text-gray-700">云腿月饼的饼皮通常是用面粉、猪油（或黄油）、糖和少量水揉制成酥性面团，经分剂、擀皮后包裹云腿馅料制成。</p>
            </div>
          </div>
        </ScrollAnimation>
        
        {/* 烘焙把控 */}
        <ScrollAnimation animationType="fadeInRight" delay={500}>
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 bg-white rounded-xl shadow-lg p-6">
            <div className="md:w-1/3">
              <img 
                src="./images/yb3.jpg" 
                alt="烘焙把控" 
                className="rounded-lg w-full h-64 object-cover"
              />
            </div>
            <div className="md:w-2/3">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-3">
                  <i className="fa fa-check text-xl"></i>
                </div>
                <h3 className="font-bold text-2xl text-dark">烘焙把控</h3>
              </div>
              <p className="text-lg text-gray-700">精准控制烘焙温度与时间，采用传统土炉与现代工艺相结合的方式，让月饼呈现出完美的金黄色泽与酥脆口感。烘焙过程中需适时翻面，确保受热均匀，使月饼内外都达到最佳状态。</p>
            </div>
          </div>
        </ScrollAnimation>
      </div>
      
      <ScrollAnimation animationType="fadeInUp" delay={600}>
        <div className="mt-12 text-center">
          <p className="text-lg max-w-3xl mx-auto">昆明金桂坊饼业有限公司的师傅们秉持着传统工艺，只为呈现出最正宗的云腿月饼风味。每一块月饼都承载着云南人民的智慧与匠心，是中秋团圆不可或缺的美味。</p>
        </div>
      </ScrollAnimation>
    </section>
  );
};

export default Craftsmanship;