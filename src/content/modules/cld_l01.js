export const note = `
# Cloud on Azure

**In simple words:** Rent machines, storage and services, and organise them so you know who owns what.

## The ChaiKart example

ChaiKart moves its nightly pipeline off the old office computer.

## 1. Organisation

~~~text
subscription -> resource group -> resources
~~~

A **subscription** is the billing boundary. A **resource group** holds things that live and die together. A **region** is where they run.

## 2. Main data services

| Need | Service |
|---|---|
| file storage | Data Lake Storage Gen2 |
| relational database | Azure SQL Database |
| Spark | Azure Databricks |
| orchestration | Data Factory |
| streaming intake | Event Hubs |
| analytics platform | Microsoft Fabric, Synapse |

## 3. Models of service

IaaS: you manage the operating system. PaaS: the provider manages it. SaaS: you only use the application.

Learn one cloud well; the ideas carry to AWS and GCP.

## 4. Going deeper: Infrastructure as code

Resources created by clicking in the portal are hard to repeat and review. Describe them in files with Bicep or Terraform, keep them in Git and deploy test and production from the same definitions.

Agree names that show the project, environment and region. The provider secures the infrastructure; you remain responsible for your data, identities and configuration.

## 5. In more depth: Reliability building blocks

A **region** is a geographic area; many regions have several **availability zones**, separate facilities with their own power and network. Spreading copies across zones protects against one facility failing; a second region protects against a wider event and costs more.

Every provider offers the same families of service under different names: object storage (Azure Data Lake Storage, Amazon S3, Google Cloud Storage), managed databases, Spark, warehouses, queues and identity. Learning the family lets you move between clouds.

Under **shared responsibility**, the provider keeps the hardware and managed software running. Open firewalls, weak permissions and unencrypted exports are still your mistakes.

Resources are created through one management interface, used by the portal, the command line and infrastructure code alike, so anything clicked can also be scripted.

ChaiKart starts in one region near its customers, with zone-redundant storage.

## Common mistakes

- Mixing test and production in one resource group.
- Putting data and compute in different regions.

## Interview tip

Draw a small pipeline with one service per step.
`;

export const questions = [
  { id: 'cld-q1', topic: 'cld-l01', q: "A resource group holds?", options: ["Related resources managed together", "Only users", "Only bills", "A single file"], answer: 0, exp: "Correct answer: Related resources managed together." },
  { id: 'cld-q2', topic: 'cld-l01', q: "Azure SQL Database is?", options: ["A file share", "A scheduler", "A message queue", "A managed relational database"], answer: 3, exp: "Correct answer: A managed relational database." },
  { id: 'cld-q3', topic: 'cld-l01', q: "Why keep compute and data in one region?", options: ["It is illegal otherwise", "To avoid keys", "Lower latency and transfer cost", "To remove backups"], answer: 2, exp: "Correct answer: Lower latency and transfer cost." },
  { id: 'cld-q4', topic: 'cld-l01', q: "Who manages the OS in PaaS?", options: ["You", "The provider", "Your customers", "Nobody"], answer: 1, exp: "Correct answer: The provider." },
  { id: 'cld-q5', topic: 'cld-l01', q: "Which service ingests event streams?", options: ["Data Factory only for files", "Event Hubs", "Azure DNS", "Key Vault"], answer: 1, exp: "Correct answer: Event Hubs." },
];

export const flashcards = [
  { id: 'cld-f1', topic: 'cld-l01', front: "Subscription?", back: "Billing boundary." },
  { id: 'cld-f2', topic: 'cld-l01', front: "Resource group?", back: "Lifecycle grouping." },
  { id: 'cld-f3', topic: 'cld-l01', front: "Region?", back: "Location." },
  { id: 'cld-f4', topic: 'cld-l01', front: "PaaS?", back: "Managed platform." },
];
