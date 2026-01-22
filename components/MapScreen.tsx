
import React, { useState, useEffect, useRef } from 'react';
import { POIS } from '../constants';
import { POI } from '../types';

const createThemedMarker = (color: string, iconPath: string) => {
  const svg = `
    <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <circle cx="20" cy="20" r="14" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-width="1" filter="url(#glow)"/>
      <circle cx="20" cy="20" r="10" fill="${color}" stroke="white" stroke-width="1.5"/>
      <path d="${iconPath}" fill="white" transform="translate(11, 11) scale(0.7)"/>
    </svg>
  `.trim();
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const ICON_PATHS = {
  scenery: "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M20 4h-3.17L15 2H9L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z",
  food: "M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z",
  transit: "M12 2c-4.42 0-8 .5-8 4v10.5c0 .83.67 1.5 1.5 1.5h1v2c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-2h4v2c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-2h1c.83 0 1.5-.67 1.5-1.5V6c0-3.5-3.58-4-8-4z",
  service: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z",
  stay: "M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm11-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"
};

const ROUTES = {
  driving: [
    [29.580, 121.785], [29.570, 121.782], [29.560, 121.780], [29.550, 121.780],
    [29.540, 121.785], [29.530, 121.790], [29.520, 121.800], [29.510, 121.815],
    [29.500, 121.835], [29.490, 121.855], [29.480, 121.875], [29.470, 121.890],
    [29.460, 121.905], [29.445, 121.920], [29.420, 121.930], [29.400, 121.925],
    [29.380, 121.910], [29.365, 121.900], [29.360, 121.880], [29.350, 121.860],
    [29.340, 121.840], [29.330, 121.800], [29.340, 121.760], [29.380, 121.740],
    [29.420, 121.730], [29.460, 121.740], [29.500, 121.760], [29.540, 121.770],
    [29.580, 121.785]
  ],
  transit: [
    [29.580, 121.785], [29.550, 121.780], [29.520, 121.800], [29.480, 121.875],
    [29.420, 121.930], [29.360, 121.880], [29.330, 121.800], [29.420, 121.730],
    [29.580, 121.785]
  ],
  cycling: [
    [29.580, 121.785], [29.570, 121.782], [29.560, 121.780], [29.550, 121.780],
    [29.540, 121.785], [29.530, 121.790], [29.520, 121.800], [29.510, 121.815],
    [29.500, 121.835], [29.490, 121.855], [29.480, 121.875]
  ],
  walking: [
    [29.535, 121.788], [29.530, 121.790], [29.528, 121.795], [29.525, 121.800],
    [29.518, 121.805], [29.510, 121.815], [29.505, 121.825]
  ]
};

const BANLAN_HIGHLIGHT = [
  [29.580, 121.785], [29.570, 121.782], [29.560, 121.780], [29.550, 121.780],
  [29.540, 121.785], [29.530, 121.790], [29.520, 121.800], [29.510, 121.815],
  [29.500, 121.835], [29.490, 121.855]
];

const MapScreen: React.FC = () => {
  const [selectedPOI, setSelectedPOI] = useState<POI | null>(null);
  const [activeTheme, setActiveTheme] = useState<string>('all');
  const [isThemeExpanded, setIsThemeExpanded] = useState<boolean>(false);
  const [activeModality, setActiveModality] = useState<'driving' | 'transit' | 'cycling' | 'walking'>('driving');
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const layersRef = useRef<{ markers: any, polyline: any } | null>(null);

  const themes = [
    { id: 'all', label: '全部', icon: 'apps' },
    { id: 'scenery', label: '景点', icon: 'photo_camera' },
    { id: 'food', label: '餐饮', icon: 'restaurant' },
    { id: 'stay', label: '住宿', icon: 'bed' },
    { id: 'transit', label: '交通', icon: 'subway' },
    { id: 'service', label: '驿站', icon: 'storefront' }
  ];

  const modalities = [
    { id: 'driving', label: '车行', icon: 'directions_car' },
    { id: 'transit', label: '公交', icon: 'directions_bus' },
    { id: 'cycling', label: '骑行', icon: 'directions_bike' },
    { id: 'walking', label: '步行', icon: 'directions_walk' }
  ];

  useEffect(() => {
    if (mapContainerRef.current && !mapInstanceRef.current) {
      const TMap = (window as any).TMap;
      if (!TMap) return;

      const center = new TMap.LatLng(29.4650, 121.8300);
      
      mapInstanceRef.current = new TMap.Map(mapContainerRef.current, {
        center: center,
        zoom: 11,
        pitch: 0,
        mapStyleId: 'style2', 
        viewMode: '2D',
        control: { 
          scale: false, 
          zoom: false,
          rotation: false,
          compass: false
        }
      });

      const markerLayer = new TMap.MultiMarker({
        id: 'marker-layer',
        map: mapInstanceRef.current,
        styles: {
          'scenery': new TMap.MarkerStyle({ width: 32, height: 32, anchor: { x: 16, y: 16 }, src: createThemedMarker('#00E0EF', ICON_PATHS.scenery) }),
          'food': new TMap.MarkerStyle({ width: 32, height: 32, anchor: { x: 16, y: 16 }, src: createThemedMarker('#FFA000', ICON_PATHS.food) }),
          'transit': new TMap.MarkerStyle({ width: 32, height: 32, anchor: { x: 16, y: 16 }, src: createThemedMarker('#3B82F6', ICON_PATHS.transit) }),
          'service': new TMap.MarkerStyle({ width: 32, height: 32, anchor: { x: 16, y: 16 }, src: createThemedMarker('#10B981', ICON_PATHS.service) }),
          'stay': new TMap.MarkerStyle({ width: 32, height: 32, anchor: { x: 16, y: 16 }, src: createThemedMarker('#8B5CF6', ICON_PATHS.stay) })
        },
        geometries: []
      });

      const polylineLayer = new TMap.MultiPolyline({
        id: 'road-circuit',
        map: mapInstanceRef.current,
        styles: {
          'modality-path': new TMap.PolylineStyle({ 
            color: 'rgba(255, 255, 255, 0.4)', 
            width: 4, 
            lineCap: 'round',
            dashArray: [8, 8]
          }),
          'banlan-active': new TMap.PolylineStyle({ 
            color: '#00E0EF', 
            width: 8, 
            lineCap: 'round', 
            borderColor: 'rgba(0, 224, 239, 0.4)', 
            borderWidth: 6 
          })
        },
        geometries: []
      });

      markerLayer.on('click', (evt: any) => {
        const poi = POIS.find(p => p.id === evt.geometry.id);
        if (poi) {
          setSelectedPOI(poi);
          mapInstanceRef.current.panTo(new (window as any).TMap.LatLng(poi.lat, poi.lng));
        }
      });

      layersRef.current = { markers: markerLayer, polyline: polylineLayer };
    }
  }, []);

  useEffect(() => {
    if (layersRef.current?.markers) {
      const filteredPOIs = activeTheme === 'all' 
        ? POIS 
        : POIS.filter(poi => poi.category === activeTheme);

      const geometries = filteredPOIs.map(poi => ({
        id: poi.id,
        styleId: poi.category,
        position: new (window as any).TMap.LatLng(poi.lat, poi.lng),
        properties: { title: poi.name }
      }));

      layersRef.current.markers.setGeometries(geometries);
    }
  }, [activeTheme]);

  useEffect(() => {
    if (layersRef.current?.polyline) {
      const TMap = (window as any).TMap;
      const geometries = [
        {
          id: 'modality-main',
          styleId: 'modality-path',
          paths: ROUTES[activeModality].map(p => new TMap.LatLng(p[0], p[1]))
        }
      ];

      if (activeModality === 'driving' || activeModality === 'cycling') {
        geometries.push({
          id: 'banlan-highlight',
          styleId: 'banlan-active',
          paths: BANLAN_HIGHLIGHT.map(p => new TMap.LatLng(p[0], p[1]))
        });
      }

      layersRef.current.polyline.setGeometries(geometries);
    }
  }, [activeModality]);

  return (
    <div className="flex flex-col h-full bg-[#040810] relative animate-in fade-in duration-700 overflow-hidden text-slate-900">
      <style>{`
        .tmap-control-container, 
        .tmap-logo, 
        .tmap-copyright { 
          display: none !important; 
        }
      `}</style>

      <div ref={mapContainerRef} className="absolute inset-0 z-0 brightness-[0.7] grayscale-[0.2]" />
      
      {/* 顶部悬浮分类筛选 */}
      <div className="absolute inset-x-0 top-6 z-[60] px-6">
        <div className="flex items-center gap-2 max-w-full">
          <button
            onClick={() => setIsThemeExpanded(!isThemeExpanded)}
            className={`flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-full text-[11px] font-black transition-all border shadow-2xl bg-slate-900/80 backdrop-blur-2xl border-white/10 text-white z-10`}
          >
            <span className="material-symbols-outlined text-base text-primary">category</span>
            分类
            <span className={`material-symbols-outlined text-sm transition-transform ${isThemeExpanded ? 'rotate-90' : ''}`}>chevron_right</span>
          </button>

          {isThemeExpanded && (
            <div className="flex-1 flex gap-2 overflow-x-auto no-scrollbar py-2 animate-in slide-in-from-left-4 fade-in duration-300">
              {themes.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => {
                    setActiveTheme(theme.id);
                    setIsThemeExpanded(false);
                  }}
                  className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full transition-all border backdrop-blur-3xl whitespace-nowrap ${
                    activeTheme === theme.id 
                      ? 'bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(0,224,239,0.3)]' 
                      : 'bg-slate-900/60 border-white/5 text-slate-400'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">{theme.icon}</span>
                  <span className="text-[10px] font-black">{theme.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 右侧微缩模式控制器 - 深度优化视觉极致缩小 */}
      <div className="absolute right-4 top-24 z-50 flex flex-col gap-1.5 p-1 bg-slate-900/40 backdrop-blur-3xl rounded-[20px] border border-white/10 shadow-2xl origin-right">
        {modalities.map(mod => (
          <button
            key={mod.id}
            onClick={() => setActiveModality(mod.id as any)}
            className={`w-8 h-8 rounded-[12px] flex flex-col items-center justify-center transition-all duration-300 ${
              activeModality === mod.id 
                ? 'bg-primary text-slate-900 shadow-[0_0_10px_rgba(0,224,239,0.6)]' 
                : 'text-white/40 hover:text-white/80'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">{mod.icon}</span>
          </button>
        ))}
      </div>

      {/* 底部信息卡片 */}
      <div className="absolute inset-x-0 bottom-32 z-50 px-6 pointer-events-none">
        <div className="pointer-events-auto">
          {!selectedPOI ? (
            <div className="bg-slate-900/95 backdrop-blur-3xl border border-white/10 rounded-[40px] p-6 flex items-center justify-between shadow-2xl animate-in slide-in-from-bottom-5">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00E0EF]"></div>
                  <span className="text-[11px] font-black text-white/90 uppercase tracking-widest">
                    〇号环岛公路 · {modalities.find(m => m.id === activeModality)?.label}模式
                  </span>
                </div>
                <p className="text-[10px] text-primary font-bold uppercase tracking-wider">高亮路段：斑斓海岸段</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-white tracking-tighter">象山县</p>
                <p className="text-[9px] font-black text-white/40 uppercase tracking-widest">Ningbo Coast</p>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[40px] p-7 shadow-2xl animate-in slide-in-from-bottom-10 ring-1 ring-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-10 -mt-10 blur-3xl"></div>
              
              <div className="flex justify-between items-start mb-5 relative z-10">
                <div className="flex-1 text-slate-900">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className="w-9 h-9 rounded-2xl flex items-center justify-center bg-slate-100 text-primary shadow-sm">
                      <span className="material-symbols-outlined text-lg">
                        {selectedPOI.category === 'stay' ? 'bed' : selectedPOI.category === 'food' ? 'restaurant' : 'location_on'}
                      </span>
                    </div>
                    <h3 className="font-black text-2xl tracking-tight">{selectedPOI.name}</h3>
                  </div>
                  <div className="flex gap-2 ml-11">
                    {selectedPOI.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-black text-slate-400 uppercase tracking-widest"># {tag}</span>
                    ))}
                  </div>
                </div>
                <button onClick={() => setSelectedPOI(null)} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 hover:text-slate-600 transition-colors">
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>
              
              <p className="text-sm text-slate-600 mb-8 leading-relaxed font-medium pl-1 relative z-10">
                 {selectedPOI.description}
              </p>
              
              <button className="w-full bg-cyan-blue-gradient text-white py-5 rounded-[24px] font-black text-sm flex items-center justify-center gap-3 shadow-xl shadow-primary/30 active:scale-95 transition-transform relative z-10">
                <span className="material-symbols-outlined text-xl">navigation</span>
                开启沉浸式导航
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapScreen;
