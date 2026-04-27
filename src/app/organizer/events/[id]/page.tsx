'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Plus, MapPin, Calendar, Users, Clock, ArrowLeft, CheckCircle, Send, Sparkles } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { IEvent, ITask, IVolunteer } from '@/models';

export default function EventDetailsPage() {
  const params = useParams();
  const eventId = params.id as string;
  
  const [event, setEvent] = useState<IEvent | null>(null);
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [volunteers, setVolunteers] = useState<IVolunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    volunteersNeeded: 1,
    requiredSkill: '',
    priority: 'Medium',
    timeSlot: ''
  });

  useEffect(() => {
    fetchEventData();
  }, [eventId]);

  const fetchEventData = async () => {
    try {
      const [eventRes, tasksRes, volRes] = await Promise.all([
        fetch(`/api/events`),
        fetch(`/api/tasks?eventId=${eventId}`),
        fetch(`/api/volunteers`)
      ]);
      
      const allEvents = await eventRes.json();
      const eventData = allEvents.find((e: IEvent) => e._id === eventId);
      
      setEvent(eventData);
      setTasks(await tasksRes.json());
      setVolunteers(await volRes.json());
    } catch (error) {
      toast.error('Failed to load event details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newTask, eventId })
      });
      if (res.ok) {
        toast.success('Task added successfully!');
        setShowTaskForm(false);
        setNewTask({ title: '', description: '', volunteersNeeded: 1, requiredSkill: '', priority: 'Medium', timeSlot: '' });
        fetchEventData();
      }
    } catch (error) {
      toast.error('Failed to add task');
    }
  };

  const handleAutoAssign = async () => {
    toast.promise(
      new Promise(async (resolve, reject) => {
        try {
          const openTasks = tasks.filter(t => t.status === 'Open');
          let assignedCount = 0;

          for (const task of openTasks) {
            const needed = task.volunteersNeeded - task.assignedVolunteers.length;
            if (needed <= 0) continue;

            const matches = volunteers.filter(v => 
              v.skills.some(s => s.toLowerCase().includes(task.requiredSkill.toLowerCase())) &&
              (v.city.toLowerCase() === event?.location.toLowerCase() || !event?.location) &&
              !task.assignedVolunteers.includes(v._id as any)
            ).slice(0, needed);

            for (const volunteer of matches) {
              await fetch('/api/assignments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ taskId: task._id, volunteerId: volunteer._id })
              });
              assignedCount++;
            }
          }
          
          if (assignedCount > 0) {
            await fetchEventData();
            resolve(`Successfully assigned ${assignedCount} volunteers!`);
          } else {
            resolve('No matching volunteers found for open tasks.');
          }
        } catch (e) {
          reject('Auto-assign failed');
        }
      }),
      {
        loading: 'Running smart matching algorithm...',
        success: (msg: any) => msg,
        error: (err) => err,
      }
    );
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-[#0a0f1e]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400"></div>
    </div>
  );
  
  if (!event) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0f1e] text-white">
      <p className="text-xl mb-4">Event not found</p>
      <Link href="/organizer" className="text-indigo-400 hover:text-indigo-300 transition-colors">
        ← Back to Dashboard
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0f1e] pb-20">
      {/* Ambient glow */}
      <div className="fixed top-0 left-[30%] w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-[20%] w-[350px] h-[350px] bg-emerald-500/6 rounded-full blur-[100px] pointer-events-none" />

      <nav className="bg-[#0d1326]/80 backdrop-blur-xl border-b border-white/[0.06] px-6 py-4 sticky top-0 z-30">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/organizer" className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <div className="flex gap-3">
            <button 
              onClick={handleAutoAssign}
              className="px-4 py-2.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl hover:bg-emerald-500/20 transition-all flex items-center font-semibold"
            >
              <Sparkles className="w-4 h-4 mr-2" /> Smart Assign
            </button>
            <button 
              onClick={() => setShowTaskForm(true)}
              className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-4 py-2.5 rounded-xl hover:from-indigo-500 hover:to-indigo-400 transition-all flex items-center shadow-lg shadow-indigo-500/20 font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Task
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-10 max-w-5xl relative z-10">
        {/* Event Header */}
        <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-8 border border-white/[0.06] mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="px-3 py-1 bg-emerald-500/15 text-emerald-400 rounded-full text-sm font-bold mb-4 inline-block border border-emerald-500/20">
                {event.category}
              </span>
              <h1 className="text-4xl font-bold text-white mb-2">{event.name}</h1>
              <p className="text-slate-400 text-lg max-w-2xl">{event.description}</p>
            </div>
            <div className="flex flex-col gap-3 min-w-[200px]">
              <div className="flex items-center text-slate-300">
                <Calendar className="w-5 h-5 mr-3 text-indigo-400" />
                <span className="font-medium">{new Date(event.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center text-slate-300">
                <MapPin className="w-5 h-5 mr-3 text-indigo-400" />
                <span className="font-medium">{event.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Grid */}
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          Event Tasks 
          <span className="ml-3 px-2.5 py-0.5 bg-white/[0.08] text-slate-300 rounded-full text-sm font-medium border border-white/[0.06]">
            {tasks.length}
          </span>
        </h2>

        {tasks.length === 0 ? (
          <div className="bg-white/[0.02] border-2 border-dashed border-white/[0.08] rounded-3xl p-20 text-center">
            <p className="text-slate-400 text-lg mb-6">No tasks added to this event yet.</p>
            <button 
              onClick={() => setShowTaskForm(true)}
              className="text-indigo-400 font-bold text-lg hover:text-indigo-300 transition-colors"
            >
              + Create your first task
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tasks.map(task => (
              <div key={task._id} className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/[0.06] p-6 hover:border-indigo-500/20 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">{task.title}</h3>
                    <p className="text-slate-400 text-sm mt-1">{task.description}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                    task.priority === 'High' ? 'bg-red-500/15 text-red-400 border-red-500/20' : 
                    task.priority === 'Medium' ? 'bg-amber-500/15 text-amber-400 border-amber-500/20' : 
                    'bg-blue-500/15 text-blue-400 border-blue-500/20'
                  }`}>
                    {task.priority}
                  </span>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-slate-300">
                    <Clock className="w-4 h-4 mr-2 text-indigo-400" /> {task.timeSlot}
                  </div>
                  <div className="flex items-center text-sm text-slate-300">
                    <Send className="w-4 h-4 mr-2 text-indigo-400" /> Skill: {task.requiredSkill}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06]">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-slate-300">Volunteers</span>
                    <span className="text-xs text-slate-400">
                      {task.assignedVolunteers.length} / {task.volunteersNeeded} filled
                    </span>
                  </div>
                  <div className="w-full bg-white/[0.06] h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all rounded-full ${task.assignedVolunteers.length >= task.volunteersNeeded ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                      style={{ width: `${Math.min((task.assignedVolunteers.length / task.volunteersNeeded) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Task Creation Modal */}
      {showTaskForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] rounded-2xl w-full max-w-lg overflow-hidden border border-white/[0.08] shadow-2xl">
            <div className="px-6 py-4 border-b border-white/[0.06] flex justify-between items-center bg-white/[0.02]">
              <h2 className="text-xl font-bold text-white">Add Task</h2>
              <button onClick={() => setShowTaskForm(false)} className="text-slate-400 hover:text-white transition-colors text-2xl">×</button>
            </div>
            <form onSubmit={handleAddTask} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">Task Title</label>
                <input 
                  required
                  type="text" 
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  placeholder="e.g. Food Packing"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">Description</label>
                <textarea 
                  required
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent h-20 resize-none" 
                  placeholder="What needs to be done?"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Volunteers Needed</label>
                  <input 
                    required
                    type="number" 
                    min="1"
                    value={newTask.volunteersNeeded}
                    onChange={(e) => setNewTask({...newTask, volunteersNeeded: parseInt(e.target.value)})}
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Priority</label>
                  <select 
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value as any})}
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option className="bg-[#111827]">Low</option>
                    <option className="bg-[#111827]">Medium</option>
                    <option className="bg-[#111827]">High</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Required Skill</label>
                  <input 
                    required
                    type="text" 
                    value={newTask.requiredSkill}
                    onChange={(e) => setNewTask({...newTask, requiredSkill: e.target.value})}
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                    placeholder="e.g. Driving"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Time Slot</label>
                  <input 
                    required
                    type="text" 
                    value={newTask.timeSlot}
                    onChange={(e) => setNewTask({...newTask, timeSlot: e.target.value})}
                    className="w-full px-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                    placeholder="e.g. 9:00 AM - 12:00 PM"
                  />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowTaskForm(false)}
                  className="flex-1 px-4 py-2.5 border border-white/[0.1] text-slate-300 rounded-xl hover:bg-white/[0.05] transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-xl hover:from-indigo-500 hover:to-indigo-400 font-semibold shadow-lg shadow-indigo-500/20 transition-all"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
