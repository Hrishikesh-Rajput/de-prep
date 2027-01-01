export const note = `
# Who can do what

**In simple words:** Give each person or program an identity, then only the access it needs.

## The ChaiKart example

The pipeline reads raw files. The analyst reads reports. Nobody needs everything.

## 1. Role assignment

~~~text
who (principal) + what (role) + where (scope)
~~~

Identities live in **Microsoft Entra ID**. Roles can be assigned at subscription, resource group or resource level and are inherited downward.

## 2. Programs

A **managed identity** lets an Azure service sign in with no password in your code. Remaining secrets go in **Key Vault**.

## 3. Data access

Management roles and data roles differ: reading blobs needs a role such as Storage Blob Data Reader.

## 4. Going deeper: Groups and temporary access

Assign roles to groups, then manage membership; a leaver is removed once. For rare administrative work, grant elevated access for a limited time rather than permanently.

Separate environments so a test identity cannot reach production data. Review assignments that are inherited from a subscription, because they are easy to forget when looking at a single resource.

## 5. In more depth: Layers of protection

Identity decides who may act; the network decides from where; encryption protects what is stored and sent. Each layer still helps when another fails.

Private endpoints let services reach storage over the provider's private network, so the data service need not accept public traffic.

Data is usually encrypted at rest by default with keys the provider manages. Managing your own keys gives control and also the duty not to lose them.

Avoid long-lived access keys that grant everything. Prefer identity-based access, and where a temporary link is needed, make it narrow and short-lived.

Review sign-in and access logs, and alert on unusual events such as a large download at night.

ChaiKart's pipeline has no stored password at all: it signs in with its managed identity.

## Common mistakes

- Giving Owner to everyone.
- Putting keys in code or notebooks.

## Interview tip

Apply least privilege to a three-user example.
`;

export const questions = [
  { id: 'cld-q16', topic: 'cld-l04', q: "A role assignment combines?", options: ["Principal, role and scope", "File, folder and name", "CPU, disk and RAM", "Table, row and column only"], answer: 0, exp: "Correct answer: Principal, role and scope." },
  { id: 'cld-q17', topic: 'cld-l04', q: "Managed identity removes the need for?", options: ["Passwords in code", "Any permissions", "Storage", "Networking"], answer: 0, exp: "Correct answer: Passwords in code." },
  { id: 'cld-q18', topic: 'cld-l04', q: "Where should remaining secrets live?", options: ["A Git repository", "A README", "Chat", "Key Vault"], answer: 3, exp: "Correct answer: Key Vault." },
  { id: 'cld-q19', topic: 'cld-l04', q: "Least privilege means?", options: ["Everything for speed", "No access for anyone", "Only the access needed", "Same for all"], answer: 2, exp: "Correct answer: Only the access needed." },
  { id: 'cld-q20', topic: 'cld-l04', q: "To read blob data you need?", options: ["Only a subscription name", "A data role such as Storage Blob Data Reader", "Nothing", "A Spark UDF"], answer: 1, exp: "Correct answer: A data role such as Storage Blob Data Reader." },
];

export const flashcards = [
  { id: 'cld-f13', topic: 'cld-l04', front: "Principal?", back: "Who." },
  { id: 'cld-f14', topic: 'cld-l04', front: "Scope?", back: "Where the role applies." },
  { id: 'cld-f15', topic: 'cld-l04', front: "Managed identity?", back: "Passwordless service sign-in." },
  { id: 'cld-f16', topic: 'cld-l04', front: "Key Vault?", back: "Secret store." },
];
