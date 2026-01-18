export interface Character {
  name: string;
  voiceType: string;
  range: string;
  description?: string;
  developmentArc: string;
}

export interface Motif {
  name: string;
  notes: string[];
  description?: string;
  variations: string[];
}

export interface Beat {
  name: string;
  description: string;
}

export interface SceneOutline {
  act: number;
  scene: number;
  title: string;
  beats: Beat[];
  transitionToNext: string;
}

export interface ShowBible {
  title: string;
  dramatisPersonae: Character[];
  motifRegistry: Motif[];
  actStructure: SceneOutline[];
}

export interface SceneArtifacts {
  script: string;
  scoreABC: string;
  audioPython: string;
  staging: string;
}

export enum AppState {
  SETUP,
  GENERATING_BIBLE,
  BIBLE_REVIEW,
  SCENE_SELECTION,
  GENERATING_SCENE,
  SCENE_VIEW
}

export interface ProjectConfig {
  subject: string;
  tone: string;
  palette: string;
}