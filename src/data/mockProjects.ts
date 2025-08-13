import { Project } from '../types/Project';

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Mumbai Metro Line 3',
    location: 'Mumbai, Maharashtra',
    contractor: 'L&T Construction',
    budget: 23500000000,
    awardDate: '2023-01-15',
    startDate: '2023-03-01',
    expectedCompletion: '2025-12-31',
    status: 'In Progress',
    description: 'Construction of Mumbai Metro Line 3 connecting Colaba to Bandra via Airport. This is a crucial infrastructure project that will significantly reduce travel time in Mumbai.',
    projectType: 'Metro Rail',
    documents: [
      {
        id: 'doc1',
        name: 'Project Plan.pdf',
        type: 'PDF',
        uploadDate: '2023-01-20',
        size: '2.5 MB',
        url: '#'
      }
    ],
    coordinates: {
      lat: 19.0760,
      lng: 72.8777
    }
  },
  {
    id: '2',
    name: 'Delhi-Mumbai Expressway',
    location: 'Delhi to Mumbai',
    contractor: 'NHAI',
    budget: 980000000000,
    awardDate: '2022-08-10',
    startDate: '2022-10-01',
    expectedCompletion: '2026-06-30',
    status: 'In Progress',
    description: 'Construction of the Delhi-Mumbai Expressway, a 1,386 km long 8-lane access-controlled expressway connecting Delhi and Mumbai.',
    projectType: 'Highway',
    documents: [
      {
        id: 'doc2',
        name: 'Environmental Impact Assessment.pdf',
        type: 'PDF',
        uploadDate: '2022-08-15',
        size: '5.2 MB',
        url: '#'
      }
    ],
    coordinates: {
      lat: 28.7041,
      lng: 77.1025
    }
  },
  {
    id: '3',
    name: 'Chennai Port-Maduravoyal Expressway',
    location: 'Chennai, Tamil Nadu',
    contractor: 'L&T Infrastructure',
    budget: 58500000000,
    awardDate: '2023-02-28',
    startDate: '2023-04-15',
    expectedCompletion: '2025-08-31',
    status: 'Planning',
    description: 'Construction of a 20.6 km elevated expressway connecting Chennai Port to Maduravoyal to decongest city traffic.',
    projectType: 'Expressway',
    documents: [
      {
        id: 'doc3',
        name: 'Technical Specifications.pdf',
        type: 'PDF',
        uploadDate: '2023-03-05',
        size: '3.8 MB',
        url: '#'
      }
    ],
    coordinates: {
      lat: 13.0827,
      lng: 80.2707
    }
  },
  {
    id: '4',
    name: 'Bangalore Metro Phase 2B',
    location: 'Bangalore, Karnataka',
    contractor: 'BMRCL',
    budget: 145000000000,
    awardDate: '2022-11-20',
    startDate: '2023-01-10',
    expectedCompletion: '2026-03-31',
    status: 'In Progress',
    description: 'Extension of Bangalore Metro Phase 2B including 6 new stations and 8.8 km of elevated track.',
    projectType: 'Metro Rail',
    documents: [
      {
        id: 'doc4',
        name: 'Station Design Plans.pdf',
        type: 'PDF',
        uploadDate: '2022-12-01',
        size: '4.1 MB',
        url: '#'
      }
    ],
    coordinates: {
      lat: 12.9716,
      lng: 77.5946
    }
  },
  {
    id: '5',
    name: 'Kolkata East-West Metro',
    location: 'Kolkata, West Bengal',
    contractor: 'KMRCL',
    budget: 85700000000,
    awardDate: '2021-06-15',
    startDate: '2021-08-01',
    expectedCompletion: '2024-12-31',
    status: 'Completed',
    description: 'Construction of Kolkata East-West Metro corridor connecting Salt Lake to Howrah Maidan.',
    projectType: 'Metro Rail',
    documents: [
      {
        id: 'doc5',
        name: 'Completion Certificate.pdf',
        type: 'PDF',
        uploadDate: '2024-12-15',
        size: '1.2 MB',
        url: '#'
      }
    ],
    coordinates: {
      lat: 22.5726,
      lng: 88.3639
    }
  },
  {
    id: '6',
    name: 'Hyderabad Metro Phase 2',
    location: 'Hyderabad, Telangana',
    contractor: 'L&T Metro Rail',
    budget: 185000000000,
    awardDate: '2023-03-10',
    startDate: '2023-05-01',
    expectedCompletion: '2027-06-30',
    status: 'Planning',
    description: 'Extension of Hyderabad Metro Phase 2 with 3 new corridors covering 83 km of track.',
    projectType: 'Metro Rail',
    documents: [
      {
        id: 'doc6',
        name: 'Route Alignment Study.pdf',
        type: 'PDF',
        uploadDate: '2023-03-20',
        size: '6.7 MB',
        url: '#'
      }
    ],
    coordinates: {
      lat: 17.3850,
      lng: 78.4867
    }
  }
];
