export const note = `
# Who can reach what

**In simple words:** A private network, divided into parts, with rules on traffic.

## The ChaiKart example

The database must not be reachable from the internet.

## 1. Parts

| Part | Meaning |
|---|---|
| virtual network | your private address space |
| subnet | a slice of it |
| security group | allow and deny rules |
| private endpoint | a service reached on a private address |
| DNS | names to addresses |

## 2. Public and private

A public endpoint is reachable over the internet, protected by identity and firewall. A private endpoint keeps traffic on the private network.

## 3. Ports

A service listens on a port; open only what is needed, from only where needed.

## 4. Connecting offices

A VPN or dedicated link joins on premises systems.

## 5. Troubleshooting

Check name resolution, then route, then firewall, then permissions, in that order.

## In more depth

**Address ranges** are written like 10.0.0.0/16. Plan them so networks do not overlap, or they cannot be connected later.

**Outbound traffic.** Restricting what can leave matters too, since a compromised job could send data elsewhere.

**Identity and network together.** A private network without permissions trusts everyone inside; permissions without network limits expose the login page to the world. Use both.

## Common mistakes

- Allowing all addresses to a database.
- Blaming permissions for a network block.

## Interview tip

Draw where the pipeline and database sit.
`;

export const questions = [
  { id: 'cld-q26', topic: 'cld-l06', q: "A private endpoint gives?", options: ["A public website", "A private address for a service", "More storage", "A new user"], answer: 1, exp: "The service gets an address inside your network." },
  { id: 'cld-q27', topic: 'cld-l06', q: "A security group holds?", options: ["Traffic rules", "Table rows", "Passwords", "Code"], answer: 0, exp: "It lists which traffic is allowed or denied." },
  { id: 'cld-q28', topic: 'cld-l06', q: "Database open to all addresses is?", options: ["Best practice", "Needed for SQL", "Free security", "A serious risk"], answer: 3, exp: "Anyone can try to sign in or exploit it." },
  { id: 'cld-q29', topic: 'cld-l06', q: "First troubleshooting check?", options: ["Rewrite SQL", "Add columns", "Buy servers", "Name resolution"], answer: 3, exp: "If the name does not resolve correctly, nothing later can work." },
  { id: 'cld-q30', topic: 'cld-l06', q: "A subnet is?", options: ["A database", "A role", "A slice of a virtual network", "A storage tier"], answer: 2, exp: "Subnets divide the network's address space." },
];

export const flashcards = [
  { id: 'cld-f21', topic: 'cld-l06', front: "VNet?", back: "Private network." },
  { id: 'cld-f22', topic: 'cld-l06', front: "NSG?", back: "Traffic rules." },
  { id: 'cld-f23', topic: 'cld-l06', front: "Private endpoint?", back: "Private access." },
  { id: 'cld-f24', topic: 'cld-l06', front: "DNS?", back: "Names to addresses." },
];
