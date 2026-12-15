export const employees = [
  { name: "Chief", icon: "chief", group: "Chief", preview: "Wattle Street site query", stamp: "10:30" },
  { name: "Operations Manager", icon: "operations", preview: "Revision C received", stamp: "10:28" },
  { name: "Executive Assistant", icon: "assistant", group: "Exec Assistants", preview: "Architect contact ready", stamp: "10:21" },
  { name: "Executive Assistant — Alex", icon: "support", preview: "Calendar reviewed", stamp: "09:52" },
  { name: "Executive Assistant — Sam", icon: "knowledge", preview: "Meeting notes drafted", stamp: "09:40" },
  { name: "Marketing", icon: "marketing", group: "Sales & Marketing", preview: "Site update proof", stamp: "09:15" },
  { name: "Sales", icon: "sales", preview: "Follow-ups for four demos", stamp: "09:10" },
  { name: "Analytics", icon: "people", group: "Analytics & Finance", preview: "Weekly sales summary", stamp: "09:05" },
  { name: "Finance", icon: "accounts", preview: "Door package on hold", stamp: "09:00" },
] as const;

type Exchange = { dialogue: [string, string, string, string]; question: string; answer: string };
export const conversations: Exchange[] = [
  {
    dialogue: ["Wattle Street is ready to order the Level 2 doors. There’s one open question in Monday’s notes.", "Which door is holding things up?", "D-12, the meeting room door. The supplier needs the finish before they can release it.", "Check revision C. If the finish is missing, draft a question for the architect."],
    question: "Who’s checking the schedule?", answer: "Operations has the project file. The Executive Assistant will use the checked entry to prepare the email for your approval.",
  },
  {
    dialogue: ["Chief asked me to check D-12 against the latest door schedule.", "Do we have the right revision?", "Yes. Revision C is in the Wattle Street project folder. I’ll find D-12 and read across to the finish column.", "Keep the row with the query so the architect can see what we checked."],
    question: "Which file are you checking?", answer: "Door schedule, revision C. I’m checking the Level 2 meeting room entry directly against the source file.",
  },
  {
    dialogue: ["Operations has passed me the D-12 query for the architect.", "Who should it go to?", "Alex, the project architect. I’ll include the door ID, room and revision so Alex can answer without hunting for the drawing.", "Attach the schedule and leave the email in drafts for me."],
    question: "Will the email go out automatically?", answer: "It stays in drafts with the schedule attached. You can review the wording and recipient before sending.",
  },
  {
    dialogue: ["The door package is on Thursday’s procurement agenda.", "Can the team still review it if Alex hasn’t replied?", "Yes. I’ve kept the review and marked D-12 as an open decision on the agenda.", "Good. Put the finish query ahead of the ordering discussion."],
    question: "What does Thursday’s agenda say?", answer: "First, confirm the D-12 finish with the architect. Then review the door package with procurement. The order stays on hold until the finish is confirmed.",
  },
  {
    dialogue: ["Monday’s site notes are ready. There was a question about the Level 2 meeting room.", "Did anyone actually agree a finish on site?", "No finish was agreed. The site team asked for the latest schedule to be checked.", "Please keep that wording in the minutes."],
    question: "Show me the action from the minutes.", answer: "“Project team to verify the finish for door D-12 in revision C and refer any missing detail to the architect before ordering.”",
  },
  {
    dialogue: ["I’ve drafted the Wattle Street progress update for the client newsletter.", "Is there a photo we can use?", "The approved lobby photo is ready. The meeting room photo still shows an unfinished doorway.", "Use the lobby shot. Keep the meeting room for the handover edition."],
    question: "Read me the opening line.", answer: "“The Wattle Street lobby is taking shape. This week the site team completed the entry joinery and prepared the next set of rooms for fit-out.”",
  },
  {
    dialogue: ["Four demos are booked from this week’s enquiries.", "Do the follow-ups all say the same thing?", "I split them by enquiry. The builder asked about RFIs, so their draft follows one site question through to the architect.", "Good. Lead with the example and give them a single next step."],
    question: "Show me the builder’s follow-up.", answer: "“You asked how an RFI moves from site to office. In the demo we’ll trace a missing door finish from the schedule to an email ready for approval. Which project would you like to use?”",
  },
  {
    dialogue: ["The weekly summary shows 12 enquiries and four demos booked.", "Were all four bookings from this week’s enquiries?", "Two came from earlier enquiries. I’ve kept booking date and enquiry date in separate columns.", "Use the booking date for this week’s workload report."],
    question: "What should Sales do next?", answer: "Three follow-ups are due Friday. Sales can open those three records first, with the original enquiry and the last conversation alongside each one.",
  },
  {
    dialogue: ["The supplier quote includes the door leaf and hardware, but the finish for D-12 is provisional.", "Should that line go into the purchase order?", "I’d leave it on hold until the architect confirms the finish. The other lines can go to procurement for review.", "Flag D-12 separately so it doesn’t hold up the rest."],
    question: "What does the purchasing note say?", answer: "“D-12 finish provisional. Obtain written confirmation from the architect, then ask the supplier to confirm the price before releasing this line.”",
  },
];
