import type { Role } from "@/types";

/** Most recent first. Each role expands to show its bullets. */
export const experience: Role[] = [
  {
    company: "Capgemini",
    title: "Software Engineer Full Time",
    start: "December 2022",
    end: "December 2024",
    location: "Mumbai",
    bullets: [
      "Designed, built, and operated scalable Java (Spring Boot) and NodeJS/ExpressJS backend microservices for enterprise workflows,sustaining 99.99% service availability in production.",
      "Optimized PostgreSQL queries and fixed PostgreSQL BDR data synchronization failures and concurrent access conflicts, lifting systemuptime by 20%.",
      "Built Angular frontends on Spring Boot REST APIs, including a real-time Smart Parking Management System with collision-free booking, cutting user interaction latency by 35%",
    ],
  },

];
