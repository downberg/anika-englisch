/* Kapitel 6 – Teaching Grammar (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 6, id: 'ch06', title: 'Teaching Grammar', icon: '✏️', color: '#38bdf8',
    tagline: 'Deductive vs. inductive, Newby’s learning stages and the 5-step method.',
    steps: [
      { t: 'lern', title: 'Why Teach Grammar at All?', html: `
        <p>Grammar is <b>a means for the purpose of communication</b> – don't teach grammar for its own sake!</p>
        <p>Grammar is definitely important to successfully accomplish a communicative situation. <b>But</b>: it is not a communicative competence itself – there will never be a lesson called <i>"simple past"</i>; instead the simple past will be included when talking about, e.g., my last birthday party (= <b>sprachliche Mittel</b>) (Thornbury 2012: 18–20).</p>` },

      { t: 'quiz', kicker: 'Conceptual', q: '"Grammar is important, so let’s plan a teaching unit called ›Simple Past‹." What is the precise theoretical objection to this plan?', opts: [
        'The simple past is too difficult for a whole unit',
        'Grammar is not a communicative competence but a means (sprachliche Mittel) – the structure should be embedded in a communicative topic such as "my last birthday party"',
        'Grammar units are only allowed in the GTM',
        'The simple past should be replaced by the present perfect'], correct: 1,
        explain: 'Thornbury (2012: 18–20): grammar serves communication; it is not itself a competence. Hence no lesson called "simple past" – the structure appears within a communicative situation.' },

      { t: 'lern', title: 'Deductive vs. Inductive Approach', html: `
        <ul>
          <li><b>Deductive</b>: grammatical rule → examples.</li>
          <li><b>Inductive</b>: examples → grammatical rule. Explorative learning – the student is involved and <b>builds hypotheses</b>.</li>
        </ul>
        <div class="lc-callout key"><span class="t">As future teachers…</span>Go the <b>inductive, explorative</b> way of teaching grammar!</div>
        <p><b>Research basis</b> (Swain 1985/2000, Long 1996): learners need to <b>experiment with language</b> to test their subconscious <b>hypotheses</b>; they need <b>feedback</b> to revise them; <b>face-to-face interaction</b> in meaningful communication is a key element.</p>` },

      { t: 'quiz', kicker: 'Transfer', q: 'Teacher A shows a rule box for the will-future, then has students apply it. Teacher B lets students read fortune-teller prophecies, collect examples and formulate the rule themselves. Whose approach matches the research recommendation – and what is the mechanism behind it?', opts: [
        'Teacher A – deduction avoids wrong hypotheses',
        'Teacher B – induction: learners build and test hypotheses about the language system and revise them via feedback (Swain, Long)',
        'Teacher A – rules must precede examples for weak learners',
        'Both are equally supported by research'], correct: 1,
        explain: 'The course recommendation is explicit: go the inductive, explorative way. Research rationale: learners test subconscious hypotheses and revise them through feedback in meaningful interaction.' },

      { t: 'tf', q: '"Inductive teaching" means the teacher explains the rule particularly thoroughly, using many examples afterwards.', correct: false,
        explain: 'Trap! Rule first + examples after = DEDUCTIVE, however many examples are used. Inductive = examples first, learners derive the rule.' },

      { t: 'lern', title: 'Acquisition of Grammar: Learning Stages (Newby, 2015)', html: `
        <p>Virtually all learning theories see learning as taking place in a series of stages:</p>
        <ul>
          <li><b>Awareness</b> – learners notice, make sense of and register new grammar.</li>
          <li><b>Conceptualisation</b> – learners understand or 'internalise' the rule and begin to store it in their minds.</li>
          <li><b>Proceduralisation</b> – learners rehearse the use of grammar so that it is gradually transformed from knowledge into a skill.</li>
          <li><b>Performance</b> – learners are able to use grammar automatically without a conscious focus.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Fine distinction', q: 'What exactly distinguishes Proceduralisation from Performance in Newby’s model?', opts: [
        'Proceduralisation is written, Performance is oral',
        'In Proceduralisation, knowledge is being transformed into a skill through rehearsal; in Performance the grammar is used automatically without conscious focus',
        'Proceduralisation happens at home, Performance in class',
        'There is no difference – the terms are interchangeable'], correct: 1,
        explain: 'Proceduralisation = the gradual transformation of knowledge into skill through rehearsal; Performance = automatic use without conscious attention. The direction of automatisation is the key.' },

      { t: 'quiz', kicker: 'Transfer', q: 'A learner reads a text and suddenly notices the recurring "-ing after enjoy" pattern for the first time, marking every instance. Which Newby stage – and what has NOT yet happened?', opts: [
        'Conceptualisation – the rule is already stored',
        'Awareness – she notices and registers the new grammar; she has not yet internalised a rule (conceptualisation), let alone rehearsed or automatised it',
        'Proceduralisation – marking counts as rehearsal',
        'Performance – she reads automatically'], correct: 1,
        explain: 'Noticing, making sense of and registering new grammar = Awareness, the entry stage. Understanding/storing the rule comes next.' },

      { t: 'lern', title: 'Worked Example: "Never have I ever" (Present Perfect)', html: `
        <p>Lesson example (Labenz, 2022), mapped onto the stages:</p>
        <ul>
          <li><b>1. Awareness</b>: communicative situation – video (One Direction playing the game), motivation, target structure present perfect is presented.</li>
          <li><b>2. Conceptualisation</b>: communicative situation in which the target structure is used, with <b>scaffolding</b> ("I have never ever… used a fake ID / slept out in the wild"); students write statement cards and play in groups with "I have" / "I have never" paddles.</li>
          <li><b>3. Proceduralisation</b>: reflecting on the grammatical pattern – when to use it? Differentiating it from the <b>simple past</b>.</li>
          <li><b>4. Performance</b>: later on – play again / use it in new settings.</li>
        </ul>
        <div class="lc-callout"><span class="t">Usage rule</span>Present perfect: experiences in general · simple past: the details (When? Where? How did you feel?).</div>` },

      { t: 'quiz', kicker: 'Careful!', q: 'In the "Never have I ever" lesson, students REFLECT on when to use the present perfect vs. the simple past. Intuitively this sounds like "conceptualisation" – but which stage does the lesson model assign it to?', opts: [
        'Awareness', 'Conceptualisation', 'Proceduralisation', 'Performance'], correct: 2,
        explain: 'A classic exam trap: in this lesson the reflection on the pattern comes AFTER playing and is assigned to Proceduralisation (step 3). Conceptualisation (step 2) is the scaffolded game itself, where the structure is used in a communicative situation.' },

      { t: 'match', task: 'Map each lesson activity to Newby’s stage.', pairs: [
        ['Watching the One Direction video, structure presented', 'Awareness'],
        ['Playing the game with scaffolded sentence frames', 'Conceptualisation'],
        ['Reflecting: present perfect vs. simple past', 'Proceduralisation'],
        ['Playing again months later in new settings', 'Performance']],
        explain: 'The four phases of the "Never have I ever" lesson mapped to Newby (2015).' },

      { t: 'quiz', kicker: 'Transfer', q: 'During the game, the host asks: "When did it happen? Where were you?" – switching from present perfect to simple past. Why is this switch linguistically CORRECT?', opts: [
        'It is an error the teacher should correct',
        'Present perfect reports experiences in general; simple past is used for the details of a specific occasion',
        'Simple past is more polite in games',
        'British speakers avoid the present perfect'], correct: 1,
        explain: '"I have never slept out in the wild" (experience in general) vs. "When did it happen? Where were you?" (specific details) – exactly the usage contrast the lesson teaches.' },

      { t: 'lern', title: 'The 5-Step Method (von Ziegésar, 1992)', html: `
        <p>Introducing grammar in five steps (inductive learning):</p>
        <ul>
          <li><b>I. Presenting in context</b></li>
          <li><b>II. General understanding/reaction</b> ("I've got the message!")</li>
          <li><b>III. Reproduction</b></li>
          <li><b>IV. Production</b></li>
          <li><b>V. Awareness of grammatical rules</b> ("I've got the rules!")</li>
        </ul>
        <p>Worked example (will-future): 1) prophecies presented ("Ben will fly to the moon with his pet"), 2) "Who will help homeless penguins?", 3) "Right or wrong? Correct the sentences!", 4) "Now you are the fortune teller!" (own sentences), 5) collect examples, state the rule: <b>will (not) + infinitive</b>.</p>` },

      { t: 'quiz', kicker: 'Step diagnosis', q: '"Right or wrong? – Barbara will help homeless penguins. Jonas will drive car-races. Correct the sentences!" Which of von Ziegésar’s five steps is this – and why is it NOT yet Production?', opts: [
        'Step II (general understanding) – students only listen',
        'Step III (Reproduction) – students correct and restate given sentences; Production (IV) requires generating their own sentences ("Now you are the fortune teller!")',
        'Step IV (Production) – correcting is productive',
        'Step V (awareness of rules) – correction implies rule knowledge'], correct: 1,
        explain: 'Correcting given sentences reproduces presented material (step III). Only in step IV do learners produce their own prophecies. The rule is verbalised last (step V).' },

      { t: 'quiz', kicker: 'Step diagnosis', q: '"WHO … will knit underwear in her free time? … will fly to the moon with his pet?" – students recall who each prophecy was about. Which step?', opts: [
        'I. Presenting in context', 'II. General understanding/reaction', 'III. Reproduction', 'V. Awareness of grammatical rules'], correct: 1,
        explain: 'Memory questions about the presented prophecies check general understanding/reaction ("I’ve got the message!") – step II, before any reproduction.' },

      { t: 'order', task: 'Order the will-future lesson strictly by von Ziegésar’s five steps.', items: [
        'Prophecies are presented ("Ben will fly to the moon with his pet")',
        '"Who will help homeless penguins?" – memory check',
        '"Right or wrong? Correct the sentences!"',
        '"Now you are the fortune teller!" – own sentences',
        'Collect examples and state the rule: will (not) + infinitive'],
        explain: 'Presenting in context → general understanding → reproduction → production → awareness of rules.' },

      { t: 'quiz', kicker: 'Model comparison', q: 'Newby’s stage model and von Ziegésar’s 5 steps share one crucial design decision. Which one?', opts: [
        'Both start with an explicit rule presentation',
        'Both are inductive: use in (communicative) context precedes explicit awareness of the rule, which comes late in the sequence',
        'Both are limited to oral work',
        'Both require translation into the L1'], correct: 1,
        explain: 'In both models learners first encounter and use the structure in context; explicit rule awareness comes at the end (Newby: after conceptualisation/proceduralisation; Ziegésar: step V).' },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which statement about the interactive approach to grammar lessons (Viebrock/Surkamp 2018; Haß 2017) is FALSE?', opts: [
        'The lesson starts from a communicative situation',
        'From the situation, a grammatical pattern is extracted and worked on in rules/exercises',
        'The cycle ends in tasks – creative activities and problem-solving',
        'Feedback plays no role in this approach'], correct: 3,
        explain: 'Feedback (Swain, 2000) is explicitly built into the lesson-phase model. The sequence: communicative situation → grammatical pattern → rules/exercise → tasks.' },

      { t: 'fill', task: 'Complete the research foundation of inductive grammar teaching.', text: 'Learners need to ___ with language to test their subconscious ___; feedback lets them revise these; ___-to-face interaction in meaningful communication is a key element.',
        answers: ['experiment', 'hypotheses', 'face'], extra: ['drill', 'habits', 'screen'],
        explain: 'Swain (1985/2000), Long (1996): experimenting, hypothesis testing, feedback, face-to-face interaction.' },

      { t: 'tf', q: 'In the "Never have I ever" lesson, dictionaries and the teacher’s feedback are available while students write their statement cards – this is part of the conceptualisation phase.', correct: true,
        explain: 'The materials list for phase 2 explicitly includes dictionaries and teacher feedback while students write cards – scaffolding within conceptualisation.' },
    ]
  });
})();
