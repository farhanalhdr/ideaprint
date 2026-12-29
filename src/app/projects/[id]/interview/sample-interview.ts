import type { Question } from "@/contracts/interview";

const questions: Question[] = [
  {
    id: "q1",
    topic: "summary",
    topicLabel: "Summary",
    text: "Which clinics is this for first?",
    options: [
      {
        id: "small",
        label: "Small clinics",
        hint: "One to three doctors",
        preview: "A live queue for small clinics.",
      },
      {
        id: "busy",
        label: "Busy clinics",
        hint: "Several doctors at the same time",
        preview: "A live queue for clinics with several doctors.",
      },
      {
        id: "hospital",
        label: "Hospital outpatient desks",
        hint: "Many departments, one waiting area",
        preview: "A live queue for hospital outpatient desks.",
      },
    ],
  },
  {
    id: "q2",
    topic: "problem",
    topicLabel: "Problem",
    text: "What goes wrong in the waiting room today?",
    options: [
      {
        id: "crowding",
        label: "People crowd the front desk",
        hint: "They keep asking how long is left",
        preview: "Patients can't see how long they'll wait, so they crowd the front desk.",
      },
      {
        id: "missed",
        label: "People miss their turn",
        hint: "They step out and don't hear their name",
        preview: "Patients step out for a while, then miss their turn.",
      },
      {
        id: "leaving",
        label: "People give up and leave",
        hint: "The wait feels endless",
        preview: "Patients leave because nobody can tell them how long is left.",
      },
    ],
  },
  {
    id: "q3",
    topic: "users",
    topicLabel: "Users",
    text: "Who will use it every day?",
    options: [
      {
        id: "everyone",
        label: "Patients, reception, doctors",
        hint: "Each of them sees their own view",
        preview: "Patients, reception, doctors.",
      },
      {
        id: "front",
        label: "Patients and reception",
        hint: "Doctors keep working as they do now",
        preview: "Patients and reception.",
      },
      {
        id: "reception",
        label: "Only reception",
        hint: "Patients just read a screen",
        preview: "Reception. Patients only read a screen.",
      },
    ],
  },
  {
    id: "q4",
    topic: "goals",
    topicLabel: "Goals and metrics",
    text: "How will you know it's working?",
    options: [
      {
        id: "waits",
        label: "Shorter waits",
        hint: "Time from arrival to seeing the doctor",
        preview: "Patients wait less between arriving and seeing the doctor.",
      },
      {
        id: "questions",
        label: "Fewer questions at the desk",
        hint: "Patients stop asking how long is left",
        preview: "Fewer patients ask reception how long is left.",
      },
      {
        id: "turns",
        label: "Fewer missed turns",
        hint: "Patients who left before being called",
        preview: "Fewer patients miss their turn.",
      },
    ],
  },
  {
    id: "q5",
    topic: "notifications",
    topicLabel: "How patients know",
    text: "How will patients know their turn is close?",
    options: [
      {
        id: "whatsapp",
        label: "A WhatsApp message",
        hint: "Sent when two people are ahead",
        preview: "A WhatsApp message when two people are ahead.",
      },
      {
        id: "sms",
        label: "An SMS",
        hint: "Works on any phone",
        preview: "An SMS when two people are ahead.",
      },
      {
        id: "screen",
        label: "Only a waiting room screen",
        hint: "No patient phone numbers needed",
        preview: "A screen in the waiting room shows who's next.",
      },
    ],
  },
  {
    id: "q6",
    topic: "scope",
    topicLabel: "Scope",
    text: "What has to be in the first version?",
    options: [
      {
        id: "full",
        label: "Queue, alerts, urgent patients",
        hint: "The whole visit, from arrival to done",
        preview: "Queue, alerts, and urgent patients.",
      },
      {
        id: "alerts",
        label: "Queue and alerts",
        hint: "Urgent patients are handled by hand",
        preview: "Queue and alerts. Urgent patients come later.",
      },
      {
        id: "queue",
        label: "Only the live queue",
        hint: "The smallest version you can test",
        preview: "Only the live queue.",
      },
    ],
  },
  {
    id: "q7",
    topic: "user_flow",
    topicLabel: "User flow",
    text: "How does a patient join the queue?",
    options: [
      {
        id: "reception",
        label: "Reception adds them",
        hint: "Nothing to do for the patient",
        preview: "Reception adds the patient, then the patient gets a link to their place.",
      },
      {
        id: "code",
        label: "They scan a code at the door",
        hint: "No typing at the front desk",
        preview: "The patient scans a code at the door and sees their place.",
      },
      {
        id: "home",
        label: "They join from home",
        hint: "Before leaving the house",
        preview: "The patient joins from home and comes in when their turn is close.",
      },
    ],
  },
  {
    id: "q8",
    topic: "requirements",
    topicLabel: "Requirements",
    text: "What if a patient isn't there when called?",
    options: [
      {
        id: "later",
        label: "Move them down a few places",
        hint: "They keep a chance to be seen",
        preview: "A patient who misses their call moves down a few places.",
      },
      {
        id: "decide",
        label: "Reception decides",
        hint: "Every case is different",
        preview: "Reception decides what happens when a patient misses their call.",
      },
      {
        id: "remove",
        label: "Take them off the queue",
        hint: "They have to join again",
        preview: "A patient who misses their call has to join again.",
      },
    ],
  },
];

export const sampleInterview = {
  id: "sample",
  title: "Clinic queue",
  idea: "An app for small clinics so patients know when it's their turn",
  questions,
};
