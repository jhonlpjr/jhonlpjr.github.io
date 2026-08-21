import type { Technology, TechnologyGroup } from '../types/portfolio';

const tech = (name: string, level: Technology['level']): Technology => ({ name, level });

export const technologyGroups: TechnologyGroup[] = [
  { id:'backend', label:'Backend', labelEs:'Backend', items:[tech('Node.js',5),tech('NestJS',5),tech('TypeScript',5),tech('Go (Golang)',5),tech('Gin',4),tech('Python',4),tech('Spring Boot',4),tech('PHP / Laravel',4)] },
  { id:'architecture', label:'Architecture', labelEs:'Arquitectura', items:[tech('Microservices',5),tech('Distributed systems',5),tech('Event-driven architecture',5),tech('BFF',5),tech('Clean Architecture',5),tech('SOLID',5),tech('Serverless',5)] },
  { id:'data', label:'Data & Messaging', labelEs:'Datos y mensajería', items:[tech('PostgreSQL',5),tech('MongoDB',4),tech('Redis',5),tech('Couchbase',4),tech('Oracle',4),tech('DynamoDB',4),tech('Kafka',4),tech('NATS',4),tech('RabbitMQ',4),tech('Firebase',4)] },
  { id:'cloud', label:'Cloud & DevOps', labelEs:'Cloud y DevOps', items:[tech('AWS Lambda / API Gateway',5),tech('SQS / SNS / SES',5),tech('Step Functions',5),tech('RDS / S3',5),tech('EC2 / ECS / EKS',5),tech('CloudFront / CloudWatch',5),tech('Secrets Manager',5),tech('GCP',4),tech('Azure',3),tech('Docker',5),tech('Terraform',4)] },
  { id:'frontend', label:'Frontend & Web', labelEs:'Frontend y web', items:[tech('JavaScript',5),tech('React',4),tech('Angular',4),tech('Next.js',4),tech('HTML5 / CSS3',5)] },
  { id:'apis', label:'APIs & Integrations', labelEs:'APIs e integraciones', items:[tech('REST APIs',5),tech('VTEX',4),tech('Payment gateways',5),tech('Prisma',4),tech('Jest',5),tech('Telecommunications services',5)] },
  { id:'practices', label:'Leadership & Practices', labelEs:'Liderazgo y prácticas', items:[tech('Technical Direction',5),tech('Tech Lead',5),tech('Scrum Master',5),tech('Technical Discovery',5),tech('Stakeholder Management',5),tech('DevOps / CI/CD',5),tech('GitHub Actions / GitLab CI',5),tech('GitHub / Bitbucket',5),tech('Jira / Confluence',5),tech('Anthropic Claude',4)] },
];
