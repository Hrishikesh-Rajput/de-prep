export const note = `
# Describe, do not click

**In simple words:** Write the resources you want in files and let a tool create them.

## The ChaiKart example

Create a matching test environment.

## 1. A resource

~~~text
resource "azurerm_resource_group" "data" {
  name     = "rg-chaikart-test"
  location = "Central India"
}
~~~

## 2. Commands

init prepares, **plan** shows changes, **apply** makes them, destroy removes.

## 3. State

Terraform records what it manages in a state file. Store it remotely with locking; it can contain secrets.

## 4. Variables and modules

The same code builds test and production with different values.

## 5. Drift

A manual change makes reality differ from code. The next plan shows it.

## In more depth

**Review like code.** A plan attached to a pull request lets a second person spot a database about to be replaced.

**Read the symbols.** Add is usually safe; destroy or replace on anything holding data needs a pause. A setting can prevent destroying important resources.

**Alternatives** include Azure's Bicep and AWS CloudFormation. The ideas of describing, previewing and applying are the same.

## Common mistakes

- Applying without reading the plan.
- Committing the state file.

## Interview tip

Explain plan and state.
`;

export const questions = [
  { id: 'cld-q46', topic: 'cld-l10', q: "plan does what?", options: ["Deletes everything", "Writes SQL", "Shows changes before making them", "Runs tests of data"], answer: 2, exp: "plan is the preview you review before apply." },
  { id: 'cld-q47', topic: 'cld-l10', q: "The state file records?", options: ["Table rows", "What Terraform manages", "User chats", "Only names"], answer: 1, exp: "It maps your code to the real resources." },
  { id: 'cld-q48', topic: 'cld-l10', q: "State should be stored?", options: ["Remotely with locking", "In a public repo", "In email", "Nowhere"], answer: 0, exp: "A shared, locked state stops two people changing it at once." },
  { id: 'cld-q49', topic: 'cld-l10', q: "Manual portal changes cause?", options: ["Drift", "Faster plans", "Backups", "Nothing ever"], answer: 0, exp: "Reality no longer matches the code." },
  { id: 'cld-q50', topic: 'cld-l10', q: "Test and production from one code via?", options: ["Copy and edit by hand", "Two languages", "Luck", "Variables"], answer: 3, exp: "The same code takes different values per environment." },
];

export const flashcards = [
  { id: 'cld-f37', topic: 'cld-l10', front: "plan?", back: "Preview." },
  { id: 'cld-f38', topic: 'cld-l10', front: "apply?", back: "Make changes." },
  { id: 'cld-f39', topic: 'cld-l10', front: "State?", back: "Managed resources." },
  { id: 'cld-f40', topic: 'cld-l10', front: "Module?", back: "Reusable set." },
];
