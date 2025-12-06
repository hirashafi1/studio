import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Code, Lightbulb, BookOpen, GanttChart, Brush } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Full-cycle software development services using Python, HTML/CSS, and SQL. From initial concept and design to deployment and maintenance, I build scalable and robust applications tailored to your business rules."
  },
  {
    icon: BookOpen,
    title: "Corporate Training & L&D",
    description: "As a certified L&D Specialist and Coach, I offer customized training on topics like Software Project Management, Machine Learning, and Programming Fundamentals to enhance your team's technical skills."
  },
  {
    icon: GanttChart,
    title: "Technical Project Management",
    description: "With experience in Jira, Bitbucket, and ClickUp, I provide project management expertise to guide your software projects, ensuring they are delivered on time and align with your strategic business goals."
  },
  {
    icon: Brush,
    title: "UI/UX & Responsive Design",
    description: "Certified in UI/UX for Responsive Design, I create intuitive and visually appealing user interfaces using tools like Figma, ensuring a seamless user experience across all devices."
  }
];

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">My Services</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Offering professional services that merge industry expertise with academic rigor.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <Card key={index} className="flex flex-col text-center items-center transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="items-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <service.icon className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-xl pt-4">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm flex-grow">
              <p>{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
