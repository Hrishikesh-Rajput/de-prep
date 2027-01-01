export const note = `
# Containers

**In simple words:** Pack the program with what it needs, so it runs the same everywhere.

## The ChaiKart example

The load works on your laptop but not on the server.

## 1. Words

| Word | Meaning |
|---|---|
| Dockerfile | recipe |
| image | built, read-only package |
| container | a running instance |
| registry | where images are shared |

## 2. A Dockerfile

~~~text
FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "load.py"]
~~~

Copying requirements first lets the install layer be reused.

## 3. Data and secrets

A container's own files are lost when it is removed; use volumes or external storage. Pass secrets at run time, do not bake them into the image.

## 4. Going deeper: Layers, size and safety

Each instruction creates a layer, and changing one rebuilds those after it. A .dockerignore file keeps local data and secrets out of the build.

Use small official base images, pin their versions, update them for security fixes and run as a non-root user. Docker Compose can start a pipeline with its database on one machine for testing.

## Common mistakes

- Treating a container as a permanent server.
- Passwords inside images.

## Interview tip

Image versus container in one line each.
`;

export const questions = [
  { id: 'ops-q6', topic: 'ops-l02', q: "A running instance of an image is a?", options: ["Container", "Dockerfile", "Registry", "Volume"], answer: 0, exp: "Correct answer: Container." },
  { id: 'ops-q7', topic: 'ops-l02', q: "The build recipe is the?", options: ["Image tag", "Commit", "Partition", "Dockerfile"], answer: 3, exp: "Correct answer: Dockerfile." },
  { id: 'ops-q8', topic: 'ops-l02', q: "Data that must survive a container belongs in?", options: ["The container layer", "RAM", "A volume or external storage", "The image name"], answer: 2, exp: "Correct answer: A volume or external storage." },
  { id: 'ops-q9', topic: 'ops-l02', q: "Why copy requirements before the code?", options: ["It is alphabetical", "Python requires it", "Reuse the cached install layer", "To hide code"], answer: 2, exp: "Correct answer: Reuse the cached install layer." },
  { id: 'ops-q10', topic: 'ops-l02', q: "Secrets should be?", options: ["Written in the Dockerfile", "Supplied at run time", "Stored in the image", "Put in the tag"], answer: 1, exp: "Correct answer: Supplied at run time." },
];

export const flashcards = [
  { id: 'ops-f5', topic: 'ops-l02', front: "Image?", back: "Packaged, read-only." },
  { id: 'ops-f6', topic: 'ops-l02', front: "Container?", back: "Running image." },
  { id: 'ops-f7', topic: 'ops-l02', front: "Registry?", back: "Image store." },
  { id: 'ops-f8', topic: 'ops-l02', front: "Volume?", back: "Persistent data." },
];
