

"use client";

import React, { useContext, useState } from "react";
import { CheckCircle2, Lock, BookOpen, ChevronRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SelectedChapterIndexContext } from "@/context/SelectedChapterIndexContext";

const ChapterListSidebar = ({ courseInfo, onChapterSelect }) => {
  const courseContent = courseInfo?.courses?.courseContent;
  const { selectedChapterIndex, setSelectedChapterIndex } = useContext(SelectedChapterIndexContext);
  const [activeTopicIndex, setActiveTopicIndex] = useState(0);

  const handleChapterSelect = (index) => {
    setSelectedChapterIndex(index);
    if (onChapterSelect) {
      onChapterSelect(index);
    }
  };

  const rawCompleted = courseInfo?.enrollCourse?.completedChapters;
  let completedChapters = [];
  try {
    completedChapters = Array.isArray(rawCompleted) ? rawCompleted : (rawCompleted ? JSON.parse(rawCompleted) : []);
  } catch (e) {
    completedChapters = [];
  }

  const progress = courseContent?.length > 0
    ? Math.floor((completedChapters.length / courseContent.length) * 100)
    : 0;

  return (
    <div className="h-screen w-full md:w-80 bg-slate-950 border-r border-slate-800 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
            <BookOpen className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-lg text-white">Course Content</h2>
            <p className="text-sm text-gray-500">{courseContent?.length || 0} Chapters</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Progress</span>
            <span className="text-indigo-400 font-semibold">{progress}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chapters List */}
      <div className="flex-1 overflow-y-auto p-4">
        <Accordion
          className="w-full space-y-2"
          type="single"
          collapsible
          defaultValue={courseContent?.[0]?.courseData?.chapterName}
        >
          {courseContent?.map((chapter, index) => {
            const isCompleted = completedChapters.includes(index);
            const isActive = selectedChapterIndex === index;

            return (
              <AccordionItem
                value={chapter?.courseData?.chapterName}
                key={index}
                className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/50 hover:bg-slate-900 transition-colors"
              >
                <AccordionTrigger
                  onClick={() => handleChapterSelect(index)}
                  className={`px-4 py-3 hover:no-underline ${isActive
                      ? 'bg-indigo-500/10 text-indigo-300'
                      : 'text-gray-300 hover:text-white'
                    }`}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${isCompleted
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : isActive
                          ? 'bg-indigo-500/20 text-indigo-400'
                          : 'bg-slate-800 text-gray-500'
                      }`}>
                      {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
                    </div>
                    <span className="text-left flex-1 text-sm font-medium line-clamp-2">
                      {chapter?.courseData?.chapterName}
                    </span>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="px-4 pb-3">
                  <div className='space-y-1 mt-2'>
                    {chapter?.courseData?.content?.map((topic, topicIndex) => {
                      const isTopicActive = activeTopicIndex === topicIndex && isActive;

                      return (
                        <div
                          key={topicIndex}
                          onClick={() => setActiveTopicIndex(topicIndex)}
                          className={`group p-3 rounded-lg cursor-pointer transition-all duration-200 flex items-center gap-3 ${isTopicActive
                              ? 'bg-indigo-500/10 border border-indigo-500/30'
                              : 'hover:bg-slate-800 border border-transparent'
                            }`}
                        >
                          <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform ${isTopicActive ? 'text-indigo-400 rotate-90' : 'text-gray-600 group-hover:text-gray-400'
                            }`} />
                          <span className={`text-sm flex-1 line-clamp-2 ${isTopicActive ? 'text-white font-medium' : 'text-gray-400 group-hover:text-gray-300'
                            }`}>
                            {topic.topic}
                          </span>
                          {isTopicActive && (
                            <div className="w-2 h-2 rounded-full bg-indigo-400 flex-shrink-0 animate-pulse" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </div>
  );
};

export default ChapterListSidebar;
