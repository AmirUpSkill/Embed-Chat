"use client";

import { useCopilotReadable } from "@copilotkit/react-core";
import { sagebaseFAQ, sagebaseFeatures, sagebasePricing, sagebaseTestimonials } from "@/lib/sagebase-data";

export function SagebaseContextProvider() {
  // ----  Provide comprehensive FAQ data to the Copilot ---
  useCopilotReadable({
    description: "Comprehensive FAQ about Sagebase, including questions and answers about features, pricing, integrations, and more",
    value: sagebaseFAQ.map(faq => ({
      question: faq.question,
      answer: faq.answer
    }))
  });

  // ---- Provide feature information to the Copilot ----
  useCopilotReadable({
    description: "Detailed information about Sagebase features",
    value: sagebaseFeatures.map(feature => ({
      name: feature.name,
      description: feature.description
    }))
  });

  // Provide pricing information to the Copilot
  useCopilotReadable({
    description: "Sagebase pricing plans and details",
    value: sagebasePricing.map(plan => ({
      name: plan.name,
      price: plan.price,
      period: plan.period,
      features: plan.features,
      popular: plan.popular
    }))
  });

  // ---- Provide testimonials to the Copilot ----
  useCopilotReadable({
    description: "Customer testimonials for Sagebase",
    value: sagebaseTestimonials.map(testimonial => ({
      name: testimonial.name,
      role: testimonial.role,
      content: testimonial.content
    }))
  });

  // Provide additional context about Sagebase
  useCopilotReadable({
    description: "General information about Sagebase",
    value: {
      companyName: "Sagebase",
      productType: "Knowledge Management Platform",
      targetAudience: "Software Development Teams",
      mainValueProp: "Automatically captures, filters, stores, and delivers knowledge your team needs—effortlessly",
      keyBenefits: [
        "Reduces knowledge loss when team members leave",
        "Saves time searching for information",
        "Improves onboarding for new team members",
        "Preserves institutional knowledge",
        "Enhances team collaboration"
      ],
      supportedIntegrations: [
        "GitHub", "GitLab", "Bitbucket", "Slack", "Microsoft Teams", 
        "Jira", "Confluence", "Notion", "Discord", "Stack Overflow"
      ],
      securityFeatures: [
        "End-to-end encryption",
        "GDPR and SOC 2 compliance",
        "Role-based access control",
        "On-premise deployment options"
      ]
    }
  });

  return null;
}
