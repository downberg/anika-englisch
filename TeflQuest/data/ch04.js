/* Kapitel 4 – Communicative Language Teaching (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 4, id: 'ch04', title: 'Communicative Language Teaching', icon: '💬', color: '#34d399',
    tagline: 'CLT principles, the four competences of Canale & Swain and classroom implications.',
    steps: [
      { t: 'lern', title: 'What is CLT?', html: `
        <p><b>Communicative language teaching</b> = <i>"a set of principles about the goals of language teaching, how learners learn a language, the kinds of classroom activities that best facilitate learning, and the roles of teachers and learners in the classroom"</i> (Richards 2006: 2).</p>
        <div class="lc-callout warn"><span class="t">Common misconception</span>CLT does <b>NOT</b> only focus on the speaking competence! CLT promotes <b>all four language skills</b> – but the main objective is <b>communication with others</b> (in speaking, writing, listening and reading).</div>
        <p>CLT looks at the <b>communicative purposes</b> for which language is used (in comparison to, e.g., the grammar-translation method).</p>` },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which statement about CLT would cost you points in the exam because it is FALSE?', opts: [
        'CLT is a set of principles, not a fixed sequence of techniques',
        'CLT promotes all four skills, with communication as the main objective',
        'CLT focuses on the communicative purposes for which language is used',
        'CLT is primarily a method for training the speaking competence'], correct: 3,
        explain: 'The classic misconception (explicitly corrected in the quiz feedback of the course!): CLT does NOT only focus on speaking – it promotes all four skills; the main objective is communication with others.' },

      { t: 'lern', title: 'The Four CLT Competences (Canale & Swain, 1980)', html: `
        <p>CLT involves four distinct skills:</p>
        <ul>
          <li><b>Grammatical competence</b>: the ability to effectively use the <b>syntax, morphology, vocabulary and phonology</b> of a language – traditionally the main focus of language teaching.</li>
          <li><b>Sociolinguistic competence</b>: knowledge of <b>speech registers</b>, culturally appropriate language, norms of <b>politeness</b>; the effect of context on language variation (region, social class, ethnicity).</li>
          <li><b>Strategic competence</b>: the ability to recognize and <b>repair communication breakdowns</b> – self-correction, clarifying, paraphrasing, repetition, changes in tone or volume.</li>
          <li><b>Discourse competence</b>: the ability to understand and produce texts that are <b>coherent and cohesive</b> – how sentences relate to each other and how information is organized within a text.</li>
        </ul>` },

      { t: 'quiz', kicker: 'Transfer', q: 'A learner forgets the word "whisk" and says "the thing you mix eggs with", then repeats it more slowly when her partner frowns. Her grammar is flawless. Which competence is she deploying – and which one is NOT being tested here?', opts: [
        'Discourse competence; grammatical competence is not tested',
        'Strategic competence (paraphrasing, repetition to repair a breakdown); sociolinguistic competence is not at issue here',
        'Sociolinguistic competence; strategic competence is not at issue',
        'Grammatical competence; discourse competence is not at issue'], correct: 1,
        explain: 'Paraphrasing and repetition to repair a communication breakdown = strategic competence. Nothing in the scenario concerns registers or politeness norms (sociolinguistic).' },

      { t: 'quiz', kicker: 'Transfer', q: 'A student writes an email to her professor starting with "Hey, gimme the grades!". Every sentence is grammatically correct and the text is well structured. Which competence is lacking?', opts: [
        'Grammatical competence', 'Discourse competence', 'Sociolinguistic competence', 'Strategic competence'], correct: 2,
        explain: 'Register, politeness norms and culturally appropriate language for the context = sociolinguistic competence. Grammar and text structure (discourse) are fine.' },

      { t: 'quiz', kicker: 'Transfer', q: 'An essay contains only correct sentences, but they do not connect: referents are unclear, ideas jump, the text does not work as a whole. Which competence needs training?', opts: [
        'Discourse competence – coherence and cohesion, how sentences relate and information is organized',
        'Grammatical competence – syntax and morphology',
        'Strategic competence – repair strategies',
        'Sociolinguistic competence – registers'], correct: 0,
        explain: 'Discourse competence concerns texts that "make sense as a whole": relations between sentences, organization and structuring of information – independent of sentence-level accuracy.' },

      { t: 'match', task: 'Competence diagnosis: match each learner problem to the competence that needs work.', pairs: [
        ['Wrong verb endings and mispronunciations', 'Grammatical competence'],
        ['Uses slang in a formal letter', 'Sociolinguistic competence'],
        ['Falls silent when a word is missing', 'Strategic competence'],
        ['Sentences correct, text incoherent', 'Discourse competence']],
        explain: 'Diagnosing learner problems by competence (Canale & Swain, 1980) is a typical exam transfer task.' },

      { t: 'tf', q: 'For Canale & Swain, grammatical competence includes not only syntax and morphology but also vocabulary and phonology.', correct: true,
        explain: 'Grammatical competence = the ability to effectively use syntax, morphology, VOCABULARY and PHONOLOGY – broader than everyday "grammar".' },

      { t: 'lern', title: 'CLT: Theory of Learning → Classroom Implications', html: `
        <p><b>Theory of learning:</b></p>
        <ul>
          <li><b>Interaction</b> between the learner and users of the language is key.</li>
          <li>Learning occurs in the <b>co-construction of meaning</b> and in the <b>negotiation of meaning</b>.</li>
          <li>Learning occurs through attending to the <b>feedback</b> learners receive when they use the language.</li>
          <li>Paying attention to the <b>input</b> and incorporating new forms facilitates learning.</li>
          <li><b>Stress inhibits learning.</b></li>
        </ul>
        <p><b>Classroom implications:</b> make <b>real communication</b> the focus · use <b>authentic materials</b> · let learners <b>induce and discover grammar rules</b> · develop both <b>accuracy and fluency</b> · <b>be tolerant of errors</b> (they indicate the learner is building up communicative competence) · provide opportunities to <b>experiment</b> · create a <b>positive and inclusive</b> atmosphere.</p>` },

      { t: 'quiz', kicker: 'Method contrast', q: 'Audiolingualism demands immediate eradication of errors; CLT asks teachers to tolerate them. What is the CLT-internal JUSTIFICATION for this tolerance?', opts: [
        'Error correction is too time-consuming in large classes',
        'Errors indicate that the learner is building up his or her communicative competence',
        'Errors disappear automatically through drills',
        'Grammar is unimportant in CLT'], correct: 1,
        explain: 'In CLT, errors are evidence of a developing communicative competence – learners need opportunities to experiment and try out what they know. (Not: "grammar is unimportant" – accuracy AND fluency are developed.)' },

      { t: 'quiz', kicker: 'Lesson analysis', q: 'Which lesson segment is MOST consistent with CLT principles?', opts: [
        'Students translate a literary passage and memorize the vocabulary list',
        'Students read an authentic city guide, plan a real weekend trip together, negotiate disagreements, and afterwards examine a structure they needed',
        'Students repeat sentence patterns chorally until error-free',
        'The teacher explains the rule of the day, then students do gap-fill exercises'], correct: 1,
        explain: 'Authentic materials + real communication + negotiation of meaning + inducing grammar from use = CLT. The other options are GTM, Audiolingualism and deductive teaching.' },

      { t: 'match', task: 'Hard match: link each learning-theoretical claim to its classroom implication.', pairs: [
        ['Interaction with language users is key', 'Make real communication the focus'],
        ['Attending to input facilitates learning', 'Use authentic materials as much as possible'],
        ['Learners co-construct meaning', 'Let learners induce and discover grammar rules'],
        ['Feedback during language use drives learning', 'Let learners experiment and try out what they know'],
        ['Stress inhibits learning', 'Create a positive and inclusive atmosphere']],
        explain: 'Each theory-of-learning statement maps onto a concrete implication – a favourite exam format.' },

      { t: 'tf', q: 'Because fluency is the goal of CLT, accuracy work has no legitimate place in a CLT classroom.', correct: false,
        explain: 'Trap! CLT explicitly demands opportunities to develop BOTH accuracy AND fluency.' },

      { t: 'quiz', kicker: 'Definition', q: 'Richards (2006: 2) defines CLT via four components. Which set is complete and correct?', opts: [
        'Goals of teaching · how learners learn · activities that facilitate learning · roles of teachers and learners',
        'Grammar · vocabulary · pronunciation · culture',
        'Input · output · interaction · feedback',
        'Listening · speaking · reading · writing'], correct: 0,
        explain: 'CLT = a set of principles about (1) goals, (2) how learners learn, (3) the kinds of classroom activities, (4) the roles of teachers and learners.' },

      { t: 'fill', task: 'Complete the CLT learning theory.', text: 'Language learning occurs in the co-construction of ___ and in its ___ as learner and interlocutor arrive at an understanding; ___ inhibits learning.',
        answers: ['meaning', 'negotiation', 'stress'], extra: ['grammar', 'translation', 'input'],
        explain: 'Co-construction and negotiation of meaning are the engines of learning in CLT; stress blocks it – hence the positive, inclusive atmosphere.' },

      { t: 'quiz', kicker: 'Synthesis', q: 'How does CLT’s treatment of grammar differ from BOTH the GTM and Audiolingualism at once?', opts: [
        'CLT abolishes grammar; the others teach it deductively',
        'CLT lets learners induce/discover rules within communication, whereas GTM explains rules deductively and Audiolingualism drills patterns without explanation',
        'CLT teaches grammar first, communication later',
        'There is no difference in the role of grammar'], correct: 1,
        explain: 'GTM: deductive, elaborate rule explanations. Audiolingualism: patterns drilled, no explanation. CLT: learners induce and discover rules while accuracy and fluency are developed together.' },
    ]
  });
})();
