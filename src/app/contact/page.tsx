import { ContactForm } from "@/components/contact-form";
import { Mail, Phone, Linkedin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Get In Touch</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Have a question or a project in mind? I'd love to hear from you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <div className="space-y-8">
          <h2 className="font-headline text-2xl font-semibold">Contact Information</h2>
          <div className="space-y-4 text-muted-foreground">
            <div className="flex items-start gap-4">
              <Mail className="h-5 w-5 mt-1 text-primary" />
              <div>
                <h3 className="font-semibold text-foreground">Email</h3>
                <a href="mailto:hirashafi@gmail.com" className="hover:text-primary transition-colors">
                  hirashafi@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="h-5 w-5 mt-1 text-primary" />
              <div>
                <h3 className="font-semibold text-foreground">Phone</h3>
                <span>+923301039000</span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Linkedin className="h-5 w-5 mt-1 text-primary" />
              <div>
                <h3 className="font-semibold text-foreground">LinkedIn</h3>
                <a href="https://www.linkedin.com/in/hira-shafi-hs01/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  linkedin.com/in/hira-shafi-hs01
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div>
           <ContactForm />
        </div>
      </div>
    </div>
  );
}
