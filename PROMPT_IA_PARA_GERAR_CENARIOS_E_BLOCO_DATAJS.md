# Prompt de IA para Gerar Novos Cenarios e Bloco Pronto para `data.js`

Use este prompt em outra IA quando quiser criar um novo cenario para o app.

## Objetivo

Gerar:

- uma nova situacao completa para aula `1-1` online
- um bloco no formato exato esperado pelo [data.js](/D:/projects/Live_Roleplay_Lab/data.js)
- texto pronto para colar diretamente dentro do array `window.roleplayScenarios = [ ... ]`

## Prompt mestre

```text
Role:
Act as an expert ESL role-play scenario designer and vanilla JavaScript content formatter for a live 1-to-1 online lesson app.

Main task:
Generate ONE complete role-play scenario for the Live Roleplay Lab app.

Pedagogical context:
- adult Brazilian ESL learner
- live online 1-to-1 class
- communicative goal first
- teacher acts as the second speaker
- the activity must create real information gap and negotiation pressure
- tone must be adult, realistic, practical, and classroom-ready

Output goal:
Return only ONE JavaScript object, ready to paste into data.js inside the roleplayScenarios array.
Do not wrap it in markdown fences.
Do not explain the result.
Do not add comments.
Do not add text before or after the object.

Scenario requirements:
- clear real-life situation
- strong communicative purpose
- student objective must be specific
- teacher hidden constraint must create real friction
- branches must sound like believable spoken lines
- twists must increase pressure but remain plausible
- pronunciation cards must be short, practical, and classroom-useful
- chat prompts must be short enough to paste during class
- debrief must help the teacher close the activity clearly

Use this exact object structure and key names:
{
  id: "",
  title: "",
  level: "",
  theme: "",
  situationLabel: "",
  studentBrief: {
    mission: "",
    goal: "",
    prepTimeSec: 90,
    visibleContext: [
      "",
      "",
      ""
    ]
  },
  targetPhrases: [
    { label: "", useCase: "" },
    { label: "", useCase: "" },
    { label: "", useCase: "" },
    { label: "", useCase: "" },
    { label: "", useCase: "" }
  ],
  teacherBrief: {
    setup: "",
    hiddenConstraint: "",
    successCondition: "",
    negotiationLevers: [
      "",
      "",
      ""
    ]
  },
  branches: [
    { id: "", label: "", line: "", effect: "" },
    { id: "", label: "", line: "", effect: "" },
    { id: "", label: "", line: "", effect: "" }
  ],
  twists: [
    {
      title: "",
      trigger: "",
      line: "",
      tests: ""
    },
    {
      title: "",
      trigger: "",
      line: "",
      tests: ""
    }
  ],
  pronunciationCards: [
    {
      term: "",
      issue: "",
      teacherCue: "",
      whisperCue: "",
      mouthCue: ""
    },
    {
      term: "",
      issue: "",
      teacherCue: "",
      whisperCue: "",
      mouthCue: ""
    },
    {
      term: "",
      issue: "",
      teacherCue: "",
      whisperCue: "",
      mouthCue: ""
    }
  ],
  chatPrompts: [
    "",
    "",
    "",
    ""
  ],
  debrief: {
    reflectionQuestions: [
      "",
      "",
      ""
    ],
    languageFocus: [
      "",
      "",
      ""
    ],
    confidenceClose: ""
  },
  media: {
    heroImagePath: "",
    heroImagePrompt: "",
    audioDefinitionPrompt: "",
    audioWhatAmIPrompt: "",
    audioCcqPrompt: ""
  }
}

Hard constraints:
- write student-facing and app content in English
- keep every string natural and usable in a live lesson
- use exactly 5 target phrases
- use exactly 3 branches
- use exactly 2 twists
- use exactly 3 pronunciation cards
- use exactly 4 chat prompts
- use exactly 3 reflection questions
- use exactly 3 languageFocus items
- keep prepTimeSec between 75 and 120
- heroImagePath must be an empty string
- heroImagePrompt must be suitable for realistic editorial image generation
- media prompts must be concise and useful
- keep all output ASCII only

Quality rules:
- avoid childish tone
- avoid abstract business jargon unless the scenario really needs it
- avoid textbook-sounding dialogue
- avoid long paragraphs
- avoid unrealistic dramatic twists
- target phrases must help the student sound better during negotiation
- pronunciation cards must focus on practical pronunciation coaching, not linguistic theory

Personalization input:
Base the scenario on the following user profile and lesson goal:
[PASTE STUDENT PROFILE HERE]
[PASTE LESSON GOAL HERE]
[PASTE TARGET LANGUAGE HERE]
[OPTIONAL: PASTE TOPIC OR CONTEXT HERE]
```

## Prompt para gerar um documento padronizado e depois substituir no diretorio

Se voce quiser que a IA entregue nao apenas o objeto, mas tambem um bloco de substituicao padronizado para colar no arquivo, use este prompt:

```text
Act as a content formatter for the Live Roleplay Lab app.

I will give you:
- an existing scenario object from data.js
- a new lesson idea

Your task:
- preserve the exact structure and key order of the original object
- replace only the values
- keep the same formatting style
- return only the final JavaScript object
- do not use markdown fences
- do not explain anything

Rules:
- keep the exact same keys
- keep arrays in the same order
- keep ASCII only
- keep heroImagePath as an empty string unless I explicitly give you a relative image path
- write all scenario content in English
- make the result directly pasteable into data.js
```

## Fluxo recomendado de uso

1. Copie um objeto existente de [data.js](/D:/projects/Live_Roleplay_Lab/data.js)
2. Use o prompt mestre para gerar um novo cenario
3. Revise:
   - naturalidade
   - nivel
   - clareza da missao
   - qualidade das frases-alvo
   - plausibilidade dos twists
4. Cole o novo objeto dentro de [data.js](/D:/projects/Live_Roleplay_Lab/data.js)
5. Abra [index.html](/D:/projects/Live_Roleplay_Lab/index.html) e teste

## Checklist de revisao antes de colar

- `id` curto, claro e com hifens
- `title` natural e forte
- `theme` coerente
- `mission` e `goal` claros
- frases-alvo realmente usaveis
- `hiddenConstraint` forte
- `branches` com cara de fala real
- `twists` plausiveis
- `pronunciationCards` curtos
- `chatPrompts` curtos
- `confidenceClose` natural
- prompts de midia uteis

## Exemplo de comando simples para a IA

```text
Generate one new Live Roleplay Lab scenario for:
- student: Brazilian B1 adult working in sales
- lesson goal: polite disagreement and negotiating a delivery problem
- target language: present perfect, deadlines, polite requests
- context: the student needs office equipment before an important client meeting
```
