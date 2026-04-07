import { useParams, Link } from 'react-router-dom';
import { Star, Clock, ShieldCheck, CheckCircle2, MessageSquare, Share2, Heart, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_SERVICES, MOCK_REVIEWS } from '../data/mockData';
import { Button } from '../components/Button';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

export const ServiceDetail = () => {
  const { id } = useParams();
  const service = MOCK_SERVICES.find(s => s.id === id);
  const [isLiked, setIsLiked] = useState(false);

  if (!service) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl text-white">Service not found</h2>
        <Link to="/marketplace" className="text-purple-500 mt-4 block">Back to Marketplace</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-zinc-500 text-sm mb-8">
          <Link to="/marketplace" className="hover:text-white flex items-center gap-1">
            <ArrowLeft size={14} />
            Marketplace
          </Link>
          <span>/</span>
          <span className="text-zinc-300">{service.game}</span>
          <span>/</span>
          <span className="text-zinc-300">{service.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Content */}
          <div className="lg:col-span-2">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              {service.title}
            </h1>

            {/* Seller Quick Info */}
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-zinc-800">
              <img
                src={service.sellerAvatar}
                alt={service.sellerName}
                className="w-12 h-12 rounded-full border-2 border-purple-500"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">{service.sellerName}</span>
                  <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 text-[10px] font-bold uppercase rounded border border-purple-500/20">
                    Pro Seller
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={14} fill="currentColor" />
                    <span className="font-bold">{service.rating}</span>
                  </div>
                  <span className="text-zinc-500">({service.reviewsCount} reviews)</span>
                  <span className="text-zinc-500">|</span>
                  <span className="text-green-500 font-medium">Online</span>
                </div>
              </div>
              <div className="ml-auto flex gap-2">
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className={cn("p-2 rounded-lg border border-zinc-800 transition-colors", isLiked ? "text-red-500 bg-red-500/10 border-red-500/20" : "text-zinc-400 hover:text-white hover:bg-zinc-800")}
                >
                  <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                </button>
                <button className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            {/* Main Image */}
            <div className="rounded-2xl overflow-hidden mb-12 aspect-video border border-zinc-800">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Description */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">About This Service</h2>
              <div className="text-zinc-400 leading-relaxed space-y-4">
                <p>{service.description}</p>
                <p>
                  I have been playing {service.game} at a professional level for over 3 years. 
                  My goal is to provide the highest quality service while maintaining 100% account safety.
                </p>
              </div>
            </div>

            {/* Features List */}
            <div className="mb-12 p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800">
              <h3 className="text-xl font-bold text-white mb-6">What's Included</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-zinc-300">
                    <CheckCircle2 className="text-purple-500" size={20} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white">Reviews</h2>
                <div className="flex items-center gap-2 text-yellow-500">
                  <Star size={20} fill="currentColor" />
                  <span className="text-xl font-bold">{service.rating}</span>
                  <span className="text-zinc-500 text-sm">({service.reviewsCount} reviews)</span>
                </div>
              </div>

              <div className="space-y-6">
                {MOCK_REVIEWS.map((review) => (
                  <div key={review.id} className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                    <div className="flex items-center gap-3 mb-4">
                      <img
                        src={review.userAvatar}
                        alt={review.userName}
                        className="w-10 h-10 rounded-full"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="text-white font-bold">{review.userName}</div>
                        <div className="flex items-center gap-1 text-yellow-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} />
                          ))}
                          <span className="text-zinc-500 text-xs ml-2">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-8 py-3 text-zinc-400 hover:text-white text-sm font-bold border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-all">
                Show All Reviews
              </button>
            </div>
          </div>

          {/* Right Column: Order Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-zinc-400 font-medium">Standard Package</span>
                  <span className="text-3xl font-bold text-white">${service.price}</span>
                </div>

                <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                  Get the best {service.category.toLowerCase()} service for {service.game}. 
                  Fast delivery and guaranteed results.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-zinc-300 text-sm">
                    <Clock size={18} className="text-purple-500" />
                    <span>{service.deliveryTime} Delivery</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-300 text-sm">
                    <ShieldCheck size={18} className="text-purple-500" />
                    <span>100% Safe & Secure</span>
                  </div>
                </div>

                <Button className="w-full mb-4" size="lg">
                  Hire Now
                </Button>
                <Button variant="secondary" className="w-full flex items-center gap-2">
                  <MessageSquare size={18} />
                  Contact Seller
                </Button>

                <p className="text-center text-zinc-500 text-[10px] uppercase tracking-widest mt-6 font-bold">
                  Secure checkout powered by Nexus
                </p>
              </div>

              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                <h4 className="text-white font-bold mb-4">Seller Guarantee</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-xs text-zinc-400">
                    <CheckCircle2 size={14} className="text-green-500 mt-0.5" />
                    <span>Full refund if not delivered as described.</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs text-zinc-400">
                    <CheckCircle2 size={14} className="text-green-500 mt-0.5" />
                    <span>Direct communication with the seller.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
