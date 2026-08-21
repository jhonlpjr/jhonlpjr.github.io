import type { TechnologyGroup } from '../types/portfolio';

// Professional knowledge verified against the 2026 CV. This remains separate
// from the technologies used by individual Engineering Lab projects.
export const technologyGroups: TechnologyGroup[] = [
  { id:'backend', label:'Backend', labelEs:'Backend', items:['Node.js','NestJS','TypeScript','Go (Golang)','Gin','Python','Spring Boot','PHP / Laravel'] },
  { id:'architecture', label:'Architecture', labelEs:'Arquitectura', items:['Microservices','Distributed systems','Event-driven architecture','BFF','Clean Architecture','SOLID','Serverless'] },
  { id:'data', label:'Data & Messaging', labelEs:'Datos y mensajería', items:['PostgreSQL','MongoDB','Redis','Couchbase','Oracle','DynamoDB','Kafka','NATS','RabbitMQ','Firebase'] },
  { id:'cloud', label:'Cloud & DevOps', labelEs:'Cloud y DevOps', items:['AWS Lambda','API Gateway','SQS / SNS / SES','Step Functions','RDS / S3','EC2 / ECS / EKS','CloudFront / CloudWatch','Secrets Manager','GCP','Azure','Docker','Terraform'] },
  { id:'frontend', label:'Frontend & Web', labelEs:'Frontend y web', items:['JavaScript','React','Angular','Next.js','HTML5','CSS3'] },
  { id:'apis', label:'APIs & Integrations', labelEs:'APIs e integraciones', items:['REST APIs','VTEX','Payment gateways','Prisma','Jest','Telecommunications services'] },
  { id:'practices', label:'Leadership & Practices', labelEs:'Liderazgo y prácticas', items:['Technical Direction','Tech Lead','Scrum Master','Technical Discovery','Stakeholder Management','DevOps','CI/CD','GitHub Actions','GitLab CI','Bitbucket','GitHub','Jira / Confluence','Anthropic Claude'] },
];
