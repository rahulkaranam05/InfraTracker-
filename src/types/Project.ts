export interface Project {
  id: string;
  name: string;
  location: string;
  contractor: string;
  budget: number;
  awardDate: string;
  startDate: string;
  expectedCompletion: string;
  status: 'Planning' | 'In Progress' | 'Completed' | 'On Hold';
  description: string;
  projectType: string;
  documents: Document[];
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
  url: string;
}