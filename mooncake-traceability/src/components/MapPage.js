import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import configData from '../data/mapConfig.json';

const MapPage = () => {
  const config = configData;
  const svgContainerRef = useRef(null);
  const [hoverRegion, setHoverRegion] = useState('');
  const [activeRegion, setActiveRegion] = useState('');
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const regionsMeta = useMemo(() => config.regions || {}, [config]);
  const XUANWEI_CITY_ID = '曲靖市';

  // 把 public/images/yunnan.svg 注入到 DOM，给 path 绑定交互
  useEffect(() => {
    const container = svgContainerRef.current;
    if (!container) return;

    let aborted = false;
    fetch(`${process.env.PUBLIC_URL}/images/yunnan.svg`)
      .then((res) => res.text())
      .then((svgText) => {
        if (aborted) return;
        container.innerHTML = svgText;
        const root = container.querySelector('svg');
        if (!root) return;
        root.style.width = '100%';
        root.style.height = '100%';
        root.style.objectFit = 'cover';

        // 注入统一样式与曲靖市高亮（优雅色彩与呼吸光效）
        const styleEl = document.createElement('style');
        styleEl.innerHTML = `
          svg path { stroke: rgba(255,255,255,.65); stroke-width: 1.2; fill: #efe5de; fill-opacity: .35; transition: fill-opacity .25s ease, stroke .25s ease, filter .25s ease; }
          svg path:hover { fill-opacity: .6; }
          svg path#${XUANWEI_CITY_ID} { fill: #d7a476; fill-opacity: .78; stroke: #fff7ee; stroke-width: 2; filter: drop-shadow(0 0 8px rgba(215,164,118,.65)); animation: xw-pulse 2.8s ease-in-out infinite; }
          @keyframes xw-pulse { 0%,100%{ filter: drop-shadow(0 0 2px rgba(215,164,118,.4)); } 50%{ filter: drop-shadow(0 0 14px rgba(215,164,118,.85)); } }
        `;
        root.prepend(styleEl);

        const paths = root.querySelectorAll('path');
        paths.forEach((p) => {
          p.style.cursor = 'pointer';
          p.addEventListener('mouseenter', () => setHoverRegion(p.id || ''));
          p.addEventListener('mouseleave', () => setHoverRegion(''));
          p.addEventListener('click', () => setActiveRegion(p.id || ''));
        });

        // 注入完毕，关闭加载遮罩
        setLoading(false);
      });

    return () => {
      aborted = true;
      if (container) container.innerHTML = '';
    };
  }, []);
  return (
    <div
      className="min-h-screen w-full relative"
      style={{ background: 'linear-gradient(135deg, #cbb199 0%, #bfa28c 40%, #b8947a 100%)' }}
    >
      {/* 右上角返回 */}
      <div className="absolute top-6 right-6 z-30">
        <Link to="/home" className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors">
          <i className="fa fa-arrow-left"></i>
          返回
        </Link>
      </div>

      {/* 主体：左侧信息卡片 + 右侧地图 */}
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-0 min-h-screen">
        {/* 左侧信息栏 */}
        <aside className="bg-[#14110f]/90 text-white px-6 py-8 lg:py-12 overflow-y-auto lg:translate-x-0 translate-x-0 lg:static fixed inset-x-0 bottom-0 h-[60vh] lg:h-auto rounded-t-2xl lg:rounded-none transition-transform duration-300">
          <div className="space-y-6 max-w-[360px] mx-auto">
            <h2 className="text-3xl font-bold tracking-wide text-[#d4b08c]">{config.title}</h2>

            {/* 信息卡片 */}
            <div className="space-y-4">
              {config.cards.map((item, idx) => (
                <div key={idx} className="bg-white/5 rounded-xl px-5 py-4 flex items-center gap-3">
                  <i className={`fa ${item.icon} text-[#d4b08c]`}></i>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* 产地特色 */}
            <div className="mt-6 bg-white/5 rounded-2xl p-6">
              <h3 className="text-2xl font-semibold text-[#d4b08c] mb-3">产地特色</h3>
              <p className="text-white/80 leading-relaxed">{config.feature}</p>
            </div>

            {/* 宣威火腿要点 */}
            {config.ham && (
              <div className="bg-white/5 rounded-2xl p-6">
                <h3 className="text-2xl font-semibold text-[#d4b08c] mb-4">{config.ham.title}</h3>
                <ul className="space-y-3">
                  {config.ham.points.map((t, i) => (
                    <li key={i} className="flex items-start">
                      <i className="fa fa-check text-[#d4b08c] mt-1 mr-3" />
                      <span className="text-white/85">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>

        {/* 右侧地图区域 */}
        <section className="relative flex items-center justify-center overflow-hidden">
          {/* 加载遮罩 */}
          {loading && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#14110f]">
              <div className="w-12 h-12 rounded-full border-2 border-[#d4b08c]/30 border-t-[#d4b08c] animate-spin"></div>
              <span className="ml-3 text-[#d4b08c]">正在加载地图数据...</span>
            </div>
          )}
          {/* 动态注入 SVG，绑定交互 */}
          <div
            onWheel={(e) => {
              e.preventDefault();
              const delta = e.deltaY > 0 ? -0.1 : 0.1;
              setZoom((z) => Math.min(2, Math.max(0.6, parseFloat((z + delta).toFixed(2)))));
            }}
            className="w-full h-full select-none transition-transform duration-200"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          >
            <div
              ref={svgContainerRef}
              className="w-full h-full"
              style={{ filter: 'invert(1) brightness(1.15) contrast(0.92)', opacity: 0.9 }}
            />
          </div>

          {/* 移动端折叠按钮 */}
          <button
            className="lg:hidden absolute top-4 left-4 z-30 bg-[#d4b08c]/20 text-white rounded-full w-11 h-11 backdrop-blur border border-[#d4b08c]/30"
            onClick={() => {
              const aside = document.querySelector('aside');
              if (!aside) return;
              const isHidden = aside.style.transform?.includes('translateY(100%)');
              aside.style.transform = isHidden ? 'translateY(0)' : 'translateY(100%)';
            }}
            aria-label="切换信息面板"
          >
            <i className="fa fa-bars" />
          </button>

          {/* 缩放控制器 */}
          <div className="absolute bottom-6 right-6 z-20 flex flex-col gap-2">
            <button
              aria-label="放大"
              onClick={() => setZoom((z) => Math.min(2, parseFloat((z + 0.1).toFixed(2))))}
              className="w-10 h-10 rounded-full bg-[#14110f]/70 text-white backdrop-blur hover:bg-[#14110f]/90"
            >
              +
            </button>
            <button
              aria-label="缩小"
              onClick={() => setZoom((z) => Math.max(0.6, parseFloat((z - 0.1).toFixed(2))))}
              className="w-10 h-10 rounded-full bg-[#14110f]/70 text-white backdrop-blur hover:bg-[#14110f]/90"
            >
              −
            </button>
          </div>

          {/* 左下角标题，不遮挡地图交互 */}
          <div className="absolute left-6 bottom-6 pointer-events-none text-[#6f5441]">
            <div className="text-2xl md:text-3xl font-bold tracking-wide">{config.title}</div>
            <div className="text-sm md:text-base text-[#6f5441]/90">{config.slogan}</div>
          </div>

          {/* 悬浮/选中信息提示 */}
          {(hoverRegion || activeRegion) && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#14110f]/70 text-white px-4 py-2 rounded-full shadow-lg pointer-events-none">
              <span className="font-semibold mr-2">{activeRegion || hoverRegion}</span>
              <span className="text-white/80">
                {(regionsMeta[activeRegion]?.desc || regionsMeta[hoverRegion]?.desc || '').slice(0, 40)}
              </span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default MapPage;