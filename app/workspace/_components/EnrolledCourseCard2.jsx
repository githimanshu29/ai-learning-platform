"use client";

import React, { useState } from 'react';
import { LoaderCircle, PlayCircle, Settings, Trash2, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

const EnrolledGlassCard = ({ course, enrollCourse, onDelete }) => {
    const [loading, setLoading] = useState(false);

    if (!course || !enrollCourse) {
        return null;
    }

    const CourseJson = course.courseJson;

    const CalculatePerProgress = () => {
        if (!course?.courseContent || course.courseContent.length === 0) {
            return 0;
        }
        const completedChapters = enrollCourse?.completedChapters;
        let completedLength = 0;
        try {
            const parsed = Array.isArray(completedChapters) ? completedChapters : (completedChapters ? JSON.parse(completedChapters) : []);
            completedLength = parsed.length;
        } catch (e) { }

        return Math.floor((completedLength / course.courseContent.length) * 100);
    };

    const progress = CalculatePerProgress();

    const getIconForCourse = (title) => {
        const lowerTitle = (title || "").toLowerCase();
        if (lowerTitle.includes('next')) return 'https://cdn.worldvectorlogo.com/logos/next-js.svg';
        if (lowerTitle.includes('python')) return 'https://cdn.worldvectorlogo.com/logos/python-5.svg';
        if (lowerTitle.includes('react')) return 'https://cdn.worldvectorlogo.com/logos/react-2.svg';
        if (lowerTitle.includes('java')) return 'https://cdn.worldvectorlogo.com/logos/java-4.svg';
        return 'https://cdn.worldvectorlogo.com/logos/artificial-intelligence-ai-5.svg';
    };

    const iconUrl = CourseJson?.image || getIconForCourse(CourseJson?.name);

    return (
        <div className="group relative bg-[#09090b] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-white/10 hover:shadow-[0_8px_30px_rgba(0,0,0,0.8)] h-full flex flex-col">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="p-6 flex flex-col flex-1 relative z-10">
                <div className="flex items-start justify-between mb-5">
                    <span className="inline-flex px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full backdrop-blur-sm transition-colors duration-300 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500/20">
                        Enrolled
                    </span>
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center p-2.5 backdrop-blur-md border border-white/5 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500 shadow-inner">
                        <img
                            src={iconUrl}
                            alt={CourseJson?.name || "Course Icon"}
                            className="w-full h-full object-contain filter drop-shadow-md"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/48x48/1e293b/ffffff?text=AI';
                            }}
                        />
                    </div>
                </div>

                <h3 className="text-xl font-medium text-white/90 mb-2 line-clamp-2 group-hover:text-white transition-colors duration-300">
                    {CourseJson?.name || "Untitled Course"}
                </h3>

                <p className="text-sm text-white/40 mb-6 line-clamp-2 flex-grow font-light leading-relaxed">
                    {CourseJson?.description || "No description available."}
                </p>

                <div className="mb-6">
                    <div className="flex justify-between items-center text-[13px] text-white/50 mb-2 font-medium tracking-wide">
                        <span>Progress</span>
                        <span className="text-white/80">{progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <div className="space-y-3 mt-auto">
                    <Link href={'/workspace/view-course/' + course?.cid} className="block">
                        <button
                            className="w-full px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transform active:scale-[0.98]"
                        >
                            <PlayCircle className="w-4 h-4" />
                            Continue Learning
                        </button>
                    </Link>
                    <button
                        onClick={onDelete}
                        className="w-full px-4 py-2 bg-transparent border border-white/5 hover:border-red-500/30 hover:bg-red-500/10 text-white/50 hover:text-red-400 text-sm font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                    >
                        <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                        Delete Course
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EnrolledGlassCard;