"use client";
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Pencil, Share2 } from "lucide-react";

const steps = [
  {
    title: "Create Your Form",
    description: "Design your form by adding questions, options, and instructions. Keep it clear and concise for your users.",
    icon: <Pencil className="w-12 h-12 text-white" />,
    color: "bg-primary",
  },
  {
    title: "Edit & Customize",
    description: "Modify your form anytime. Add validations, change themes, and make it fit your style perfectly.",
    icon: <CheckCircle className="w-12 h-12 text-white" />,
    color: "bg-green-500",
  },
  {
    title: "Share & Collect Responses",
    description: "Share your form link with users. Track responses in real-time and analyze data efficiently.",
    icon: <Share2 className="w-12 h-12 text-white" />,
    color: "bg-blue-500",
  },
];

export default function HowItWorks() {
  return (
    <div className="py-16 px-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary">
        🚀 How It Works
      </h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
        Follow these simple steps to create, customize, and share your forms seamlessly. 
        Engage your audience and track responses effortlessly.
      </p>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
          >
            <div className={`p-6 rounded-full mb-6 ${step.color} flex items-center justify-center`}>
              {step.icon}
            </div>
            <h2 className="text-xl md:text-2xl font-bold mb-3">{step.title}</h2>
            <p className="text-gray-600">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
