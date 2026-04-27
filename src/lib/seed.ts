import { Event, Task, Volunteer, Assignment } from "../models/mock";

export async function seedDemoData() {
  // Clear existing data
  await Promise.all([
    Event.deleteMany(),
    Task.deleteMany(),
    Volunteer.deleteMany(),
    Assignment.deleteMany(),
  ]);

  // Seed Events
  const event1 = await Event.create({
    name: "City Park Cleanup Drive",
    description:
      "Join us for a morning of cleaning up our local park and planting new flower beds.",
    category: "Cleanup",
    date: "2026-05-15",
    location: "New York City",
  });

  const event2 = await Event.create({
    name: "Community Food Bank Support",
    description:
      "Help us organize and distribute food to families in need within our community.",
    category: "Food Drive",
    date: "2026-05-20",
    location: "Jersey City",
  });

  const event3 = await Event.create({
    name: "Health & Wellness Camp",
    description:
      "Providing basic health checkups and wellness advice to underserved populations.",
    category: "Health Camp",
    date: "2026-06-05",
    location: "New York City",
  });

  // Seed Volunteers
  await Volunteer.create({
    name: "Alice Smith",
    phone: "1234567890",
    skills: ["Driving", "First Aid"],
    availableTime: "Weekends",
    city: "New York City",
  });
  await Volunteer.create({
    name: "Bob Johnson",
    phone: "1234567891",
    skills: ["Photography", "Social Media"],
    availableTime: "Evenings",
    city: "Jersey City",
  });
  await Volunteer.create({
    name: "Charlie Brown",
    phone: "1234567892",
    skills: ["Organization", "Heavy Lifting"],
    availableTime: "Flexible",
    city: "New York City",
  });
  await Volunteer.create({
    name: "Diana Prince",
    phone: "1234567893",
    skills: ["Medical", "Teaching"],
    availableTime: "Weekdays",
    city: "New York City",
  });
  await Volunteer.create({
    name: "Ethan Hunt",
    phone: "1234567894",
    skills: ["Driving", "Security"],
    availableTime: "Flexible",
    city: "Jersey City",
  });
  await Volunteer.create({
    name: "Fiona Apple",
    phone: "1234567895",
    skills: ["Event Planning", "Coordination"],
    availableTime: "Weekends",
    city: "New York City",
  });
  await Volunteer.create({
    name: "George Miller",
    phone: "1234567896",
    skills: ["Gardening", "Cleanup"],
    availableTime: "Mornings",
    city: "Jersey City",
  });
  await Volunteer.create({
    name: "Hannah Lee",
    phone: "1234567897",
    skills: ["Nursing", "Data Entry"],
    availableTime: "Evenings",
    city: "New York City",
  });
  await Volunteer.create({
    name: "Ian Wright",
    phone: "1234567898",
    skills: ["Food Safety", "Cooking"],
    availableTime: "Flexible",
    city: "Jersey City",
  });
  await Volunteer.create({
    name: "Jane Doe",
    phone: "1234567899",
    skills: ["Public Speaking", "Marketing"],
    availableTime: "Weekends",
    city: "New York City",
  });

  // Seed Tasks for Event 1 (Cleanup)
  await Task.create({
    eventId: event1._id,
    title: "Trash Collection",
    description: "Collect litter across the park grounds.",
    volunteersNeeded: 5,
    requiredSkill: "Cleanup",
    priority: "High",
    timeSlot: "9:00 AM - 12:00 PM",
  });
  await Task.create({
    eventId: event1._id,
    title: "Flower Bed Preparation",
    description: "Dig and prepare soil for new plantings.",
    volunteersNeeded: 3,
    requiredSkill: "Gardening",
    priority: "Medium",
    timeSlot: "10:00 AM - 1:00 PM",
  });
  await Task.create({
    eventId: event1._id,
    title: "Refreshment Station",
    description: "Hand out water and snacks to volunteers.",
    volunteersNeeded: 2,
    requiredSkill: "Organization",
    priority: "Low",
    timeSlot: "11:00 AM - 2:00 PM",
  });
  await Task.create({
    eventId: event1._id,
    title: "Event Photographer",
    description: "Capture photos of the cleanup in progress.",
    volunteersNeeded: 1,
    requiredSkill: "Photography",
    priority: "Medium",
    timeSlot: "9:00 AM - 1:00 PM",
  });
  await Task.create({
    eventId: event1._id,
    title: "Driver for Disposal",
    description: "Drive collected trash to the recycling center.",
    volunteersNeeded: 1,
    requiredSkill: "Driving",
    priority: "High",
    timeSlot: "12:00 PM - 3:00 PM",
  });

  // Seed Tasks for Event 2 (Food Drive)
  await Task.create({
    eventId: event2._id,
    title: "Food Sorting",
    description: "Sort incoming donations into categories.",
    volunteersNeeded: 4,
    requiredSkill: "Organization",
    priority: "High",
    timeSlot: "8:00 AM - 11:00 AM",
  });
  await Task.create({
    eventId: event2._id,
    title: "Inventory Management",
    description: "Track stock levels of various food items.",
    volunteersNeeded: 2,
    requiredSkill: "Data Entry",
    priority: "Medium",
    timeSlot: "9:00 AM - 12:00 PM",
  });
  await Task.create({
    eventId: event2._id,
    title: "Delivery Driver",
    description: "Deliver food boxes to homebound seniors.",
    volunteersNeeded: 3,
    requiredSkill: "Driving",
    priority: "High",
    timeSlot: "10:00 AM - 2:00 PM",
  });
  await Task.create({
    eventId: event2._id,
    title: "Registration Desk",
    description: "Check in families arriving for pick-up.",
    volunteersNeeded: 2,
    requiredSkill: "Public Speaking",
    priority: "Medium",
    timeSlot: "8:30 AM - 1:30 PM",
  });
  await Task.create({
    eventId: event2._id,
    title: "Box Packing",
    description: "Pack pre-sorted food into family-sized boxes.",
    volunteersNeeded: 4,
    requiredSkill: "Heavy Lifting",
    priority: "Medium",
    timeSlot: "10:00 AM - 1:00 PM",
  });

  // Seed Tasks for Event 3 (Health Camp)
  await Task.create({
    eventId: event3._id,
    title: "Patient Registration",
    description: "Record patient details and medical history.",
    volunteersNeeded: 3,
    requiredSkill: "Data Entry",
    priority: "High",
    timeSlot: "7:00 AM - 10:00 AM",
  });
  await Task.create({
    eventId: event3._id,
    title: "Blood Pressure Monitoring",
    description: "Check and record patient blood pressure.",
    volunteersNeeded: 4,
    requiredSkill: "Medical",
    priority: "High",
    timeSlot: "8:00 AM - 12:00 PM",
  });
  await Task.create({
    eventId: event3._id,
    title: "Wellness Information Desk",
    description: "Provide educational materials on health.",
    volunteersNeeded: 2,
    requiredSkill: "Teaching",
    priority: "Medium",
    timeSlot: "9:00 AM - 1:00 PM",
  });
  await Task.create({
    eventId: event3._id,
    title: "Event Navigator",
    description: "Help elderly patients move between stations.",
    volunteersNeeded: 4,
    requiredSkill: "Coordination",
    priority: "Low",
    timeSlot: "8:00 AM - 2:00 PM",
  });
  await Task.create({
    eventId: event3._id,
    title: "First Aid Assistant",
    description: "Support medical staff in minor procedures.",
    volunteersNeeded: 2,
    requiredSkill: "Nursing",
    priority: "Medium",
    timeSlot: "8:00 AM - 1:00 PM",
  });

  console.log("Demo data seeded successfully!");
}
