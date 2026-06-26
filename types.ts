/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Course {
  id: string;
  title: string;
  platform: string;
  platformLogo: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  description: string;
  certificateAvailable: boolean;
  officialCourseURL: string;
  thumbnail: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface RoadmapNode {
  id: string;
  label: string;
  description: string;
  type: 'topic' | 'milestone' | 'resource';
  parentId?: string;
  recommendedCerts?: string[];
  practiceLinks?: { label: string; url: string }[];
  documentation?: { label: string; url: string }[];
  miniProjects?: { title: string; description: string }[];
  majorProjects?: { title: string; description: string }[];
  youtubePlaylists?: { title: string; url: string }[];
}

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  estimatedDuration: string;
  nodes: RoadmapNode[];
}

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface UserProgress {
  completedTopics: { [roadmapId: string]: string[] }; // Map of roadmapId to list of completed node IDs
  savedCourses: string[]; // List of course IDs
  streakCount: number;
  lastActiveDate: string;
  recentlyVisited: string[]; // List of course IDs
  activityLogs?: ActivityLog[]; // List of student activity logs
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  progress: UserProgress;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface DiscussionMessage {
  id: string;
  courseId: string;
  userName: string;
  userEmail: string;
  message: string;
  createdAt: string;
}
