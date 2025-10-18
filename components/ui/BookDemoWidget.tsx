"use client";

import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

interface BookDemoWidgetProps {
  onBookDemoClick: () => void;
}

export function BookDemoWidget({ onBookDemoClick }: BookDemoWidgetProps) {
  return (
    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-4 my-3 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
          <Calendar className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Book a Demo</h3>
          <p className="text-sm text-gray-600">Schedule a 30-minute personalized demo</p>
        </div>
      </div>
      <Button 
        onClick={onBookDemoClick}
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg font-medium shadow-sm transition-all duration-200 flex items-center justify-center gap-2"
      >
        Open Calendar
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
}