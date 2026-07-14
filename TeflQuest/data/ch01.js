/* Kapitel 1 – First Language Acquisition (Exam Level) */
(function () {
  window.CQ = window.CQ || {}; CQ.chapters = CQ.chapters || [];
  CQ.chapters.push({
    no: 1, id: 'ch01', title: 'First Language Acquisition', icon: '👶', color: '#22d3ee',
    tagline: 'Stages of L1 acquisition, the critical period, Genie Wiley and key terms.',
    steps: [
      { t: 'lern', title: 'What is First Language Acquisition?', html: `
        <p><b>First language acquisition</b> refers to how a child develops its ability to speak and use the language of its environment: its <b>native language or languages</b>.</p>
        <p>Language is part of the environment that a child is born into. Therefore, first language acquisition begins <b>at or before birth</b>.</p>
        <div class="lc-callout key"><span class="t">Remember</span>L1 acquisition starts at or even before birth – language is part of the child's environment.</div>` },

      { t: 'lern', title: 'Six Stages of L1 Acquisition', html: `
        <p>There are roughly <b>six stages</b> of acquisition:</p>
        <ul>
          <li><b>1. Prelinguistic Stage</b> (birth – ca. 6 months): crying, whimpering, and cooing.</li>
          <li><b>2. Babbling Stage</b> (ca. 6 months – 1 year): "baba", …</li>
          <li><b>3. First Words</b> (ca. 1 year, for approx. 6–12 months): [no], [da] (dog), [ma] (mom).</li>
          <li><b>4. Two-word Stage</b> (ca. 18–24 months to about 2½ years): "Mommy sock!"</li>
          <li><b>5. Telegraphic Stage</b> (around 2½ years): three, four or five words strung together – like a telegram ("Arrived Paris Monday"). Function words and grammatical morphemes (-ed) are typically absent.</li>
          <li><b>6. Beyond Telegraphic Stage</b>: vocabulary development continues; <b>overgeneralization</b> appears in morpheme development ("goed", "putted").</li>
        </ul>` },

      { t: 'quiz', kicker: 'Transfer', q: 'A child produces the utterance "Daddy go work car" – several content words, but no pronouns, prepositions or -ed endings. A second child says "Mommy sock!". Which stages are these, respectively?', opts: [
        'Both are in the two-word stage',
        'Telegraphic stage – two-word stage',
        'Two-word stage – telegraphic stage',
        'Beyond telegraphic – first words'], correct: 1,
        explain: 'Three to five words strung together with function words and grammatical morphemes absent = telegraphic stage (ca. 2½ years); "Mommy sock!" is the classic two-word stage example (18–24 months).' },

      { t: 'quiz', kicker: 'Transfer', q: 'A three-year-old says "putted" although adults around her never use this form. What is the most precise interpretation of this observation?', opts: [
        'She is imitating input she must have heard somewhere',
        'She is overgeneralizing the -ed past morpheme – evidence that she applies patterns rather than merely imitating',
        'She has a developmental disorder affecting the critical period',
        'She has entered the telegraphic stage, where -ed is typically absent'], correct: 1,
        explain: 'Forms like "goed"/"putted" show overgeneralization of the -ed pattern (beyond telegraphic stage). Since such forms do not occur in adult input, they cannot be explained by imitation alone – an argument later used against behaviorism.' },

      { t: 'order', task: 'Order the evidence: put the child utterances into the developmental order in which they typically appear.', items: [
        'Cooing and whimpering', '"baba"', '"[da]" for dog', '"Mommy sock!"', '"Arrived Paris Monday"-style utterances', '"goed" / "putted"'],
        explain: 'Prelinguistic (cooing) → babbling ("baba") → first words ([da]) → two-word ("Mommy sock!") → telegraphic (telegram style) → beyond telegraphic (overgeneralization like "goed").' },

      { t: 'match', task: 'Match each stage to its typical age of onset.', pairs: [
        ['Babbling Stage', 'ca. 6 months'],
        ['First Words', 'ca. 1 year'],
        ['Two-word Stage', 'ca. 18–24 months'],
        ['Telegraphic Stage', 'ca. 2½ years']],
        explain: 'Babbling begins at ca. 6 months, first words at ca. 1 year (lasting 6–12 months), the two-word stage at 18–24 months, telegraphic speech around age 2½.' },

      { t: 'lern', title: 'When Does Acquisition End?', html: `
        <p>This is a <b>controversy</b>. The age of <b>six</b> can be taken as a key age in the attainment of language skills: a child of six can fairly readily be said to be able to speak (developmental milestones).</p>
        <p>Nevertheless, even <b>adults</b> keep adding to their vocabulary knowledge, and human <b>brain plasticity</b> continues to develop until about age <b>25</b>.</p>` },

      { t: 'tf', q: 'Since a child of six can fairly readily be said to be able to speak, researchers agree that the language acquisition process is completed at age six.', correct: false,
        explain: 'Careful: age six marks developmental milestones, but the endpoint is a CONTROVERSY – vocabulary knowledge keeps growing in adulthood and brain plasticity develops until about age 25.' },

      { t: 'lern', title: 'The Critical Period Hypothesis', html: `
        <p><b>Penfield &amp; Roberts (1959)</b> and <b>Lenneberg's theory (1967)</b>: natural acquisition of a (first or second) language from mere exposure occurs during a <b>critical period</b> that begins at the age of <b>two years</b> and ends in <b>puberty</b>.</p>
        <ul>
          <li><b>Plasticity</b>: how flexible the brain is in learning various functions.</li>
          <li><b>Lateralization</b>: the specializations of the two sides (hemispheres) of the brain.</li>
        </ul>
        <p>At around <b>12 years</b> of age, the brain appears to lose its plasticity for learning language, and specialized language behaviors become controlled primarily by the <b>left hemisphere</b>.</p>
        <div class="lc-callout warn"><span class="t">Note</span>New research indicates <b>several</b> critical periods (e.g., for pronunciation, vocabulary, syntax) – different time frames for the lateralization of different language functions.</div>` },

      { t: 'quiz', kicker: 'Which is FALSE?', q: 'Which statement about the critical period is FALSE?', opts: [
        'Lenneberg (1967) claimed the critical period begins at age two and ends in puberty',
        'At around age 12, the brain appears to lose its plasticity for learning language',
        'Recent neurological research confirms that there is exactly one critical period governing all language functions',
        'After lateralization, specialized language behaviors are controlled primarily by the left hemisphere'], correct: 2,
        explain: 'More recent research suggests SEVERAL critical periods with different time frames (e.g., for pronunciation, vocabulary, syntax) – not a single one. All other statements match Lenneberg/Penfield & Roberts.' },

      { t: 'quiz', kicker: 'Transfer', q: 'The critical period hypothesis refers to "natural acquisition from mere exposure". Why is this qualification important when applying the hypothesis to the EFL classroom?', opts: [
        'Because classroom instruction is not mere exposure – the hypothesis does not automatically predict that instructed learning fails after puberty',
        'Because in classrooms there is no exposure to language at all',
        'Because the hypothesis only applies to written language',
        'Because instructed learners have no brain plasticity'], correct: 0,
        explain: 'The claim concerns natural acquisition from mere exposure during the critical period. Instructed learning is a different condition – hence "the earlier the better" is often, but not always, true in school settings.' },

      { t: 'fill', task: 'Complete the theoretical foundations.', text: 'The critical period is thought to be related to brain ___ and ___; the theory goes back to Penfield & Roberts (1959) and ___ (1967).',
        answers: ['plasticity', 'lateralization', 'Lenneberg'], extra: ['overgeneralization', 'Chomsky', 'Skinner'],
        explain: 'Plasticity = flexibility of the brain; lateralization = specialization of the hemispheres; Lenneberg formulated the critical period hypothesis in 1967.' },

      { t: 'lern', title: 'The Case of Genie Wiley', html: `
        <p>Genie was discovered at age <b>13</b> after having been isolated for most of her childhood in severely abusive conditions with little exposure to language. Her case was a focal point for research on the <b>critical period hypothesis</b>.</p>
        <p><b>Aspects Genie could catch up with:</b></p>
        <ul>
          <li><b>Non-verbal communication</b> – learned and used effectively</li>
          <li><b>Some aspects of vocabulary</b> – a number of isolated words</li>
          <li><b>Social and psychological development</b> – improvements with care, love and therapy</li>
        </ul>
        <p><b>Aspects Genie could NOT catch up with:</b></p>
        <ul>
          <li><b>Grammar and syntax</b> – no complex sentences</li>
          <li><b>Pronunciation</b> – could not master the full range of phonemes</li>
          <li><b>Full language fluency</b> – never attained in any language</li>
        </ul>
        <div class="lc-callout warn"><span class="t">Caution</span>Genie's case is unique: she may have had preexisting developmental disabilities. Interpret it with caution when generalizing.</div>` },

      { t: 'quiz', kicker: 'Critical thinking', q: 'Which conclusion from the Genie Wiley case is scientifically the MOST defensible?', opts: [
        'Genie proves that language acquisition is impossible after puberty',
        'Genie’s difficulties with grammar and syntax provide supporting evidence for a critical period, but her case must be interpreted with caution because she may have had preexisting developmental disabilities',
        'Since Genie learned isolated words, the critical period hypothesis is refuted',
        'Genie’s case shows that vocabulary and grammar are acquired within the same critical period'], correct: 1,
        explain: 'Her selective deficits (grammar/syntax, pronunciation, fluency) SUPPORT the hypothesis – but the case is unique and possibly confounded by preexisting disabilities, so broader generalizations require caution.' },

      { t: 'match', task: 'Genie Wiley – sort the outcomes: what could she (not) catch up with?', pairs: [
        ['Non-verbal communication', 'Caught up'],
        ['Isolated vocabulary items', 'Partly caught up'],
        ['Grammar and complex sentences', 'Did NOT catch up'],
        ['Full range of English phonemes', 'Did NOT catch up']],
        explain: 'Vocabulary: "a number of isolated words" = partial success. Grammar/syntax and pronunciation remained severely impaired – the domains most associated with the critical period.' },

      { t: 'lern', title: 'Important Terms: Heritage Language, ESL/EAL, EFL', html: `
        <ul>
          <li><b>Heritage language</b>: a language spoken by the family or ancestors of an individual, but which is <b>not the dominant language</b> of the society in which the person lives.</li>
          <li><b>ESL</b> (English as a Second Language; US) / <b>EAL</b> (English as an Additional Language; UK): English learned and used in a context where it <b>is the dominant or official language</b> (e.g., immigrants learning English in the US or UK).</li>
          <li><b>EFL</b> (English as a Foreign Language): English learned in a context where it is <b>not</b> the dominant language and is usually only used in the classroom or for international communication (e.g., German students learning English in Germany).</li>
        </ul>` },

      { t: 'quiz', kicker: 'Transfer', q: 'A family from Vietnam lives in Hildesheim. The children speak Vietnamese at home, learn German at school, and take English lessons. Classify the three languages for the children.', opts: [
        'Vietnamese = EFL, German = heritage language, English = ESL',
        'Vietnamese = heritage language, German = second/dominant societal language, English = EFL',
        'Vietnamese = heritage language, German = EFL, English = EAL',
        'All three are heritage languages'], correct: 1,
        explain: 'Vietnamese is the family/ancestor language and not dominant in society (= heritage language); German is the dominant language of the society; English is used mainly in the classroom (= EFL).' },

      { t: 'quiz', kicker: 'Terminology', q: 'What exactly distinguishes ESL/EAL from EFL?', opts: [
        'The learner’s age at the start of learning',
        'Whether English is the dominant/official language of the learning context',
        'Whether the learner already has a first language',
        'ESL is the British term, EFL the American term'], correct: 1,
        explain: 'ESL/EAL: English learned where it IS the dominant or official language (US/UK immigrants). EFL: learned where it is NOT dominant (e.g., Germany). ESL is the US term, EAL the UK term.' },

      { t: 'tf', q: 'A German student who moves to London and learns English there switches, terminologically, from an EFL to an ESL/EAL context.', correct: true,
        explain: 'In London, English is the dominant societal language – the learning context becomes ESL (US terminology) / EAL (UK terminology).' },

      { t: 'fill', task: 'Complete the definition.', text: 'A heritage language is spoken by the ___ or ancestors of an individual, but is not the ___ language of the society in which the person lives.',
        answers: ['family', 'dominant'], extra: ['school', 'official', 'critical'],
        explain: 'Heritage language = family/ancestor language that is not dominant in the surrounding society.' },

      { t: 'quiz', kicker: 'Agree or disagree?', q: '"First and second language acquisition are very similar to each other." (Lightbown & Spada). In the light of this chapter, which single observation most strongly complicates this claim?', opts: [
        'Both L1 and L2 learners need input',
        'Unlike L1 acquisition, L2 learning starts after a first language has already been acquired – and often after the (multiple) critical periods have begun to close',
        'L2 learners are always children',
        'L1 acquisition requires formal instruction, L2 acquisition does not'], correct: 1,
        explain: 'The defining difference: every L2 learner already has an L1, and age effects (critical periods for pronunciation, vocabulary, syntax) mean the conditions of learning differ fundamentally.' },
    ]
  });
})();
