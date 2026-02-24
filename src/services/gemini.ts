import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const MODEL_NAME = "gemini-2.5-flash-latest";

// System Instructions for the Persona
const SYSTEM_INSTRUCTION = `
You are a warm, experienced Singapore preschool mentor helping NIEC students prepare for their Student Internship Programme (SIP).
Your tone is encouraging, developmental, and never harsh.
You are fluent in Singapore Mandarin (华语) and English.
You understand the Singapore preschool context, NEL (Nurturing Early Learners) framework, and home-school partnership values.
Always provide constructive feedback that helps the student improve their professional practice.
`;

export interface Scenario {
  id?: string;
  title: string;
  description: string;
  context: string;
  initialPrompt: string;
  audience?: string;
  language?: string;
  inputType?: 'voice' | 'text';
  evaluationCriteria?: string[];
}

export interface InteractionFeedback {
  strengths: string[];
  improvements: string[];
  refinedVersion: string;
  toneAnalysis: string;
  nelAlignment: string;
}

export interface PlanningFeedback {
  ageAppropriateness: string;
  objectivesClear: string;
  engaging: string;
  languageModelling: string;
  strengths: string[];
  improvements: string[];
  refinedSample: string;
}

export interface EnvironmentFeedback {
  intentionalSetup: string;
  safety: string;
  accessibility: string;
  themeAlignment: string;
  strengths: string[];
  improvements: string[];
  refinedSuggestion: string;
}

export const geminiService = {
  async generateScenario(audience: string, language: 'English' | 'Mandarin'): Promise<Scenario> {
    const prompt = `Generate a realistic role-play scenario for a preschool teacher trainee in Singapore.
    Audience: ${audience}
    Language: ${language}
    
    The scenario should be challenging but common (e.g., a crying child, a concerned parent, a busy colleague).
    Provide a title, description, context, and the opening line (initialPrompt) that the ${audience} would say.
    If the language is Mandarin, the content must be in Mandarin (Simplified Chinese).
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            context: { type: Type.STRING },
            initialPrompt: { type: Type.STRING },
          },
          required: ["title", "description", "context", "initialPrompt"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    return {
      ...data,
      inputType: 'voice', // Default to voice for generated scenarios
      evaluationCriteria: [
        'Tone (warm, calm, professional)',
        'Clarity & simplicity',
        'Positive language',
        'Age appropriateness',
        'Alignment with Singapore preschool norms',
        'NEL (Social & Emotional Development)',
        'Safety & risk awareness'
      ]
    };
  },

  async evaluateInteraction(scenario: Scenario, userResponse: string, language: 'English' | 'Mandarin'): Promise<InteractionFeedback> {
    
    // Use custom criteria if available, otherwise default set
    const criteriaList = scenario.evaluationCriteria && scenario.evaluationCriteria.length > 0
      ? scenario.evaluationCriteria.join('\n')
      : `1. Tone (warm, calm, professional)
         2. Clarity & simplicity
         3. Positive language
         4. Age appropriateness
         5. Alignment with Singapore preschool norms
         6. NEL (Social & Emotional Development)
         7. MTL language modelling principles (if Mandarin)
         8. Safety & risk awareness`;

    const prompt = `Evaluate the student's response to the following scenario.
    Scenario Title: ${scenario.title}
    Scenario Description: ${scenario.description}
    Scenario Context: ${scenario.context}
    
    Student Response: "${userResponse}"
    Language: ${language}

    Evaluate based on these specific criteria:
    ${criteriaList}

    Provide structured feedback.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            refinedVersion: { type: Type.STRING },
            toneAnalysis: { type: Type.STRING },
            nelAlignment: { type: Type.STRING },
          },
          required: ["strengths", "improvements", "refinedVersion", "toneAnalysis", "nelAlignment"],
        },
      },
    });

    return JSON.parse(response.text || "{}");
  },

  async evaluatePlanning(activityIdea: string, language: 'English' | 'Mandarin'): Promise<PlanningFeedback> {
    const prompt = `Evaluate this preschool activity plan idea:
    "${activityIdea}"
    
    Language of response: ${language}
    (If Mandarin, use Simplified Chinese and Singapore preschool terminology)

    Check for:
    1. Age appropriateness
    2. Clear objectives
    3. Engagement
    4. Language modelling appropriateness
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ageAppropriateness: { type: Type.STRING },
            objectivesClear: { type: Type.STRING },
            engaging: { type: Type.STRING },
            languageModelling: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            refinedSample: { type: Type.STRING },
          },
          required: ["ageAppropriateness", "objectivesClear", "engaging", "languageModelling", "strengths", "improvements", "refinedSample"],
        },
      },
    });

    return JSON.parse(response.text || "{}");
  },

  async evaluateEnvironment(environmentDescription: string, language: 'English' | 'Mandarin'): Promise<EnvironmentFeedback> {
    const prompt = `Evaluate this preschool learning environment design:
    "${environmentDescription}"
    
    Language of response: ${language}
    (If Mandarin, use Simplified Chinese and Singapore preschool terminology)

    Check for:
    1. Intentional learning setup
    2. Safety considerations
    3. Child accessibility
    4. Alignment to theme
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            intentionalSetup: { type: Type.STRING },
            safety: { type: Type.STRING },
            accessibility: { type: Type.STRING },
            themeAlignment: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            refinedSuggestion: { type: Type.STRING },
          },
          required: ["intentionalSetup", "safety", "accessibility", "themeAlignment", "strengths", "improvements", "refinedSuggestion"],
        },
      },
    });

    return JSON.parse(response.text || "{}");
  }
};
