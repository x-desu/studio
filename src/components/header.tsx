"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import Logo from "./logo";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const servicesComponents: { title: string; href: string; description: string }[] = [
    {
      title: "Web Development",
      href: "#services",
      description:
        "Building high-performance, scalable web applications.",
    },
    {
      title: "UI/UX Design",
      href: "#services",
      description:
        "Creating intuitive and beautiful user interfaces.",
    },
    {
      title: "Cloud Solutions",
      href: "#services",
      description:
        "Cloud architecture, deployment, and management.",
    },
    {
      title: "SEO Optimization",
      href: "#services",
      description:
        "Improving search engine rankings and driving traffic.",
    },
  ]

const projectsComponents: { title: string; href: string; description: string }[] = [
{
    title: "Corporate Website Redesign",
    href: "#projects",
    description: "A complete overhaul of a legacy corporate website.",
},
{
    title: "E-commerce Platform",
    href: "#projects",
    description: "A scalable e-commerce solution with custom features.",
},
{
    title: "SaaS Application",
    href: "#projects",
    description: "A multi-tenant SaaS application built from the ground up.",
},
{
    title: "Mobile App Development",
    href: "#projects",
    description: "Creating engaging and responsive mobile applications.",
},
]


export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="#home" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6 w-6 text-primary" />
          <span className="hidden font-bold sm:inline-block">
            Asbae Revamp
          </span>
        </Link>
        
        <div className="hidden flex-1 justify-center md:flex">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="#home" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-full p-4 md:hidden">
                     <ul className="grid grid-cols-1 gap-3">
                      {servicesComponents.map((component) => (
                        <ListItem
                          key={component.title}
                          title={component.title}
                          href={component.href}
                        >
                          {component.description}
                        </ListItem>
                      ))}
                    </ul>
                  </div>
                  <div className="hidden p-4 md:block md:w-[600px] lg:w-[800px] xl:w-[1000px]">
                    <div className="grid w-full gap-6 rounded-lg bg-card p-6 md:grid-cols-[.75fr_1fr]">
                      <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-xl">
                        <Image
                          src="https://placehold.co/600x800.png"
                          alt="Services"
                          data-ai-hint="digital services"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <ul className="grid grid-cols-2 gap-4">
                        {servicesComponents.map((component) => (
                          <ListItem
                            key={component.title}
                            title={component.title}
                            href={component.href}
                          >
                            {component.description}
                          </ListItem>
                        ))}
                      </ul>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Projects</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-full p-4 md:hidden">
                    <ul className="grid grid-cols-1 gap-3">
                      {projectsComponents.map((component) => (
                        <ListItem
                          key={component.title}
                          title={component.title}
                          href={component.href}
                        >
                          {component.description}
                        </ListItem>
                      ))}
                    </ul>
                   </div>
                  <div className="hidden p-4 md:block md:w-[600px] lg:w-[800px] xl:w-[1000px]">
                    <div className="grid w-full gap-6 rounded-lg bg-card p-6 md:grid-cols-[.75fr_1fr]">
                      <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-xl">
                        <Image
                          src="https://placehold.co/600x800.png"
                          alt="Projects"
                          data-ai-hint="project portfolio"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <ul className="grid grid-cols-2 gap-4">
                        {projectsComponents.map((component) => (
                          <ListItem
                            key={component.title}
                            title={component.title}
                            href={component.href}
                          >
                            {component.description}
                          </ListItem>
                        ))}
                      </ul>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="#contact" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Contact
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>


        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <Link
                  href="#home"
                  className="flex items-center gap-2 text-lg font-semibold"
                >
                  <Logo className="h-6 w-6 text-primary" />
                  <span>Asbae Revamp</span>
                </Link>
                <Link href="#home" className="w-full text-muted-foreground hover:text-foreground">Home</Link>
                <Link href="#services" className="w-full text-muted-foreground hover:text-foreground">Services</Link>
                <Link href="#projects" className="w-full text-muted-foreground hover:text-foreground">Projects</Link>
                <Link href="#contact" className="w-full text-muted-foreground hover:text-foreground">Contact</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "flex h-full w-full select-none flex-col justify-end rounded-lg bg-card p-4 no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
