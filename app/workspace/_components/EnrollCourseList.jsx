"use client";

import React from 'react';
import axios from 'axios';
import EnrollCourseCard2 from './EnrolledCourseCard2';
import { toast } from 'sonner';

const EnrollCourseList = ({ enrolledCourses, onDataChange }) => {
  const handleDeleteEnrolledCourse = async (enrollmentId) => {
    try {
      const response = await axios.delete('/api/delete-course', {
        data: { enrollmentId: enrollmentId }
      });

      if (response.data.success) {
        toast.success("Course removed successfully!");
        onDataChange();
      } else {
        toast.error("Failed to remove course.");
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to remove course.');
    }
  };

  if (enrolledCourses.length === 0) {
    return null;
  }

  return (
    <div className='space-y-4'>
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className='text-3xl font-bold tracking-tight text-white/90 mb-2'>Continue Learning</h2>
          <p className="text-base text-white/40 font-light">Pick up where you left off</p>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {enrolledCourses.map((course) => (
          <EnrollCourseCard2
            key={course.enrollCourse.id}
            course={course.courses}
            enrollCourse={course.enrollCourse}
            onDelete={() => handleDeleteEnrolledCourse(course.enrollCourse.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default EnrollCourseList;
