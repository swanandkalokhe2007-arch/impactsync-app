"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Search,
  Filter,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Heart,
  Sparkles,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { IEvent, ITask, IVolunteer } from "@/models";

export default function VolunteerDashboard() {
  const [events, setEvents] = useState<IEvent[]>([]);
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [registered, setRegistered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState<string | null>(null);

  const [profile, setProfile] = useState<Partial<IVolunteer>>({
    name: "",
    phone: "",
    skills: [],
    availableTime: "",
    city: "",
  });

  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    // Check local storage for registered profile
    const saved = localStorage.getItem("impactsync_profile");
    if (saved) {
      const parsed = JSON.parse(saved);
      setProfile(parsed);
      setRegistered(true);
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [eventsRes, tasksRes] = await Promise.all([
        fetch("/api/events"),
        fetch("/api/tasks"),
      ]);
      const eventsData = await eventsRes.json();
      const tasksData = await tasksRes.json();
      setEvents(Array.isArray(eventsData) ? eventsData : []);
      setTasks(Array.isArray(tasksData) ? tasksData : []);
    } catch (error) {
      toast.error("Failed to load data");
      setEvents([]);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("impactsync_profile", JSON.stringify(data));
        setProfile(data);
        setRegistered(true);
        toast.success("Profile saved! You can now join tasks.");
      }
    } catch (error) {
      toast.error("Failed to save profile");
    }
  };

  const handleJoinTask = async (taskId: string) => {
    if (!registered) {
      toast.error("Please complete your profile first");
      return;
    }
    setJoining(taskId);
    try {
      const res = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskId, volunteerId: profile._id }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("You have successfully joined the task!");
        fetchData();
      } else {
        toast.error(data.error || "Failed to join task");
      }
    } catch (error) {
      toast.error("Failed to join task");
    } finally {
      setJoining(null);
    }
  };

  const addSkill = () => {
    if (skillInput && !profile.skills?.includes(skillInput)) {
      setProfile({
        ...profile,
        skills: [...(profile.skills || []), skillInput],
      });
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setProfile({
      ...profile,
      skills: profile.skills?.filter((s) => s !== skill) || [],
    });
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
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[100px] pointer-events-none" />

      <nav className="bg-[#0d1326]/80 backdrop-blur-xl border-b border-white/[0.06] px-6 py-4 sticky top-0 z-30">
        <div className="container mx-auto flex justify-between items-center">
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
            {registered && (
              <div className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                  {profile.name?.[0]?.toUpperCase()}
                </div>
                <span className="hidden sm:inline">{profile.name}</span>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Profile Section */}
          <div className="lg:col-span-1">
            <div className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/[0.06] p-8 sticky top-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <User className="w-6 h-6 mr-2 text-indigo-400" />
                {registered ? "Your Profile" : "Complete Profile"}
              </h2>
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none focus:border-transparent"
                    placeholder="+1 234 567 890"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    City
                  </label>
                  <input
                    required
                    type="text"
                    value={profile.city}
                    onChange={(e) =>
                      setProfile({ ...profile, city: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none focus:border-transparent"
                    placeholder="Your City"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    Availability
                  </label>
                  <input
                    required
                    type="text"
                    value={profile.availableTime}
                    onChange={(e) =>
                      setProfile({ ...profile, availableTime: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none focus:border-transparent"
                    placeholder="e.g. Weekends only"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">
                    Skills
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && (e.preventDefault(), addSkill())
                      }
                      className="flex-1 px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none focus:border-transparent"
                      placeholder="e.g. Driving"
                    />
                    <button
                      type="button"
                      onClick={addSkill}
                      className="bg-white/[0.08] p-2.5 rounded-xl hover:bg-white/[0.12] text-slate-300 border border-white/[0.1] transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills?.map((skill) => (
                      <span
                        key={skill}
                        onClick={() => removeSkill(skill)}
                        className="px-3 py-1 bg-indigo-500/15 text-indigo-300 rounded-full text-xs font-bold border border-indigo-500/20 cursor-pointer hover:bg-red-500/15 hover:text-red-300 hover:border-red-500/20 transition-colors"
                        title="Click to remove"
                      >
                        {skill} ×
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-xl font-bold hover:from-indigo-500 hover:to-indigo-400 transition-all shadow-lg shadow-indigo-500/20 mt-4"
                >
                  {registered ? "Update Profile" : "Start Volunteering"}
                </button>
              </form>
            </div>
          </div>

          {/* Events/Tasks Section */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-white mb-2 flex items-center">
              <Sparkles className="w-7 h-7 mr-3 text-emerald-400" />
              Available Opportunities
            </h2>
            <p className="text-slate-400 mb-8">
              Browse events created by organizers and join tasks that match your skills.
            </p>

            {events.length === 0 ? (
              <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-20 text-center border border-white/[0.06]">
                <Heart className="w-16 h-16 text-slate-600 mx-auto mb-6" />
                <p className="text-slate-300 text-lg font-medium">
                  No events are currently available.
                </p>
                <p className="text-slate-500 mt-2">
                  Check back later for new impact opportunities!
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                {events.map((event) => {
                  const eventTasks = tasks.filter(
                    (t) => t.eventId === (event._id as any),
                  );

                  return (
                    <div
                      key={event._id}
                      className="bg-white/[0.03] backdrop-blur-xl rounded-3xl border border-white/[0.06] overflow-hidden hover:border-white/[0.1] transition-all"
                    >
                      {/* Event Header */}
                      <div className="p-8 border-b border-white/[0.04] bg-gradient-to-r from-white/[0.02] to-transparent">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="px-3 py-1 bg-emerald-500/15 text-emerald-400 rounded-full text-xs font-bold mb-3 inline-block border border-emerald-500/20">
                              {event.category}
                            </span>
                            <h3 className="text-2xl font-bold text-white">
                              {event.name}
                            </h3>
                            {event.description && (
                              <p className="text-slate-400 mt-2 max-w-xl">
                                {event.description}
                              </p>
                            )}
                            <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-400">
                              <span className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1.5 text-indigo-400" />{" "}
                                {event.location}
                              </span>
                              <span className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1.5 text-indigo-400" />{" "}
                                {new Date(event.date).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Tasks Section */}
                      <div className="p-6">
                        {eventTasks.length === 0 ? (
                          <div className="text-center py-8">
                            <p className="text-slate-500 text-sm">
                              No tasks available for this event yet. Check back soon!
                            </p>
                          </div>
                        ) : (
                          <>
                            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">
                              Open Tasks ({eventTasks.length})
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {eventTasks.map((task) => {
                                const isJoined =
                                  profile._id &&
                                  task.assignedVolunteers.includes(
                                    profile._id as any,
                                  );
                                const isFull =
                                  task.assignedVolunteers.length >=
                                  task.volunteersNeeded;

                                return (
                                  <div
                                    key={task._id}
                                    className="p-5 border border-white/[0.06] rounded-2xl bg-white/[0.02] hover:border-indigo-500/20 hover:bg-white/[0.04] transition-all"
                                  >
                                    <div className="flex justify-between items-start mb-2">
                                      <h5 className="font-bold text-white">
                                        {task.title}
                                      </h5>
                                      <span
                                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                                          task.priority === "High"
                                            ? "bg-red-500/15 text-red-400 border-red-500/20"
                                            : task.priority === "Medium"
                                              ? "bg-amber-500/15 text-amber-400 border-amber-500/20"
                                              : "bg-blue-500/15 text-blue-400 border-blue-500/20"
                                        }`}
                                      >
                                        {task.priority}
                                      </span>
                                    </div>
                                    <p className="text-slate-400 text-xs mb-4 line-clamp-2">
                                      {task.description}
                                    </p>
                                    <div className="flex flex-col gap-2 mb-4">
                                      <div className="flex items-center text-xs text-slate-300">
                                        <Clock className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />{" "}
                                        {task.timeSlot}
                                      </div>
                                      <div className="flex items-center text-xs text-slate-300">
                                        <CheckCircle className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />{" "}
                                        Need: {task.requiredSkill}
                                      </div>
                                    </div>

                                    {/* Volunteer progress */}
                                    <div className="mb-3">
                                      <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                                        <span>Volunteers</span>
                                        <span>{task.assignedVolunteers.length}/{task.volunteersNeeded}</span>
                                      </div>
                                      <div className="w-full bg-white/[0.06] h-1.5 rounded-full overflow-hidden">
                                        <div
                                          className={`h-full transition-all rounded-full ${
                                            isFull ? "bg-emerald-500" : "bg-indigo-500"
                                          }`}
                                          style={{
                                            width: `${Math.min((task.assignedVolunteers.length / task.volunteersNeeded) * 100, 100)}%`,
                                          }}
                                        />
                                      </div>
                                    </div>

                                    {isJoined ? (
                                      <div className="w-full py-2.5 bg-emerald-500/10 text-emerald-400 text-center rounded-xl text-xs font-bold flex items-center justify-center border border-emerald-500/20">
                                        <CheckCircle className="w-3.5 h-3.5 mr-1.5" />{" "}
                                        Joined
                                      </div>
                                    ) : (
                                      <button
                                        disabled={isFull || !!joining}
                                        onClick={() => handleJoinTask(task._id)}
                                        className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
                                          isFull
                                            ? "bg-white/[0.04] text-slate-500 cursor-not-allowed border border-white/[0.06]"
                                            : "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white hover:from-indigo-500 hover:to-indigo-400 shadow-lg shadow-indigo-500/20"
                                        }`}
                                      >
                                        {joining === task._id
                                          ? "Joining..."
                                          : isFull
                                            ? "Task Filled"
                                            : "Join Task"}
                                      </button>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
