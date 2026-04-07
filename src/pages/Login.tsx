import { Link } from 'react-router-dom';
import { Mail, Lock, Gamepad2, ArrowRight, Github } from 'lucide-react';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export const Login = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-16 pb-16">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-[0_0_20px_rgba(147,51,234,0.5)]">
              <Gamepad2 className="text-white" size={28} />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">NEXUS</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-zinc-500">Sign in to your account to continue</p>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 backdrop-blur-xl">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-400 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-zinc-400">Password</label>
                <a href="#" className="text-xs text-purple-500 hover:text-purple-400 font-bold">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
            </div>

            <Button className="w-full py-4 text-lg" size="lg">
              Sign In
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-900 px-2 text-zinc-500 font-bold">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 bg-zinc-950 border border-zinc-800 rounded-xl py-3 text-white hover:bg-zinc-800 transition-colors">
              <Github size={20} />
              <span className="text-sm font-bold">Github</span>
            </button>
            <button className="flex items-center justify-center gap-2 bg-zinc-950 border border-zinc-800 rounded-xl py-3 text-white hover:bg-zinc-800 transition-colors">
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
              <span className="text-sm font-bold">Google</span>
            </button>
          </div>
        </div>

        <p className="text-center mt-8 text-zinc-500 text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="text-purple-500 hover:text-purple-400 font-bold">
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
};
