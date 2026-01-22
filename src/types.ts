//1. A Custom Type: To restrict the variable to only contain only of these specific text strings.
export type AgentStatus = "idle" | "working" | "error";

//2. An Interface
// It is like a blueprint for the object. It enforces that every agent should look like this.
export interface Agent {
  id: string;
  name: string;
  status: AgentStatus;
  lastUpdated: Date;
}
