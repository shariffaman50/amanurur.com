
export interface ManifestoPoint {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Achievement {
  id: string;
  year: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
