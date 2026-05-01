import { motion } from "motion/react";
import { Code, Palette, TrendingUp, Search, Smartphone, ShoppingCart, BarChart, Globe, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { PremiumButton } from "../components/PremiumButton";

export function Services() {
  const mainServices = [
    {
      icon: <Code className="w-12 h-12" />,
      title: "Web Development",
      description: "Custom websites and web applications built with the latest technologies and best practices.",
      image: "https://images.unsplash.com/photo-1759884247173-3db27f7fafef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudCUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3Nzc1NTY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      features: [
        "Responsive Design",
        "Modern Frameworks (React, Next.js)",
        "Fast Loading Times",
        "SEO-Friendly Code",
        "Cross-Browser Compatibility",
        "Ongoing Maintenance & Support",
      ],
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Web Design",
      description: "Beautiful, user-centric designs that captivate visitors and drive conversions.",
      image: "https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjB3aXJlZnJhbWUlMjBza2V0Y2h8ZW58MXx8fHwxNzc3NjIwMDI1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      features: [
        "UI/UX Design",
        "Brand Identity",
        "Wireframing & Prototyping",
        "Mobile-First Approach",
        "Accessibility Standards",
        "Design Systems",
      ],
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Digital Marketing",
      description: "Strategic marketing campaigns that increase brand awareness and drive business growth.",
      image: "https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NzUzNTMyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      features: [
        "Social Media Marketing",
        "Content Strategy",
        "Email Campaigns",
        "PPC Advertising",
        "Analytics & Reporting",
        "Conversion Optimization",
      ],
    },
    {
      icon: <Search className="w-12 h-12" />,
      title: "SEO Optimization",
      description: "Boost your visibility and rank higher in search engines to attract more organic traffic.",
      image: "https://images.unsplash.com/photo-1709281847802-9aef10b6d4bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW8lMjBzZWFyY2glMjBvcHRpbWl6YXRpb24lMjBsYXB0b3B8ZW58MXx8fHwxNzc3NjIwMDI1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      features: [
        "Keyword Research",
        "On-Page Optimization",
        "Technical SEO",
        "Link Building",
        "Local SEO",
        "Performance Tracking",
      ],
    },
  ];

  const additionalServices = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications",
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "E-commerce Solutions",
      description: "Complete online store setup and management",
    },
    {
      icon: <BarChart className="w-8 h-8" />,
      title: "Analytics & Insights",
      description: "Data-driven strategies for better decisions",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Web Hosting",
      description: "Reliable, secure, and fast hosting solutions",
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl sm:text-7xl font-bold text-white mb-6">
              Our <span className="text-yellow-500">Services</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-8" />
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Comprehensive digital solutions designed to elevate your business and drive meaningful results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-32">
          {mainServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="inline-flex p-5 rounded-2xl bg-gradient-to-br from-yellow-600 to-yellow-500 text-black mb-8">
                  {service.icon}
                </div>
                <h2 className="text-5xl font-bold text-white mb-6">{service.title}</h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">{service.description}</p>
                
                <div className="space-y-4 mb-10">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 group">
                      <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <span className="text-gray-300 group-hover:text-white transition-colors">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to="/contact">
                  <PremiumButton variant="gold" className="px-8 py-4" icon={<ArrowRight className="w-5 h-5" />}>
                    Get Started
                  </PremiumButton>
                </Link>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-3xl opacity-20 group-hover:opacity-40 blur-xl transition duration-500" />
                  <div className="relative rounded-3xl overflow-hidden border border-white/10">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-zinc-950 to-black">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-50" />
        
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-white mb-6">
              Additional <span className="text-yellow-500">Services</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-6" />
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              More ways we can help your business thrive in the digital world
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500" />
                <div className="relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-8 border border-white/10 group-hover:border-yellow-500/50 transition-all duration-500 h-full">
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-yellow-600 to-yellow-500 text-black mb-6 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-white mb-6">
              Our <span className="text-yellow-500">Process</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-6" />
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              A proven methodology that ensures your project's success from start to finish
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", description: "We learn about your business, goals, and target audience" },
              { step: "02", title: "Strategy", description: "We create a detailed plan and roadmap for your project" },
              { step: "03", title: "Development", description: "Our team brings your vision to life with expert execution" },
              { step: "04", title: "Launch & Support", description: "We deploy your project and provide ongoing support" },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500" />
                <div className="relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-8 border border-white/10 group-hover:border-yellow-500/50 transition-all duration-500">
                  <div className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-yellow-500 to-yellow-600 opacity-30 mb-6">
                    {phase.step}
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-4">{phase.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{phase.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 left-full w-full h-px bg-gradient-to-r from-yellow-500/50 to-transparent -translate-y-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-600 via-yellow-500 to-yellow-600" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),linear-gradient(to_bottom,#00000010_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl sm:text-6xl font-bold text-black mb-6">
              Ready to Transform Your Digital Presence?
            </h2>
            <p className="text-black/80 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Let's discuss your project and create a custom solution that exceeds your expectations.
            </p>
            <Link to="/contact">
              <PremiumButton variant="white" className="px-12 py-6 text-lg shadow-2xl" icon={<ArrowRight className="w-6 h-6" />}>
                Schedule a Free Consultation
              </PremiumButton>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
