"use client";

import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import CourseInfo from '../_components/CourseInfo.jsx';
import ChapterTopicList from '../_components/ChapterTopicList.jsx';
import { LoaderCircle } from 'lucide-react';

const EditCourse = ({ viewCourse = false }) => {
  const { courseId } = useParams();
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    if (courseId) {
      GetCourseInfo();
    } else {
      setLoading(false);
      setError("No course ID provided.");
    }
  }, [courseId]);

  const GetCourseInfo = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await axios.get(`/api/courses?courseId=${courseId}`);
      setCourse(result.data);
    } catch (err) {
      console.error("Error fetching course:", err);
      if (axios.isAxiosError(err) && err.response && err.response.status === 404) {
        setError("Course not found. Please check the URL.");
      } else {
        setError("Failed to fetch course details.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="flex flex-col items-center gap-4">
          <LoaderCircle className="animate-spin text-indigo-500 w-12 h-12" />
          <p className="text-gray-400">Loading course...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="text-center">
          <div className="p-4 rounded-full bg-red-500/10 border border-red-500/20 inline-block mb-4">
            <svg className="w-12 h-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Error Loading Course</h2>
          <p className="text-red-400 mb-6">{error}</p>
          <a href="/workspace" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-colors">
            Return to Workspace
          </a>
        </div>
      </div>
    );
  }

  if (!course || Object.keys(course).length === 0) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <p className="text-gray-500">No course data available.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container-responsive py-8 space-y-8">
        <CourseInfo course={course} viewCourse={viewCourse} />
        <ChapterTopicList course={course} />
      </div>
    </div>
  );
};

export default EditCourse;
