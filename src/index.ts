import { Agent, AgentStatus } from "./types";

//Creating a list(array) of Agents
const agents: Agent[] = [
  {
    id: "1",
    name: "Research-bot",
    status: "idle",
    lastUpdated: new Date(),
  },
  {
    id: "2",
    name: "Code-Gen-Bot",
    status: "working",
    lastUpdated: new Date(),
  },
  {
    id: "3",
    name: "Debug-Bot",
    status: "idle",
    lastUpdated: new Date(),
  },
];

//Helper Function to pick a random status
function getRandomStatus(): AgentStatus {
  // We list the options again so we can pick one
  const statuses: AgentStatus[] = ["idle", "working", "error"];

  //Pick a random number: 0, 1, or 2
  const randomIndex = Math.floor(Math.random() * statuses.length);

  //Return the string at that position
  return statuses[randomIndex];
}

// The Loop: Runs every 2 seconds (2000ms)
setInterval(() => {
  // 1. Pick a random agent from our list (0, 1, or 2)
  const agentIndex = Math.floor(Math.random() * agents.length);

  // 2. Access that agent object
  const selectedAgent = agents[agentIndex];

  // 3. Modify the agent
  selectedAgent.status = getRandomStatus(); // Give it a new status
  selectedAgent.lastUpdated = new Date(); // Update the time

  // 4. Print the result
  console.clear(); // Clears the previous output
  console.log("--- AGENT MONITOR SYSTEM ---");
  console.table(agents); // Displays the data as a neat grid
}, 2000);
