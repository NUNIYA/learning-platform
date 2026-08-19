import React from 'react';

export interface UserRegistrationData {
  role: 'parent' | 'student';
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  studentName: string;
  studentPhone?: string;
  grade: string;
  // Legacy fields (kept optional for backward compatibility)
  subjects?: string[];
  goals?: string;
  preferredDays?: string[];
  preferredTime?: string;
  tutoringType?: 'subject_specific' | 'multi_subject' | 'language_specialist';
  telebirrPhone?: string;
  telebirrPinVerified?: boolean;
  // Fields sent by the current RegistrationModal flow
  selectedSubjects?: string[];
  preferredSchedule?: string;
  paymentReference?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  grade: string;
  tutorName: string;
  tutorRole: string;
  subjects: string[];
  initialScore: number;
  currentScore: number;
  attendanceRate: number;
  punctualityRate: number;
  homeworkRate: number;
  parentSatisfaction: number;
  monthlyFee: number;
  paymentStatus: 'PAID' | 'PENDING';
  nextSessionTime: string;
}

export interface TutorProfile {
  id: string;
  name: string;
  level: 'Standard' | 'Senior' | 'Premium';
  subjects: string[];
  performanceScore: number;
  punctualityScore: number;
  attendanceScore: number;
  studentProgressScore: number;
  parentFeedbackScore: number;
  activeStudentsCount: number;
  monthlyHoursCompleted: number;
  estimatedEarnings: number;
}
