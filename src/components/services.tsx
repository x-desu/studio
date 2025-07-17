
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Palette, Cloud, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const services = [
  {
    icon: <Code className="h-10 w-10 text-primary" />,
    title: "Web Development",
    description:
      "We build high-performance, scalable web applications using the latest technologies. From front-end to back-end, we've got you covered.",
  },
  {
    icon: <Palette className="h-10 w-10 text-primary" />,
    title: "UI/UX Design",
    description:
      "Our design team creates intuitive and beautiful user interfaces that provide an exceptional user experience, driving engagement and satisfaction.",
  },
  {
    icon: <Cloud className="h-10 w-10 text-primary" />,
    title: "Cloud Solutions",
    description:
      "Leverage the power of the cloud with our architecture, deployment, and management services for platforms like AWS, Google Cloud, and Azure.",
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: "SEO Optimization",
    description:
      "Increase your visibility on search engines. We provide comprehensive SEO strategies to improve rankings and drive organic traffic.",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <motion.section
      id="services"
      className="w-full py-12 md:py-24 lg:py-32 bg-card"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              What We Do
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer a range of services to help your business succeed in the
              digital world. Our team is dedicated to delivering quality and
              innovation.
            </p>
          </div>
        </div>
        <motion.div
          className="mx-auto grid max-w-sm items-stretch gap-8 pt-12 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4"
          variants={sectionVariants}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onMouseEnter={() => setHoveredIndex(index)}
              animate={{ opacity: hoveredIndex !== null && hoveredIndex !== index ? 0.5 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card
                className="flex flex-col h-full border-transparent bg-background/50 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
              >
                <CardHeader className="flex flex-col items-center text-center">
                  {service.icon}
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 text-center text-sm text-muted-foreground">
                  {service.description}
                </Content>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
