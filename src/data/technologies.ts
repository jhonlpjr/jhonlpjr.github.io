import type { TechnologyGroup } from '../types/portfolio';

export const technologyGroups: TechnologyGroup[] = [
  { id: 'backend', label: 'Backend', labelEs: 'Backend', items: ['Node.js', 'NestJS', 'TypeScript', 'Go', 'Python', 'Spring Boot', 'PHP / Laravel'] },
  { id: 'architecture', label: 'Architecture', labelEs: 'Arquitectura', items: ['Distributed systems', 'Microservices', 'Event-driven', 'BFF', 'Clean Architecture', 'SOLID'] },
  { id: 'databases', label: 'Data & Messaging', labelEs: 'Datos y mensajería', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Couchbase', 'Oracle', 'Kafka', 'NATS', 'RabbitMQ'] },
  { id: 'cloud', label: 'Cloud & DevOps', labelEs: 'Cloud y DevOps', items: ['AWS', 'GCP', 'Azure', 'Docker', 'Terraform', 'GitHub Actions', 'GitLab CI'] },
  { id: 'frontend', label: 'Frontend', labelEs: 'Frontend', items: ['JavaScript', 'React', 'Angular', 'Next.js', 'HTML5', 'CSS3'] },
  { id: 'practices', label: 'Leadership & Practices', labelEs: 'Liderazgo y prácticas', items: ['Technical Direction', 'Scrum Master', 'Technical Discovery', 'Stakeholder Management', 'CI/CD'] },
];
