import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, Trophy, Users, Gamepad2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ServiceCard } from '../components/ServiceCard';
import { MOCK_SERVICES } from '../data/mockData';
import { cn } from '@/src/lib/utils';

export const Home = () => {
  const featuredServices = MOCK_SERVICES.slice(0, 3);

  const categories = [
    { name: 'Boosting', icon: <Zap className="text-yellow-500" />, count: '1.2k+ Services', color: 'bg-yellow-500/10 border-yellow-500/20' },
    { name: 'Coaching', icon: <Users className="text-blue-500" />, count: '800+ Coaches', color: 'bg-blue-500/10 border-blue-500/20' },
    { name: 'Farming', icon: <Trophy className="text-green-500" />, count: '500+ Services', color: 'bg-green-500/10 border-green-500/20' },
    { name: 'Missions', icon: <Shield className="text-purple-500" />, count: '300+ Services', color: 'bg-purple-500/10 border-purple-500/20' },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black to-black" />
          <img
            src="https://picsum.photos/seed/gaming-hero/1920/1080?blur=10"
            className="w-full h-full object-cover opacity-40"
            alt="Hero Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-700" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-ping" />
              The Future of Gaming Services
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter leading-none mb-6">
              LEVEL UP YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                GAMING JOURNEY
              </span>
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl">
              Hire professional players for rank boosting, coaching, and in-game farming.
              Secure, fast, and reliable services for all your favorite games.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/marketplace">
                <Button size="lg" className="w-full sm:w-auto group">
                  Explore Marketplace
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Become a Seller
                </Button>
              </Link>
            </div>

            <div className="mt-16 flex items-center gap-8 text-zinc-500">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">50k+</span>
                <span className="text-xs uppercase tracking-wider">Active Users</span>
              </div>
              <div className="w-px h-10 bg-zinc-800" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">120k+</span>
                <span className="text-xs uppercase tracking-wider">Orders Completed</span>
              </div>
              <div className="w-px h-10 bg-zinc-800" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">4.9/5</span>
                <span className="text-xs uppercase tracking-wider">Avg. Rating</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Popular Categories</h2>
              <p className="text-zinc-500">Browse services by what you need most.</p>
            </div>
            <Link to="/marketplace" className="text-purple-500 hover:text-purple-400 font-semibold flex items-center gap-2 group">
              View All Categories
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={cn(
                  "p-8 rounded-3xl border transition-all duration-300 cursor-pointer group",
                  cat.color
                )}
              >
                <div className="w-12 h-12 rounded-2xl bg-black/40 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{cat.name}</h3>
                <p className="text-zinc-500 text-sm">{cat.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Featured Services</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">
              Hand-picked top-rated services from our most trusted sellers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/marketplace">
              <Button variant="outline" size="lg">Browse All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="about" className="py-24 bg-black overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-8 tracking-tight">
                Why gamers trust <br />
                <span className="text-purple-500">Nexus Marketplace</span>
              </h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex-shrink-0 flex items-center justify-center">
                    <Shield className="text-purple-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Secure Payments</h4>
                    <p className="text-zinc-500 text-sm">Your money is held in escrow until the service is completed to your satisfaction.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex-shrink-0 flex items-center justify-center">
                    <Users className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Verified Sellers</h4>
                    <p className="text-zinc-500 text-sm">Every seller undergoes a strict verification process to ensure quality and safety.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex-shrink-0 flex items-center justify-center">
                    <Zap className="text-green-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">24/7 Support</h4>
                    <p className="text-zinc-500 text-sm">Our dedicated support team is always here to help you with any issues or questions.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-white/10 p-8 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
                <div className="relative z-10 text-center">
                  <div className="w-24 h-24 bg-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_50px_rgba(147,51,234,0.5)]">
                    <Gamepad2 size={48} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">Join the Elite</h3>
                  <p className="text-zinc-400 mb-8">Start your journey with the best in the business.</p>
                  <Link to="/register">
                    <Button size="lg">Get Started Now</Button>
                  </Link>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
