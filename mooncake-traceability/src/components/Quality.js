import React from 'react';

const Quality = () => {
  return (
    <section id="quality" className="mb-20 scroll-mt-20">
      <div className="text-center mb-12">
        <div className="inline-flex items-center mb-4">
          <div className="w-12 h-12 rounded-full bg-dark flex items-center justify-center text-secondary mr-4">
            <i className="fa fa-shield text-xl"></i>
          </div>
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-dark">品质保障：溯源关键</h2>
        </div>
        <p className="text-lg max-w-3xl mx-auto">每一枚云腿月饼都经过严格的质量管控，从生产到储存，全程保障您的食用安全与美味体验。在中秋佳节，为您带来最正宗的云南味道。</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1587130309954-3e4b813990ea?q=80&w=600" 
              alt="生产企业" 
              className="w-full h-full object-cover transition duration-500 hover:scale-110"
            />
          </div>
          <div className="p-6">
            <h3 className="font-bold text-xl mb-3 text-primary">生产者</h3>
            <p className="mb-4">昆明金桂坊饼业有限公司，拥有食品生产许可证（sc12453011123755），以专业的生产技术与严格的品质管理，确保每一枚月饼的品质。公司成立于1995年，是云南老字号月饼生产企业，秉承传统工艺与现代技术相结合的理念。</p>
            <div className="flex items-center text-sm text-gray-600">
              <i className="fa fa-certificate text-accent mr-2"></i>
              <span>食品生产许可认证</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1544795721-1c4b5d6f5f7d?q=80&w=600" 
              alt="云南宣威火腿产地" 
              className="w-full h-full object-cover transition duration-500 hover:scale-110"
            />
          </div>
          <div className="p-6">
            <h3 className="font-bold text-xl mb-3 text-secondary">委托方与产地</h3>
            <p className="mb-4">由云南昇觅科技信息有限公司委托生产，产自云南省昆明市，依托云南独特的地理环境与食材资源，赋予云腿月饼地道的云南风味。宣威火腿作为中国国家地理标志产品，是云腿月饼的灵魂所在。</p>
            <div className="flex items-center text-sm text-gray-600">
              <i className="fa fa-map-marker text-accent mr-2"></i>
              <span>云南省昆明市</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1567903541752-a5636a44aee7?q=80&w=600" 
              alt="云腿月饼储存" 
              className="w-full h-full object-cover transition duration-500 hover:scale-110"
            />
          </div>
          <div className="p-6">
            <h3 className="font-bold text-xl mb-3 text-accent">储存与保质</h3>
            <p className="mb-4">保质期45天，需在清洁卫生、阴凉通风、干燥无异味处贮存，开封后请立即食用或冷藏，这样才能让月饼保持最佳的口感与风味。云腿月饼适宜在中秋节期间与家人朋友分享，寓意团圆美满。</p>
            <div className="flex items-center text-sm text-gray-600">
              <i className="fa fa-calendar text-accent mr-2"></i>
              <span>保质期45天</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quality;