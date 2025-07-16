import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";

const projects = [
  {
    title: "Corporate Website Redesign",
    description:
      "A complete overhaul of a legacy corporate website, focusing on modern UI/UX principles, performance, and mobile-first responsiveness.",
    image: "https://placehold.co/600x400.png",
    aiHint: "corporate website",
    link: "#",
  },
  {
    title: "E-commerce Platform",
    description:
      "Developed a scalable e-commerce solution with custom features, payment gateway integration, and an intuitive product management system.",
    image: "https://placehold.co/600x400.png",
    aiHint: "ecommerce platform",
    link: "#",
  },
  {
    title: "SaaS Application",
    description:
      "Built a multi-tenant SaaS application from the ground up, featuring a complex dashboard, data visualization, and user role management.",
    image: "https://placehold.co/600x400.png",
    aiHint: "saas dashboard",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Our Recent Work
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Check out some of the projects we're proud to have been a part of.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 pt-12 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="flex flex-col overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/10"
            >
              <CardHeader className="p-0">
                <Image
                  src={project.image}
                  alt={`Image for ${project.title}`}
                  data-ai-hint={project.aiHint}
                  width={600}
                  height={400}
                  className="aspect-video w-full object-cover"
                />
              </CardHeader>
              <CardContent className="flex-1 p-6">
                <CardTitle className="mb-2">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button asChild variant="outline">
                  <Link href={project.link}>View Project</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
