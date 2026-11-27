"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Leaf,
  TreePine,
  Recycle,
  Droplet,
  Wind,
  Package,
  Heart,
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Zap,
} from "lucide-react";

export default function SustainabilityPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const impactMetrics = [
    {
      icon: TreePine,
      number: "Crop Waste",
      label: "Rice Husk Upcycled",
      description: "Reimagining agricultural residue",
      color: "green",
    },
    {
      icon: Recycle,
      number: "Reusable",
      label: "Recyclable Packaging",
      description: "Designed for durable protection",
      color: "green",
    },
    {
      icon: Wind,
      number: "Low Waste",
      label: "Conscious Operations",
      description: "Focused on plastic reduction",
      color: "green",
    },
    {
      icon: Droplet,
      number: "Durable",
      label: "Built for Reuse",
      description: "Long-lasting everyday essentials",
      color: "green",
    },
  ];

  const initiatives = [
    {
      icon: Leaf,
      title: "Rice Husk Agricultural Upcycling",
      description:
        "Every harvest, rice husk (the hard protective hull of rice grains) is often burned in fields as farm waste. We blend upcycled rice husk with durable polymers to reduce virgin plastic usage while crafting heat-resistant homeware.",
      impact: "Reduces virgin plastic & repurposes agricultural husk",
      image: "sus-6.jpg",
    },
    {
      icon: TreePine,
      title: "Green Community Initiatives",
      description:
        "We support local tree plantation and environmental awareness initiatives across India alongside promoting reusable household products.",
      impact: "Supporting greener communities across India",
      image: "sus-1.jpg",
    },
    {
      icon: Package,
      title: "Responsible Packaging",
      description:
        "Our packaging prioritizes recyclable paper-based and reusable protective materials to cut down single-use packaging waste.",
      impact: "Recyclable and minimal protective packaging",
      image: "sus-2.jpg",
    },
    {
      icon: Wind,
      title: "Efficient Pan-India Logistics",
      description:
        "We partner with reliable courier networks from our Greater Noida facility to deliver sustainable essentials responsibly across India.",
      impact: "Consolidated fulfillment from Greater Noida, India",
      image: "sus-3.jpg",
    },
    {
      icon: Droplet,
      title: "Resource-Conscious Manufacturing",
      description:
        "We continually refine our moulding and compounding workflows to conserve energy and minimize manufacturing scrap.",
      impact: "Resource-conscious production workflows",
      image: "sus-4.avif",
    },
    {
      icon: Recycle,
      title: "Circular Product Design",
      description:
        "Our tableware, drinkware, and planters are engineered for long-term repeated everyday use as durable alternatives to disposable plastics.",
      impact: "Engineered for long-term reuse",
      image: "sus-5.avif",
    },
  ];

  const certifications = [
    { name: "Rice Husk Composite", icon: Wind },
    { name: "Reusable Design", icon: Recycle },
    { name: "Made in India", icon: Heart },
    { name: "Conscious Craft", icon: Leaf },
  ];

  const commitments = [
    "Prioritize agricultural crop-residue upcycling in our product range",
    "Continually reduce virgin plastic content with rice husk composites",
    "Use recyclable and minimal protective packaging wherever possible",
    "Design high-durability products built for years of everyday reuse",
    "Minimize production scrap across our Greater Noida facility",
    "Maintain transparent product material information for customers",
    "Promote awareness around plastic-conscious living in India",
    "Improve packaging and delivery efficiency across our supply chain",
  ];

  const goals2025 = [];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-linear-to-b from-green-50 to-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-green-100 rounded-full px-4 py-2 mb-6"
            >
              <Leaf className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">
                Our Impact
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 mb-6 leading-tight"
              style={{
                fontFamily:
                  "var(--font-cormorant, 'Cormorant Garamond', serif)",
              }}
            >
              Building a Greener Future
              <br />
              With Rice Husk Bio-Composites
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8"
            >
              We blend agricultural rice husk with recyclable polymers to turn crop waste into high-strength, 
              durable homeware, drinkware, and planters — replacing virgin plastic and stopping crop stubble burning.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-colors"
              >
                Shop Sustainable
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="border-y border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <metric.icon className="w-8 h-8 text-green-600" />
                </div>
                <p
                  className="text-3xl sm:text-4xl font-semibold text-green-600 mb-2"
                  style={{
                    fontFamily:
                      "var(--font-cormorant, 'Cormorant Garamond', serif)",
                  }}
                >
                  {metric.number}
                </p>
                <p className="text-base font-semibold text-gray-900 mb-1">
                  {metric.label}
                </p>
                <p className="text-sm text-gray-600">{metric.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Initiatives Section */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4"
            style={{
              fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
            }}
          >
            Our Sustainability Initiatives
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive programs driving real environmental impact.
          </p>
        </motion.div>

        <div className="space-y-20">
          {initiatives.map((initiative, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                  <initiative.icon className="w-6 h-6 text-green-600" />
                </div>
                <h3
                  className="text-2xl font-semibold text-gray-900 mb-4"
                  style={{
                    fontFamily:
                      "var(--font-cormorant, 'Cormorant Garamond', serif)",
                  }}
                >
                  {initiative.title}
                </h3>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  {initiative.description}
                </p>
                <div className="inline-flex items-center gap-2 bg-green-50 rounded-full px-4 py-2 border border-green-100">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-700">
                    {initiative.impact}
                  </span>
                </div>
              </div>

              {/* Image */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden shadow-lg">
                  {/* Replace with your actual initiative images */}
                  {/* <div className="absolute inset-0 bg-linear-to-br from-green-100 to-green-200 flex items-center justify-center">
                    <div className="text-center">
                      <initiative.icon className="w-20 h-20 text-green-600 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium">
                        {initiative.title} Image
                      </p>
                      <p className="text-sm text-gray-500">1000x800px</p>
                    </div>
                  </div> */}
                  {/* Uncomment when you have images */}
                  <Image
                    src={`/${initiative.image}`}
                    alt={initiative.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-linear-to-b from-white to-green-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4"
              style={{
                fontFamily:
                  "var(--font-cormorant, 'Cormorant Garamond', serif)",
              }}
            >
              Our Material Standards
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everyday principles guiding our materials and manufacturing.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <cert.icon className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm font-semibold text-gray-900">
                  {cert.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Commitments */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-96 lg:h-125 rounded-3xl overflow-hidden shadow-xl"
          >
            {/* Replace with your actual commitment image */}
            {/* <div className="absolute inset-0 bg-linear-to-br from-green-100 to-green-200 flex items-center justify-center">
              <div className="text-center">
                <Target className="w-20 h-20 text-green-600 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Commitments Image</p>
                <p className="text-sm text-gray-500">1200x1000px</p>
              </div>
            </div> */}
            {/* Uncomment when you have the image */}
            <Image
              src="/sus-6.jpg"
              alt="Green Fibre rice husk sustainability and eco-packaging commitments"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6"
              style={{
                fontFamily:
                  "var(--font-cormorant, 'Cormorant Garamond', serif)",
              }}
            >
              Our Commitments
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              We hold ourselves accountable to the highest standards of
              environmental and social responsibility. These are the promises we
              make to our planet and community.
            </p>
            <div className="space-y-3">
              {commitments.map((commitment, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">{commitment}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* 2025 Goals */}
      {/* <div className="bg-linear-to-b from-green-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4"
              style={{
                fontFamily:
                  "var(--font-cormorant, 'Cormorant Garamond', serif)",
              }}
            >
              2025 Goals
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ambitious targets driving us toward a more sustainable future.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {goals2025.map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                    <goal.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {goal.title}
                    </h3>
                    <p className="text-sm text-gray-600">{goal.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-semibold text-green-600">
                      {goal.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${goal.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-linear-to-r from-green-500 to-green-600 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div> */}

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="bg-linear-to-br from-green-600 to-green-700 rounded-3xl p-12 text-center text-white shadow-xl">
          <Leaf className="w-16 h-16 mx-auto mb-6 text-green-200" />
          <h2
            className="text-3xl sm:text-4xl font-semibold mb-4"
            style={{
              fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
            }}
          >
            Make a Difference Today
          </h2>
          <p className="text-lg text-green-100 max-w-2xl mx-auto mb-8">
            Every mindful swap helps reduce single-use plastic in daily life.
            Explore eco-conscious essentials crafted for Indian homes.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors"
          >
            Start Shopping Sustainably
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
