/* Kapitel 5 – Task-Based Language Teaching (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 5, id: 'ch05', title: 'Task-Based Language Teaching', icon: '🧩', color: '#fbbf24',
    tagline: 'Task criteria, gap types, task vs. exercise, focus on form and task phases.',
    steps: [
      { t: 'lern', title: 'Task Criteria (Ellis & Shintani, 2014)', html: `
        <p>A task …</p>
        <ul>
          <li>involves a <b>primary focus on meaning-making</b>,</li>
          <li>contains some kind of <b>information/reasoning/opinion gap</b>,</li>
          <li>requires learners to rely mainly on <b>their own linguistic resources</b>,</li>
          <li>has a <b>clearly defined communicative outcome</b>.</li>
        </ul>
        <div class="lc-callout key"><span class="t">Remember</span>"Communicative" does not refer solely to speaking – it encompasses all forms of meaningful language use: listening, reading, writing, speaking.</div>` },

      { t: 'quiz', kicker: 'Activity analysis', q: 'Activity: pairs receive two slightly different pictures and must find seven differences by describing them to each other. Check it against ALL four task criteria (Ellis & Shintani). What is the verdict?', opts: [
        'Not a task – there is no written outcome',
        'A task: primary focus on meaning, an information gap, learners use own linguistic resources, and a defined communicative outcome (the list of differences)',
        'An exercise: describing pictures practices vocabulary',
        'Only a task if the teacher pre-teaches the necessary adjectives'], correct: 1,
        explain: 'All four criteria are met: meaning focus, information gap (each sees only one picture), own resources (no prescribed sentences), defined outcome. Pre-teaching prescribed language would actually weaken criterion 3.' },

      { t: 'quiz', kicker: 'Activity analysis', q: '"Complete the ten sentences with the correct past tense form of the verb in brackets." Why does this fail to be a task? Name the DECISIVE criteria.', opts: [
        'It fails only because it is written, and tasks must be oral',
        'No primary focus on meaning, no gap, purely linguistic outcome, no open communicative purpose – learners merely manipulate text for accurate use of the target feature',
        'It fails because past tense cannot be the focus of a task',
        'It is a task, because students produce language'], correct: 1,
        explain: 'This is Version a) from the lecture – "clearly an EXERCISE": focus on using language correctly, no information gap, just fill-in-the-blanks, text manipulating, accurate use of the target feature.' },

      { t: 'lern', title: 'Gap Typology (Prabhu 1987: 46–47)', html: `
        <ul>
          <li><b>Information gap</b>: learners exchange information one side does not have.</li>
          <li><b>Reasoning gap</b>: learners have to <b>infer meaning</b> / intellectual activity is demanded.</li>
          <li><b>Opinion gap</b>: learners express their own <b>opinions</b>.</li>
        </ul>
        <p>Focus on meaning also implies: real-life relevance and authentic communication, problem-solving, negotiation of meaning, and a <b>fluency focus</b> (though not excluding accuracy entirely).</p>` },

      { t: 'quiz', kicker: 'Classification', q: 'Three activities: (A) Students debate which season is the best. (B) Students work out the cheapest route from a train timetable given constraints. (C) Student 1 has the bus schedule, student 2 the opening hours – together they plan a museum visit. Classify the gaps in order.', opts: [
        'A: information – B: opinion – C: reasoning',
        'A: opinion – B: reasoning – C: information',
        'A: reasoning – B: information – C: opinion',
        'A: opinion – B: information – C: reasoning'], correct: 1,
        explain: 'Debating preferences = opinion gap; inferring/working out a solution = reasoning gap; exchanging distributed information = information gap (Prabhu 1987).' },

      { t: 'lern', title: 'Task Types & Input vs. Output', html: `
        <p><b>Operations required by tasks</b> (Ellis &amp; Shintani 2014: 137): <b>listing</b> · <b>ordering and sorting</b> (sequencing, ranking, categorizing) · <b>comparing</b> (differences/similarities) · <b>problem-solving</b> (puzzles, logical issues) · <b>sharing personal experiences</b> · <b>creative tasks</b> (multi-stage projects, possibly with research).</p>
        <p><b>Input-based</b> tasks (reading/listening – receptive: easier) vs. <b>output-based</b> tasks (speaking/writing – production: more difficult).</p>` },

      { t: 'match', task: 'Classify these classroom activities by task type (Ellis & Shintani).', pairs: [
        ['Rank ten jobs by importance and justify', 'Ordering and sorting'],
        ['Find similarities between two school systems', 'Comparing'],
        ['Solve the logic puzzle about five houses', 'Problem-solving'],
        ['Tell your group about your worst holiday', 'Sharing personal experiences'],
        ['Multi-stage class magazine project with research', 'Creative tasks']],
        explain: 'The six operations: listing, ordering/sorting, comparing, problem-solving, sharing personal experiences, creative tasks.' },

      { t: 'tf', q: 'Because tasks require a "clearly defined communicative outcome", a silent reading task can never be a task.', correct: false,
        explain: 'Trap! "Communicative" encompasses ALL meaningful language use – listening, reading, writing, speaking. Tasks can be input-based (reading/listening) or output-based.' },

      { t: 'lern', title: 'Task or Exercise? The Full Feature Table', html: `
        <p>(Ellis &amp; Shintani 2014)</p>
        <ul>
          <li><b>Primary focus on meaning</b>: exercise <b>no</b> / task <b>yes</b></li>
          <li><b>Contains an information gap</b>: exercise <b>no</b> / task <b>yes</b></li>
          <li><b>Purely linguistic outcome</b>: exercise <b>yes</b> / task <b>no</b></li>
          <li><b>Outcome goes beyond linguistic goal</b>: exercise <b>no</b> / task <b>yes</b></li>
          <li><b>Open communicative purpose</b>: exercise <b>no</b> / task <b>yes</b></li>
          <li><b>Use of own linguistic resources</b>: exercise <b>no</b> / task <b>yes</b></li>
          <li><b>Awareness of linguistic forms is raised</b>: exercise <b>yes</b> / task <b>yes (in focused tasks)</b></li>
          <li><b>Rules presented (deductive)</b>: exercise <b>yes</b> / task <b>no</b></li>
          <li><b>Learners find out rules (inductive)</b>: exercise <b>no</b> / task <b>yes</b></li>
          <li><b>Language is practiced</b>: exercise <b>yes</b> / task <b>yes (in meaningful context)</b></li>
        </ul>` },

      { t: 'quiz', kicker: 'Tricky detail', q: 'Which TWO features do exercises and tasks SHARE according to the Ellis & Shintani table?', opts: [
        'Information gap and open communicative purpose',
        'Awareness of linguistic forms is raised (in focused tasks) and language is practiced (in tasks: in meaningful context)',
        'Purely linguistic outcome and deductive rules',
        'Own linguistic resources and inductive rule discovery'], correct: 1,
        explain: 'The table has exactly two "yes/yes" rows: awareness of forms (yes / yes in focused tasks) and language is practiced (yes / yes in meaningful context). Everything else separates the two.' },

      { t: 'quiz', kicker: 'Fine distinction', q: 'A "focused task" is designed to elicit the present perfect. A student asks: "So the teacher tells them to practice the present perfect?" What is the precise correction?', opts: [
        'Yes – focused tasks announce their target structure',
        'No – focused tasks are designed to make specific features necessary under real communicative conditions, but WITHOUT an explicit, conscious focus on those features',
        'No – focused tasks contain no target structures at all',
        'Yes – otherwise it would be an unfocused task'], correct: 1,
        explain: 'Ellis (2003): focused = designed to use specific features under real communicative conditions, but no explicit, conscious focus; unfocused = language use in general.' },

      { t: 'lern', title: 'Exercises, Tasks, Focus on Form(S)', html: `
        <ul>
          <li><b>Exercises</b>: practice of specific items <b>without</b> focus on meaning, no goal beyond language practice, no authentic communication (e.g. <b>PPP</b>).</li>
          <li><b>Focus on FormS</b>: teaching of <b>pre-selected, isolated forms</b> not embedded in meaningful contexts → <b>synthetic</b> approach.</li>
          <li><b>Tasks</b>: meaningful open-ended activities with a goal other than the use of language; language needed in authentic communication to solve the task.</li>
          <li><b>Focus on Form</b>: attention shift from meaningful communication to a linguistic form <b>necessary to solve the communicative goal</b>; context-embedded and thus meaningful → <b>analytical</b> approach.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Transfer', q: 'During a poster task on future plans, the teacher notices students struggling with "going to" and briefly clarifies it – because the structure is needed to finish the poster – then group work continues. Focus on Form or Focus on FormS, and why?', opts: [
        'Focus on FormS – any grammar attention is synthetic',
        'Focus on Form – the attention shift is triggered by a form needed for the communicative goal and remains context-embedded (analytical approach)',
        'Focus on FormS – "going to" was pre-selected by the curriculum',
        'Neither – grammar treatment is banned in TBLT'], correct: 1,
        explain: 'Focus on Form = attention shifts from meaningful communication to a form NECESSARY to solve the communicative goal; context-embedded, hence meaningful. Focus on FormS would be isolated, pre-selected grammar teaching outside a meaningful context.' },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which statement about the TBLT framework is FALSE?', opts: [
        'TBLT engages learners in meaning-focused communication through the performance of tasks',
        'While constructing meaningful messages, learners also attend to linguistic form – this supports language learning',
        'Tasks create communicative contexts for using language',
        'TBLT works synthetically: forms are taught one at a time and then assembled into communication'], correct: 3,
        explain: 'The synthetic, one-form-at-a-time logic describes Focus on FormS (and Audiolingual structure grading). TBLT is analytical: meaning first, with focus on form arising within communication (Ellis & Shintani 2014: 135–136).' },

      { t: 'lern', title: 'Task Phases, Roles, SLA Background', html: `
        <ul>
          <li>A task has a <b>pre-task</b>, <b>main-task</b> and <b>post-task</b> phase; task sequences need <b>increasing challenge and complexity</b> (input, number of operations, activities, open vs. closed outcome).</li>
          <li><b>Learners</b>: communicators rather than learners; collaborate actively in group work.</li>
          <li><b>Teachers</b>: collaboration, observing and monitoring performances, intervening in group work, <b>task participant</b>.</li>
          <li><b>SLA theories informing TBLT</b>: Long (focus on form), Lyster (corrective feedback), Skehan 1998/2011 (A Cognitive Approach to Language Learning), Robinson (Cognition Hypothesis: <i>"complex tasks promote more accurate and complex language"</i>).</li>
        </ul>` },

      { t: 'quiz', kicker: 'Theory link', q: 'A syllabus designer sequences tasks with rising complexity, arguing that "complex tasks promote more accurate and complex language". Whose position is she invoking?', opts: [
        'Skehan – Cognitive Approach', 'Robinson – Cognition Hypothesis', 'Long – Interaction Hypothesis', 'Lyster – corrective feedback'], correct: 1,
        explain: 'The quoted claim is Robinson’s Cognition Hypothesis. Skehan also offers a cognitive approach, but the quotation belongs to Robinson – a classic confusion pair in exams.' },

      { t: 'match', task: 'Match the researcher to the exact contribution that informed TBLT.', pairs: [
        ['Long', 'Focus on form'],
        ['Lyster', 'Corrective feedback'],
        ['Skehan (1998, 2011)', 'A Cognitive Approach to Language Learning'],
        ['Robinson', 'Cognition Hypothesis'],
        ['Prabhu (1987)', 'Gap typology: information/reasoning/opinion']],
        explain: 'Five names, five distinct contributions – precision matters.' },

      { t: 'order', task: 'A teacher plans a complete task cycle. Order the elements.', items: [
        'Pre-task phase: introduce topic and activate resources',
        'Main-task phase: learners perform the task in groups',
        'Post-task phase: report, reflect, attend to forms that were needed'],
        explain: 'Every task has a pre-task, main-task and post-task phase.' },

      { t: 'tf', q: 'In TBLT, learners read prescribed dialogues from cue cards so that their language remains accurate during the task.', correct: false,
        explain: 'The opposite: learners do NOT read prescribed language from cue cards – generating their OWN language leads to language learning and learner autonomy (criterion 3).' },

      { t: 'fill', task: 'Complete the definition of TBLT.', text: 'TBLT engages learners in ___-focused communication through the performance of ___, which create communicative ___ for using language (Ellis & Shintani 2014).',
        answers: ['meaning', 'tasks', 'contexts'], extra: ['form', 'drills', 'tests'],
        explain: 'TBLT = meaning-focused communication through tasks; tasks "create communicative contexts for using language" (p. 136).' },

      { t: 'quiz', kicker: 'Synthesis', q: 'PPP (presentation–practice–production) with a grammar point announced at the start vs. a TBLT lesson: which analysis is correct?', opts: [
        'PPP is task-based because production comes at the end',
        'PPP exemplifies exercises/Focus on FormS logic (pre-selected form, practice without authentic communication), while TBLT starts from a meaningful task and treats form analytically when needed',
        'Both are identical in their view of grammar',
        'TBLT is PPP with more group work'], correct: 1,
        explain: 'The lecture explicitly lists PPP under "Exercises… no authentic communication". TBLT reverses the logic: meaning and task first, focus on form arises from communicative need.' },
    ]
  });
})();
