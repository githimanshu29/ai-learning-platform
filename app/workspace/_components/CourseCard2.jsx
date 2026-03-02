"use client";

import React, { useState } from 'react';
import { LoaderCircle, PlayCircle, Settings, Trash2, BookOpen } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { toast } from 'sonner';

const CourseCard = ({ course, onEnrollSuccess, onDelete }) => {
  const [loading, setLoading] = useState(false);

  const Course = course?.courseJson;
  const courseHasContent = course?.courseContent?.length > 0;

  const getIconForCourse = (title) => {
    const lowerTitle = (title || "").toLowerCase();
    if (lowerTitle.includes('next')) return 'https://cdn.worldvectorlogo.com/logos/next-js.svg';
    if (lowerTitle.includes('python')) return 'https://cdn.worldvectorlogo.com/logos/python-5.svg';
    if (lowerTitle.includes('react')) return 'https://cdn.worldvectorlogo.com/logos/react-2.svg';
    if (lowerTitle.includes('java')) return 'https://cdn.worldvectorlogo.com/logos/java-4.svg';
    return 'https://cdn.worldvectorlogo.com/logos/artificial-intelligence-ai-5.svg';
  };

  const iconUrl = Course?.image || getIconForCourse(Course?.name);

  const onEnrollCourse = async () => {
    try {
      setLoading(true);
      const result = await axios.post('/api/enroll-course', {
        courseId: course?.cid,
      });

      if (result.data.res) {
        toast.warning('Already enrolled in this course');
      } else {
        toast.success("Successfully enrolled!");
        if (onEnrollSuccess) {
          onEnrollSuccess();
        }
      }
    } catch (e) {
      toast.error("Error enrolling. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group relative bg-[#09090b] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-white/10 hover:shadow-[0_8px_30px_rgba(0,0,0,0.8)] h-full flex flex-col">
      {/* Subtle top glow effect on hover */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="p-6 flex flex-col flex-1 relative z-10">
        <div className="flex items-start justify-between mb-5">
          <span className={`inline-flex px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full backdrop-blur-sm transition-colors duration-300 ${courseHasContent
            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-500/20'
            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:bg-amber-500/20'
            }`}>
            {courseHasContent ? 'Ready' : 'Setup Required'}
          </span>
          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center p-2.5 backdrop-blur-md border border-white/5 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500 shadow-inner">
            <img
              src={iconUrl}
              alt={Course?.name || "Course Icon"}
              className="w-full h-full object-contain filter drop-shadow-md"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/48x48/1e293b/ffffff?text=AI';
              }}
            />
          </div>
        </div>

        <h3 className="text-xl font-medium text-white/90 mb-2 line-clamp-2 group-hover:text-white transition-colors duration-300">
          {Course?.name || "Untitled Course"}
        </h3>

        <p className="text-sm text-white/40 mb-6 line-clamp-2 flex-grow font-light leading-relaxed">
          {Course?.description || "No description available."}
        </p>

        <div className="flex items-center gap-2 mb-6 text-[13px] text-white/30 font-medium tracking-wide">
          <BookOpen className="w-4 h-4" />
          <span>{Course?.noOfChapters || 0} Chapters</span>
        </div>

        <div className="space-y-3 mt-auto">
          {courseHasContent ? (
            <>
              <button
                onClick={onEnrollCourse}
                disabled={loading}
                className="w-full px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white disabled:opacity-50 text-sm font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transform active:scale-[0.98]"
              >
                {loading ? (
                  <LoaderCircle className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <PlayCircle className="w-4 h-4" />
                    Enroll
                  </>
                )}
              </button>
              <button
                onClick={onDelete}
                className="w-full px-4 py-2 bg-transparent border border-white/5 hover:border-red-500/30 hover:bg-red-500/10 text-white/50 hover:text-red-400 text-sm font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group/btn"
              >
                <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                Delete Course
              </button>
            </>
          ) : (
            <>
              <Link href={`/workspace/edit-course/${course?.cid}`} className="block">
                <button className="w-full px-4 py-2.5 bg-indigo-600/90 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(79,70,229,0.15)] hover:shadow-[0_0_25px_rgba(79,70,229,0.3)] transform active:scale-[0.98]">
                  <Settings className="w-4 h-4" />
                  Generate Content
                </button>
              </Link>
              <button
                onClick={onDelete}
                className="w-full px-4 py-2 bg-transparent border border-white/5 hover:border-red-500/30 hover:bg-red-500/10 text-white/50 hover:text-red-400 text-sm font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group/btn"
              >
                <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                Delete Course
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
