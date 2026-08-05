import { CaseStudyPage, type CaseStudy } from "@/components/CaseStudyPage";
import collaborativeImage from "@/assets/Project_Images/RMB1D.png";
import enterpriseImage from "@/assets/Project_Images/Impl1D.png";
import wasteImage from "@/assets/Project_Images/Abfallentsorgung1D.png";

const studies: CaseStudy[] = [
  { title: "Collaborative Construction Planning", context: "Replace fragmented Excel-based planning with a collaborative cloud-based SaaS platform while supporting complex construction workflows across multiple stakeholders.", contribution: "I translate complex planning workflows into intuitive user experiences by designing end-to-end interaction concepts, high-fidelity prototypes, and a scalable design system.", outcome: "A unified user experience that simplifies planning, improves collaboration, and establishes a scalable foundation for future product development.", image: collaborativeImage, imageAlt: "Collaborative construction planning interface" },
  { title: "Enterprise Construction Management", context: "Improve the usability of RIB 4.0 by addressing complex workflows and creating an interface tailored to internal construction management processes.", contribution: "I design a custom frontend overlay that simplifies navigation, visualizes complex information, and aligns the interface with real user workflows.", outcome: "A streamlined user experience that reduces complexity, increases efficiency, and integrates seamlessly with the existing enterprise platform.", image: enterpriseImage, imageAlt: "Enterprise construction management interface" },
  { title: "Waste Disposal & Material Tracking", context: "Explore a digital platform for waste disposal and material tracking that supports transparent reporting, regulatory compliance, and efficient recycling workflows.", contribution: "I contribute to the solution concept by designing dashboard concepts, interaction patterns, and information architecture based on business requirements.", outcome: "The concept demonstrates how a user-centered platform can improve data transparency, simplify operational workflows, and provide a scalable foundation for future product development.", image: wasteImage, imageAlt: "Waste disposal and material tracking dashboard" },
];

export default function IndustryPage() { return <CaseStudyPage title="Industry" studies={studies} />; }
