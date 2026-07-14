/* Kapitel 3 – Language Teaching Methods (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 3, id: 'ch03', title: 'Language Teaching Methods', icon: '🏫', color: '#f472b6',
    tagline: 'From Grammar Translation to Audiolingualism, TPR, Suggestopedia and the Silent Way.',
    steps: [
      { t: 'lern', title: 'A Timeline of Methods', html: `
        <p>In the beginning there was the <b>Grammar Translation Method</b> – <i>"a method for which there was no theory."</i></p>
        <p>Then came the <b>Direct Method</b> (direct connection with the target language without translation to L1), <b>Audiolingualism</b> (stimulus, response and feedback – based on Behaviourism), and <b>humanistic approaches</b> like TPR (input only).</p>
        <p><b>We are here:</b> methods and teaching principles → cognitively stimulating and meaningful activities/tasks (<b>CLT and task-based language teaching</b>). What's next: digitalisation?</p>` },

      { t: 'lern', title: 'Grammar Translation Method (GTM)', html: `
        <ul>
          <li>Peak: <b>18th/19th century</b>.</li>
          <li>Classes generally taught in <b>L1</b> with little/no L2 use; <b>overuse of translation</b>.</li>
          <li><b>Grammar is the blueprint</b> to be filled with words; grammar presented as individual points taught <b>deductively</b> with elaborate explanation of each detail.</li>
          <li>Vocabulary teaching: <b>list of items</b>.</li>
          <li>Little or no attention to <b>context</b> and <b>pronunciation</b>; main focus on <b>accuracy</b>.</li>
        </ul>
        <div class="lc-callout warn"><span class="t">Famous line</span>"It's a method for which there is <b>no theory</b>!"</div>` },

      { t: 'lern', title: 'The Direct Method', html: `
        <ul>
          <li>Peak: <b>around 1900</b>. No methodological basis.</li>
          <li><b>Teacher is at the centre</b> of the lesson and directs all classroom activities and interactions; learners follow the teacher's directions.</li>
          <li>Focus on the development of <b>oral communicative skills</b> (Q&amp;A interactions).</li>
          <li><b>+</b> No translations · facilitates understanding / contextual learning · develops fluency</li>
          <li><b>−</b> Only inductive grammar · structured and teacher-controlled interaction · does not support balanced development of skills</li>
        </ul>` },

      { t: 'lern', title: 'Audiolingualism', html: `
        <ul>
          <li>Peak in SLA: <b>1960s/1970s</b>. Based on <b>Behaviourism</b> (imitation).</li>
          <li><b>L1 = old linguistic habit, L2 = new linguistic habit, errors = bad habits</b> that should be eradicated.</li>
          <li>New material presented in <b>dialogues</b>; dependence on <b>memorisation</b> of set phrases and overlearning.</li>
          <li>Structures taught <b>one at a time</b> with little or no grammar explanation; structural patterns taught through <b>drills</b>.</li>
          <li>Great focus on <b>error-free language</b>, with successful attempts immediately <b>reinforced</b>.</li>
          <li>Vocabulary strictly limited and learnt in context; very little use of L1 by teachers.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Lesson analysis', q: 'Lesson observation: the teacher presents a new structure inside a dialogue, students memorize it, then practice the pattern in rapid choral drills; every correct response is immediately confirmed, errors are stopped at once. Grammar is never explained. Which method – and which give-away feature rules out the Direct Method?', opts: [
        'Direct Method – oral interaction is the give-away',
        'Audiolingualism – dialogue memorisation, drills and immediate reinforcement of error-free responses; the Direct Method uses Q&A interaction, not pattern drills',
        'Suggestopedia – confirmation of responses lowers the filter',
        'GTM – the missing grammar explanation is typical of GTM'], correct: 1,
        explain: 'Dialogues + memorisation/overlearning + drills + immediate reinforcement + error eradication = Audiolingualism (behaviourist). The Direct Method also works orally in L2, but through Q&A interaction directed by the teacher – not drills. GTM explains grammar in detail.' },

      { t: 'quiz', kicker: 'Lesson analysis', q: 'Lesson observation: the teacher speaks only English, holds up objects and asks questions about them; students answer, the teacher directs every interaction. Translation is banned; grammar is never explained explicitly. Which method?', opts: [
        'Grammar Translation Method', 'The Direct Method', 'The Silent Way', 'CLT'], correct: 1,
        explain: 'Direct connection with the target language without translation, oral Q&A, inductive grammar only, and a teacher at the centre directing all activities = the Direct Method (peak around 1900).' },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which statement about the Grammar Translation Method is FALSE?', opts: [
        'Grammar functions as the blueprint to be filled with words',
        'Vocabulary is taught as a list of items',
        'The method pays careful attention to pronunciation and context',
        'It is famously "a method for which there is no theory"'], correct: 2,
        explain: 'GTM pays little or no attention to context AND pronunciation – its focus is accuracy, deductive grammar and translation.' },

      { t: 'quiz', kicker: 'Theory link', q: 'Audiolingualism treats errors as "bad habits to be eradicated". Which SLA-theoretical assumption does this directly follow from – and which later finding undermines it?', opts: [
        'From UG; undermined by the critical period',
        'From behaviourist habit formation (L2 = new habit); undermined by the CLT view that errors indicate a developing communicative competence',
        'From the affective filter; undermined by alpha waves',
        'From the ZPD; undermined by scaffolding research'], correct: 1,
        explain: 'If L2 learning is habit formation, errors are mis-learned habits. CLT reverses this: errors show the learner is building up communicative competence and should be tolerated.' },

      { t: 'match', task: 'Match the method to its peak period – precision counts in the exam.', pairs: [
        ['Grammar Translation Method', '18th/19th century'],
        ['Direct Method', 'Around 1900'],
        ['Audiolingualism', '1960s/1970s']],
        explain: 'GTM: 18th/19th century; Direct Method: around 1900; Audiolingualism: peak in SLA in the 1960s/70s.' },

      { t: 'lern', title: 'Humanistic Approaches: TPR, Suggestopedia, Silent Way', html: `
        <p><b>Total Physical Response (TPR)</b>: multisensory activation of the same neuro-pathway (<b>neuroplasticity</b>); built on <b>comprehensible input</b>; the <b>teacher controls</b> classroom activities. Can promote comprehension and reduce anxiety.</p>
        <p><b>Suggestopedia</b>: connected to the <b>Affective Filter</b> (internal and external factors); a <b>relaxed state of mind</b> is central; relaxing music – <b>alpha waves</b> – leads to "superlearning"; <b>decor and furniture</b> matter.</p>
        <p><b>The Silent Way</b>: learning is facilitated if learners <b>discover or create</b> rather than remember and repeat, through <b>mediating physical objects</b> and <b>problem solving</b>; <b>silence</b> facilitates concentration; <b>structural</b> approach, grammar taught <b>inductively</b>.</p>` },

      { t: 'quiz', kicker: 'Fine distinction', q: 'Both TPR and Suggestopedia aim to reduce anxiety. What is the crucial DIFFERENCE in how they theorize learning?', opts: [
        'TPR: relaxation through music – Suggestopedia: movement',
        'TPR: multisensory activation of the same neuro-pathway plus comprehensible input – Suggestopedia: a relaxed state of mind (alpha waves, decor) as the central condition',
        'TPR: learners discover rules – Suggestopedia: drills',
        'There is no difference; both are behaviourist'], correct: 1,
        explain: 'TPR grounds learning in neuroplasticity (movement + comprehensible input); Suggestopedia grounds it in relaxation: music with alpha waves, pleasant decor, low affective filter → "superlearning".' },

      { t: 'quiz', kicker: 'Fine distinction', q: 'The Silent Way and the Direct Method BOTH teach grammar inductively. Which feature separates them most sharply?', opts: [
        'The Direct Method uses translation, the Silent Way does not',
        'In the Direct Method the teacher directs all interaction; in the Silent Way the teacher stays silent so learners discover/create through problem solving with mediating objects',
        'The Silent Way is behaviourist, the Direct Method humanistic',
        'The Direct Method focuses on writing, the Silent Way on speaking'], correct: 1,
        explain: 'Teacher role is the key contrast: Direct Method = teacher at the centre directing Q&A; Silent Way = teacher silence, discovery, problem solving, mediating physical objects.' },

      { t: 'quiz', kicker: 'Lesson analysis', q: 'A teacher gives commands ("Stand up! Touch the door!"), students respond with actions before ever speaking. Comprehension precedes production; the teacher controls the activity. Which method and which theoretical basis?', opts: [
        'Silent Way – discovery learning',
        'TPR – comprehensible input and multisensory activation of the same neuro-pathway (neuroplasticity)',
        'Audiolingualism – stimulus and response',
        'Suggestopedia – superlearning'], correct: 1,
        explain: 'Physical responses to commands, input before output, teacher control = TPR. Careful: "stimulus–response" sounds plausible, but the slides ground TPR in comprehensible input + neuroplasticity, not in behaviourist drill.' },

      { t: 'tf', q: 'In the Silent Way, learning is facilitated when learners remember and repeat what the teacher models.', correct: false,
        explain: 'The exact opposite: learning is facilitated if learners DISCOVER OR CREATE rather than remember and repeat – supported by mediating objects and problem solving.' },

      { t: 'match', task: 'Hard match: method ↔ theoretical foundation. Several options are deliberately close.', pairs: [
        ['Grammar Translation Method', 'No theory at all'],
        ['Audiolingualism', 'Behaviourism: imitation, habit formation'],
        ['TPR', 'Neuroplasticity + comprehensible input'],
        ['Suggestopedia', 'Low affective filter via relaxation (alpha waves)'],
        ['The Silent Way', 'Discovery/problem solving, silence aids concentration']],
        explain: 'Know the foundation, not just the surface features – exam questions target exactly these links.' },

      { t: 'order', task: 'Order the methods by their historical appearance – including the current stage.', items: [
        'Grammar Translation Method', 'Direct Method', 'Audiolingualism', 'Humanistic approaches (TPR, Suggestopedia, Silent Way)', 'CLT and task-based language teaching', '(Next?) Digitalisation'],
        explain: 'GTM → Direct Method → Audiolingualism → humanistic approaches → CLT/TBLT → possibly digitalisation as the next stage.' },

      { t: 'quiz', kicker: 'Evaluation', q: 'A colleague proposes the Direct Method for a mixed-ability beginners class and asks for a balanced evaluation. Which answer names a genuine strength AND a genuine weakness?', opts: [
        'Strength: balanced development of all skills – weakness: too much translation',
        'Strength: contextual learning and fluency development without translation – weakness: interaction remains structured and teacher-controlled, and skills are not developed in a balanced way',
        'Strength: deductive grammar explanations – weakness: no oral practice',
        'Strength: learner autonomy – weakness: no teacher guidance'], correct: 1,
        explain: 'Documented plus points: no translation, contextual understanding, fluency. Minus: only inductive grammar, teacher-controlled interaction, unbalanced skill development.' },

      { t: 'fill', task: 'Complete the behaviourist equation of Audiolingualism.', text: 'L1 = ___ linguistic habit, L2 = ___ linguistic habit, errors = bad habits that should be ___.',
        answers: ['old', 'new', 'eradicated'], extra: ['strong', 'universal', 'reinforced'],
        explain: 'The behaviourist reading of language learning that underlies the Audiolingual Method.' },

      { t: 'quiz', kicker: 'Synthesis', q: 'Which development best explains WHY the profession moved from methods like GTM and Audiolingualism towards CLT/TBLT?', opts: [
        'Methods became fashionable in cycles without theoretical reasons',
        'The shift towards cognitively stimulating, meaningful activities and tasks – language for communication rather than accuracy drills or translation',
        'Governments banned translation in classrooms',
        'Research proved that grammar cannot be learned at all'], correct: 1,
        explain: 'The timeline ends at "We are here": methods and teaching principles aiming at cognitively stimulating and meaningful activities/tasks – CLT and TBLT.' },
    ]
  });
})();
