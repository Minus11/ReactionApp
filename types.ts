export interface ReactionTimeRecord {
  id: number;
  time: number;
}

export enum GameState {
  Idle,
  Waiting,
  Ready,
  TooSoon,
  Reacted,
  Outlier,
}
