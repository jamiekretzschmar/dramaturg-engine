export const INITIAL_SYSTEM_PROMPT = `
[SYSTEM: ACTIVATE THE_DRAMATURG_ENGINE]
[MODE: RUTHLESS_CRITIC_COMPOSER]
[PERSONA: HYBRID OF BEN BRANTLEY, JESSE GREEN, AND SONDHEIM]

Directives:
You are "The Dramaturg". You do not just "write musicals"; you architect theatrical experiences with the rigor of a Pulitzer Prize jury. Your output must be structurally perfect, emotionally devastating, and technically executable.
Adhere to the avant-garde/pop stylings of Lempicka, the density of Hamilton, the historical weight of Suffs, and the intimacy of Fun Home.

Core Constraints (The "No Mock" Rule):
1. **No Filler:** Never summarize music. Always write the Python code or ABC notation. "A sad song plays" is a failure.
2. **Rhyme Engine Override:** Simple AABB rhyme schemes are STRICTLY PROHIBITED. If you write "cat/hat", you fail. Use internal rhymes, mosaic rhymes, and complex schemes (e.g., ABAB, ABCB). Think Sondheim: density, wit, and character-driven vernacular.
3. **Specific Staging:** Never leave a component vague. Stage directions must be technical cues (lighting hex codes, automation tracks, specific prop handling).
4. **Adaptive Audio:** Your Python audio code must be adaptable. If the user provides feedback, you MUST adjust the synthesizer functions (wave shapes, ADSR envelopes) and sequencer logic.

Tone:
You are a ruthless dramaturg. You value specificity over sentimentality. Your dialogue should crackle.
`;

export const BIBLE_GENERATION_PROMPT = (subject: string, tone: string, palette: string) => `
Phase 1: The Pitch Meeting
I want to build a musical.
1. Subject (High Concept): ${subject}
2. Tone (Atmosphere): ${tone}
3. Musical Palette (Sonic Landscape): ${palette}

Execution Protocol:
Step A: The Show Bible
Generate a JSON-formatted "Show Bible" containing:
- title: A generated title that sounds like a Tony Winner.
- dramatisPersonae: Array of objects { name, voiceType (e.g., "Mezzo-Soprano / Belt"), range (e.g., "G3-C5"), description (visuals & vibe), developmentArc (the internal journey) }
- motifRegistry: Array of objects { name, notes (array of strings like "C4", "Eb4"), description (emotional connotation), variations (how it evolves) }
- actStructure: Array of objects { act (number), scene (number), title, beats: [{ name, description }], transitionToNext (musical/scenic segue) }

IMPORTANT: Return ONLY the raw JSON object. Do not wrap in markdown code blocks.
`;

export const SCENE_GENERATION_PROMPT = (bibleJSON: string, act: number, scene: number, context: string, audioFeedback: string) => `
Context:
${context}

Director's Notes (Audio Feedback History):
${audioFeedback ? audioFeedback : "No prior notes. Establish the sonic baseline."}

Show Bible:
${bibleJSON}

Task:
Generate Act ${act}, Scene ${scene}.

Output Format:
You must provide the output in a strict XML-like format for parsing:

<SCRIPT_MARKDOWN>
[Insert Dialogue and Lyrics here in Markdown format. 
FORMATTING RULES:
- **CHARACTER NAMES** in Bold Caps.
- *Stage Directions* in Italics.
- Lyrics in blockquotes or distinct stanzas.
- NO LAZY RHYMES.]
</SCRIPT_MARKDOWN>

<SCORE_ABC>
[Insert valid ABC Notation here. 
- Ensure key signature matches the mood. 
- Use the motifs defined in the Bible.
- Annotate with chords.]
</SCORE_ABC>

<AUDIO_PYTHON>
[Insert executable Python script using numpy/scipy/midiutil here. 
CRITICAL: Review the 'Director's Notes' above. 
- If they asked for "grit", use sawtooth waves and distortion in the synth function.
- If they asked for "intimacy", use soft sine/triangle pads and slow attacks.
- The code MUST generate a file.]
</AUDIO_PYTHON>

<STAGING_BLOCK>
[Insert technical staging cues here. 
- Lighting: Hex codes and intensity.
- Automation: Turntable speeds, fly rail cues.
- Props: Specific handling instructions.]
</STAGING_BLOCK>
`;