import Link from "next/link";
import { Heart, Users, Calendar, ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0f1e]">
      {/* Hero Section */}
      <header className="relative py-28 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-[-40%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-30%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[100px]" />
        <div className="absolute top-[20%] right-[20%] w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[80px]" />

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-1.5 mb-8 text-sm font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full backdrop-blur-md">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              IMPACTSYNC
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              We turn helping hands into{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                organized impact.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto">
              Smart volunteer coordination for social good. Connect organizers
              with volunteers through seamless task management and
              auto-matching.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/organizer"
                className="group w-full sm:w-auto px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-2xl hover:from-indigo-500 hover:to-indigo-400 transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Organizer
                <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </Link>
              <Link
                href="/volunteer"
                className="group w-full sm:w-auto px-8 py-4 text-lg font-semibold text-slate-200 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm flex items-center justify-center"
              >
                <Users className="w-5 h-5 mr-2" />
                Volunteer
                <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent" />
        <div className="container px-4 mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Three simple steps to create real-world impact through organized
              volunteering.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-3xl border border-white/[0.06] hover:border-emerald-500/20 hover:bg-white/[0.06] transition-all duration-300 group">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">
                Event Creation
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Organizers can easily create events, define tasks, and set
                required skills for each role.
              </p>
            </div>
            <div className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-3xl border border-white/[0.06] hover:border-indigo-500/20 hover:bg-white/[0.06] transition-all duration-300 group">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500/20 to-indigo-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">
                Instant Volunteering
              </h3>
              <p className="text-slate-400 leading-relaxed">
                No complex login systems. Volunteers just enter their details
                and start helping immediately.
              </p>
            </div>
            <div className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-3xl border border-white/[0.06] hover:border-purple-500/20 hover:bg-white/[0.06] transition-all duration-300 group">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">
                Smart Matching
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Our smart assign feature matches volunteers to tasks based on
                location, skills, and availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-10 border-t border-white/[0.06]">
        <div className="container px-4 mx-auto text-center">
          <p className="text-slate-500 font-medium">
            IMPACTSYNC &copy; 2026 - Smart Volunteer Coordination
          </p>
        </div>
      </footer>
    </div>
  );
}
