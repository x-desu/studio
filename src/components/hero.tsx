"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[75vh] min-h-[550px] w-full flex items-center justify-center text-center text-white overflow-hidden"
    >
      <motion.div
        className="absolute inset-0"
        animate={{ scale: 1.1 }}
        transition={{ duration: 15, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
      >
        <Image
          src="/assets/hero3.png"
          alt="Earth from space at night with Asbae logo overlay"
          data-ai-hint="earth space"
          fill
          className="object-cover"
          priority
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 container mx-auto px-4 sm:px-8 lg:px-16 xl:px-24">
        <div className="flex flex-col items-center space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up">
            Transforming Ideas into Digital Realities
          </h1>
          <p className="max-w-[700px] text-lg text-gray-200 md:text-xl animate-fade-in-up animation-delay-200">
            We build modern, responsive, and powerful web applications designed
            to elevate your business and engage your audience.
          </p>
          <Button asChild size="lg" className="animate-fade-in-up animation-delay-400">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
