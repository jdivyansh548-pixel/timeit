const prompts = [
  "Still focused?",
  "Recall last formula.",
  "Solve one extra question.",
  "Summarize the concept in one sentence.",
];

const promptNodes = document.querySelectorAll(".prompt");
let promptIndex = 0;

setInterval(() => {
  promptIndex = (promptIndex + 1) % prompts.length;
  promptNodes.forEach((node, index) => {
    node.textContent = `“${prompts[(promptIndex + index) % prompts.length]}”`;
  });
}, 5000);
