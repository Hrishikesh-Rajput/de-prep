export const note = `
# Same ideas, other names

**In simple words:** Learn one cloud, then translate.

## The ChaiKart example

A job advert asks for AWS.

## 1. Map

| Need | Azure | AWS | Google |
|---|---|---|---|
| object storage | Data Lake | S3 | Cloud Storage |
| warehouse | Fabric, Synapse | Redshift | BigQuery |
| orchestration | Data Factory | Step Functions, MWAA | Managed Airflow (formerly Composer) |
| streaming | Event Hubs | Kinesis, MSK | Pub/Sub |
| Spark | Databricks | EMR, Glue | Dataproc |
| identity | Entra ID and RBAC | IAM | Cloud IAM |

## 2. Differences

Defaults, limits, pricing and permission models differ. Similar does not mean identical.

## 3. How to learn the second

Rebuild one small pipeline you know.

## 4. Multi cloud

Running on several adds cost and work; have a clear reason.

## In more depth

**Regions matter** for law and latency. Check where data may be stored before choosing.

**Moving data between clouds** is charged on the way out, which makes splitting a pipeline across clouds costly.

**Managed level differs.** One provider's service may manage what another leaves to you. Compare what you must operate, not only the feature list.

**Portable parts** are SQL, Python, open file formats and container images.

## Common mistakes

- Memorising names without understanding the need.
- Assuming permissions work the same way.

## Interview tip

Answer with the need first, then the service.
`;

export const questions = [
  { id: 'cld-q56', topic: 'cld-l12', q: "AWS object storage?", options: ["EMR", "Kinesis", "S3", "IAM"], answer: 2, exp: "S3 stores objects on AWS." },
  { id: 'cld-q57', topic: 'cld-l12', q: "Google's warehouse?", options: ["Redshift", "Synapse", "BigQuery", "Athena Excel"], answer: 2, exp: "BigQuery is Google's serverless warehouse." },
  { id: 'cld-q58', topic: 'cld-l12', q: "Azure's identity service?", options: ["S3", "Entra ID", "Dataproc", "Pub/Sub"], answer: 1, exp: "Entra ID, formerly Azure Active Directory, manages identities." },
  { id: 'cld-q59', topic: 'cld-l12', q: "Managed Airflow on Google?", options: ["Composer", "Glue", "Event Hubs", "Cosmos DB"], answer: 0, exp: "Composer is Google's managed Airflow, since renamed Managed Service for Apache Airflow." },
  { id: 'cld-q60', topic: 'cld-l12', q: "Best way to learn a second cloud?", options: ["Memorise all names", "Avoid practice", "Read only pricing", "Rebuild a known pipeline"], answer: 3, exp: "Familiar work makes the differences stand out." },
];

export const flashcards = [
  { id: 'cld-f45', topic: 'cld-l12', front: "S3?", back: "AWS storage." },
  { id: 'cld-f46', topic: 'cld-l12', front: "BigQuery?", back: "Google warehouse." },
  { id: 'cld-f47', topic: 'cld-l12', front: "Glue?", back: "AWS serverless data jobs." },
  { id: 'cld-f48', topic: 'cld-l12', front: "Cloud Composer?", back: "Google managed Airflow, since renamed Managed Service for Apache Airflow." },
];
