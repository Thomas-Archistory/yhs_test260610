export interface Recommendation {
  name: string;
  reason: string;
  calories: string;
  tip: string;
}

export interface ImageAnalysis {
  name: string;
  calories: string;
  reason: string;
  warning: string;
}

export interface UserInput {
  time: string;
  style: string;
  situation: string;
  additionalRequest: string;
}
