export const note = `
# Keeping secrets

**In simple words:** Store passwords and keys in one protected place and fetch them when needed.

## The ChaiKart example

The payment API key was in a notebook.

## 1. What it holds

Secrets, encryption keys and certificates.

## 2. Access

An application signs in with a managed identity and is allowed to read only the secrets it needs.

## 3. Benefits

One place to change, access is logged, and versions are kept.

## 4. Rotation

Change secrets regularly and after any leak. Design applications to pick up the new value.

## 5. Protection

Soft delete and purge protection stop accidental permanent loss. Use separate vaults per environment.

## In more depth

**Secrets are best avoided.** Where a service supports identity based access, there is no password to store or leak.

**Caching.** Reading the vault on every row is slow and may be throttled. Read once per run.

**If one leaks,** rotate it first, then remove it from code. Deleting the line does not remove it from Git history.

## Common mistakes

- Printing the secret in logs.
- One vault everyone can read.

## Interview tip

Explain how the app gets the secret without a password.
`;

export const questions = [
  { id: 'cld-q41', topic: 'cld-l09', q: "Apps should sign in with?", options: ["A password in code", "A shared login", "A managed identity", "No identity"], answer: 2, exp: "The platform proves the identity, so there is no password to store." },
  { id: 'cld-q42', topic: 'cld-l09', q: "Rotation means?", options: ["Spinning disks", "Changing secrets periodically", "Sorting keys", "Deleting vaults"], answer: 1, exp: "A value used for a long time has more chances to leak." },
  { id: 'cld-q43', topic: 'cld-l09', q: "Access to secrets is?", options: ["Logged", "Invisible", "Public", "Free for all"], answer: 0, exp: "Access records show who read a secret and when." },
  { id: 'cld-q44', topic: 'cld-l09', q: "Separate vaults for?", options: ["Each column", "Each row", "Every query", "Test and production"], answer: 3, exp: "A problem in test then cannot expose production." },
  { id: 'cld-q45', topic: 'cld-l09', q: "A leaked key should be?", options: ["Kept", "Renamed only", "Emailed", "Replaced"], answer: 3, exp: "It may already have been copied, so removing it is not enough." },
];

export const flashcards = [
  { id: 'cld-f33', topic: 'cld-l09', front: "Key Vault?", back: "Secret store." },
  { id: 'cld-f34', topic: 'cld-l09', front: "Managed identity?", back: "Passwordless sign in." },
  { id: 'cld-f35', topic: 'cld-l09', front: "Rotation?", back: "Replace regularly." },
  { id: 'cld-f36', topic: 'cld-l09', front: "Purge protection?", back: "Cannot be destroyed early." },
];
