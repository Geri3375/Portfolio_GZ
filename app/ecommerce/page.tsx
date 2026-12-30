import { CaseStudyPage, type CaseStudy } from "@/components/CaseStudyPage";
import workwearImage from "@/assets/Project_Images/W2D.svg";
import omnichannelImage from "@/assets/Project_Images/E1D,M.png";

const studies: CaseStudy[] = [
  { title: "Workwear Ordering Platform", context: "Explore a digital platform that enables employees to order workwear efficiently while supporting inventory management, role-based product availability, and logistics processes.", contribution: "I contribute to the solution concept by conducting user and domain research with logistics stakeholders and translating operational requirements into intuitive web and mobile interaction concepts.", outcome: "The concept demonstrates how a user-centered platform can simplify ordering processes, improve transparency, and provide a scalable foundation for future implementation.", image: workwearImage, imageAlt: "Workwear ordering platform" },
  { title: "Omnichannel Customer Experience", context: "Create a seamless omnichannel experience by connecting fragmented digital and physical customer journeys across multiple touchpoints.", contribution: "I design user journeys, interaction concepts, and high-fidelity prototypes that align customer needs with business and technical requirements.", outcome: "A consistent cross-channel experience that improves self-service, reduces service dependency, and supports a customer-centered digital ecosystem.", image: omnichannelImage, imageAlt: "Omnichannel e-commerce customer journey" },
];

export default function EcommercePage() { return <CaseStudyPage title="E-Commerce" studies={studies} />; }
