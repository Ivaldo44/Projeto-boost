import { Link } from 'react-router-dom';
import { Star, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Service } from '@/src/data/mockData';
import { Button } from './Button';

interface ServiceCardProps {
  service: Service;
  key?: string | number;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden group hover:border-purple-500/50 transition-all duration-300"
    >
      <Link to={`/service/${service.id}`} className="block relative aspect-video overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded text-[10px] font-bold uppercase tracking-wider text-white">
            {service.game}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <img
            src={service.sellerAvatar}
            alt={service.sellerName}
            className="w-6 h-6 rounded-full border border-zinc-700"
            referrerPolicy="no-referrer"
          />
          <span className="text-xs text-zinc-400 hover:text-white cursor-pointer transition-colors">
            {service.sellerName}
          </span>
          <div className="ml-auto flex items-center gap-1 text-yellow-500">
            <Star size={12} fill="currentColor" />
            <span className="text-xs font-bold">{service.rating}</span>
            <span className="text-xs text-zinc-500">({service.reviewsCount})</span>
          </div>
        </div>

        <Link to={`/service/${service.id}`}>
          <h3 className="text-white font-semibold mb-2 line-clamp-2 hover:text-purple-400 transition-colors">
            {service.title}
          </h3>
        </Link>

        <div className="flex items-center gap-4 text-zinc-500 text-xs mb-4">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{service.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <ShieldCheck size={14} />
            <span>Verified</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Starting at</span>
            <span className="text-xl font-bold text-white">${service.price}</span>
          </div>
          <Link to={`/service/${service.id}`}>
            <Button size="sm" variant="outline">View Details</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
