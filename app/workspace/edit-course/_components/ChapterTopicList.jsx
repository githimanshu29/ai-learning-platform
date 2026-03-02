"use client";

import { Gift, CheckCircle, Circle } from 'lucide-react';
import React from 'react';

const ChapterTopicList = ({ course }) => {
  const courseLayout = course.courseJson;

  const handleFinishClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className='py-12'>
      <div className="mb-12 text-center">
        <h2 className='font-bold text-4xl text-white mb-2'>Course Roadmap</h2>
        <p className="text-gray-400">Your structured learning path</p>
      </div>

      <div className='max-w-4xl mx-auto relative'>
        {/* Vertical Timeline Line */}
        <div className='absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 transform -translate-x-1/2 hidden md:block' />

        {courseLayout?.chapters.map((chapter, chapterIndex) => (
          <div key={chapterIndex} className='relative mb-16'>
            {/* Chapter Card */}
            <div className='flex flex-col md:flex-row items-center gap-8'>
              {/* Left Side (odd chapters) */}
              <div className={`flex-1 ${chapterIndex % 2 === 0 ? 'md:text-right' : 'md:order-2'}`}>
                <div className='inline-block'>
                  <div className='p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 border border-indigo-500/50 shadow-xl hover:shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-1'>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="px-3 py-1 rounded-full bg-white/20 text-white text-sm font-semibold">
                        Chapter {chapterIndex + 1}
                      </div>
                      <div className="text-white/70 text-sm">{chapter?.duration}</div>
                    </div>
                    <h3 className='font-bold text-xl text-white mb-2'>{chapter.chapterName}</h3>
                    <p className='text-indigo-100 text-sm'>{chapter?.topics?.length} Topics</p>
                  </div>
                </div>
              </div>

              {/* Center Node */}
              <div className='relative z-10 flex-shrink-0'>
                <div className='w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-4 border-slate-950 flex items-center justify-center shadow-lg'>
                  <span className='text-white font-bold text-xl'>{chapterIndex + 1}</span>
                </div>
              </div>

              {/* Right Side (even chapters) */}
              <div className={`flex-1 ${chapterIndex % 2 === 0 ? 'md:order-2' : ''}`}>
                {/* Topics List */}
                <div className='space-y-3'>
                  {chapter?.topics.map((topic, topicIndex) => (
                    <div 
                      key={topicIndex}
                      className='flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-x-1'
                    >
                      <Circle className='w-4 h-4 text-indigo-400 flex-shrink-0' />
                      <span className='text-gray-300 text-sm'>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Completion Badge (last chapter) */}
            {chapterIndex === courseLayout?.chapters.length - 1 && (
              <div className='flex justify-center mt-12'>
                <div className='relative'>
                  <div className='absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-xl opacity-50' />
                  <div className='relative p-6 rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 border-4 border-slate-950 shadow-2xl'>
                    <Gift className='w-12 h-12 text-white' />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Finish Button */}
        <div className='flex justify-center mt-12'>
          <button
            onClick={handleFinishClick}
            className='px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2'
          >
            <CheckCircle className='w-5 h-5' />
            Complete Setup
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChapterTopicList;
