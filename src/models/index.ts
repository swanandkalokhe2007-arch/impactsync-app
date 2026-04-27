import mongoose, { Schema, model, models } from 'mongoose';

export interface IEvent {
  _id: string;
  name: string;
  description: string;
  category: 'Food Drive' | 'Cleanup' | 'Health Camp' | 'Tree Plantation' | 'Relief Work';
  date: string;
  location: string;
  createdAt: Date;
}

const EventSchema = new Schema<IEvent>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Food Drive', 'Cleanup', 'Health Camp', 'Tree Plantation', 'Relief Work']
  },
  date: { type: String, required: true },
  location: { type: String, required: true },
}, { timestamps: true });

export const Event = models.Event || model<IEvent>('Event', EventSchema);

export interface ITask {
  _id: string;
  eventId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  volunteersNeeded: number;
  requiredSkill: string;
  priority: 'Low' | 'Medium' | 'High';
  timeSlot: string;
  assignedVolunteers: mongoose.Types.ObjectId[];
  status: 'Open' | 'Filled' | 'Completed';
}

const TaskSchema = new Schema<ITask>({
  eventId: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  volunteersNeeded: { type: Number, required: true },
  requiredSkill: { type: String, required: true },
  priority: { type: String, required: true, enum: ['Low', 'Medium', 'High'] },
  timeSlot: { type: String, required: true },
  assignedVolunteers: [{ type: Schema.Types.ObjectId, ref: 'Volunteer' }],
  status: { type: String, default: 'Open', enum: ['Open', 'Filled', 'Completed'] },
});

export const Task = models.Task || model<ITask>('Task', TaskSchema);

export interface IVolunteer {
  _id: string;
  name: string;
  phone: string;
  skills: string[];
  availableTime: string;
  city: string;
}

const VolunteerSchema = new Schema<IVolunteer>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  skills: [{ type: String }],
  availableTime: { type: String, required: true },
  city: { type: String, required: true },
});

export const Volunteer = models.Volunteer || model<IVolunteer>('Volunteer', VolunteerSchema);

export interface IAssignment {
  _id: string;
  taskId: mongoose.Types.ObjectId;
  volunteerId: mongoose.Types.ObjectId;
  assignedAt: Date;
}

const AssignmentSchema = new Schema<IAssignment>({
  taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
  volunteerId: { type: Schema.Types.ObjectId, ref: 'Volunteer', required: true },
  assignedAt: { type: Date, default: Date.now },
});

export const Assignment = models.Assignment || model<IAssignment>('Assignment', AssignmentSchema);
