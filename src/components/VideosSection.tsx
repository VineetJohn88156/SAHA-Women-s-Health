import React, { useState } from 'react';
import { Play, Youtube, Eye, Clock, X } from 'lucide-react';
import { Language, Video } from '../types';
import { videosData } from '../data/videos';
import { translations } from '../data/translations';

interface VideosSectionProps {
  lang: Language;
}

export const VideosSection: React.FC<VideosSectionProps> = ({ lang }) => {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const t = translations[lang].videos;

  return (
    <section id="videos" className="py-20 bg-gradient-to-b from-white via-purple-50/40 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-red-600 bg-red-100 px-3.5 py-1.5 rounded-full border border-red-200 inline-flex items-center space-x-1.5">
            <Youtube className="w-4 h-4 text-red-600 fill-red-600" />
            <span>{t.sectionBadge}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium">
            {t.subtitle}
          </p>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 px-4 py-2 rounded-full transition-colors mt-2"
          >
            <Youtube className="w-4 h-4 text-red-600 fill-red-600" />
            <span>{t.subscribeChannel}</span>
          </a>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videosData.map((vid) => (
            <div
              key={vid.id}
              onClick={() => setActiveVideo(vid)}
              className="bg-white rounded-3xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                
                {/* Thumbnail Preview Area */}
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/60 to-pink-900/40 flex items-center justify-center">
                    <span className="text-4xl opacity-30">🌸</span>
                  </div>

                  {/* Play Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Category Tag */}
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-md">
                    {vid.category}
                  </div>

                  {/* Duration Tag */}
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{vid.duration}</span>
                  </div>
                </div>

                {/* Video Info */}
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-gray-900 text-sm line-clamp-2 group-hover:text-purple-700 transition-colors">
                    {vid.title}
                  </h3>

                  <div className="flex items-center space-x-2 text-xs text-gray-400 font-medium pt-1">
                    <Eye className="w-3.5 h-3.5 text-gray-400" />
                    <span>{vid.views}</span>
                  </div>
                </div>

              </div>

              {/* Card Footer Link */}
              <div className="p-5 pt-0 text-xs font-bold text-red-600 flex items-center space-x-1 group-hover:underline">
                <Play className="w-3.5 h-3.5 fill-red-600" />
                <span>{t.watchVideo}</span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Player Popup */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative border border-purple-100">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-10 text-white bg-black/60 hover:bg-black/80 p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Player Container */}
            <div className="relative aspect-video bg-black flex items-center justify-center text-white">
              <div className="text-center p-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-red-600 text-white mx-auto flex items-center justify-center shadow-lg">
                  <Play className="w-8 h-8 fill-white ml-1" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">{activeVideo.title}</h4>
                  <p className="text-xs text-gray-300 mt-1">
                    Educational Women's Healthcare Content by Dr. Payal
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Bottom Bar */}
            <div className="p-6 bg-purple-50 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                  {activeVideo.category}
                </span>
                <p className="text-xs text-gray-600 font-medium">
                  {activeVideo.views} • {activeVideo.duration}
                </p>
              </div>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 text-white text-xs font-bold px-4 py-2.5 rounded-full hover:bg-red-700 transition-colors flex items-center space-x-1.5"
              >
                <Youtube className="w-4 h-4 fill-white" />
                <span>Subscribe on YouTube</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
