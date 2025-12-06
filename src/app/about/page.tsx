import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const skills = [
  'Python', 'HTML/CSS', 'Bootstrap', 'UI/UX (Figma)', 'SQL', 'Jira',
  'Git', 'VS Code', 'Project Management', 'Machine Learning', 'L&D', 
  'Public Speaking'
];

const courses = [
  'Software Project Management', 'Machine Learning', 'Software Construction', 
  'Software Design & Architecture', 'Artificial Intelligence'
];

const professionalValues = [
  { title: "Training & Development", description: "Dedicated to building expertise and fostering growth in others." },
  { title: "Innovation Leadership", description: "Combining academic insights with hands-on software engineering." },
  { title: "Project Management", description: "Ensuring projects are delivered efficiently and effectively." },
  { title: "Coaching & Mentorship", description: "Passionate about guiding the next generation of tech professionals." },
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
            <h1 className="font-headline text-3xl font-bold">Hira Shafi</h1>
            <p className="text-lg text-muted-foreground">Software Engineer & Trainer</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Professional Summary</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-4 text-base">
              <p>A Software Engineering professional with a multidisciplinary background spanning software engineering, academic instruction, and innovation leadership. I bring hands-on expertise in the full Software Development Life Cycle (SDLC), digital tools, and emerging technologies, combined with a growing specialization in coaching, and Learning & Development (L&D).</p>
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
                  <p className="text-sm text-muted-foreground">Key Courses Taught:</p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground mt-1">
                    {courses.map(course => <li key={course}>{course}</li>)}
                  </ul>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2">Software Engineering Professional</h3>
                  <p className="text-sm text-muted-foreground">Experienced in developing and deploying scalable software solutions, leading technical projects, and maintaining application lifecycles.</p>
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
                  <p className="text-sm text-muted-foreground">Master’s in Computer Science - Hamdard University</p>
                  <p className="text-sm text-muted-foreground">Bachelor's in Computer Science - Jinnah University for Women</p>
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
