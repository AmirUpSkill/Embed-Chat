"use client";

import { useState, useRef } from "react";
import { CopilotPopup, CopilotKitCSSProperties } from "@copilotkit/react-ui";
import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { SagebaseContextProvider } from "@/components/SagebaseContextProvider";
import { Header } from "@/components/ui/Header";
import { HeroSection } from "@/components/ui/HeroSection";
import { VideoDemo } from "@/components/ui/VideoDemo";
import { BookDemoWidget } from "@/components/ui/BookDemoWidget";

export default function Home() {
  const [currentSection, setCurrentSection] = useState("hero");
  const copilotMessagesRef = useRef<HTMLDivElement>(null);

  // --- Helper Function to open Cal.com in new tab ---
  const handleBookDemoClick = () => {
    window.open("https://cal.com/amir-abdallah-jkneis", "_blank", "noopener,noreferrer");
  };

  // --- Expose current section to AI ---
  useCopilotReadable({
    description: "Current page section the user is viewing",
    value: currentSection,
  });

  // --- Action: Book Demo with Human-in-the-Loop Confirmation ---
  useCopilotAction({
    name: "bookDemo",
    description: "Book a demo for Sagebase. Shows a confirmation widget before opening the scheduling calendar.",
    handler: async () => {
      // This will be handled by the render function below
      return "I've prepared the demo booking confirmation for you. Please click the button below to proceed.";
    },
    render: ({ status, args, result }) => {
      // Show the widget when the action is executing or completed
      if (status === "executing" || status === "complete") {
        return (
          <BookDemoWidget 
            onBookDemoClick={() => {
              window.open("https://cal.com/amir-abdallah-jkneis", "_blank", "noopener,noreferrer");
            }} 
          />
        );
      }
      // Return empty fragment instead of null to satisfy TypeScript
      return <></>;  
    },
  });

  // --- Action: Start Free Trial ---
  useCopilotAction({
    name: "startFreeTrial",
    description: "Start a free trial of Sagebase",
    parameters: [
      { name: "email", type: "string", required: true },
      { name: "teamSize", type: "string", required: false },
    ],
    handler: async ({ email, teamSize }) => {
      console.log(`Starting free trial for ${email} with team size ${teamSize}`);
      return `Free trial started successfully! Check your email at ${email} for next steps.`;
    },
  });

  // --- Action: Navigate to Section ---
  useCopilotAction({
    name: "navigateToSection",
    description: "Navigate to a specific section of the landing page",
    parameters: [
      { name: "section", type: "string", required: true, enum: ["hero", "demo"] },
    ],
    handler: async ({ section }) => {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setCurrentSection(section);
        return `Navigated to the ${section} section`;
      }
      return `Section ${section} not found`;
    },
  });

  return (
    <main className="min-h-screen bg-gradient-sagebase-subtle">
      {/* --- Provides all the FAQ, pricing, etc. data to the AI assistant --- */}
      <SagebaseContextProvider />

      {/* --- Render the UI components --- */}
      <Header setCurrentSection={setCurrentSection} onBookDemoClick={handleBookDemoClick} />
      <HeroSection setCurrentSection={setCurrentSection} onBookDemoClick={handleBookDemoClick} />
      <VideoDemo />

      {/* --- Your AI Copilot with Purple Gradient Theme --- */}
      <div
        style={
          {
            "--copilot-kit-primary-color": "#6C2FFF",
            "--copilot-kit-contrast-color": "#FFFFFF",
            "--copilot-kit-background-color": "#FFFFFF",
            "--copilot-kit-input-background-color": "#F3F4FF",
            "--copilot-kit-secondary-color": "#FFFFFF",
            "--copilot-kit-secondary-contrast-color": "#333333",
            "--copilot-kit-separator-color": "rgba(108,47,255,0.2)",
            "--copilot-kit-muted-color": "#8B92A0",
          } as CopilotKitCSSProperties
        }
      >
        <CopilotPopup
          instructions={`
            You are an AI assistant for Sagebase, a knowledge management platform for software development teams.
            You have comprehensive knowledge about Sagebase including features, pricing, security, and benefits.
            
            You can help users by:
            1. Answering questions about Sagebase features, pricing, and capabilities
            2. Booking demos using the bookDemo action - IMPORTANT: When a user asks to book a demo or schedule a meeting, ALWAYS use the bookDemo action to show them a confirmation widget
            3. Starting free trials using the startFreeTrial action
            4. Navigating to different sections using the navigateToSection action
            
            DEMO BOOKING FLOW:
            - When a user asks to "book a demo", "schedule a meeting", "book a call", or similar requests, IMMEDIATELY call the bookDemo action
            - The action will display a confirmation widget with a button for the user to confirm
            - Once they click the confirmation button, Cal.com will open in a new tab
            - Always be proactive and call the bookDemo action without asking for additional confirmation first
            
            Be helpful, concise, and proactive in suggesting actions.
            Always provide context about what Sagebase can do for the user before suggesting a demo.
          `}
          labels={{
            title: "Sagebase Assistant",
            initial: "Ask me anything about Sagebase!",
            placeholder: "e.g., Can you book a demo for me?",
          }}
          defaultOpen={false}
          shortcut="/"
          className="copilot-popup-container"
        />
      </div>
    </main>
  );
}