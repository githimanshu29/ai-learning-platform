"use client";

import { Button } from '@/components/ui/button';
import React from 'react';
import AddNewCourseDialog from "./AddNewCourseDialog";
import CourseCard2 from './CourseCard2';
import { toast } from 'sonner';
import axios from 'axios';
import { Plus, BookOpen } from 'lucide-react';

const CourseList = ({ courseList, onDataChange }) => {
  const handleCourseEnrolled = () => {
    onDataChange();
  };

  const DeleteCourse = async (courseId) => {
    try {
      const response = await axios.delete('/api/delete-unenrolled-course', {
        data: { courseId }
      });

      if (response.data.success) {
        toast.success("Course deleted successfully!");
        onDataChange();
      } else {
        toast.error("Failed to delete course.");
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to delete course.');
    }
  };

  if (courseList?.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center p-16 border border-white/5 rounded-3xl bg-[#09090b] shadow-inner relative overflow-hidden group'>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-transparent opacity-50 transition-opacity duration-700 group-hover:opacity-100" />
        <div className="w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.03)] backdrop-blur-md relative z-10 group-hover:scale-105 transition-transform duration-500">
          <BookOpen className="w-10 h-10 text-white/60" />
        </div>
        <h3 className='text-2xl font-semibold text-white/90 mb-3 relative z-10 tracking-tight'>No Courses Yet</h3>
        <p className="text-white/40 mb-10 text-center max-w-md relative z-10 font-light text-base leading-relaxed">
          Start your learning journey by creating your first AI-powered course that adapts to you.
        </p>
        <AddNewCourseDialog>
          <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white px-8 py-6 rounded-2xl font-semibold shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300 relative z-10 group/btn">
            <Plus className="w-5 h-5 mr-3 group-hover/btn:scale-125 transition-transform" />
            Create Your First Course
          </Button>
        </AddNewCourseDialog>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className='text-3xl font-bold tracking-tight text-white/90 mb-2'>My Courses</h2>
          <p className="text-base text-white/40 font-light">Manage and explore your learning materials</p>
        </div>
        <AddNewCourseDialog>
          <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white px-6 py-5 rounded-xl text-sm font-semibold shadow-[0_0_15px_rgba(99,102,241,0.2)] hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all duration-300 group">
            <Plus className="w-4 h-4 mr-2 group-hover:scale-125 transition-transform" />
            New Course
          </Button>
        </AddNewCourseDialog>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {courseList.map((course) => (
          <CourseCard2
            key={course.cid}
            course={course}
            onEnrollSuccess={handleCourseEnrolled}
            onDelete={() => DeleteCourse(course.cid)}
          />
        ))}
      </div>
    </div>
  );
};

export default CourseList;
