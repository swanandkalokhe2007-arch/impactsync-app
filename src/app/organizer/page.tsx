"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  Calendar,
  MapPin,
  Users,
  CheckCircle,
  Clock,
  LayoutDashboard,
  ArrowLeft,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { IEvent, ITask } from "@/models";

export default function OrganizerDashboard() {
  const [events, setEvents] = useState<IEvent[]>([]);
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [volunteersCount, setVolunteersCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showEventForm, setShowEventForm] = useState(false);

  // Stats
  const totalEvents = events.length;
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => t.status === "Open").length;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [eventsRes, tasksRes, volRes] = await Promise.all([
        fetch("/api/events"),
        fetch("/api/tasks"),
        fetch("/api/volunteers"),
      ]);

      const eventsData = await eventsRes.json();
      const tasksData = await tasksRes.json();
      const volData = await volRes.json();

      setEvents(Array.isArray(eventsData) ? eventsData : []);
      setTasks(Array.isArray(tasksData) ? tasksData : []);
      setVolunteersCount(Array.isArray(volData) ? volData.length : 0);
    } catch (error) {
      toast.error("Failed to load dashboard data");
      setEvents([]);
      setTasks([]);
      setVolunteersCount(0);
    } finally {
      setLoading(false);
    }
  };

  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    category: "Food Drive",
    date: "",
    location: "",
  });

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEvent),
      });
      if (res.ok) {
        toast.success("Event created successfully!");
        setShowEventForm(false);
        setNewEvent({
          name: "",
          description: "",
          category: "Food Drive",
          date: "",
          location: "",
        });
        fetchData();
      }
    } catch (error) {
      toast.error("Failed to create event");
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a0f1e]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400"></div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* Ambient glow */}
      <div className="fixed top-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[350px] h-[350px] bg-emerald-500/8 rounded-full blur-[100px] pointer-events-none" />

      {/* Nav */}
      <nav className="bg-[#0d1326]/80 backdrop-blur-xl border-b border-white/[0.06] px-6 py-4 flex justify-between items-center sticky top-0 z-30">
        <Link
          href="/"
          className="text-xl font-bold text-white flex items-center"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg mr-2 flex items-center justify-center text-white text-xs font-black">
            IS
          </div>
          IMPACTSYNC
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-slate-400 hover:text-white transition-colors flex items-center text-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Home
          </Link>
          <button
            onClick={() => setShowEventForm(true)}
            className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-5 py-2.5 rounded-xl hover:from-indigo-500 hover:to-indigo-400 transition-all flex items-center font-semibold shadow-lg shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Event
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-10 relative z-10">
        <h1 className="text-3xl font-bold text-white mb-8">
          Organizer Dashboard
        </h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <StatCard
            title="Total Events"
            value={totalEvents}
            icon={<Calendar className="text-indigo-400" />}
            gradient="from-indigo-500/10 to-indigo-600/5"
          />
          <StatCard
            title="Total Tasks"
            value={totalTasks}
            icon={<LayoutDashboard className="text-emerald-400" />}
            gradient="from-emerald-500/10 to-emerald-600/5"
          />
          <StatCard
            title="Volunteers Joined"
            value={volunteersCount}
            icon={<Users className="text-purple-400" />}
            gradient="from-purple-500/10 to-purple-600/5"
          />
          <StatCard
            title="Pending Tasks"
            value={pendingTasks}
            icon={<Clock className="text-amber-400" />}
            gradient="from-amber-500/10 to-amber-600/5"
          />
        </div>

        {/* Events List */}
        <div className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/[0.06] overflow-hidden">
          <div className="px-6 py-5 border-b border-white/[0.06] flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Your Events</h2>
            <span className="text-sm text-slate-400">{events.length} events</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {events.length === 0 ? (
              <div className="py-20 text-center">
                <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 mb-4 text-lg">No events created yet.</p>
                <button
                  onClick={() => setShowEventForm(true)}
                  className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors text-lg"
                >
                  + Create your first event
                </button>
              </div>
            ) : (
              events.map((event) => (
                <Link
                  key={event._id}
                  href={`/organizer/events/${event._id}`}
                  className="flex items-center justify-between px-6 py-5 hover:bg-white/[0.03] transition-all group"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {event.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-slate-400 mt-1.5">
                      <span className="flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-slate-500" /> {event.location}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" />{" "}
                        {new Date(event.date).toLocaleDateString()}
                      </span>
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-semibold border border-emerald-500/20">
                        {event.category}
                      </span>
                    </div>
                  </div>
                  <CheckCircle className="text-slate-600 w-5 h-5 group-hover:text-emerald-400 transition-colors" />
                </Link>
              ))
            )}
          </div>
        </div>
      </main>

      {/* Modal - Create Event */}
      {showEventForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] rounded-2xl w-full max-w-lg overflow-hidden border border-white/[0.08] shadow-2xl">
            <div className="px-6 py-4 border-b border-white/[0.06] flex justify-between items-center bg-white/[0.02]">
              <h2 className="text-xl font-bold text-white">
                Create New Event
              </h2>
              <button
                onClick={() => setShowEventForm(false)}
                className="text-slate-400 hover:text-white transition-colors text-2xl"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateEvent} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                  Event Name
                </label>
                <input
                  required
                  type="text"
                  value={newEvent.name}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, name: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="e.g. Community Garden Cleanup"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                  Description
                </label>
                <textarea
                  required
                  value={newEvent.description}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, description: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent h-24 resize-none"
                  placeholder="Tell us about the event..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={newEvent.category}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, category: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option className="bg-[#111827]">Food Drive</option>
                    <option className="bg-[#111827]">Cleanup</option>
                    <option className="bg-[#111827]">Health Camp</option>
                    <option className="bg-[#111827]">Tree Plantation</option>
                    <option className="bg-[#111827]">Relief Work</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    Date
                  </label>
                  <input
                    required
                    type="date"
                    value={newEvent.date}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, date: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                  Location
                </label>
                <input
                  required
                  type="text"
                  value={newEvent.location}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, location: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="City or Address"
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowEventForm(false)}
                  className="flex-1 px-4 py-2.5 border border-white/[0.1] text-slate-300 rounded-xl hover:bg-white/[0.05] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-xl hover:from-indigo-500 hover:to-indigo-400 font-semibold shadow-lg shadow-indigo-500/20 transition-all"
                >
                  Create Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  gradient,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  gradient: string;
}) {
  return (
    <div className={`bg-gradient-to-br ${gradient} backdrop-blur-xl p-6 rounded-2xl border border-white/[0.06] hover:border-white/[0.12] transition-all`}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-white/[0.05] rounded-xl">{icon}</div>
      </div>
      <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
      <p className="text-3xl font-bold text-white mt-1">{value}</p>
    </div>
  );
}
