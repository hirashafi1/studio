import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <div className="relative h-[calc(100vh-80px)] min-h-[500px] flex items-center justify-center text-center text-white p-4 overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover z-0"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-primary/60 bg-gradient-to-tr from-primary/80 to-accent/50 z-10" />
      
      <div className="relative z-20 flex flex-col items-center space-y-6 animate-fade-in-up">
        <div className="space-y-2">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter">
            Dr. Evelyn Reed
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90">
            Software Engineer & Educator
          </p>
        </div>
        <p className="max-w-2xl text-lg text-primary-foreground/80">
          Bridging the gap between industry and academia in software engineering.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" variant="secondary" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <Link href="/services">View My Work</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
            <Link href="/contact">Contact Me</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
