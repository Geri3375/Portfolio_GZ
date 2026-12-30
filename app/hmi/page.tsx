import { CaseStudyPage, type CaseStudy } from "@/components/CaseStudyPage";
import scadaImage from "@/assets/Project_Images/W1D.svg";
import bioreactorImage from "@/assets/Project_Images/B1.png";
import medicalImage from "@/assets/Project_Images/Hi1_D.svg";
import coffeeImage from "@/assets/Project_Images/K1.svg";
import scadaDetails from "@/assets/Project_Images/W2D.svg";

const studies: CaseStudy[] = [
  {
    title: "Industrial SCADA UX Modernization",
    context: "Modernize the user experience of an industrial SCADA system while preserving its powerful functionality and flexibility.",
    contribution: "I redesign key operator workflows, establish reusable UI patterns, and develop a consistent design system for industrial control interfaces.",
    outcome: "A modern and coherent interface that improves usability, accelerates daily operations, and provides a scalable UX foundation.",
    screens: [{ src: scadaImage, alt: "Industrial SCADA control interface" }, { src: scadaDetails, alt: "SCADA operator workflow" }],
  },
  {
    title: "Laboratory Bioreactor",
    context: "Explore a user-centered HMI concept for a laboratory bioreactor to simplify process monitoring and parameter configuration in biotechnology environments.",
    contribution: "I develop interaction concepts, information architecture, and HMI layouts focused on efficient process control and intuitive operation.",
    outcome: "The concept highlights opportunities to improve usability and provides a foundation for future interface development.",
    screens: [{ src: bioreactorImage, alt: "Laboratory bioreactor HMI" }],
  },
  {
    title: "Medical Device UX Evaluation",
    context: "Evaluate the usability of a medical monitoring application for cerebral blood flow and oxygen metabolism analysis, focusing on usability, efficiency, and compliance with ISO 9241 principles.",
    contribution: "I conduct a heuristic UX review based on ISO 9241, perform exploratory usability testing, identify UX issues and software defects, and develop low-fidelity solution concepts for interaction, navigation, and information architecture.",
    outcome: "The review provides a structured set of prioritized UX recommendations and usability improvements, supporting future product optimization and compliance with established usability standards.",
    screens: [{ src: medicalImage, alt: "Medical monitoring application" }],
  },
  {
    title: "Commercial Coffee Machine",
    context: "Develop a premium HMI for a professional coffee machine that combines intuitive operation with a consistent brand experience.",
    contribution: "I design the visual interface elements in collaboration with an external design agency, ensuring consistency with the overall product and brand design.",
    outcome: "The interface concept establishes a cohesive visual language that supports intuitive operation and reinforces the premium product experience.",
    screens: [{ src: coffeeImage, alt: "Commercial coffee machine interface" }],
  },
];

export default function HmiPage() { return <CaseStudyPage title="HMI" studies={studies} />; }
