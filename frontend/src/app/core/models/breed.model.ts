export interface Weight {
  imperial: string;
  metric: string;
}

export interface Breed {
  id: string;
  name: string;
  temperament: string;
  origin: string;
  description: string;
  life_span: string;
  weight: Weight;
  adaptability: number;
  affection_level: number;
  energy_level: number;
  intelligence: number;
  wikipedia_url?: string;
  reference_image_id?: string;
}
