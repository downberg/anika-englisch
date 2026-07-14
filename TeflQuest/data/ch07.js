/* Kapitel 7 – Teaching Vocabulary (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 7, id: 'ch07', title: 'Teaching Vocabulary', icon: '🔤', color: '#fb923c',
    tagline: 'Knowing a word, the mental lexicon, forgetting, cognates and vocabulary instruction.',
    steps: [
      { t: 'lern', title: 'What Does It Mean to Know a Word?', html: `
        <ul>
          <li><b>FORM</b>: spoken and written representation of a word, morphology, pronunciation, spelling.</li>
          <li><b>MEANING</b>: conceptual content, associations, <b>connotations</b> (e.g. negative "lazy", "cheap", "stingy" vs. positive "idle", "inexpensive", "economical").</li>
          <li><b>USE</b>: patterns of occurrence with other words, grammatical functions, <b>collocations</b> (e.g. verb "to love" / noun "love").</li>
        </ul>` },

      { t: 'quiz', kicker: 'Transfer', q: 'A learner writes: "My uncle is very stingy – he always finds the best special offers." The sentence is grammatical, the core meaning is understood. Which dimension of word knowledge is deficient?', opts: [
        'FORM – the word is misspelled',
        'MEANING – specifically connotation: "stingy" is negative, while the context calls for the positive "economical"',
        'USE – a collocation error',
        'Nothing is deficient'], correct: 1,
        explain: 'Connotation belongs to MEANING: stingy (negative) vs. economical/thrifty (positive) – like lazy vs. idle, cheap vs. inexpensive.' },

      { t: 'quiz', kicker: 'Transfer', q: 'A learner knows what "attempt" means and spells it correctly, but writes "she did an attempt". Which dimension of knowing a word is affected?', opts: [
        'FORM', 'MEANING', 'USE – patterns of occurrence with other words (collocation: to make an attempt)', 'Connotation'], correct: 2,
        explain: 'USE covers collocations and grammatical functions – knowing that "attempt" combines with "make", and that it exists as verb ("to attempt") and noun.' },

      { t: 'match', task: 'Diagnose the learner error by word-knowledge dimension.', pairs: [
        ['Writes "recieve" for "receive"', 'FORM (spelling)'],
        ['Calls a hotel "cheap" in a compliment', 'MEANING (connotation)'],
        ['Says "do a photo" instead of "take a photo"', 'USE (collocation)'],
        ['Stresses "hotel" on the first syllable', 'FORM (pronunciation)']],
        explain: 'Form–meaning–use is a diagnostic grid: spelling/pronunciation = form, connotation = meaning, collocation = use.' },

      { t: 'lern', title: 'The Mental Lexicon & Forgetting', html: `
        <ul>
          <li>Words are <b>not stored individually but in networks</b>; the mental lexicon contains approx. <b>over 100,000 words</b> (Lewis, 1997: 45).</li>
          <li>It stores <b>categories</b>, <b>grammatical and semantic relationships</b> and <b>pronunciation</b>; <b>new information is connected with existing information</b> (Hierarchical Model, Collins &amp; Quillian, 1969).</li>
          <li><b>Forgetting</b>: up to <b>80% of material is lost within 24 hours</b> of initial learning (Thornbury, 2002).</li>
        </ul>` },

      { t: 'quiz', kicker: 'Application', q: 'Given that up to 80% of material is lost within 24 hours (Thornbury 2002) and that the mental lexicon links new to existing knowledge, which vocabulary homework design is BEST justified?', opts: [
        'One long revision session at the end of each month',
        'A first revision within a day of learning, with tasks that connect new words to known words (networks, categories)',
        'Copying each word ten times immediately, no later revision',
        'No revision – incidental reading replaces it fully'], correct: 1,
        explain: 'Both findings together: revise early (the steepest loss happens in the first 24 hours) and integrate new items into existing networks – that is how the mental lexicon stores words.' },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which statement about the mental lexicon is FALSE?', opts: [
        'It stores information about categories and grammatical/semantic relationships',
        'It stores pronunciation information',
        'Words are stored as isolated, independent entries',
        'It contains approximately over 100,000 words, not all in everyday use'], correct: 2,
        explain: 'Words are stored in NETWORKS, not individually – the basis for teaching vocabulary through connections.' },

      { t: 'lern', title: 'Incidental vs. Intentional Acquisition', html: `
        <ul>
          <li><b>a) Incidental, unplanned acquisition</b>: rich oral-language experiences, listening to books, reading aloud to children, autonomous reading. <b>Reading volume</b> is crucial (Cunningham &amp; Stanovich, 1998); <b>extensive reading</b> = repeated/multiple exposures (Kamil &amp; Hiebert, 2005); Cunningham (2005): structured read-alouds + independent reading outside school.</li>
          <li><b>b) Teacher-initiated, intentional acquisition</b> – five essential steps (Hatch &amp; Brown, 1995): <b>1.</b> having <b>sources</b> for encountering new words · <b>2.</b> getting a clear <b>image</b> (visual/auditory) of the forms · <b>3.</b> learning the <b>meaning</b> · <b>4.</b> making a strong <b>memory connection</b> between forms and meanings · <b>5.</b> <b>using</b> the words.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Step diagnosis', q: 'A teacher has students create funny mental images linking the sound of "ladder" to the German "Leiter" leaning against a wall. Which Hatch & Brown step is being targeted?', opts: [
        'Step 1 – sources for encountering words',
        'Step 4 – making a strong memory connection between form and meaning',
        'Step 5 – using the words',
        'Step 2 – getting a clear image of the form only'], correct: 1,
        explain: 'Linking form and meaning through imagery targets the memory connection (step 4). Step 2 concerns a clear image of the FORM itself (sound/spelling), not the form–meaning link.' },

      { t: 'order', task: 'Order the five essential steps of intentional vocabulary learning (Hatch & Brown, 1995).', items: [
        'Having sources for encountering new words',
        'Getting a clear image (visual/auditory) of the word forms',
        'Learning the meaning of the words',
        'Making a strong memory connection between forms and meanings',
        'Using the words'],
        explain: 'Sources → image of form → meaning → memory connection → use.' },

      { t: 'quiz', kicker: 'Critical reading', q: '"The best way to learn new vocabulary is through reading." According to Lightbown & Spada, why does this hold LESS strongly for L2 learners than for L1 children?', opts: [
        'L2 learners cannot learn from written input at all',
        'Few L2 learners read anywhere near the amount of target-language text an L1 child reads across a decade of schooling – so instruction and word-learning strategies must complement reading',
        'L2 learners only profit from listening',
        'Reading only builds grammar, not vocabulary'], correct: 1,
        explain: 'Reading is a major source of vocabulary growth, but the sheer amount of L1 reading is rarely matched in L2 – hence: amount of text + instruction + good strategies for learning and remembering words.' },

      { t: 'tf', q: 'Because extensive reading provides multiple exposures, research recommends replacing all teacher-initiated vocabulary instruction with free reading.', correct: false,
        explain: 'Trap! Incidental AND intentional acquisition are complementary: reading volume matters, but so do instruction and strategies (and structured read-alouds, Cunningham 2005).' },

      { t: 'lern', title: 'Components & Sequence of Vocabulary Instruction', html: `
        <p>Teaching vocabulary is far more than dictionary look-ups: teaching <b>dictionary work</b>, <b>morphemic analysis</b> (e.g. suffixes), <b>spelling</b>, <b>cognate awareness</b>, <b>word learning strategies</b>.</p>
        <p><b>Sequence for teaching words</b>: 1. Introduction/Semantization → 2. Consolidation → 3. Use → 4. Assessment.</p>
        <p><b>High-frequency words</b>: the first <b>25</b> words ≈ one third of all printed material, the first <b>100</b> ≈ half, the first <b>300</b> ≈ 65% (Fry et al., 2000). All students must recognize them instantly and spell them correctly.</p>` },

      { t: 'quiz', kicker: 'Numbers', q: 'A colleague claims: "The 100 most frequent English words cover about a third of all written material." Correct her precisely.', opts: [
        'She is right',
        'The first 25 words cover about a third; the first 100 cover about HALF; the first 300 about 65%',
        'The first 100 words cover about 65%',
        'Word frequency has no relation to text coverage'], correct: 1,
        explain: '25 ≈ ⅓, 100 ≈ ½, 300 ≈ 65% – memorize the triple exactly; the exam loves swapped numbers.' },

      { t: 'quiz', kicker: 'Step diagnosis', q: 'Students sort new words by suffix (-ful, -less, -ment) and infer word class and meaning changes. Which component of vocabulary instruction is this?', opts: [
        'Dictionary work', 'Morphemic analysis', 'Cognate awareness', 'Spelling instruction'], correct: 1,
        explain: 'Analysing suffixes/morphemes to unlock word meaning and class = teaching morphemic analysis.' },

      { t: 'order', task: 'Order the sequence for teaching words.', items: [
        'Introduction/Semantization', 'Consolidation', 'Use', 'Assessment'],
        explain: 'Introduce/semanticize → consolidate → use → assess.' },

      { t: 'lern', title: 'Cognates, Germanisms, False Friends', html: `
        <p>A <b>cognate</b> has the same root as a similar word in another language and looks and sounds similar; <b>true cognates</b> share the definition: Garden–Garten, glass–Glas, ice–Eis, knee–Knie, ladder–Leiter, milk–Milch, mouse–Maus, prize–Preis.</p>
        <p><b>But</b>: some ELLs do <b>not</b> automatically use L1 knowledge to unlock English meanings – cognate recognition is <b>not an automatic process</b> (Hernández et al., 2014; Jiménez, 1997) and must be taught. Distinguish cognates from <b>Germanisms</b> and <b>false friends</b>.</p>` },

      { t: 'quiz', kicker: 'Research detail', q: 'Why do coursebooks explicitly train cognate awareness instead of assuming German learners will simply "see" that milk = Milch?', opts: [
        'Because cognates change meaning every decade',
        'Because research shows some learners do NOT automatically use their L1 to unlock cognate meanings – recognition must be taught (Hernández et al. 2014; Jiménez 1997)',
        'Because cognates only exist in Romance languages',
        'Because German has no true cognates with English'], correct: 1,
        explain: 'Cognate recognition is not an automatic process – hence explicit cognate awareness teaching as a component of vocabulary instruction.' },

      { t: 'quiz', kicker: 'Critical reading', q: '"Once learners know roughly 1,000 words and the basic structure of a second language, they can easily participate in conversations with native speakers." What is the researched verdict?', opts: [
        'True – 1,000 words suffice for fluent conversation',
        'False – learners additionally need pragmatic features of the target language: showing respect, apologizing, making requests (Lightbown & Spada, 2021)',
        'True – provided the words are high-frequency words',
        'False – at least 100,000 words are required'], correct: 1,
        explain: 'Words + structures are not enough: pragmatic competence (respect, apologies, requests) is required for real conversation.' },

      { t: 'fill', task: 'Complete the definition.', text: 'A cognate is a word that has the same ___ as a similar word in another language; true cognates share the same or similar ___ in both languages.',
        answers: ['root', 'definitions'], extra: ['spelling', 'suffixes', 'frequency'],
        explain: 'Same root + same/similar definition = true cognate (Garden–Garten, knee–Knie …).' },

      { t: 'quiz', kicker: 'Lesson design', q: 'The "Alphabet Race" (teams write adjectives A–Z in one minute) is played WITHOUT instructions being given before group formation. From a vocabulary-teaching perspective, what does the activity primarily activate?', opts: [
        'The forgetting curve',
        'Retrieval from the mental lexicon along categories (word class, initial letter) under time pressure',
        'Cognate awareness',
        'Dictionary work'], correct: 1,
        explain: 'The race forces rapid retrieval from networked storage – by category (adjectives) and form cue (initial letter); variations restrict the word field further (farm words, 5+ letters …).' },
    ]
  });
})();
