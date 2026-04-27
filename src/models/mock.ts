// Mock database for development without MongoDB
let events: any[] = [];
let tasks: any[] = [];
let volunteers: any[] = [];
let assignments: any[] = [];
let nextId = 1;

// Helper function to generate IDs
const generateId = () => {
  return nextId++ + '';
};

// Mock Event model
export const Event = {
  find: async (query: any = {}) => {
    return events;
  },
  create: async (data: any) => {
    const event = {
      _id: generateId(),
      ...data,
      createdAt: new Date(),
    };
    events.push(event);
    return event;
  },
  findById: async (id: string) => {
    return events.find(e => e._id === id);
  },
  findByIdAndUpdate: async (id: string, data: any) => {
    const index = events.findIndex(e => e._id === id);
    if (index !== -1) {
      events[index] = { ...events[index], ...data };
      return events[index];
    }
    return null;
  },
  deleteMany: async () => {
    events = [];
    return { deletedCount: events.length };
  }
};

// Mock Task model
export const Task = {
  find: async (query: any = {}) => {
    if (query.eventId) {
      return tasks.filter(t => t.eventId === query.eventId);
    }
    return tasks;
  },
  create: async (data: any) => {
    const task = {
      _id: generateId(),
      ...data,
      assignedVolunteers: [],
      status: 'Open',
    };
    tasks.push(task);
    return task;
  },
  findById: async (id: string) => {
    return tasks.find(t => t._id === id);
  },
  findByIdAndUpdate: async (id: string, data: any) => {
    const index = tasks.findIndex(t => t._id === id);
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...data };
      return tasks[index];
    }
    return null;
  },
  deleteMany: async () => {
    tasks = [];
    return { deletedCount: tasks.length };
  }
};

// Mock Volunteer model
export const Volunteer = {
  find: async (query: any = {}) => {
    return volunteers;
  },
  create: async (data: any) => {
    const volunteer = {
      _id: generateId(),
      ...data,
    };
    volunteers.push(volunteer);
    return volunteer;
  },
  findOne: async (query: any) => {
    if (query.phone) {
      return volunteers.find(v => v.phone === query.phone);
    }
    return null;
  },
  findByIdAndUpdate: async (id: string, data: any) => {
    const index = volunteers.findIndex(v => v._id === id);
    if (index !== -1) {
      volunteers[index] = { ...volunteers[index], ...data };
      return volunteers[index];
    }
    return null;
  },
  deleteMany: async () => {
    volunteers = [];
    return { deletedCount: volunteers.length };
  }
};

// Mock Assignment model
export const Assignment = {
  find: async (query: any = {}) => {
    return assignments;
  },
  create: async (data: any) => {
    const assignment = {
      _id: generateId(),
      ...data,
      assignedAt: new Date(),
    };
    assignments.push(assignment);
    return assignment;
  },
  findOne: async (query: any) => {
    return assignments.find(a => 
      a.taskId === query.taskId && 
      a.volunteerId === query.volunteerId
    );
  },
  deleteMany: async () => {
    assignments = [];
    return { deletedCount: assignments.length };
  }
};
