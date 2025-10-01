"use client";
import React from "react";
import { BookOpen, Video, FileText, Github, Users } from "lucide-react";

const materials = [
  // Tech / Coding
  {
    title: "DSA with C++ (Vivek's Repo)",
    description: "Complete repository of C++ programs for DSA, including arrays, trees, graphs, and more.",
    type: "github",
    icon: <Github className="w-10 h-10 text-primary" />,
    link: "https://github.com/viveksaha18/dsa-with-cpp",
  },
  {
    title: "LeetCode Solutions",
    description: "Practice LeetCode problems and improve your problem-solving skills.",
    type: "github",
    icon: <Github className="w-10 h-10 text-primary" />,
    link: "https://github.com/17tanya/Leetcode-Data-Structures-and-Algorithms",
  },
  {
    title: "GeeksforGeeks DSA Tutorial",
    description: "Learn Data Structures and Algorithms step by step from GeeksforGeeks.",
    type: "article",
    icon: <BookOpen className="w-10 h-10 text-primary" />,
    link: "https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/",
  },
  {
    title: "JavaScript Video Tutorials",
    description: "Learn JavaScript and DSA concepts through video tutorials.",
    type: "video",
    icon: <Video className="w-10 h-10 text-primary" />,
    link: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
  },

  // Non-tech / Career
  {
    title: "Interview Tips & Soft Skills",
    description: "Learn how to answer behavioral questions and impress interviewers.",
    type: "article",
    icon: <Users className="w-10 h-10 text-primary" />,
    link: "https://www.thebalancecareers.com/interview-tips-2058575",
  },
  {
    title: "Resume Writing Guide",
    description: "Tips to create a strong resume that stands out to recruiters.",
    type: "article",
    icon: <FileText className="w-10 h-10 text-primary" />,
    link: "https://novoresume.com/career-blog/resume-tips",
  },
  {
    title: "Productivity & Time Management",
    description: "Learn how to manage time effectively and boost productivity.",
    type: "article",
    icon: <BookOpen className="w-10 h-10 text-primary" />,
    link: "https://www.lifehack.org/articles/productivity/50-tips-to-increase-your-productivity.html",
  },
  {
    title: "Mindset & Motivation",
    description: "Resources to improve mindset, motivation, and confidence for career growth.",
    type: "video",
    icon: <Video className="w-10 h-10 text-primary" />,
    link: "https://www.youtube.com/watch?v=mgmVOuLgFB0",
  },
];

export default function LearningMaterials() {
  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-8 text-center">
        📚 Learning Materials
      </h1>
      <p className="text-center text-gray-600 mb-8">
        A curated collection of tech and non-tech resources to help you grow your skills and career.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {materials.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 border rounded-2xl shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center gap-4 bg-white"
          >
            {item.icon}
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-gray-600">{item.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
