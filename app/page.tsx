"use client";

import { useState } from "react";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { SagebaseContextProvider } from "@/components/SagebaseContextProvider";
import { Header } from "@/components/ui/Header";
import { HeroSection } from "@/components/ui/HeroSection";
import { VideoDemo } from "@/components/ui/VideoDemo";

export default function Home() {
  const [currentSection, setCurrentSection] = useState("hero");

  // --- This context is still valuable for the AI assistant ----
  useCopilotReadable({
    description: "Current page section the user is viewing",
    value: currentSection,
  });

  // --- All your useCopilotAction hooks remain here ---
  useCopilotAction({
    name: "bookDemo",
    description: "Book a demo for Sagebase",
    parameters: [
      { name: "name", type: "string", required: true },
      { name: "email", type: "string", required: true },
      { name: "company", type: "string", required: false },
    ],
    handler: async ({ name, email, company }) => {
      console.log(`Booking demo for ${name} (${email}) from ${company}`);
      return `Demo booked successfully for ${name}! We'll contact you at ${email} soon.`;
    },
  });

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

  useCopilotAction({
    name: "navigateToSection",
    description: "Navigate to a specific section of the landing page",
    parameters: [{ name: "section", type: "string", required: true, enum: ["hero", "demo"] }],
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
      <Header setCurrentSection={setCurrentSection} />
      <HeroSection setCurrentSection={setCurrentSection} />
      <VideoDemo />
      
      {/* --- Your AI Copilot --- */}
      <CopilotPopup
        instructions={`
          You are an AI assistant for Sagebase, a knowledge management platform for software development teams.
          You have comprehensive knowledge about Sagebase including features, pricing, security, and benefits.
          You can help users by answering questions, booking demos (bookDemo), starting free trials (startFreeTrial), and navigating the page (navigateToSection).
          Be helpful, concise, and proactive in suggesting actions.
        `}
        labels={{
          title: "Sagebase Assistant",
          initial: "Ask me anything about Sagebase!",
          placeholder: "e.g., How does pricing work?",
        }}
        defaultOpen={false}
        shortcut="/"
        className="copilot-popup-container" 
      />
    </main>
  );
}