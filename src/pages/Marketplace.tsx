import { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceCard } from '../components/ServiceCard';
import { MOCK_SERVICES } from '../data/mockData';
import { Button } from '../components/Button';

export const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState('All Games');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState('Recommended');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const games = ['All Games', 'Valorant', 'League of Legends', 'GTA V', 'Apex Legends', 'CS2', 'Overwatch 2'];
  const categories = ['All Categories', 'Boosting', 'Coaching', 'Farming', 'Missions'];

  const filteredServices = useMemo(() => {
    return MOCK_SERVICES.filter((service) => {
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            service.game.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGame = selectedGame === 'All Games' || service.game === selectedGame;
      const matchesCategory = selectedCategory === 'All Categories' || service.category === selectedCategory;
      
      return matchesSearch && matchesGame && matchesCategory;
    });
  }, [searchQuery, selectedGame, selectedCategory]);

  return (
    <div className="pt-24 pb-24 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">Marketplace</h1>
          <p className="text-zinc-500">Find the perfect service to boost your gaming performance.</p>
        </div>

        {/* Search and Filters Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
            <input
              type="text"
              placeholder="Search for games, services, or sellers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
          
          <div className="hidden lg:flex items-center gap-3">
            <div className="relative group">
              <select
                value={selectedGame}
                onChange={(e) => setSelectedGame(e.target.value)}
                className="appearance-none bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-purple-500 cursor-pointer transition-colors"
              >
                {games.map(game => <option key={game} value={game}>{game}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" size={16} />
            </div>

            <div className="relative group">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-purple-500 cursor-pointer transition-colors"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" size={16} />
            </div>

            <Button
              variant="secondary"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal size={18} />
              Filters
            </Button>
          </div>

          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl py-3 text-white"
          >
            <Filter size={20} />
            Filters
          </button>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-zinc-500 text-sm">
            Showing <span className="text-white font-bold">{filteredServices.length}</span> services
          </p>
          <div className="flex items-center gap-2">
            <span className="text-zinc-500 text-sm">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-white text-sm font-bold focus:outline-none cursor-pointer"
            >
              <option value="Recommended">Recommended</option>
              <option value="Newest">Newest</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-zinc-700" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No services found</h3>
            <p className="text-zinc-500 mb-8">Try adjusting your search or filters to find what you're looking for.</p>
            <Button variant="outline" onClick={() => { setSearchQuery(''); setSelectedGame('All Games'); setSelectedCategory('All Categories'); }}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
