import { motion } from "motion/react";
import { useState } from "react";
import { ExternalLink, ArrowRight, Filter } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { PremiumButton } from "../components/PremiumButton";

export function Projects() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Web Development", "Web Design", "E-commerce", "Mobile App"];

  const projects = [
    {
      title: "TechStart Platform",
      category: "Web Development",
      description: "A comprehensive SaaS platform for startup management with real-time analytics.",
      image: "https://images.unsplash.com/photo-1759884247173-3db27f7fafef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudCUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3Nzc1NTY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["React", "Node.js", "MongoDB"],
    },
    {
      title: "LuxeFashion E-Store",
      category: "E-commerce",
      description: "Premium fashion e-commerce site with seamless checkout and inventory management.",
      image: "https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjB3aXJlZnJhbWUlMjBza2V0Y2h8ZW58MXx8fHwxNzc3NjIwMDI1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Shopify", "Custom Theme", "SEO"],
    },
    {
      title: "FitLife Mobile App",
      category: "Mobile App",
      description: "Cross-platform fitness tracking app with personalized workout plans.",
      image: "https://images.unsplash.com/photo-1630442923896-244dd3717b35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3Nzc2MjAwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["React Native", "Firebase", "UI/UX"],
    },
    {
      title: "GreenEarth Campaign",
      category: "Web Design",
      description: "Environmental awareness website with interactive data visualizations.",
      image: "https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NzUzNTMyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Next.js", "D3.js", "Tailwind"],
    },
    {
      title: "FinanceHub Dashboard",
      category: "Web Development",
      description: "Real-time financial dashboard for investment portfolio management.",
      image: "https://images.unsplash.com/photo-1709281847802-9aef10b6d4bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW8lMjBzZWFyY2glMjBvcHRpbWl6YXRpb24lMjBsYXB0b3B8ZW58MXx8fHwxNzc3NjIwMDI1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Vue.js", "Chart.js", "API Integration"],
    },
    {
      title: "Gourmet Eats Delivery",
      category: "E-commerce",
      description: "Food delivery platform connecting local restaurants with customers.",
      image: "https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjB3aXJlZnJhbWUlMjBza2V0Y2h8ZW58MXx8fHwxNzc3NjIwMDI1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["React", "Payment Gateway", "GPS"],
    },
  ];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl sm:text-7xl font-bold text-white mb-6">
              Our <span className="text-yellow-500">Projects</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-8" />
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Explore our portfolio of successful projects that showcase our expertise and commitment to excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-zinc-950 to-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`relative px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  filter === category
                    ? "text-black"
                    : "text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10"
                }`}
              >
                {filter === category && (
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-lg" />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {category === filter && <Filter className="w-4 h-4" />}
                  {category}
                </span>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500" />
                <div className="relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl overflow-hidden border border-white/10 group-hover:border-yellow-500/50 transition-all duration-500">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60" />
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-yellow-500 font-semibold border border-yellow-500/30">
                      {project.category}
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-white/5 border border-white/10 text-gray-400 rounded-lg text-sm font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 font-semibold transition-colors group/btn">
                      View Project
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-zinc-950 to-black">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-50" />
        
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "200+", label: "Completed Projects" },
              { number: "150+", label: "Happy Clients" },
              { number: "98%", label: "Success Rate" },
              { number: "50+", label: "Awards Won" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group text-center"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500" />
                <div className="relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-8 border border-white/10 group-hover:border-yellow-500/50 transition-all duration-500">
                  <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-600 mb-4">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 font-medium">{stat.label}</div>
                </div>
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
              Have a Project in Mind?
            </h2>
            <p className="text-black/80 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Let's create something amazing together. Get in touch to discuss your next project.
            </p>
            <Link to="/contact">
              <PremiumButton variant="white" className="px-12 py-6 text-lg shadow-2xl" icon={<ArrowRight className="w-6 h-6" />}>
                Start Your Project
              </PremiumButton>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
