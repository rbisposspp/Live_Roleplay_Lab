window.roleplayScenarios = [
  {
    id: "nursery-delivery",
    title: "Nursery Delivery Crisis",
    level: "B1",
    theme: "Family logistics",
    situationLabel: "Delivery negotiation",
    studentBrief: {
      mission: "You ordered nursery furniture, and the store is calling with bad news.",
      goal: "Secure a solution that protects your deadline before your work schedule becomes impossible.",
      prepTimeSec: 120,
      visibleContext: [
        "You are preparing the baby's room this week.",
        "Your work schedule is about to get intense again.",
        "Be polite, but do not accept a vague promise."
      ]
    },
    targetPhrases: [
      { label: "I understand the situation, however...", useCase: "Acknowledge first, then push back." },
      { label: "I'm afraid that doesn't work for me because...", useCase: "Reject an offer politely." },
      { label: "Would it be possible to...", useCase: "Propose a new option." },
      { label: "We agreed on a specific date, and I have already...", useCase: "Explain the timeline clearly." },
      { label: "Let's try to find a middle ground here.", useCase: "Move toward compromise." }
    ],
    teacherBrief: {
      setup: "You are the store manager from Little Steps Baby Furniture.",
      hiddenConstraint: "The truck broke down, the original furniture was damaged, and the replacement stock will only arrive in three weeks.",
      successCondition: "The student negotiates firmly without losing control and extracts a concrete compensation package.",
      negotiationLevers: [
        "Offer a free premium stroller if the student remains diplomatic.",
        "Offer priority delivery on the replacement batch.",
        "Offer one temporary furniture item, but make it clearly imperfect."
      ]
    },
    branches: [
      { id: "n1", label: "Warm apology", line: "I'm really sorry. I know this timing is terrible, and I want to help.", effect: "soften" },
      { id: "n2", label: "Hold the line", line: "I understand your frustration, but I cannot deliver the original furniture this week.", effect: "pressure" },
      { id: "n3", label: "Compensation offer", line: "If you accept the delay, I can include a premium stroller at no extra cost.", effect: "reward" }
    ],
    twists: [
      {
        title: "Blame shift",
        trigger: "Use when the student starts sounding too comfortable.",
        line: "Our system shows your payment cleared one day later than expected, which changed your delivery priority.",
        tests: "Calm disagreement and timeline clarification."
      },
      {
        title: "Ugly temporary fix",
        trigger: "Use after the student rejects the delay.",
        line: "I can send a scratched display-model crib today, but it is bright green and obviously used.",
        tests: "Polite rejection and better alternative request."
      }
    ],
    pronunciationCards: [
      { term: "worked", issue: "Brazilian learners often add an extra vowel after the final consonant.", teacherCue: "Cut the word sharply at the end.", whisperCue: "Whisper it first: worked.", mouthCue: "Freeze your mouth after the final /t/." },
      { term: "stressed", issue: "The cluster at the end often becomes too open or too long.", teacherCue: "Keep it compact and dry.", whisperCue: "Stress the first syllable, then stop.", mouthCue: "No extra vowel after the final sound." },
      { term: "delay", issue: "The second syllable often gets flattened.", teacherCue: "Stretch the second syllable slightly.", whisperCue: "de-LAY", mouthCue: "Open more on the final vowel." }
    ],
    chatPrompts: [
      "You have 2 minutes. Read your mission and prepare 2 strong arguments.",
      "Try to use at least 3 target phrases during the call.",
      "Be polite, but do not accept a vague answer.",
      "At the end, summarize the solution in one sentence."
    ],
    debrief: {
      reflectionQuestions: [
        "Which phrase helped you sound most diplomatic?",
        "Where did you feel least confident during the negotiation?",
        "What would you say more clearly next time?"
      ],
      languageFocus: [
        "past simple for completed actions",
        "present perfect for present impact",
        "polite disagreement"
      ],
      confidenceClose: "You kept the conversation alive under pressure. Next time, tighten the timeline language and finish with a stronger final demand."
    },
    media: {
      heroImagePath: "",
      heroImagePrompt: "A stressed but determined adult preparing a baby's room while taking a difficult phone call, modern apartment, realistic editorial photography, light blue, medium pink, and dark purple accents, subtle 'RBS ESL Tech Teach' text on a delivery box.",
      audioDefinitionPrompt: "Describe something you buy for a baby's room, but do not mention the exact furniture items. Keep it short and clear for an ESL learner.",
      audioWhatAmIPrompt: "Create a short 'What am I?' clue about a nursery item or delivery problem for an adult ESL student.",
      audioCcqPrompt: "Create 2 brief CCQs to check if the learner understands what a delivery delay means in a real-life situation."
    }
  },
  {
    id: "flight-rebook",
    title: "Flight Rebooking Standoff",
    level: "B1",
    theme: "Travel problem-solving",
    situationLabel: "Airport support call",
    studentBrief: {
      mission: "Your flight was cancelled, and the airline agent is offering a weak replacement.",
      goal: "Get a better route or compensation without becoming aggressive.",
      prepTimeSec: 90,
      visibleContext: [
        "You need to arrive for an important event.",
        "The airline has already delayed you once.",
        "You need a clear next step, not just an apology."
      ]
    },
    targetPhrases: [
      { label: "I need to be there by...", useCase: "State your deadline clearly." },
      { label: "That option leaves me with...", useCase: "Show why the current offer fails." },
      { label: "Could you check an alternative route?", useCase: "Ask for a better solution." },
      { label: "What compensation can you authorize today?", useCase: "Push for a real offer." },
      { label: "I appreciate your help, but I need something more practical.", useCase: "Stay polite while increasing pressure." }
    ],
    teacherBrief: {
      setup: "You are an airline support agent trying to move passengers quickly.",
      hiddenConstraint: "Most direct flights are full, and your company wants to avoid hotel costs.",
      successCondition: "The student controls the conversation, asks precise questions, and secures either a better route or compensation.",
      negotiationLevers: [
        "Offer a long layover first.",
        "Offer meal vouchers only if the student insists.",
        "Reveal one better route if the student asks strategically."
      ]
    },
    branches: [
      { id: "f1", label: "Cheap option", line: "The only available seat right now has a seven-hour layover.", effect: "pressure" },
      { id: "f2", label: "Minimal compensation", line: "I can offer meal vouchers, but not a hotel.", effect: "limit" },
      { id: "f3", label: "Better route", line: "There is one earlier route through another city, but I need supervisor approval.", effect: "hope" }
    ],
    twists: [
      {
        title: "Baggage problem",
        trigger: "Use after the student starts building momentum.",
        line: "Your checked bag has already been transferred to the cancelled route's storage area.",
        tests: "Handling a second problem without losing clarity."
      },
      {
        title: "Policy wall",
        trigger: "Use when the student asks directly for a refund.",
        line: "According to the booking class, the ticket is non-refundable unless the delay exceeds twelve hours.",
        tests: "Negotiating around policy language."
      }
    ],
    pronunciationCards: [
      { term: "route", issue: "The vowel often becomes too short.", teacherCue: "Choose one model and keep it consistent.", whisperCue: "Repeat it slowly three times.", mouthCue: "Round the lips slightly." },
      { term: "voucher", issue: "The first vowel may drift toward Portuguese.", teacherCue: "Keep it open and relaxed.", whisperCue: "VOU-cher", mouthCue: "Move quickly into the second syllable." },
      { term: "cancelled", issue: "Stress placement often gets weak.", teacherCue: "Hit the first syllable strongly.", whisperCue: "CAN-celled", mouthCue: "Keep the ending short." }
    ],
    chatPrompts: [
      "Read the mission. Think of your deadline and one non-negotiable demand.",
      "Use at least one phrase to reject an impractical option.",
      "Ask a follow-up question before accepting anything.",
      "End by restating the final agreement."
    ],
    debrief: {
      reflectionQuestions: [
        "Did you make your deadline clear enough?",
        "Which question gave you the best information?",
        "Where could you sound more assertive?"
      ],
      languageFocus: [
        "asking for alternatives",
        "travel disruption vocabulary",
        "deadline language"
      ],
      confidenceClose: "You negotiated with purpose. The next step is to shorten your turns so your requests land faster."
    },
    media: {
      heroImagePath: "",
      heroImagePrompt: "A business traveler at an airport, tense but composed during a customer service call, modern realistic style, light blue, medium pink, and dark purple details, subtle 'RBS ESL Tech Teach' text on a boarding screen.",
      audioDefinitionPrompt: "Explain a travel compensation item without saying the exact word. Keep it practical and short.",
      audioWhatAmIPrompt: "Create a short clue about a flight problem or airport solution for an ESL learner.",
      audioCcqPrompt: "Create 2 CCQs to check understanding of what a layover is and why it can be a problem."
    }
  },
  {
    id: "project-deadline",
    title: "Project Deadline Reset",
    level: "B1-B2",
    theme: "Work communication",
    situationLabel: "Manager conversation",
    studentBrief: {
      mission: "Your manager has moved the deadline forward without checking your workload.",
      goal: "Push back professionally and renegotiate scope or timing.",
      prepTimeSec: 120,
      visibleContext: [
        "You are already handling several tasks.",
        "The new deadline creates quality risks.",
        "You want to sound solution-focused, not negative."
      ]
    },
    targetPhrases: [
      { label: "Given the current workload...", useCase: "Frame your concern professionally." },
      { label: "If we keep that deadline, the risk is...", useCase: "Describe consequences clearly." },
      { label: "Could we either... or...?", useCase: "Offer structured alternatives." },
      { label: "I want to deliver this well, but...", useCase: "Protect quality while resisting pressure." },
      { label: "What is the top priority here?", useCase: "Force a scope decision." }
    ],
    teacherBrief: {
      setup: "You are a fast-moving manager under pressure from leadership.",
      hiddenConstraint: "Another department slipped, and you need someone else to absorb the impact.",
      successCondition: "The student negotiates scope, time, or priority instead of passively accepting everything.",
      negotiationLevers: [
        "Push urgency early.",
        "Offer support only if the student identifies the exact bottleneck.",
        "Accept reduced scope if the student argues clearly."
      ]
    },
    branches: [
      { id: "p1", label: "Urgency pressure", line: "Leadership wants results this week, so we need to move fast.", effect: "pressure" },
      { id: "p2", label: "Question commitment", line: "I need to know whether this is a capacity issue or a priority issue.", effect: "challenge" },
      { id: "p3", label: "Open compromise", line: "If we remove one section, I may be able to justify a later deadline.", effect: "compromise" }
    ],
    twists: [
      {
        title: "Last-minute addition",
        trigger: "Use after the student wins some ground.",
        line: "There is also a stakeholder review deck that now needs to be included.",
        tests: "Boundary-setting and scope control."
      },
      {
        title: "Hidden comparison",
        trigger: "Use if the student becomes too soft.",
        line: "Another teammate said they could probably handle this kind of timeline.",
        tests: "Professional self-advocacy under comparison pressure."
      }
    ],
    pronunciationCards: [
      { term: "priority", issue: "The middle syllables often lose rhythm.", teacherCue: "Say it as three clear beats.", whisperCue: "pri-OR-i-ty", mouthCue: "Keep the stressed syllable strong." },
      { term: "scope", issue: "The final consonant may become too soft.", teacherCue: "End cleanly on the /p/.", whisperCue: "scope", mouthCue: "Close your lips at the end." },
      { term: "deadline", issue: "Stress can drift to the second syllable.", teacherCue: "Hit DEAD strongly.", whisperCue: "DEAD-line", mouthCue: "Release the second syllable lightly." }
    ],
    chatPrompts: [
      "Prepare one clear risk and two possible alternatives.",
      "Do not only complain. Offer a structured solution.",
      "Ask what can move: scope, support, or deadline.",
      "Finish by confirming the new agreement."
    ],
    debrief: {
      reflectionQuestions: [
        "Did you sound collaborative or defensive?",
        "Which alternative was strongest?",
        "What phrase made you sound most professional?"
      ],
      languageFocus: [
        "workload language",
        "conditional negotiation",
        "priority and scope"
      ],
      confidenceClose: "You protected your position without shutting down the conversation. Next time, lead with the risk even earlier."
    },
    media: {
      heroImagePath: "",
      heroImagePrompt: "A professional in a modern office on a tense work call, realistic editorial style, dark purple, medium pink, and light blue accents, subtle 'RBS ESL Tech Teach' text on a project dashboard.",
      audioDefinitionPrompt: "Define a work-related deadline problem without using the exact key term.",
      audioWhatAmIPrompt: "Create a short clue about a project management issue for an adult ESL learner.",
      audioCcqPrompt: "Create 2 quick CCQs to check understanding of scope and deadline pressure."
    }
  },
  {
    id: "landlord-leak",
    title: "Landlord Leak Escalation",
    level: "B1",
    theme: "Housing problem",
    situationLabel: "Apartment complaint",
    studentBrief: {
      mission: "There is a leak in your apartment, and the landlord keeps delaying repairs.",
      goal: "Escalate firmly and get a real repair date.",
      prepTimeSec: 90,
      visibleContext: [
        "The leak is affecting your routine.",
        "You have already reported the issue before.",
        "You need a firm date and next step."
      ]
    },
    targetPhrases: [
      { label: "I reported this issue on...", useCase: "Build the timeline." },
      { label: "At this point, I need a firm date.", useCase: "Push for a concrete answer." },
      { label: "This is affecting...", useCase: "Explain the impact clearly." },
      { label: "Who exactly will handle this?", useCase: "Demand accountability." },
      { label: "If that cannot happen, what is the alternative today?", useCase: "Prevent vague delays." }
    ],
    teacherBrief: {
      setup: "You are the landlord trying to delay the repair as long as possible.",
      hiddenConstraint: "Your usual plumber is unavailable, and you do not want to pay emergency rates.",
      successCondition: "The student stops the vague answers and secures a date, a temporary fix, or escalation.",
      negotiationLevers: [
        "Offer a general promise first.",
        "Mention scheduling difficulties.",
        "Reveal an emergency contact if pushed hard enough."
      ]
    },
    branches: [
      { id: "l1", label: "Vague promise", line: "I'm trying to arrange someone, but these things take time.", effect: "stall" },
      { id: "l2", label: "Schedule excuse", line: "My usual plumber is fully booked this week.", effect: "delay" },
      { id: "l3", label: "Emergency option", line: "I can call an emergency plumber, but the visit will cost more.", effect: "tradeoff" }
    ],
    twists: [
      {
        title: "Secondary damage",
        trigger: "Use after the student states the main problem.",
        line: "The leak has now started affecting the light fixture near the bathroom door.",
        tests: "Escalating urgency and safety language."
      },
      {
        title: "Neighbor comparison",
        trigger: "Use when the student becomes emotional.",
        line: "Another tenant had a similar issue and waited a few extra days without any problem.",
        tests: "Staying firm without sounding rude."
      }
    ],
    pronunciationCards: [
      { term: "leak", issue: "The long vowel often gets shortened.", teacherCue: "Hold the vowel a little longer.", whisperCue: "leeeak", mouthCue: "Smile slightly through the vowel." },
      { term: "repair", issue: "The stress pattern may flatten out.", teacherCue: "Make the second syllable stronger.", whisperCue: "re-PAIR", mouthCue: "Open the mouth more on the end." },
      { term: "urgent", issue: "The first vowel often shifts.", teacherCue: "Keep it central and short.", whisperCue: "UR-gent", mouthCue: "Relax the jaw on the first sound." }
    ],
    chatPrompts: [
      "State when you first reported the problem.",
      "Explain one practical impact clearly.",
      "Ask for a date, not a promise.",
      "Summarize the action you expect next."
    ],
    debrief: {
      reflectionQuestions: [
        "Did you sound clear about the impact?",
        "How well did you push for a date?",
        "What sentence helped you sound most firm?"
      ],
      languageFocus: [
        "complaint language",
        "housing vocabulary",
        "urgency and accountability"
      ],
      confidenceClose: "You handled the pressure well. Next time, cut longer explanations and ask for the date earlier."
    },
    media: {
      heroImagePath: "",
      heroImagePrompt: "A tenant in a modern apartment looking at a ceiling leak while speaking on the phone, realistic lighting, light blue, medium pink, and dark purple accents, subtle 'RBS ESL Tech Teach' text on a maintenance clipboard.",
      audioDefinitionPrompt: "Describe a home maintenance problem without saying the exact word.",
      audioWhatAmIPrompt: "Create a short clue about a repair problem for an adult ESL student.",
      audioCcqPrompt: "Create 2 CCQs to check understanding of what a leak does and why it matters."
    }
  },
  {
    id: "restaurant-booking",
    title: "Restaurant Booking Breakdown",
    level: "B1",
    theme: "Social planning",
    situationLabel: "Reservation problem",
    studentBrief: {
      mission: "You booked a table for an important dinner, but the restaurant has lost your reservation.",
      goal: "Get a practical solution without sounding hostile.",
      prepTimeSec: 75,
      visibleContext: [
        "The dinner matters to you personally or professionally.",
        "You have proof that you booked.",
        "You need a solution fast because people are arriving."
      ]
    },
    targetPhrases: [
      { label: "I have the confirmation here.", useCase: "Show proof." },
      { label: "This puts me in a difficult position because...", useCase: "Explain the impact." },
      { label: "What can you do right now to fix this?", useCase: "Demand immediate action." },
      { label: "Waiting that long will not work for us.", useCase: "Reject the weak option." },
      { label: "Can you offer an equivalent alternative?", useCase: "Push for a real replacement." }
    ],
    teacherBrief: {
      setup: "You are the restaurant host managing a bad booking mistake.",
      hiddenConstraint: "The restaurant is full, and one VIP walk-in was seated in the student's table.",
      successCondition: "The student gets a specific recovery plan: a faster table, an upgrade, or compensation.",
      negotiationLevers: [
        "Offer a long wait first.",
        "Offer drinks while waiting.",
        "Offer a private corner or priority service if the student stays strategic."
      ]
    },
    branches: [
      { id: "r1", label: "Long wait", line: "I can probably seat you in about forty minutes.", effect: "delay" },
      { id: "r2", label: "Partial repair", line: "I can offer complimentary drinks while you wait.", effect: "soften" },
      { id: "r3", label: "Upgrade path", line: "I may be able to move another booking and seat you in a quieter area soon.", effect: "upgrade" }
    ],
    twists: [
      {
        title: "Bigger group",
        trigger: "Use after the student asks for a quick solution.",
        line: "I just realized your party is larger than the note in our system.",
        tests: "Clarifying details while protecting the main goal."
      },
      {
        title: "Special occasion",
        trigger: "Use if the student does not mention the importance of the dinner.",
        line: "The chef asks whether this is a birthday, business dinner, or another special occasion.",
        tests: "Adding emotional or social stakes naturally."
      }
    ],
    pronunciationCards: [
      { term: "reservation", issue: "The rhythm often becomes too flat.", teacherCue: "Stress the third syllable clearly.", whisperCue: "re-ser-VA-tion", mouthCue: "Let the final syllable fall lightly." },
      { term: "equivalent", issue: "The middle section may collapse.", teacherCue: "Keep the center crisp.", whisperCue: "e-QUI-va-lent", mouthCue: "Do not rush the stressed part." },
      { term: "confirmation", issue: "The second and third syllables often blur together.", teacherCue: "Break it into chunks first.", whisperCue: "con-fir-MA-tion", mouthCue: "Lift the stress and shorten the ending." }
    ],
    chatPrompts: [
      "Use your proof early.",
      "Say why the dinner matters.",
      "Reject the weak solution politely.",
      "Finish with the exact agreement."
    ],
    debrief: {
      reflectionQuestions: [
        "Did you explain the importance of the dinner well enough?",
        "Which request got the best result?",
        "How did you sound when you rejected the first option?"
      ],
      languageFocus: [
        "service complaints",
        "social event language",
        "practical negotiation"
      ],
      confidenceClose: "You kept the tone controlled. The next step is making your opening complaint more direct."
    },
    media: {
      heroImagePath: "",
      heroImagePrompt: "An adult at a stylish restaurant entrance dealing with a reservation problem, realistic editorial mood, subtle light blue, medium pink, and dark purple accents, hidden 'RBS ESL Tech Teach' text on a reservation stand.",
      audioDefinitionPrompt: "Explain a restaurant booking problem without using the exact target word.",
      audioWhatAmIPrompt: "Create a quick clue about a reservation or waiting problem for an ESL learner.",
      audioCcqPrompt: "Create 2 short CCQs to check understanding of what a reservation means and why losing it is a problem."
    }
  },
  {
    id: "doctor-appointment",
    title: "Medical Appointment Mix-Up",
    level: "B1",
    theme: "Health logistics",
    situationLabel: "Clinic front desk call",
    studentBrief: {
      mission: "The clinic has changed your appointment, but the new time creates a problem.",
      goal: "Negotiate a practical option and explain your situation clearly.",
      prepTimeSec: 90,
      visibleContext: [
        "The appointment matters for your routine or treatment.",
        "The new time clashes with work or family duties.",
        "You need a specific new slot, not just a promise."
      ]
    },
    targetPhrases: [
      { label: "That time conflicts with...", useCase: "Explain the clash clearly." },
      { label: "I need to keep this appointment because...", useCase: "Show why it matters." },
      { label: "Do you have anything earlier or later?", useCase: "Ask for alternatives directly." },
      { label: "I can adjust, but only if...", useCase: "Set a condition." },
      { label: "Please confirm the exact new time.", useCase: "Close the conversation clearly." }
    ],
    teacherBrief: {
      setup: "You are the clinic receptionist trying to reorganize a packed schedule.",
      hiddenConstraint: "A doctor is unexpectedly unavailable, so several patients were moved at once.",
      successCondition: "The student communicates urgency and constraints clearly and secures a usable slot.",
      negotiationLevers: [
        "Offer an awkward time first.",
        "Mention a cancellation list.",
        "Offer a better slot if the student explains their limits clearly."
      ]
    },
    branches: [
      { id: "d1", label: "Bad replacement", line: "The earliest new slot I have is at 11:40 in the middle of your workday.", effect: "conflict" },
      { id: "d2", label: "Waiting list", line: "I can add you to the cancellation list, but I cannot guarantee anything today.", effect: "uncertain" },
      { id: "d3", label: "Useful opening", line: "There is one late-afternoon slot if you can confirm it immediately.", effect: "solution" }
    ],
    twists: [
      {
        title: "Different doctor",
        trigger: "Use when the student asks only about time.",
        line: "The available slot is with a different doctor from the one you originally booked.",
        tests: "Comparing tradeoffs and asking better questions."
      },
      {
        title: "Document issue",
        trigger: "Use after a new time is offered.",
        line: "The referral form on file may have expired, so the system might block the booking.",
        tests: "Handling an added complication calmly."
      }
    ],
    pronunciationCards: [
      { term: "appointment", issue: "The double consonants often slow the rhythm too much.", teacherCue: "Keep the middle smooth.", whisperCue: "a-POINT-ment", mouthCue: "Stress the center and clip the end." },
      { term: "schedule", issue: "Learners may switch patterns mid-sentence.", teacherCue: "Choose one pronunciation and stay consistent.", whisperCue: "SKE-jule or SHE-jule", mouthCue: "Keep the final sound light." },
      { term: "confirm", issue: "The stress sometimes lands too early.", teacherCue: "Push the second syllable.", whisperCue: "con-FIRM", mouthCue: "Short first syllable, stronger second." }
    ],
    chatPrompts: [
      "State the conflict clearly.",
      "Say why the appointment matters.",
      "Ask for two alternative slots.",
      "End by repeating the final arrangement."
    ],
    debrief: {
      reflectionQuestions: [
        "Did you explain the conflict clearly enough?",
        "What helped you ask for alternatives?",
        "Where could you sound more concise?"
      ],
      languageFocus: [
        "time conflicts",
        "health logistics vocabulary",
        "clear confirmation"
      ],
      confidenceClose: "You stayed calm and practical. The next improvement is asking sharper follow-up questions sooner."
    },
    media: {
      heroImagePath: "",
      heroImagePrompt: "An adult speaking with a clinic receptionist about an appointment problem, realistic, modern, with light blue, medium pink, and dark purple accents, subtle 'RBS ESL Tech Teach' text on a reception folder.",
      audioDefinitionPrompt: "Define a scheduled medical visit without using the exact target word.",
      audioWhatAmIPrompt: "Create a short clue about a clinic schedule problem for an adult ESL learner.",
      audioCcqPrompt: "Create 2 quick CCQs to check understanding of a time conflict and appointment rescheduling."
    }
  },
  {
    id: "changing-doctor-appointment",
    title: "Changing a Doctor Appointment",
    level: "A2",
    theme: "Health and Scheduling",
    situationLabel: "Phone appointment change",
    studentBrief: {
      mission: "You have a doctor appointment, but you cannot go at the original time.",
      goal: "Call the clinic, explain the problem, and get a new appointment time.",
      prepTimeSec: 90,
      visibleContext: [
        "Your appointment is on Thursday at 3:00 p.m.",
        "You have to work at that time.",
        "You want an appointment this week if possible."
      ]
    },
    targetPhrases: [
      { label: "I need to change my appointment.", useCase: "Start the call and explain the reason." },
      { label: "Is there anything available on...?", useCase: "Ask about another day." },
      { label: "That time does not work for me.", useCase: "Reject an option politely." },
      { label: "Do you have anything later?", useCase: "Ask for a different time." },
      { label: "That works for me.", useCase: "Accept the new appointment." }
    ],
    teacherBrief: {
      setup: "You work at a medical clinic reception desk. The student is calling to change an appointment.",
      hiddenConstraint: "The schedule is very limited this week, and most available times are inconvenient.",
      successCondition: "The student clearly explains the issue, asks about options, and agrees on a realistic new time.",
      negotiationLevers: [
        "Offer one early morning appointment",
        "Offer one late afternoon appointment",
        "Suggest an opening for next Monday"
      ]
    },
    branches: [
      { id: "offer-early", label: "Offer early slot", line: "I can offer Friday at 8:30 in the morning.", effect: "Tests whether the student can respond to an inconvenient time." },
      { id: "offer-late", label: "Offer later slot", line: "We also have Friday at 5:15 p.m.", effect: "Gives the student a more suitable option after some negotiation." },
      { id: "ask-reason", label: "Ask for reason", line: "Okay, can I ask why you need to change it?", effect: "Pushes the student to give a simple explanation." }
    ],
    twists: [
      {
        title: "Same Doctor Only",
        trigger: "After the student asks for more options",
        line: "If you want the same doctor, the schedule is very full this week.",
        tests: "Whether the student can choose between waiting longer or taking a different time."
      },
      {
        title: "Short Notice",
        trigger: "After the student rejects two options",
        line: "There is one more time, but it is tomorrow morning.",
        tests: "Whether the student can react quickly and make a decision."
      }
    ],
    pronunciationCards: [
      {
        term: "appointment",
        issue: "Student may drop a syllable or stress the wrong part.",
        teacherCue: "Try four clear beats: a-POINT-ment.",
        whisperCue: "uh-POINT-ment",
        mouthCue: "Open a little on point and close softly at the end."
      },
      {
        term: "available",
        issue: "Student may compress the middle sounds too much.",
        teacherCue: "Say it slowly first, then faster: a-VAIL-a-ble.",
        whisperCue: "a-VAIL-a-ble",
        mouthCue: "Keep the mouth moving through each part, especially vail."
      },
      {
        term: "Thursday",
        issue: "Student may replace th with d or t.",
        teacherCue: "Put your tongue lightly between your teeth for th.",
        whisperCue: "THURS-day",
        mouthCue: "Let a little air out at the start before Thursday."
      }
    ],
    chatPrompts: [
      "Explain why you need to change it.",
      "Ask for another day this week.",
      "Reject a time politely.",
      "Choose the best option and confirm it."
    ],
    debrief: {
      reflectionQuestions: [
        "Which phrase helped you ask for a new time clearly?",
        "How did you say no to a time that was not good for you?",
        "What would you say differently next time?"
      ],
      languageFocus: [
        "Using polite requests on the phone",
        "Talking about days and times clearly",
        "Accepting and rejecting options naturally"
      ],
      confidenceClose: "You handled a practical phone call and found a solution in English."
    },
    media: {
      heroImagePath: "",
      heroImagePrompt: "A realistic clinic reception desk with a receptionist answering the phone, bright daytime, professional but calm atmosphere.",
      audioDefinitionPrompt: "Give a short, simple audio definition of an appointment for an A2 English learner.",
      audioWhatAmIPrompt: "Give a short audio clue about something you book to see a doctor at a specific time.",
      audioCcqPrompt: "Ask a short concept-checking question to confirm that changing an appointment means moving it to a different time."
    }
  }
];
