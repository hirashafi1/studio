import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const skills = [
  'JavaScript', 'TypeScript', 'Python', 'React', 'Next.js', 'Node.js',
  'Software Architecture', 'AI/ML', 'Cloud Computing', 'Project Management',
  'CI/CD', 'SQL & NoSQL Databases'
];

const courses = [
  'Software Project Management', 'Software Design & Architecture', 
  'Artificial Intelligence', 'Software Engineering'
];

const professionalValues = [
  { title: "Mentorship", description: "Passionate about guiding the next generation of software engineers." },
  { title: "Lifelong Learning", description: "Committed to continuous learning and staying current with industry trends." },
  { title: "Bridging Theory & Practice", description: "Connecting academic concepts with real-world industry applications." },
  { title: "Quality & Craftsmanship", description: "Advocating for high-quality, well-designed, and maintainable software." },
];

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-portrait');

  return (
    <div className="container py-12 md:py-20">
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="md:col-span-1 flex flex-col items-center text-center md:text-left md:items-start space-y-4">
          {aboutImage && (
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-lg border-4 border-card">
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            </div>
          )}
          <div className="pt-4">
            <h1 className="font-headline text-3xl font-bold">Dr. Evelyn Reed</h1>
            <p className="text-lg text-muted-foreground">Software Engineer & Educator</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Professional Summary</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-4 text-base">
              <p>With over 7+ years of experience in the software engineering industry and a Master's degree in Computer Science, I possess a unique blend of practical, hands-on expertise and deep academic knowledge. My career is driven by a passion for building high-quality software and a dedication to educating the next generation of engineers.</p>
              <p>As both a Software Engineering Professional and a University Lecturer, I thrive at the intersection of theory and practice, translating complex concepts into real-world applications and bringing industry-relevant insights into the classroom.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Skills & Expertise</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Teaching & Industry</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">University Lecturer</h3>
                  <p className="text-sm text-muted-foreground">Courses Taught:</p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground mt-1">
                    {courses.map(course => <li key={course}>{course}</li>)}
                  </ul>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2">Software Engineering Professional</h3>
                  <p className="text-sm text-muted-foreground">7+ years of experience in developing and deploying scalable software solutions across various domains.</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Qualifications & Values</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Academic Qualifications</h3>
                  <p className="text-sm text-muted-foreground">Master’s in Computer Science</p>
                </div>
                <Separator />
                 <div>
                  <h3 className="font-semibold mb-2">Professional Values</h3>
                   <div className="space-y-2 mt-1">
                    {professionalValues.map(value => (
                      <div key={value.title}>
                         <p className="text-sm font-medium">{value.title}</p>
                         <p className="text-sm text-muted-foreground">{value.description}</p>
                      </div>
                    ))}
                   </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
