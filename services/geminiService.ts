import { GoogleGenAI } from "@google/genai";
import { ShowBible, SceneArtifacts } from "../types";
import { INITIAL_SYSTEM_PROMPT, BIBLE_GENERATION_PROMPT, SCENE_GENERATION_PROMPT } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;
  // Upgraded to Pro for high-fidelity creative writing and music theory accuracy
  private modelId = 'gemini-3-pro-preview'; 

  constructor() {
    // API Key must be obtained exclusively from process.env.API_KEY
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateShowBible(subject: string, tone: string, palette: string): Promise<ShowBible> {
    const prompt = BIBLE_GENERATION_PROMPT(subject, tone, palette);
    
    try {
      const response = await this.ai.models.generateContent({
        model: this.modelId,
        contents: prompt,
        config: {
          systemInstruction: INITIAL_SYSTEM_PROMPT,
          responseMimeType: "application/json",
        },
      });

      const text = response.text;
      if (!text) throw new Error("No response from AI");
      
      // Clean up potential markdown code blocks if the model ignores the mime type slightly
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanJson) as ShowBible;
    } catch (error) {
      console.error("Bible Generation Error:", error);
      throw error;
    }
  }

  async generateScene(bible: ShowBible, act: number, scene: number, audioFeedback: string): Promise<SceneArtifacts> {
    const context = `Generating Act ${act}, Scene ${scene} for "${bible.title}".`;
    const prompt = SCENE_GENERATION_PROMPT(JSON.stringify(bible), act, scene, context, audioFeedback);

    try {
      const response = await this.ai.models.generateContent({
        model: this.modelId,
        contents: prompt,
        config: {
          systemInstruction: INITIAL_SYSTEM_PROMPT,
        }
      });

      const text = response.text || "";
      return this.parseSceneResponse(text);
    } catch (error) {
      console.error("Scene Generation Error:", error);
      throw error;
    }
  }

  private parseSceneResponse(text: string): SceneArtifacts {
    const extract = (tag: string) => {
      const regex = new RegExp(`<${tag}>([\\s\\S]*?)<\/${tag}>`);
      const match = text.match(regex);
      return match ? match[1].trim() : `[Error: Could not parse ${tag}]`;
    };

    return {
      script: extract('SCRIPT_MARKDOWN'),
      scoreABC: extract('SCORE_ABC'),
      audioPython: extract('AUDIO_PYTHON'),
      staging: extract('STAGING_BLOCK'),
    };
  }
}