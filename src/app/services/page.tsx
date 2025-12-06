import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Code, Lightbulb, BookOpen } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Software Engineering Consultation",
    description: "Leverage my industry experience to solve complex software challenges. I provide expert guidance on best practices, code quality, and system performance to help your team build robust and scalable applications."
  },
  {
    icon: BookOpen,
    title: "Course Instruction & Training",
    description: "Customized training sessions and courses for teams and individuals. Covering topics from fundamental programming to advanced software architecture, delivered with an academic-professional approach."
  },
  {
    icon: Lightbulb,
    title: "Software Project Guidance",
    description: "Get expert mentorship for your software projects. I offer guidance on project planning, architecture design, and execution strategies to ensure your project's success from concept to completion."
  },
  {
    icon: BrainCircuit,
    title: "AI & Architecture Consultation",
    description: "Navigate the complexities of AI integration and modern software architecture. I provide strategic advice on implementing AI solutions and designing resilient, future-proof systems."
  }
];

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Our Services</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Expert guidance at the intersection of software engineering and academia.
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
