"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Clock,
  Users,
  Kanban,
  Timer,
  Star,
  ArrowRight,
  Play,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { motion, useScroll, useTransform, easeOut } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardHover = {
  rest: {
    y: 0,
  },
  hover: {
    y: -8,
    transition: { duration: 0.3, ease: easeOut },
  },
};

const buttonHover = {
  rest: {
    x: 0,
  },
  hover: {
    x: 4,
    transition: { duration: 0.3, ease: easeOut },
  },
};

export default function HomePage() {
  const containerRef = useRef(null);
  const {theme} = useTheme();
  console.log(theme)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.8, 1, 1, 0.8]
  );

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-hidden"
      ref={containerRef}
    >
      {/* Animated background elements */}
      <motion.div
        className="floating-orb orb-1"
        animate={{
          x: [0, 30, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="floating-orb orb-2"
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="floating-orb orb-3"
        animate={{
          x: [0, 25, 0],
          y: [0, -35, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 w-full z-50 glass !rounded-none"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href={"/"} className="flex items-center space-x-2">
              {/* <span className="text-xl font-bold">Prodexa</span> */}
              <img
                src={theme == "light" ? "/dark-logo.png" : "/light-logo.png"}
                alt="Prodexa Logo"
                className="w-32 h-auto"
              />
            </Link>
            <div className="flex gap-8 max-[370px]:hidden">
              <div className="hidden md:flex items-center space-x-8">
                <motion.a
                  href="#features"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ y: -2 }}
                >
                  Features
                </motion.a>
                <motion.a
                  href="#testimonials"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ y: -2 }}
                >
                  Reviews
                </motion.a>

                {/* <ThemeToggle />
              <motion.div whileHover="hover" initial="rest">
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                variants={buttonHover}
                whileHover="hover"
                initial="rest"
              >
                <Link href="/register">
                  <Button size="sm">
                    Get Started
                    <ArrowRight className="ml-1 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div> */}
              </div>
              <div className="flex  items-center space-x-4 ">
                <ThemeToggle />
                <motion.div whileHover="hover" initial="rest">
                  <Link href="/login">
                    <Button variant="outline" className="" size="sm">
                      Sign In
                    </Button>
                  </Link>
                </motion.div>
                <motion.div
                  variants={buttonHover}
                  whileHover="hover"
                  initial="rest"
                >
                  <Link href="/register">
                    <Button size="sm" className="max-sm:hidden">
                      Get Started
                      <ArrowRight className="ml-1 h-5 w-5" />
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 animate-pulse">
                Smart Freelancer Platform
              </Badge>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Automate Your Freelance
              <br />
              <span className="text-primary">Workflow</span>
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Manage personal and client projects in one unified workspace.
              Kanban boards, automated client updates, time tracking, and
              professional portfolios - all designed for modern freelancers.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <motion.div
                className="w-fit max-sm:mx-auto"
                variants={buttonHover}
                whileHover="hover"
                initial="rest"
              >
                <Link href="/register">
                  <Button size="lg" className="text-lg px-8">
                    Start Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                variants={buttonHover}
                whileHover="hover"
                initial="rest"
                className="w-fit max-sm:mx-auto"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 bg-transparent"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        id="features"
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" variants={fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Scale
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From task management to client communication, Prodexa handles the
              busy work so you can focus on what you do best.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch justify-items-stretch">
            {[
              {
                icon: <Kanban className="h-6 w-6 text-primary" />,
                title: "Smart Kanban Boards",
                desc: "Five-column system with automatic task scheduling. Backlog, This Week, Today, Done, and Missing columns.",
              },
              {
                icon: <Timer className="h-6 w-6 text-primary" />,
                title: "Floating Timer",
                desc: "Draggable timer widget that follows you across projects. Track time accurately with manual entry options.",
              },
              {
                icon: <Users className="h-6 w-6 text-primary" />,
                title: "Client Portals",
                desc: "Automated client portals with secure URLs. Share project progress and collect reviews seamlessly.",
              },
              {
                icon: <CheckCircle className="h-6 w-6 text-primary" />,
                title: "Automated Updates",
                desc: "Weekly progress reports and milestone notifications sent automatically to keep clients informed.",
              },
              {
                icon: <Clock className="h-6 w-6 text-primary" />,
                title: "Time Analytics",
                desc: "Detailed time reports with export functionality. Visualize productivity patterns and billing data.",
              },
              {
                icon: <Star className="h-6 w-6 text-primary" />,
                title: "Portfolio Builder",
                desc: "Professional portfolio pages with custom URLs. Showcase projects and collect testimonials automatically.",
              },
            ].map((feature, index) => (
              <motion.div
                className="h-full cursor-pointer"
                key={index}
                variants={fadeIn}
                whileHover="hover"
                initial="rest"
              >
                <motion.div variants={cardHover} className="h-full">
                  <Card className="glass h-full border-border/50 hover:border-primary/50 transition-all duration-300">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        {feature.icon}
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription>{feature.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        id="testimonials"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" variants={fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Freelancers Worldwide
            </h2>
            <p className="text-xl text-muted-foreground">
              See how Prodexa is transforming freelance workflows
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: `"Prodexa completely changed how I manage client projects. The automated updates alone save me 5 hours per week."`,
                name: "Sarah Johnson",
                role: "Web Designer",
                initials: "SJ",
              },
              {
                text: `"The client portals are a game-changer. My clients love seeing real-time progress, and I get better reviews because of it."`,
                name: "Mike Chen",
                role: "Developer",
                initials: "MC",
              },
              {
                text: `"Finally, a tool that understands freelancers. The time tracking is seamless, and the Kanban boards keep me organized."`,
                name: "Alex Rivera",
                role: "Marketing Consultant",
                initials: "AR",
              },
            ].map((testimonial, index) => (
              <motion.div key={index} variants={fadeIn}>
                <Card className="glass cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4">
                      {testimonial.text}
                    </p>
                    <div className="flex items-center">
                      <motion.div
                        className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mr-3"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <span className="text-primary font-semibold">
                          {testimonial.initials}
                        </span>
                      </motion.div>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeIn}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Freelance Business?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of freelancers who've automated their workflow with
            Prodexa. Start using for free today – no payment or credit card
            required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              variants={buttonHover}
              whileHover="hover"
              initial="rest"
            >
              <Button size="lg" className="text-lg px-8">
                Start Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
            <motion.div
              variants={buttonHover}
              whileHover="hover"
              initial="rest"
            >
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 bg-transparent"
              >
                Schedule Demo
              </Button>
            </motion.div>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Free of cost • No setup fees • Cancel anytime
          </p>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="border-t border-border py-12 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img
                  src={theme == "light" ? "/dark-logo.png" : "/light-logo.png"}
                  alt="Prodexa Logo"
                  className="w-32 h-auto"
                />
              </div>
              <p className="text-muted-foreground">
                The smart productivity platform designed for modern freelancers.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Features
                  </a>
                </li>
                {/* Pricing removed: app is free of cost */}
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Integrations
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Status
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Prodexa. All rights reserved.</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
