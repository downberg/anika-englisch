/* Kapitel 2 – Theories of SLA (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 2, id: 'ch02', title: 'Theories of SLA', icon: '🧠', color: '#a78bfa',
    tagline: 'Behaviorism, Innatism, Krashen’s Monitor Model, Interactionism and Sociocultural Theory.',
    steps: [
      { t: 'lern', title: 'What is SLA?', html: `
        <p>L2 learning is operationalized as <i>"the learning of any language, to any level, provided only that the learning of the 'second' language takes place sometimes later than the acquisition of the first language"</i> (Miles and Mitchell 2004: 5).</p>
        <p><b>Why learn about SLA as a teacher?</b> Because <b>Teaching ≠ Learning</b>. Knowing how languages are learned helps us understand <b>what</b> to teach, <b>when</b> to teach and <b>how</b> to teach.</p>
        <div class="lc-callout key"><span class="t">Learner differences</span>Regardless of age, all L2 learners have already acquired a first language. Older learners are cognitively more mature and have better linguistic awareness; younger learners display more positive attitudes and are less anxious. But: "early is better" is often true – <b>not always</b>.</div>` },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which statement about L2 learners is FALSE?', opts: [
        'Regardless of age, all L2 learners have already acquired a first language',
        'Older learners are cognitively more mature and have better linguistic awareness',
        'Younger learners display more positive attitudes and are less anxious than older learners',
        'Evidence shows that earlier L2 learning in school is always more successful'], correct: 3,
        explain: 'Despite the widespread belief that "early is better", the evidence suggests this is OFTEN true, but NOT always. The other three statements are correct.' },

      { t: 'lern', title: 'Behaviorist Theory of SLA', html: `
        <p><b>Skinner (1957): Verbal Behavior</b>. Origins: <b>Psychology</b>.</p>
        <ul>
          <li>Learning of any behavior is based on <b>stimulus and response</b>.</li>
          <li>The mind is a <b>blank slate</b>; a <b>reward</b> is the motivator for learning.</li>
          <li>Learning is explained by <b>imitation, practice, reinforcement and habit formation</b>.</li>
          <li>Language is developed through <b>forming habits</b>.</li>
        </ul>` },

      { t: 'lern', title: 'Innatist Theory of SLA', html: `
        <p>Skinner's account was heavily criticized by <b>Noam Chomsky's (1965) Universal Grammar</b> theory.</p>
        <ul>
          <li>Chomsky argued children would not acquire the tools for processing meaning and syntax if acquisition depended on <b>repetition and rewards alone</b>.</li>
          <li>Innatist perspective: language develops because children are <b>biologically programmed</b> for language.</li>
          <li>Humans possess a <b>mental device</b> for learning language: <b>Universal Grammar</b>.</li>
          <li>Hypothesis: infants can acquire language <b>without special instruction</b>.</li>
        </ul>
        <div class="lc-callout"><span class="t">But…</span>For English language learning, repetitive activities and societal/in-class praise are still important aspects of SLA.</div>` },

      { t: 'quiz', kicker: 'Transfer', q: 'A teacher has students repeat a dialogue in chorus and immediately praises every error-free repetition, believing this builds correct habits. Which theory underlies her practice – and what was Chomsky’s core objection to it?', opts: [
        'Innatism – Chomsky objected that praise raises the affective filter',
        'Behaviorism – Chomsky objected that repetition and rewards alone cannot explain how children acquire the tools for processing meaning and syntax',
        'Sociocultural theory – Chomsky objected that habits are formed in the ZPD',
        'Interactionism – Chomsky objected that dialogues lack negotiation of meaning'], correct: 1,
        explain: 'Imitation, practice, reinforcement and habit formation = behaviorism (Skinner, 1957). Chomsky (1965) argued that a mechanism of repetition and rewards alone cannot account for acquisition – hence Universal Grammar.' },

      { t: 'quiz', kicker: 'Transfer', q: 'Children produce forms like "goed" that never occur in adult input. Why is this observation a problem for the behaviorist account of language acquisition?', opts: [
        'It shows that children lack sufficient rewards',
        'Forms that were never modeled cannot result from imitation of input – children must be applying internal rules',
        'It shows that children imitate other children instead of adults',
        'It is not a problem – behaviorism predicts overgeneralization'], correct: 1,
        explain: 'Behaviorism explains learning via imitation and reinforcement of modeled behavior. Novel, unmodeled forms point to an internal rule system – an argument for the innatist position.' },

      { t: 'tf', q: 'For innatists, the fact that infants can acquire language without special instruction supports the assumption of a biologically given mental device (Universal Grammar).', correct: true,
        explain: 'Exactly the innatist hypothesis: children are biologically programmed for language; UG is the mental device that makes acquisition without instruction possible.' },

      { t: 'lern', title: 'Krashen’s Monitor Model (1977–1985)', html: `
        <p>Stephen Krashen – American linguist and educational researcher – proposed five hypotheses:</p>
        <ul>
          <li><b>Acquisition-Learning Hypothesis</b>: <b>acquisition</b> = picking up a language naturally, like children do their L1, by using language for communication – a <b>subconscious</b> process. <b>Learning</b> = a <b>conscious</b> process resulting in formal knowledge.</li>
          <li><b>Natural Order Hypothesis</b>: rules are acquired in a <b>predictable order</b>, not determined solely by formal simplicity and <b>independent of the teaching order</b>.</li>
          <li><b>Monitor Hypothesis</b>: with conscious knowledge of grammar, learners can <b>edit / self-monitor</b> oral and written language – this process requires <b>adequate time</b>.</li>
          <li><b>Input Hypothesis</b>: acquisition through <b>comprehensible input</b> "a bit beyond" the current level (<b>i + 1</b>). "When the input is understood and there is enough of it, i + 1 will be provided automatically. Production ability <b>emerges</b> – it is not taught directly." Focus on listening &amp; reading. <b>"Talking is not practicing."</b></li>
          <li><b>Affective Filter Hypothesis</b>: if the filter is <b>high</b> (lack of motivation, dislike of the L2 culture, feelings of inadequacy), input cannot pass through – <b>no acquisition</b>. The filter explains <b>individual variation</b> in SLA and <b>is not something children use</b>.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Transfer', q: 'Before answering in English, a student silently checks whether she needs "since" or "for" – a rule she studied consciously – and then corrects her sentence. Which Krashen hypothesis describes this behavior, and what condition must be met for it to work?', opts: [
        'Input Hypothesis – she needs input at i + 1',
        'Monitor Hypothesis – she needs adequate time to apply her learned knowledge',
        'Acquisition-Learning Hypothesis – she needs a subconscious process',
        'Natural Order Hypothesis – she needs to have acquired "since/for" early'], correct: 1,
        explain: 'Using conscious rule knowledge to edit/self-monitor output = the Monitor. Krashen (1982): this process requires adequate time to develop and to be applied.' },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which statement is INCONSISTENT with Krashen’s Monitor Model?', opts: [
        'Production ability emerges by itself and is not taught directly',
        'The affective filter explains individual variation in SLA',
        'Extensive speaking practice is the main driver of acquisition ("talking is practicing")',
        'The natural order of acquisition is independent of the order in which rules are taught'], correct: 2,
        explain: 'Krashen explicitly says "Talking is NOT practicing" – acquisition is driven by comprehensible INPUT (receptive skills), not by output practice. The other statements are part of the model.' },

      { t: 'quiz', kicker: 'Detail', q: 'According to the Affective Filter Hypothesis, which of the following is true?', opts: [
        'The affective filter is equally active in children and adults',
        'The filter is not something children use – it explains individual variation and why some learners never acquire full competence',
        'A high filter accelerates acquisition because stress increases attention',
        'The filter blocks output, but never input'], correct: 1,
        explain: 'Krashen: the affective filter is responsible for individual variation in SLA (it is not something children use) and explains why some learners never reach full competence. A high filter PREVENTS input from passing through.' },

      { t: 'quiz', kicker: 'Transfer', q: 'Why does Krashen use the example of Itomi (a learner who remained silent for months and later spoke) to illustrate comprehensible input?', opts: [
        'To show that production must be forced early',
        'To show that acquisition happens through understanding input – production ability emerges later on its own',
        'To show that the natural order can be reversed by silence',
        'To show that monitoring works best in writing'], correct: 1,
        explain: 'The case illustrates the Input Hypothesis: when input is understood and there is enough of it, production emerges – it is not taught directly.' },

      { t: 'match', task: 'Krashen exam drill: match the classroom observation to the hypothesis it illustrates.', pairs: [
        ['Student improves through extensive listening/reading', 'Input Hypothesis'],
        ['Student edits her essay using studied rules', 'Monitor Hypothesis'],
        ['-ing is acquired before 3rd person -s regardless of syllabus', 'Natural Order Hypothesis'],
        ['Anxious student makes no progress despite rich input', 'Affective Filter Hypothesis'],
        ['Student "picks up" phrases subconsciously in conversation', 'Acquisition-Learning Hypothesis']],
        explain: 'Each observation operationalizes one of the five hypotheses of the Monitor Model.' },

      { t: 'lern', title: 'Interactionist Theory: Input AND Output', html: `
        <p>Comprehensible input is necessary (in line with Krashen), <b>BUT</b> importance is placed on <b>social interaction</b>: natural conversations between native and non-native speakers are the crucial element (Long &amp; Porter, 1985).</p>
        <ul>
          <li><b>Negotiation of meaning</b> (Long, 1981: Interaction Hypothesis): native speakers modify their speech to make themselves understood; non-native speakers ask for repetitions or signal non-understanding.</li>
          <li><b>Output Hypothesis (Swain, 1985)</b>: also <b>comprehensible output</b> matters – learner output can elicit modified input from partners. <b>Feedback</b> is an important facilitator to <b>"push"</b> a learner to produce a correct utterance (Swain 1985: 249).</li>
        </ul>` },

      { t: 'quiz', kicker: 'Transfer', q: 'In a conversation, a native speaker slows down, simplifies, and rephrases after the learner says "Sorry, what do you mean?". The learner then reformulates his own sentence more accurately after a clarification request. Which TWO concepts are illustrated, in order?', opts: [
        'Negotiation of meaning (Long) – then pushed output/feedback (Swain)',
        'Affective filter (Krashen) – then monitor use (Krashen)',
        'Scaffolding (Vygotsky) – then habit formation (Skinner)',
        'Natural order (Krashen) – then negotiation of meaning (Long)'], correct: 0,
        explain: 'Modifying speech in response to signals of non-understanding = negotiation of meaning (Interaction Hypothesis). Feedback pushing the learner to reformulate correctly = Swain’s Output Hypothesis.' },

      { t: 'quiz', kicker: 'Theory comparison', q: 'Where exactly does the interactionist position go BEYOND Krashen?', opts: [
        'It denies that comprehensible input is necessary',
        'It accepts comprehensible input but adds social interaction, negotiation of meaning and comprehensible output as crucial elements',
        'It replaces input with Universal Grammar',
        'It claims acquisition is pure habit formation'], correct: 1,
        explain: 'Interactionists agree input is necessary (in line with Krashen) BUT place importance on interaction (Long & Porter, 1985) and on output/feedback (Swain, 1985).' },

      { t: 'tf', q: 'According to Swain (1985), feedback is an important facilitator to "push" a learner to produce a correct utterance.', correct: true,
        explain: 'Swain (1985: 249) – the Output Hypothesis: learner output elicits modified input, and feedback pushes learners towards correct utterances.' },

      { t: 'lern', title: 'Sociocultural Perspective (Vygotsky)', html: `
        <p>Learning is maximized when it is introduced in a learner's <b>Zone of Proximal Development (ZPD)</b>:</p>
        <p><i>"The distance between the actual developmental level as determined by independent problem solving and the level of potential development as determined through problem solving under adult guidance or in collaboration with more capable peers"</i> (Vygotsky, 1978, p. 86).</p>
        <p>Key terms connected to sociocultural theory: <b>scaffolding</b>, <b>mediation / mediated learning</b>, <b>languaging</b>, <b>corrective feedback</b>, researchers <b>Lev Vygotsky</b> and <b>James Lantolf</b> (see Storch, 2017).</p>` },

      { t: 'quiz', kicker: 'Transfer', q: 'A learner cannot write a summary alone, but succeeds when a more capable peer asks guiding questions and provides sentence starters. Analyse this situation in sociocultural terms.', opts: [
        'The task is below her actual developmental level; the peer provides input at i + 1',
        'The task lies within her ZPD; the peer’s guiding questions and sentence starters function as scaffolding/mediation',
        'The task is outside her ZPD; scaffolding is therefore useless',
        'The peer lowers her affective filter; this is Krashen’s explanation of group work'], correct: 1,
        explain: 'She can solve the task with collaboration but not independently – the definition of the ZPD. The peer’s support is scaffolding (mediated learning).' },

      { t: 'quiz', kicker: 'Definition check', q: 'The ZPD is defined as the distance between which two levels?', opts: [
        'Between receptive and productive competence',
        'Between the actual level (independent problem solving) and the potential level (problem solving under guidance or with more capable peers)',
        'Between conscious learning and subconscious acquisition',
        'Between L1 competence and L2 competence'], correct: 1,
        explain: 'Vygotsky (1978, p. 86): actual developmental level (independent) vs. potential development (under adult guidance or in collaboration with more capable peers).' },

      { t: 'match', task: 'Final theory check: match the researcher to the concept – careful, they are deliberately similar.', pairs: [
        ['Skinner (1957)', 'Verbal Behavior: stimulus–response, habit formation'],
        ['Chomsky (1965)', 'Universal Grammar: biological programming'],
        ['Long (1981)', 'Interaction Hypothesis: negotiation of meaning'],
        ['Swain (1985)', 'Output Hypothesis: pushed output'],
        ['Vygotsky (1978)', 'ZPD: potential development through collaboration'],
        ['Lantolf', 'Sociocultural theory in the L2 classroom']],
        explain: 'These name–concept pairs are classic exam material – know the years as well.' },

      { t: 'fill', task: 'Complete the exam definition.', text: 'L2 learning is "the learning of any language, to any ___, provided only that the learning of the second language takes place sometimes ___ than the acquisition of the first language" (Miles and Mitchell 2004: 5).',
        answers: ['level', 'later'], extra: ['degree', 'earlier', 'faster'],
        explain: 'The definition deliberately includes any language, any level – the only criterion is that it comes later than L1 acquisition.' },

      { t: 'quiz', kicker: 'Instructional implications', q: 'A curriculum designer argues: "Since students learn what they are taught, we simply need to teach grammar rules in the order of the textbook." Which TWO theoretical findings contradict this most directly?', opts: [
        'Behaviorism and the blank slate',
        'The Natural Order Hypothesis (acquisition order is independent of teaching order) and the insight that Teaching ≠ Learning',
        'The Output Hypothesis and the Interaction Hypothesis',
        'Universal Grammar and the critical period'], correct: 1,
        explain: '"Students learn what they are taught" is one of the Lightbown & Spada discussion statements to be challenged: acquisition follows a natural order independent of instruction, and teaching does not equal learning.' },
    ]
  });
})();
