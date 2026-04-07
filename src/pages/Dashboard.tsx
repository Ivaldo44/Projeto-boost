import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  MessageSquare, 
  Heart, 
  Settings, 
  Plus, 
  Edit3, 
  Trash2, 
  ChevronRight,
  Package,
  DollarSign,
  Star
} from 'lucide-react';
import { Button } from '../components/Button';
import { MOCK_SERVICES } from '../data/mockData';
import { cn } from '@/src/lib/utils';

export const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'buyer' | 'seller'>('buyer');
  const [activeSubTab, setActiveSubTab] = useState('orders');

  const buyerTabs = [
    { id: 'orders', label: 'My Orders', icon: <ShoppingBag size={18} /> },
    { id: 'messages', label: 'Messages', icon: <MessageSquare size={18} /> },
    { id: 'saved', label: 'Saved Services', icon: <Heart size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  const sellerTabs = [
    { id: 'services', label: 'My Services', icon: <Package size={18} /> },
    { id: 'earnings', label: 'Earnings', icon: <DollarSign size={18} /> },
    { id: 'reviews', label: 'Reviews', icon: <Star size={18} /> },
  ];

  const currentTabs = activeTab === 'buyer' ? buyerTabs : sellerTabs;

  return (
    <div className="pt-24 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Dashboard</h1>
            <p className="text-zinc-500">Welcome back, ShadowSlayer</p>
          </div>
          
          <div className="bg-zinc-900 p-1 rounded-xl flex">
            <button
              onClick={() => { setActiveTab('buyer'); setActiveSubTab('orders'); }}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-bold transition-all",
                activeTab === 'buyer' ? "bg-purple-600 text-white shadow-lg" : "text-zinc-500 hover:text-white"
              )}
            >
              Buyer Mode
            </button>
            <button
              onClick={() => { setActiveTab('seller'); setActiveSubTab('services'); }}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-bold transition-all",
                activeTab === 'seller' ? "bg-purple-600 text-white shadow-lg" : "text-zinc-500 hover:text-white"
              )}
            >
              Seller Mode
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 space-y-2">
              {currentTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                    activeSubTab === tab.id 
                      ? "bg-purple-600/10 text-purple-500 border border-purple-500/20" 
                      : "text-zinc-500 hover:text-white hover:bg-zinc-800"
                  )}
                >
                  <span className={cn(activeSubTab === tab.id ? "text-purple-500" : "text-zinc-500 group-hover:text-white")}>
                    {tab.icon}
                  </span>
                  {tab.label}
                  {activeSubTab === tab.id && <ChevronRight size={16} className="ml-auto" />}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${activeSubTab}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-8 min-h-[500px]"
              >
                {/* Buyer - Orders */}
                {activeTab === 'buyer' && activeSubTab === 'orders' && (
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-bold text-white">Active Orders</h2>
                      <Button variant="outline" size="sm">View History</Button>
                    </div>
                    
                    <div className="space-y-4">
                      {[1, 2].map((order) => (
                        <div key={order} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col md:flex-row md:items-center gap-6 group hover:border-purple-500/30 transition-colors">
                          <div className="w-24 h-16 rounded-lg bg-zinc-800 overflow-hidden flex-shrink-0">
                            <img src={`https://picsum.photos/seed/order-${order}/200/150`} alt="Order" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow">
                            <h4 className="text-white font-bold mb-1">Radiant Rank Boosting - Solo Queue</h4>
                            <p className="text-zinc-500 text-xs">Order #NX-82931 • Seller: ViperBoost</p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-[10px] font-bold uppercase rounded-full border border-yellow-500/20">
                              In Progress
                            </span>
                            <span className="text-white font-bold">$45.00</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Seller - Services */}
                {activeTab === 'seller' && activeSubTab === 'services' && (
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-bold text-white">My Services</h2>
                      <Button size="sm" className="flex items-center gap-2">
                        <Plus size={18} />
                        Create Service
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {MOCK_SERVICES.slice(0, 2).map((service) => (
                        <div key={service.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group">
                          <div className="aspect-video relative">
                            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                            <div className="absolute top-3 right-3 flex gap-2">
                              <button className="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white hover:bg-purple-600 transition-colors">
                                <Edit3 size={16} />
                              </button>
                              <button className="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white hover:bg-red-600 transition-colors">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                          <div className="p-4">
                            <h4 className="text-white font-bold mb-2 truncate">{service.title}</h4>
                            <div className="flex items-center justify-between">
                              <span className="text-purple-500 font-bold">${service.price}</span>
                              <span className="text-zinc-500 text-xs">12 active orders</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Placeholder for other tabs */}
                {activeSubTab !== 'orders' && activeSubTab !== 'services' && (
                  <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                    <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                      {currentTabs.find(t => t.id === activeSubTab)?.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {currentTabs.find(t => t.id === activeSubTab)?.label}
                    </h3>
                    <p className="text-zinc-500 max-w-xs">
                      This section is part of the MVP and will be fully functional in the next update.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
