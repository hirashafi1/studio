import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Presentation, GraduationCap, Zap } from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Technical Consultant",
    description: "Leveraging expertise in the full software development lifecycle to provide end-to-end technical guidance, from architecture and design to deployment and maintenance of scalable software solutions."
  },
  {
    icon: Presentation,
    title: "Training and L&D",
    description: "Designing and delivering targeted corporate training programs and Learning & Development initiatives focused on enhancing technical competencies and fostering a culture of continuous learning."
  },
  {
    icon: GraduationCap,
    title: "Teaching",
    description: "Delivering engaging academic instruction on a range of computer science topics, including Software Engineering, Machine Learning, and AI, to prepare the next generation of tech professionals."
  },
  {
    icon: Zap,
    title: "Performance Coaching",
    description: "Offering personalized coaching and mentorship to tech professionals, focusing on skill development, career growth, and navigating the challenges of the software engineering industry."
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
