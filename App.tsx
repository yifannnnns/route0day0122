
import React, { useState } from 'react';
import { View, CommunityCircle, RoadBook, RoadSegment, POI, Stay, InterestCategory } from './types';
import { COMMUNITIES } from './constants';
import HubScreen from './components/HubScreen';
import CommunityScreen from './components/CommunityScreen';
import MapScreen from './components/MapScreen';
import CalendarScreen from './components/CalendarScreen';
import DiscoverScreen from './components/DiscoverScreen';
import RoadBookDetailScreen from './components/RoadBookDetailScreen';
import RoadSegmentDetailScreen from './components/RoadSegmentDetailScreen';
import StationListScreen from './components/StationListScreen';
import StationDetailScreen from './components/StationDetailScreen';
import StayListScreen from './components/StayListScreen';
import StayDetailScreen from './components/StayDetailScreen';
import InterestDetailScreen from './components/InterestDetailScreen';
import BottomNav from './components/BottomNav';
import Header from './components/Header';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.EXPLORE);
  const [activeCommunity, setActiveCommunity] = useState<CommunityCircle | null>(null);
  const [selectedRoadBook, setSelectedRoadBook] = useState<RoadBook | null>(null);
  const [selectedRoadSegment, setSelectedRoadSegment] = useState<RoadSegment | null>(null);
  const [selectedStation, setSelectedStation] = useState<POI | null>(null);
  const [selectedStay, setSelectedStay] = useState<Stay | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<InterestCategory | null>(null);
  const [prevViewBeforeSub, setPrevViewBeforeSub] = useState<View>(View.DISCOVER);

  const handleCommunityClick = (comm: CommunityCircle) => {
    if (comm.type === 'action') return;
    setActiveCommunity(comm);
    setCurrentView(View.COMMUNITY);
  };

  const handleRoadBookClick = (book: RoadBook) => {
    setSelectedRoadBook(book);
    setCurrentView(View.ROAD_BOOK);
  };

  const handleRoadSegmentClick = (segment: RoadSegment) => {
    setSelectedRoadSegment(segment);
    setCurrentView(View.ROAD_SEGMENT_DETAIL);
  };

  const handleInterestClick = (interest: InterestCategory) => {
    setSelectedInterest(interest);
    setCurrentView(View.INTEREST_DETAIL);
  };

  const handleStationListClick = () => {
    setCurrentView(View.STATION_LIST);
  };

  const handleStationDetailClick = (station: POI) => {
    setSelectedStation(station);
    setCurrentView(View.STATION_DETAIL);
  };

  const handleStayListClick = () => {
    setCurrentView(View.STAY_LIST);
  };

  const handleStayDetailClick = (stay: Stay) => {
    setPrevViewBeforeSub(currentView);
    setSelectedStay(stay);
    setCurrentView(View.STAY_DETAIL);
  };

  const goBack = () => {
    if (currentView === View.COMMUNITY) {
        setCurrentView(View.HUB);
        setActiveCommunity(null);
    } else if (currentView === View.ROAD_BOOK) {
        setCurrentView(View.DISCOVER);
        setSelectedRoadBook(null);
    } else if (currentView === View.ROAD_SEGMENT_DETAIL) {
        setCurrentView(View.DISCOVER);
        setSelectedRoadSegment(null);
    } else if (currentView === View.STATION_LIST) {
        setCurrentView(View.DISCOVER);
    } else if (currentView === View.STATION_DETAIL) {
        setCurrentView(View.STATION_LIST);
        setSelectedStation(null);
    } else if (currentView === View.STAY_LIST) {
        setCurrentView(View.DISCOVER);
    } else if (currentView === View.STAY_DETAIL) {
        setCurrentView(prevViewBeforeSub);
        setSelectedStay(null);
    } else if (currentView === View.INTEREST_DETAIL) {
        setCurrentView(View.DISCOVER);
        setSelectedInterest(null);
    }
  };

  const hideGlobalHeader = currentView === View.STATION_LIST ||
                           currentView === View.STATION_DETAIL ||
                           currentView === View.STAY_LIST ||
                           currentView === View.STAY_DETAIL ||
                           currentView === View.COMMUNITY ||
                           currentView === View.ROAD_BOOK ||
                           currentView === View.INTEREST_DETAIL ||
                           currentView === View.ROAD_SEGMENT_DETAIL;

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background-dark text-slate-900 font-display relative transition-colors duration-500">
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]"></div>
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-yellow-400/10 blur-[100px]"></div>
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[140px]"></div>
      </div>

      {!hideGlobalHeader && (
        <Header location="" onSearch={() => {}} onNotify={() => {}} />
      )}

      <main className={`flex-1 relative overflow-hidden ${hideGlobalHeader ? 'pt-0' : ''}`}>
        {currentView === View.HUB && (
          <HubScreen 
            communities={COMMUNITIES} 
            onCircleClick={handleCommunityClick} 
          />
        )}

        {currentView === View.EXPLORE && (
          <MapScreen />
        )}

        {currentView === View.DISCOVER && (
          <DiscoverScreen 
            onRoadBookClick={handleRoadBookClick} 
            onRoadSegmentClick={handleRoadSegmentClick}
            onStationClick={handleStationListClick}
            onStayAllClick={handleStayListClick}
            onStayClick={handleStayDetailClick}
            onInterestClick={handleInterestClick}
          />
        )}
        
        {currentView === View.COMMUNITY && activeCommunity && (
          <CommunityScreen 
            community={activeCommunity} 
            onBack={goBack} 
          />
        )}

        {currentView === View.ROAD_BOOK && selectedRoadBook && (
          <RoadBookDetailScreen 
            book={selectedRoadBook} 
            onBack={goBack} 
          />
        )}

        {currentView === View.INTEREST_DETAIL && selectedInterest && (
          <InterestDetailScreen 
            category={selectedInterest}
            onBack={goBack}
          />
        )}

        {currentView === View.ROAD_SEGMENT_DETAIL && selectedRoadSegment && (
          <RoadSegmentDetailScreen 
            segment={selectedRoadSegment} 
            onBack={goBack} 
          />
        )}

        {currentView === View.STATION_LIST && (
          <StationListScreen 
            onBack={goBack} 
            onStationClick={handleStationDetailClick}
          />
        )}

        {currentView === View.STATION_DETAIL && selectedStation && (
          <StationDetailScreen 
            station={selectedStation} 
            onBack={goBack} 
          />
        )}

        {currentView === View.STAY_LIST && (
          <StayListScreen 
            onBack={goBack}
            onStayClick={handleStayDetailClick}
          />
        )}

        {currentView === View.STAY_DETAIL && selectedStay && (
          <StayDetailScreen 
            stay={selectedStay}
            onBack={goBack}
          />
        )}

        {currentView === View.TRIP && (
          <CalendarScreen />
        )}

        {currentView === View.ME && (
          <div className="flex flex-col items-center justify-center h-full px-8 text-center animate-in fade-in duration-500">
            <div className="w-24 h-24 rounded-full bg-white border-2 border-primary mb-4 flex items-center justify-center overflow-hidden shadow-xl">
                <span className="material-symbols-outlined text-4xl text-slate-300">person</span>
            </div>
            <h3 className="text-xl font-black mb-2 text-slate-900 italic tracking-tighter">我的足迹</h3>
            <div className="w-full h-2.5 bg-slate-200 rounded-full mb-2 overflow-hidden">
                <div className="w-1/3 h-full bg-cyan-blue-gradient shadow-lg"></div>
            </div>
            <p className="text-slate-500 text-[10px] mb-6 uppercase tracking-[0.3em] font-black">Exploring 32% of Route Zero</p>
            <div className="grid grid-cols-2 gap-4 w-full">
                <div className="p-5 rounded-[28px] bg-white border border-slate-100 shadow-xl">
                    <p className="text-primary font-black text-3xl">12</p>
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">Visited</p>
                </div>
                <div className="p-5 rounded-[28px] bg-white border border-slate-100 shadow-xl">
                    <p className="text-secondary font-black text-3xl">3</p>
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">Booked</p>
                </div>
            </div>
          </div>
        )}
      </main>

      <BottomNav 
        currentView={currentView} 
        onViewChange={(view) => {
          if (view !== View.COMMUNITY && 
              view !== View.ROAD_BOOK && 
              view !== View.ROAD_SEGMENT_DETAIL && 
              view !== View.STATION_LIST &&
              view !== View.STATION_DETAIL &&
              view !== View.STAY_DETAIL &&
              view !== View.INTEREST_DETAIL &&
              view !== View.STAY_LIST) {
            setCurrentView(view);
            setActiveCommunity(null);
            setSelectedRoadBook(null);
            setSelectedRoadSegment(null);
            setSelectedStation(null);
            setSelectedStay(null);
            setSelectedInterest(null);
          }
        }} 
      />
    </div>
  );
};

export default App;
