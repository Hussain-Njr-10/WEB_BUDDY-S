import { motion } from "motion/react";
import { Target, Users, Award, Lightbulb, TrendingUp, Shield } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function About() {
  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Mission-Driven",
      description: "We're committed to delivering exceptional results that exceed expectations and drive real business growth.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Client-Focused",
      description: "Your success is our success. We build lasting partnerships through transparency and dedication.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Excellence",
      description: "We maintain the highest standards in everything we do, from code quality to customer service.",
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation",
      description: "We stay ahead of the curve, embracing new technologies and creative solutions.",
    },
  ];

  const team = [
    {
      name: "Alex Rivera",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1573496359961-3c82861ab8f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwdGVjaHxlbnwxfHx8fDE3Nzc2MjAwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Jordan Smith",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1573496359961-3c82861ab8f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwdGVjaHxlbnwxfHx8fDE3Nzc2MjAwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Sam Taylor",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1573496359961-3c82861ab8f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwdGVjaHxlbnwxfHx8fDE3Nzc2MjAwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Casey Morgan",
      role: "Marketing Lead",
      image: "https://images.unsplash.com/photo-1573496359961-3c82861ab8f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwdGVjaHxlbnwxfHx8fDE3Nzc2MjAwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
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
              About <span className="text-yellow-500">WebCraft</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-8" />
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              We're a passionate team of digital experts dedicated to transforming businesses through innovative web solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-zinc-950 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-white mb-8">
                Our <span className="text-yellow-500">Story</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-yellow-500 to-transparent mb-8" />
              <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
                <p>
                  Founded in 2021, WebCraft emerged from a simple belief: every business deserves a digital presence that truly represents their vision and drives growth.
                </p>
                <p>
                  What started as a small team of passionate developers and designers has grown into a full-service digital agency. We've had the privilege of working with over 150 clients across various industries, helping them achieve their digital goals.
                </p>
                <p>
                  Our approach combines cutting-edge technology with creative design thinking. We don't just build websites; we create digital experiences that engage, convert, and inspire.
                </p>
                <p className="text-white font-semibold">
                  Today, we continue to push boundaries, staying ahead of industry trends while maintaining the personalized service that our clients love.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-2xl opacity-20 group-hover:opacity-30 blur transition duration-500" />
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758691737045-3ece61135061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3NzYyMDAyNHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Team collaboration"
                  className="w-full h-[600px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Our <span className="text-yellow-500">Values</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-6" />
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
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
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-yellow-600 to-yellow-500 text-black mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Meet Our <span className="text-yellow-500">Team</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-6" />
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              The talented individuals who bring your digital dreams to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-30 blur transition duration-500" />
                  <div className="relative rounded-2xl overflow-hidden border border-white/10">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                <p className="text-yellow-500 font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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
              Why Choose <span className="text-yellow-500">WebCraft?</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <TrendingUp className="w-8 h-8" />, number: "5+", title: "Years of Experience", desc: "Proven track record in delivering exceptional digital solutions" },
              { icon: <Shield className="w-8 h-8" />, number: "24/7", title: "Support Available", desc: "We're always here when you need us, ensuring your success" },
              { icon: <Award className="w-8 h-8" />, number: "100%", title: "Client Satisfaction", desc: "We don't stop until you're completely satisfied with the results" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group text-center"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500" />
                <div className="relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-10 border border-white/10 group-hover:border-yellow-500/50 transition-all duration-500">
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-yellow-600 to-yellow-500 text-black mb-6">
                    {item.icon}
                  </div>
                  <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-600 mb-4">
                    {item.number}
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
