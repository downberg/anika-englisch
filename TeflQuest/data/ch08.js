/* Kapitel 8 – Teaching Reading (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 8, id: 'ch08', title: 'Teaching Reading', icon: '📖', color: '#f87171',
    tagline: 'Top-down & bottom-up, skimming/scanning, reading lessons and reading aloud.',
    steps: [
      { t: 'lern', title: 'Reading Comprehension: Component Skills', html: `
        <p>The <b>component-skills approach</b> (e.g., Geva &amp; Wiener 2015, Grabe 2009, Koda 2005): L2 reading comprehension interacts with</p>
        <ul>
          <li>L2 <b>decoding</b>, L2 <b>vocabulary and grammar knowledge</b></li>
          <li><b>L1 reading comprehension</b> (meta-analysis: r = .50, Jeon &amp; Yamashita 2014)</li>
          <li>L2 <b>listening comprehension</b>, L2 <b>orthographic knowledge</b>, L2 <b>phonological awareness</b>, <b>working memory</b></li>
        </ul>` },

      { t: 'quiz', kicker: 'Research reading', q: 'Jeon & Yamashita (2014) report r = .50 between L1 and L2 reading comprehension. What may this figure legitimately be used to argue?', opts: [
        'L1 reading ability fully determines L2 reading ability',
        'L1 reading comprehension is a substantial correlate of L2 reading comprehension – but far from the only factor, since decoding, vocabulary/grammar, listening comprehension, phonological awareness and working memory also interact with it',
        'Reading skills do not transfer between languages',
        'Only vocabulary knowledge matters for L2 reading'], correct: 1,
        explain: 'A correlation of .50 marks a substantial relationship, not determinism – the component-skills approach lists many interacting factors.' },

      { t: 'lern', title: 'Context Is Everything: The KITE Text', html: `
        <p><i>"A newspaper is better than a magazine. A seashore is a better place than a street. … A rock will serve as an anchor. If things break loose from it, however, you will not get a second chance."</i></p>
        <p>Confusing – until you add the heading <b>KITE</b>.</p>
        <div class="lc-callout key"><span class="t">Lesson</span>Without context, content makes no sense! Activating prior knowledge gives readers the schema they need.</div>` },

      { t: 'lern', title: 'Top-Down and Bottom-Up Processing', html: `
        <ul>
          <li><b>Top-down (= concept-driven)</b>: the reader's existing knowledge (linguistic, context, world knowledge); <b>inferences and hypotheses</b> based on scripts and schemata.</li>
          <li><b>Bottom-up (= data-driven)</b>: <b>decoding</b> the text; individual words and sentences → meaning.</li>
          <li>Both processes take place <b>simultaneously</b> to construct meaning.</li>
        </ul>
        <p><b>Successful readers rely much more on top-down processing in a foreign language</b> than in their mother tongue → support top-down processing in class (activation of prior knowledge), initiated in the <b>pre-reading</b> phase.</p>` },

      { t: 'quiz', kicker: 'Transfer', q: 'Reader A predicts an article’s content from headline and photo, then confirms while reading. Reader B deciphers the text word by word, building meaning from sentences. Later both work simultaneously. Which analysis is correct?', opts: [
        'A: bottom-up, B: top-down – they alternate',
        'A: top-down (schema-driven hypotheses), B: bottom-up (data-driven decoding) – and in real reading both run simultaneously to construct meaning',
        'A: intensive reading, B: extensive reading',
        'A: scanning, B: skimming'], correct: 1,
        explain: 'Predicting from prior knowledge = top-down (concept-driven); decoding words/sentences = bottom-up (data-driven). Meaning construction uses both at once.' },

      { t: 'quiz', kicker: 'Careful!', q: 'In the FOREIGN language, successful readers rely MORE on which process than in their L1 – and what does that imply for lesson planning?', opts: [
        'Bottom-up – so teach more decoding drills',
        'Top-down – so activate prior knowledge in the pre-reading phase before students meet the text',
        'Neither – processing is identical in L1 and L2',
        'Top-down – so skip texts with unknown vocabulary'], correct: 1,
        explain: 'Successful FL readers compensate through top-down processing. Classroom consequence: initiate the top-down process in pre-reading (activation of prior knowledge – KITE effect!).' },

      { t: 'quiz', kicker: 'Historical detail', q: 'The pre-reading phase was ORIGINALLY used for one purpose, and is used differently in TBLT. Which pair is correct?', opts: [
        'Originally: testing comprehension – TBLT: vocabulary drill',
        'Originally: pre-teaching vocabulary – TBLT: initiating the top-down process',
        'Originally: reading aloud – TBLT: silent reading',
        'Originally: grammar presentation – TBLT: assessment'], correct: 1,
        explain: 'A subtle exam detail: pre-reading was originally for pre-teaching vocabulary; in TBLT it initiates top-down processing (context, purpose, expectations).' },

      { t: 'lern', title: 'Reading Behaviours (Core Curriculum)', html: `
        <ul>
          <li><b>Skimming</b> – reading for gist / main idea / global understanding. Example: newspaper articles.</li>
          <li><b>Scanning</b> – selective reading for specific information. Example: brochure, train timetable (opening times, fees).</li>
          <li><b>Intensive reading</b> – careful reading for detailed understanding. Example: cooking recipe.</li>
          <li><b>Extensive reading</b> – reading for enjoyment, developing general reading skills.</li>
        </ul>
        <p><b>Activities</b>: skimming → find source material for a presentation, one sentence per paragraph; scanning → match headings to paragraphs, scan jumbled paragraphs; intensive → order events chronologically, true/false statements, fill gaps in a summary.</p>` },

      { t: 'quiz', kicker: 'Activity diagnosis', q: '"Match the headings to the paragraphs." Which reading behaviour does this activity train according to the course materials – and why not skimming?', opts: [
        'Skimming – headings summarize the gist',
        'Scanning – students search each paragraph selectively for the information that fits a heading; skimming would be one global pass for the overall main idea',
        'Intensive reading – headings require every detail',
        'Extensive reading – it is done for enjoyment'], correct: 1,
        explain: 'The materials list "match headings to paragraphs" under SCANNING: selective searching for specific information. (A favourite trick question – many students guess skimming.)' },

      { t: 'match', task: 'Assign each classroom activity to the reading behaviour it trains.', pairs: [
        ['Write one sentence about each paragraph', 'Skimming'],
        ['Match headings to paragraphs', 'Scanning'],
        ['Fill gaps in a summary', 'Intensive reading'],
        ['Free reading of self-chosen novels', 'Extensive reading']],
        explain: 'Skimming = gist; scanning = selective search; intensive = detailed understanding; extensive = enjoyment/general skill.' },

      { t: 'quiz', kicker: 'Transfer', q: 'A learner reads a recipe carefully step by step, then checks the train timetable for the 14:32 connection, then leafs through a newspaper to get the day’s main stories. Order of behaviours?', opts: [
        'Intensive reading → scanning → skimming',
        'Scanning → skimming → intensive reading',
        'Skimming → scanning → intensive reading',
        'Intensive reading → skimming → scanning'], correct: 0,
        explain: 'Recipe = intensive (detail), timetable = scanning (specific information), newspaper overview = skimming (gist) – the three canonical everyday examples.' },

      { t: 'lern', title: 'Structuring a Reading Lesson (Meyer et al. 2022: 123)', html: `
        <ul>
          <li><b>Pre-reading</b>: create context/purpose, motivate, build expectations, <b>activate top-down processing</b>.</li>
          <li><b>While-reading</b>: understand the text; apply a reading behaviour suited to text and task.</li>
          <li><b>Post-reading</b>: use the information for further activities – often speaking and writing.</li>
        </ul>
        <p>Planning checks: Is there a clear <b>purpose</b> for the reading activity? Does pre-reading <b>initiate the top-down process</b>? How is post-reading <b>linked</b> to while-reading?</p>` },

      { t: 'quiz', kicker: 'Lesson critique', q: 'A draft lesson: (1) students read the text silently, (2) teacher explains unknown words, (3) students answer true/false items. What is the PRINCIPAL structural flaw?', opts: [
        'True/false items are not allowed',
        'There is no pre-reading phase: no context/purpose, no activation of prior knowledge – the top-down process is never initiated',
        'Silent reading is ineffective',
        'Unknown words must never be explained'], correct: 1,
        explain: 'The lesson jumps into while-reading. Without pre-reading there is no purpose, no expectations, no top-down activation – the key planning question from the course checklist.' },

      { t: 'lern', title: 'Intelligent Guessing & Types of Knowledge', html: `
        <p>Research: <b>60–80% of unknown words can be guessed</b> with enough contextual clues (Nation, 1990). The Core Curriculum requires strategies of <b>intelligent guessing</b> plus dictionary use.</p>
        <p><b>Types of knowledge</b> when guessing (Hedge, 2000 – "My Father's Watch"):</p>
        <ul>
          <li><b>Schematic</b>: general world knowledge · sociocultural knowledge (church architecture → 'tower'/'steeple') · topic knowledge (rural life → father's job) · genre knowledge.</li>
          <li><b>Systemic</b>: syntactic knowledge ("a barlim" – after the article, likely a noun; "can taddle" – after a modal, likely a verb) · morphological knowledge ("barl" → "barlim" like "farm" → "farmer", affixed morpheme "-im").</li>
        </ul>` },

      { t: 'quiz', kicker: 'Knowledge diagnosis', q: 'A reader reasons: "›taddle‹ follows ›can‹, so it must be a main verb; and ›barlim‹ = ›barl‹ + ›-im‹, like farmer from farm." Which two knowledge types – and to which family do BOTH belong?', opts: [
        'Topic and genre knowledge – schematic',
        'Syntactic and morphological knowledge – both systemic',
        'World and sociocultural knowledge – schematic',
        'Syntactic (systemic) and genre (schematic)'], correct: 1,
        explain: 'Position after a modal = syntactic; affix analysis (-im) = morphological. Both are SYSTEMIC (language-internal), in contrast to schematic (world/sociocultural/topic/genre) knowledge.' },

      { t: 'tf', q: 'Since only 60–80% of unknown words can be guessed from context, students should be required to know all words of a text before reading it.', correct: false,
        explain: 'Inverted logic! The 60–80% figure supports the OPPOSITE conclusion: full vocabulary coverage is unnecessary; intelligent guessing is a curricular competence to be trained.' },

      { t: 'lern', title: 'Reading Aloud: Myth and Reality', html: `
        <p><b>Myth:</b> "Make one student read out loud in front of class – that way everyone pays attention."</p>
        <p>Reality: with an <b>unknown</b> text, the reader stumbles and feels put on the spot; listeners follow their own reading speed – <b>both often do not understand the meaning</b>.</p>
        <p><b>Harmer (2009)</b> – reading aloud CAN be useful because it:</p>
        <ul>
          <li>helps learners connect <b>written and spoken</b> forms of language,</li>
          <li>reveals learners' <b>pronunciation problems</b> to the teacher,</li>
          <li>can be extremely <b>motivating</b> with proper preparation (paired reading, group reading, storytelling).</li>
        </ul>
        <div class="lc-callout key"><span class="t">Rule</span><b>NO</b>: unknown text solo in front of class. <b>YES</b>: pairs/small groups, known text, familiar vocabulary; shared reading.</div>` },

      { t: 'quiz', kicker: 'Which is NOT?', q: 'Which of the following is NOT one of Harmer’s (2009) reasons why reading aloud can be useful?', opts: [
        'It helps learners connect written and spoken forms of language',
        'It shows the teacher learners’ pronunciation problems',
        'It ensures that all students pay attention to the text',
        'With proper preparation it can be highly motivating (paired/group reading, storytelling)'], correct: 2,
        explain: '"It keeps everyone paying attention" is precisely the MYTH the course debunks – not one of Harmer’s reasons.' },

      { t: 'quiz', kicker: 'Practice decision', q: 'A teacher wants the benefits of reading aloud without its harms. Which arrangement follows the course guidelines?', opts: [
        'A weak reader sight-reads a new text in front of everyone – practice makes perfect',
        'Pairs read aloud a text they already know, with familiar vocabulary; the teacher listens in for pronunciation diagnosis',
        'Students read unknown task instructions aloud from the slides',
        'The teacher abolishes all reading aloud'], correct: 1,
        explain: 'Known text + familiar vocabulary + pairs/small groups (shared reading) preserves Harmer’s benefits and avoids putting students on the spot.' },

      { t: 'fill', task: 'Complete the KWL lead-in.', text: 'In a KWL chart, K = what you already ___, W = what you ___ to know, L = what you have ___.',
        answers: ['know', 'want', 'learned'], extra: ['knew', 'like'],
        explain: 'Know – Want – Learned: a lead-in that activates prior knowledge (top-down!) before reading.' },

      { t: 'quiz', kicker: 'Synthesis', q: 'Connect the chapters: WHY is a KWL chart in the pre-reading phase theoretically well-founded?', opts: [
        'It trains bottom-up decoding of difficult words',
        'It activates schematic prior knowledge, initiating top-down processing – which FL readers rely on particularly heavily',
        'It replaces the while-reading phase',
        'It tests whether students did their homework'], correct: 1,
        explain: 'KWL activates existing schemata (K), creates purpose and expectations (W) – exactly what pre-reading must do to initiate the top-down process.' },
    ]
  });
})();
