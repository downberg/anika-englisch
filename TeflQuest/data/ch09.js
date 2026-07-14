/* Kapitel 9 – Individual Differences (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 9, id: 'ch09', title: 'Individual Differences', icon: '🧬', color: '#c084fc',
    tagline: 'Anxiety, aptitude, motivation, WTC, grit and multiple intelligences.',
    steps: [
      { t: 'lern', title: 'What Are Individual Differences?', html: `
        <p><b>Individual difference (ID) variables</b> are learner traits and characteristics that may have an impact on learning processes, behaviors and outcomes (MacIntyre, Gregersen &amp; Clément, 2016).</p>
        <p><b>Why should teachers know about them?</b> More inclusive and effective language learning environments, better classroom management, improved student engagement and motivation.</p>` },

      { t: 'lern', title: 'Language Anxiety', html: `
        <p><b>Anxiety</b>: the subjective feeling of tension, nervousness and worry associated with an arousal of the automatic nervous system (Spielberger, 1983).</p>
        <ul>
          <li><b>Trait anxiety</b>: an inbuilt tendency to feel anxious.</li>
          <li><b>Situational anxiety</b>: anxiety experienced in particular contexts, irrespective of personality.</li>
        </ul>
        <p>Anxiety – whether of the speaking, reading or writing kind – is <b>negatively related to L2 achievement</b>.</p>` },

      { t: 'quiz', kicker: 'Case analysis', q: 'Maria is relaxed in all subjects and social situations, but panics specifically in English oral exams. Jonas worries constantly, in every class and outside school. Classify both cases.', opts: [
        'Maria: trait anxiety – Jonas: situational anxiety',
        'Maria: situational anxiety (context-specific, irrespective of personality) – Jonas: trait anxiety (inbuilt tendency)',
        'Both show trait anxiety',
        'Both show situational anxiety'], correct: 1,
        explain: 'Anxiety bound to a particular context = situational; a general inbuilt tendency = trait anxiety (Spielberger, 1983).' },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which claim about language anxiety is FALSE?', opts: [
        'Anxiety involves arousal of the automatic nervous system',
        'Anxiety can attach to speaking, reading, or writing',
        'Moderate anxiety reliably improves L2 achievement by increasing alertness',
        'Learners can experience situational anxiety irrespective of their personality'], correct: 2,
        explain: 'The studies cited show anxiety is NEGATIVELY related to L2 achievement – there is no "helpful anxiety" claim in the material.' },

      { t: 'lern', title: 'Aptitude, Beliefs, Identity', html: `
        <ul>
          <li><b>Language aptitude</b>: the <b>potential</b> a person has for learning languages, often evaluated with formal aptitude tests that <b>predict</b> success. Trait view: innate – the popular <b>"gift for languages"</b>.</li>
          <li><b>Beliefs</b>: develop from experience, culture and personality; learners meet widespread, sometimes conflicting beliefs (Horwitz, 1988) – and <b>act on their beliefs as if they are true</b> (Stevick, 1980). Beliefs connect to the larger emotion and motivation systems.</li>
          <li><b>Identity</b>: <b>additive</b> vs. <b>subtractive bilingualism</b> (loss of the first identity); <b>hybrid identity</b>: simultaneous identification with two groups (identity switching or fusion).</li>
        </ul>` },

      { t: 'quiz', kicker: 'Case analysis', q: 'A learner is convinced that "only people with a language gene can learn English", stops investing effort, and her performance drops. Which TWO ID concepts interact here?', opts: [
        'Working memory and grit',
        'Beliefs (acted upon as if true, Stevick 1980) and the trait view of aptitude ("gift for languages") feeding into her motivation system',
        'Situational anxiety and hybrid identity',
        'WTC and multiple intelligences'], correct: 1,
        explain: 'Her belief invokes the popular innate-gift notion of aptitude; because learners act on beliefs as if true, it undermines motivation – beliefs are connected to the emotion/motivation systems.' },

      { t: 'quiz', kicker: 'Case analysis', q: 'After moving abroad, Lena feels her German self fading as English takes over; Ahmed comfortably switches between his Turkish and German selves depending on context. Classify.', opts: [
        'Lena: additive bilingualism – Ahmed: subtractive bilingualism',
        'Lena: subtractive bilingualism (loss of first identity) – Ahmed: hybrid identity (switching/fusion between two group identifications)',
        'Both: hybrid identity',
        'Lena: heritage language – Ahmed: EFL'], correct: 1,
        explain: 'Subtractive = the first identity is lost; hybrid = simultaneous identification with two groups, with switching or fusion.' },

      { t: 'lern', title: 'Strategies, Styles, Personality', html: `
        <ul>
          <li><b>Strategies</b>: what learners do mentally or physically to facilitate learning and communication (Rubin, 1975; Griffiths, 2008); they provide <b>self-regulation</b>, tying them to motivation – learners as autonomous and active.</li>
          <li><b>Styles</b> (Reid, 1987): visual, auditory, kinesthetic, tactile, preference for individual learning, preference for group learning.</li>
          <li><b>Personality – Big Five</b> (Goldberg &amp; Rosolack, 1994): extraversion/introversion, conscientiousness, agreeableness, emotional stability/neuroticism, openness to experience. <b>Extraversion–introversion</b> is the most widely studied dimension in language learning.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Which is NOT?', q: 'Which of the following is NOT one of the Big Five personality dimensions?', opts: [
        'Conscientiousness', 'Agreeableness', 'Willingness to communicate', 'Openness to experience'], correct: 2,
        explain: 'WTC is a separate ID variable (MacIntyre et al.), not a Big Five dimension. The five: extraversion, conscientiousness, agreeableness, emotional stability/neuroticism, openness.' },

      { t: 'quiz', kicker: 'Fine distinction', q: 'What separates a learning STRATEGY from a learning STYLE conceptually?', opts: [
        'Strategies are innate, styles are learned',
        'Strategies are what learners actively DO (mentally/physically) to facilitate learning – tied to self-regulation and autonomy; styles are preferences for how information is taken in (visual, auditory, kinesthetic, tactile, individual/group)',
        'Styles are teachable, strategies are not',
        'There is no conceptual difference'], correct: 1,
        explain: 'Strategies = actions serving self-regulation (Rubin 1975); styles = perceptual/social preferences (Reid 1987). Keeping these apart also matters for the Gardner questions below.' },

      { t: 'lern', title: 'WTC, Working Memory, Motivation, Grit', html: `
        <ul>
          <li><b>Willingness to communicate (WTC)</b>: <i>"the intention to initiate communication, given a choice"</i> (MacIntyre et al., 2001, p. 369). Learners with strong WTC likely benefit more from <b>CLT</b>; less willing learners may learn better from more traditional instruction.</li>
          <li><b>Working memory</b>: <b>not language-specific</b>; temporary storage, continuously processing incoming information (Baddeley, 2007). Important for L2: focusing attention on specific aspects of input; holding more information is an advantage.</li>
          <li><b>Motivation</b>: more <b>affective</b> than cognitive; <b>extrinsic</b> (brought to the classroom) vs. <b>intrinsic</b> (generated inside the classroom through the choice of instructional activities).</li>
          <li><b>Grit</b> (Duckworth): <b>1) sustained interest, 2) sustained effort, 3) long-term goals</b>. L2 grit relates positively to motivation and achievement; gritty students are happier, healthier, perform better, complete degrees more often.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Transfer', q: 'Two students have identical proficiency. In group discussions, Emma initiates conversations whenever possible; Paul, given the choice, stays silent. According to the WTC research, what is the instructional implication?', opts: [
        'Both should get identical methods – proficiency is what counts',
        'Emma will likely profit more from CLT, while Paul may learn better through more traditional instructional approaches',
        'Paul should be forced to speak until his WTC rises',
        'Emma should be slowed down to match Paul'], correct: 1,
        explain: 'WTC = the intention to initiate communication given a choice; strong-WTC learners benefit more from CLT, which places a premium on learning through communicating.' },

      { t: 'quiz', kicker: 'Fine distinction', q: 'Grit and motivation are related but distinct. Which statement captures the difference as presented in the course?', opts: [
        'Grit is a momentary state; motivation is stable',
        'Grit is relatively stable (part of the trait conscientiousness) and combines sustained interest, sustained effort and long-term goals despite setbacks; motivation is an affective factor that varies with traits, task characteristics and situational factors like feedback or rewards',
        'Motivation only exists in children, grit only in adults',
        'Grit equals intrinsic motivation'], correct: 1,
        explain: 'Grit: stable, conscientiousness-linked perseverance toward long-term goals. Motivation: affective, arising from trait × situation interactions (Bonner & Sprinkle 2002 etc.).' },

      { t: 'quiz', kicker: 'Detail', q: 'Why is working memory considered "particularly important" for L2 acquisition although it is not language-specific?', opts: [
        'Because it stores grammar rules permanently',
        'Because it allows focusing attention on specific aspects of input and holding more information in temporary storage – an advantage in language learning',
        'Because it replaces the mental lexicon',
        'Because it only develops during language lessons'], correct: 1,
        explain: 'Baddeley (2007): a temporary storage system continuously processing incoming information; attention-focusing on input aspects + larger temporary storage = L2 advantage.' },

      { t: 'lern', title: 'Trait or State?', html: `
        <ul>
          <li><b>Language aptitude</b>: rather <b>stable</b> – trait view: innate ("gift for languages", Rosenthal 1996).</li>
          <li><b>Anxiety</b>: <b>both fluid and changing</b>.</li>
          <li><b>Motivation</b>: stable traits <b>interacting</b> with task characteristics and situational factors (feedback, rewards).</li>
          <li><b>Working memory / executive functions</b>: increase during school years, then relatively <b>stable</b> after cognitive maturation.</li>
          <li><b>WTC</b>: formerly studied as a stable, trait-like predisposition; attention has <b>shifted to its dynamic components</b>.</li>
          <li><b>Grit</b>: relatively <b>stable</b> – part of "conscientiousness".</li>
        </ul>` },

      { t: 'match', task: 'Trait or state? Match each ID factor to its researched stability profile.', pairs: [
        ['Language aptitude', 'Rather stable – innate trait view ("gift")'],
        ['Anxiety', 'Both fluid and changing'],
        ['Working memory', 'Grows in school years, then relatively stable'],
        ['WTC', 'Once trait-like, now studied dynamically'],
        ['Grit', 'Stable – part of conscientiousness']],
        explain: 'The stability question ("trait or state?") is a declared exam focus – learn the profile of each factor.' },

      { t: 'tf', q: 'Willingness to communicate has always been studied exclusively as a fluid, moment-to-moment state.', correct: false,
        explain: 'The reverse development: WTC USED to be studied as a relatively stable, trait-like predisposition; only recently has attention shifted to its dynamic components.' },

      { t: 'lern', title: 'Multiple Intelligences (Gardner, 1983)', html: `
        <p>Howard Gardner proposed <b>eight intelligences</b>. His do's and don'ts:</p>
        <p><b>Do:</b> give students <b>multiple ways to access information</b> · <b>individualize</b> lessons (no one-size-fits-all) · <b>incorporate the arts</b>.</p>
        <p><b>Don't:</b></p>
        <ul>
          <li><b>Label</b> students ("book smart", "visual learner") – labels deny deeper learning and discourage developing weaker skills.</li>
          <li><b>Confuse multiple intelligences with learning styles</b> – "This notion is incoherent… Drop the term styles" (Gardner). What matters is how the <b>brain processes</b> information, not the sense used to pick it up.</li>
          <li><b>Match lessons to a perceived learning style</b> – little evidence that matching materials to a preference enhances learning; it wrongly assumes a single best way to learn.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Case critique', q: 'A school tests all fifth-graders, labels them "visual", "auditory" or "kinesthetic learners", and instructs teachers to deliver each lesson in the matching channel. How many of Gardner’s don’ts does this policy violate – and which?', opts: [
        'One: incorporating the arts',
        'Two: labeling students, and matching lessons to perceived styles – and it also rests on the confusion of intelligences with learning styles, so effectively all three',
        'None – this is exactly what Gardner recommends',
        'One: it fails to individualize'], correct: 1,
        explain: 'The policy (a) labels students, (b) matches lessons to perceived styles despite lacking evidence, and (c) is built on the incoherent styles/intelligences confusion Gardner explicitly rejects.' },

      { t: 'quiz', kicker: 'Precision', q: 'Gardner argues the learning-styles idea is incoherent. What is his exact reasoning?', opts: [
        'Students lie about their preferences',
        'We pick up information through the senses, but reading and processing require different types of intelligence – what matters is how the brain PROCESSES information, not the sensory channel',
        'There are too many styles to test reliably',
        'Styles change every school year'], correct: 1,
        explain: '"We read and process spatial information with our eyes, but reading and processing require different types of intelligence… It doesn’t matter what sense we use to pick up information – what matters is how our brain processes that information."' },

      { t: 'quiz', kicker: 'Synthesis', q: 'Connect the chapters: which combination of ID insights best justifies CLT’s demand for a positive, inclusive classroom atmosphere?', opts: [
        'High aptitude guarantees success regardless of atmosphere',
        'Anxiety is negatively related to achievement, a high affective filter blocks input, and stress inhibits learning – so lowering negative affect supports acquisition for learners of all profiles',
        'Gritty students need pressure to perform',
        'Extraverts do not need a positive atmosphere'], correct: 1,
        explain: 'Three converging findings – anxiety research (IDs), the Affective Filter Hypothesis (Krashen), and CLT’s "stress inhibits learning" – all support the same classroom implication.' },

      { t: 'fill', task: 'Complete Duckworth’s definition.', text: 'Grit combines 1) sustained ___, 2) sustained ___, and 3) long-term ___.',
        answers: ['interest', 'effort', 'goals'], extra: ['anxiety', 'feedback', 'rewards'],
        explain: 'The three components of grit – pursued despite setbacks; gritty students perform better and complete degrees more often.' },
    ]
  });
})();
