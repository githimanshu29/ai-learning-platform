"use client";

import { Button } from '@/components/ui/button';
import { SelectedChapterIndexContext } from '@/context/SelectedChapterIndexContext';
import { HomeIcon, Video, PlayCircle, ExternalLink, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import React, { useContext, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import YouTube from 'react-youtube';
import FloatingChatbot from './FloatingChatbot';

const ChapterContent = ({ courseInfo }) => {
  const { selectedChapterIndex } = useContext(SelectedChapterIndexContext);
  const courseContent = courseInfo?.courses?.courseContent;
  const courseId = courseInfo?.courses?.cid;
  const videoData = courseContent?.[selectedChapterIndex]?.youtubeVideo;
  const content = courseContent?.[selectedChapterIndex]?.courseData?.content;

  const { user } = useUser();
  const userEmail = user?.primaryEmailAddress?.emailAddress;

  const [activeChatTopic, setActiveChatTopic] = useState(null);

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative'>
      {/* Header */}
      <div className='sticky top-0 z-10 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800 px-6 py-4'>
        <div className='max-w-6xl mx-auto flex justify-between items-center'>
          <div className='flex-1'>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-2">
              <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              <span className="text-xs font-medium text-indigo-300">Chapter {selectedChapterIndex + 1}</span>
            </div>
            <h1 className='text-2xl md:text-3xl font-bold text-white line-clamp-1'>
              {courseContent?.[selectedChapterIndex]?.courseData?.chapterName}
            </h1>
          </div>
          <Link href={'/workspace'}>
            <Button className='bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-indigo-500/50 text-gray-300 hover:text-white transition-all duration-300 rounded-xl'>
              <HomeIcon className='h-5 w-5' />
            </Button>
          </Link>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-6 py-8 space-y-12'>
        {/* Related Videos Section */}
        {videoData && videoData.length > 0 && (
          <section>
            <div className='flex items-center gap-3 mb-6'>
              <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20">
                <Video className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h2 className='text-2xl font-bold text-white'>Related Videos</h2>
                <p className='text-sm text-gray-400'>Curated content to enhance your learning</p>
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {videoData?.map((video, index) => index < 3 && (
                <div
                  key={index}
                  className='group relative rounded-2xl overflow-hidden border border-slate-800 hover:border-red-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-500/10'
                >
                  <div className="relative aspect-video">
                    <YouTube
                      videoId={video?.videoId}
                      opts={{
                        width: '100%',
                        height: '100%',
                        playerVars: {
                          modestbranding: 1,
                        },
                      }}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Main Content Section */}
        <section>
          <div className='flex items-center gap-3 mb-6'>
            <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
              <PlayCircle className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h2 className='text-2xl font-bold text-white'>Chapter Content</h2>
              <p className='text-sm text-gray-400'>Comprehensive learning material</p>
            </div>
          </div>

          <div className='space-y-6'>
            {content?.map((data, index) => (
              <article
                key={index}
                className='group p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-indigo-500/30 rounded-2xl transition-all duration-300 relative'
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className='text-2xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors pr-6'>
                        {data?.topic}
                      </h3>
                      <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                    </div>
                  </div>

                  {/* AI Doubt Button next to heading */}
                  <button
                    onClick={() => setActiveChatTopic(data?.topic)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 hover:from-indigo-500 hover:to-purple-500 border border-indigo-500/20 hover:border-transparent text-indigo-300 hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.1)] hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] whitespace-nowrap self-start sm:self-center"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm font-semibold">AI Assistant</span>
                  </button>
                </div>

                <div
                  className='prose-custom'
                  dangerouslySetInnerHTML={{ __html: data?.htmlContent }}
                />
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Render AI Chat Overlay when a topic is selected */}
      {activeChatTopic && (
        <FloatingChatbot
          topicContext={activeChatTopic}
          courseId={courseId}
          userEmail={userEmail}
          onClose={() => setActiveChatTopic(null)}
        />
      )}

      {/* Enhanced Prose Styles */}
      <style jsx global>{`
        .prose-custom {
          color: #d1d5db;
          line-height: 1.8;
          font-size: 1.0625rem;
        }
        
        .prose-custom h1, .prose-custom h2, .prose-custom h3, 
        .prose-custom h4, .prose-custom h5, .prose-custom h6 {
          color: #ffffff;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
          line-height: 1.3;
        }
        
        .prose-custom h1 { font-size: 2rem; }
        .prose-custom h2 { font-size: 1.75rem; }
        .prose-custom h3 { font-size: 1.5rem; }
        
        .prose-custom p {
          margin-bottom: 1.25rem;
        }
        
        .prose-custom a {
          color: #6366f1;
          text-decoration: none;
          transition: color 0.2s;
          border-bottom: 1px solid transparent;
        }
        
        .prose-custom a:hover {
          color: #818cf8;
          border-bottom-color: #818cf8;
        }
        
        .prose-custom strong {
          color: #f9fafb;
          font-weight: 600;
        }
        
        .prose-custom em {
          color: #e5e7eb;
        }
        
        .prose-custom pre {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          color: #e2e8f0;
          padding: 1.5rem;
          border-radius: 1rem;
          overflow-x: auto;
          border: 1px solid #334155;
          margin: 1.5rem 0;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.3);
        }
        
        .prose-custom code {
          background-color: #334155;
          color: #f1f5f9;
          padding: 0.25rem 0.5rem;
          margin: 0;
          font-size: 0.9em;
          border-radius: 0.375rem;
          font-family: 'Courier New', monospace;
        }
        
        .prose-custom pre code {
          background-color: transparent;
          padding: 0;
          border-radius: 0;
        }
        
        .prose-custom ul, .prose-custom ol {
          padding-left: 1.75rem;
          margin: 1.25rem 0;
        }
        
        .prose-custom li {
          margin: 0.5rem 0;
        }
        
        .prose-custom li::marker {
          color: #6366f1;
        }
        
        .prose-custom blockquote {
          border-left: 4px solid #6366f1;
          padding-left: 1.5rem;
          margin: 1.5rem 0;
          color: #9ca3af;
          font-style: italic;
        }
        
        .prose-custom table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.5rem 0;
        }
        
        .prose-custom th, .prose-custom td {
          border: 1px solid #334155;
          padding: 0.75rem;
          text-align: left;
        }
        
        .prose-custom th {
          background-color: #1e293b;
          color: #f1f5f9;
          font-weight: 600;
        }
        
        .prose-custom tr:hover {
          background-color: #1e293b;
        }
        
        .prose-custom img {
          border-radius: 0.75rem;
          margin: 1.5rem 0;
          max-width: 100%;
          height: auto;
        }
        
        .prose-custom hr {
          border: none;
          height: 1px;
          background: linear-gradient(to right, transparent, #334155, transparent);
          margin: 2rem 0;
        }
      `}</style>
    </div>
  );
};

export default ChapterContent;

