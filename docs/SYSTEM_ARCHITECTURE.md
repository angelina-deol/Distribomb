### **Distribomb - System Architecture Document**

Version:

v1.0 MVP

Status:

Architecture Approved

Author:

Angelina Deol

Purpose:

Define the internal architecture, data flow, component responsibilities, and implementation strategy for the Distribomb interactive distributed systems simulator.

### **1\. Architecture Overview**

### **System Purpose**

Distribomb is an interactive educational platform that teaches distributed systems concepts through deterministic simulations.

The architecture separates simulation logic, educational sequencing, visualization, and AI tutoring into independent layers.

This separation allows new lessons to be added without rewriting the game engine.

### **High-Level Architecture**

UI Layer

React Components + HUD + Panels

Lesson Engine

Objectives, Steps, Triggers

Simulation Engine

Arena, Movement, Tick Loop

Visualization Engine

Packet Flow, State Updates

AI Tutor Layer

Claude Explanations + Hints

### **2\. Architectural Principles**

- Deterministic simulation: the same input always produces the same result.
- Single responsibility: each layer owns one concern.
- Event-driven communication: systems communicate through events, not direct mutation.
- Educational-first design: gameplay exists only to teach concepts.
- Extensible lessons: new distributed systems topics can be added without changing the engine.
- AI as tutor, not controller: Claude explains events but never changes game state.

### **3\. Layered Architecture**

### **3.1 Presentation Layer (UI)**

### **Responsibility**

- Render screens and components
- Display arena and HUD
- Show lesson panels
- Render packet animations
- Capture user input
- Display AI tutor messages

### **Key Components**

src/components/

├── Arena/

├── HUD/

├── LessonPanel/

├── PacketFlow/

├── Dialogue/

├── Buttons/

├── Cards/

└── Modals/

### **Rules**

- No simulation logic
- No lesson progression logic
- Receives state as props
- Emits user interaction events

### **3.2 Lesson Engine**

### **Responsibility**

Controls the educational flow of the application.

### **Owns**

- Current lesson
- Current step
- Objectives
- Triggers
- Completion conditions
- Lesson unlocks

### **Lesson State Machine**

Start Lesson

Show Objective

Wait For Action

Trigger Event

Show Visualization

Ask Question

Advance Step

Complete Lesson

### **Lesson Definition**

TypeScript

interface Lesson {

id: string;

title: string;

objective: string;

steps: LessonStep\[\];

completionCondition: CompletionCondition;

}

interface LessonStep {

id: string;

trigger: GameEvent;

instruction: string;

visualization: VisualizationType;

tutorPrompt: string;

nextStep: string;

}

### **3.3 Simulation Engine**

### **Responsibility**

Runs the deterministic arena simulation.

### **Owns**

- Grid state
- Player position
- Bot position
- Bombs
- Power-ups
- Collisions
- Tick loop

### **Core Structure**

simulation/

├── Arena.ts

├── Grid.ts

├── Player.ts

├── Bot.ts

├── Bomb.ts

├── TickLoop.ts

├── Collision.ts

└── Events.ts

### **Fixed Tick Loop**

TypeScript

while (running) {

processInputQueue();

updateEntities();

resolveCollisions();

updateBombs();

emitEvents();

renderFrame();

}

### **Tick Rate**

- Default: 60 Hz
- Each tick = 16.67 ms
- Lessons can temporarily slow to 30 Hz for visualization

### **Why Deterministic?**

Determinism is critical because educational lessons need predictable outcomes.

### **Example**

Input: UP

Tick: 120

Result: Position (3,4)

Input: UP

Tick: 120

Result: Position (3,4)

The same action always produces the same visualization.

### **3.4 Visualization Engine**

### **Responsibility**

Makes invisible distributed systems operations visible.

### **Owns**

- Packet animations
- Request/response arrows
- State update highlights
- Tick indicators
- Latency delays
- Prediction ghost positions
- Reconciliation corrections

### **Packet Flow Example**

YOU

MOVE

SERVER

WORLD UPDATE

YOU

### **Visualization Types**

| **Type**       | **Purpose**             |
| -------------- | ----------------------- |
| Packet         | Show message travel     |
| ---            | ---                     |
| State Update   | Highlight changed tiles |
| ---            | ---                     |
| Latency        | Delay animation         |
| ---            | ---                     |
| Prediction     | Ghost position          |
| ---            | ---                     |
| Reconciliation | Smooth correction       |
| ---            | ---                     |
| Tick           | Server clock pulse      |
| ---            | ---                     |

### **3.5 AI Tutor Layer**

### **Responsibility**

Provide adaptive explanations and hints.

### **Input**

TypeScript

interface TutorContext {

lesson: string;

step: number;

playerAction: string;

simulationState: SimulationSnapshot;

recentEvents: GameEvent\[\];

}

### **Output**

- Hint
- Question
- Explanation
- Analogy
- Interview framing

### **Important Rule**

### **Claude never mutates game state.**

Claude can:

- Explain
- Ask questions
- Give hints
- Rephrase concepts

Claude cannot:

- Move the player
- Advance lessons
- Spawn entities
- Change simulation results

### **4\. Data Flow**

### **4.1 User Input Flow**

Keyboard Input

Input Handler

Simulation Engine

Emit Game Event

Lesson Engine

Visualization Engine

UI Update

### **4.2 Lesson Interaction Flow**

Player presses UP

↓

Simulation emits: INPUT_RECEIVED

↓

Lesson Engine checks trigger

↓

Trigger matched

↓

Visualization Engine shows packet

↓

AI Tutor receives context

↓

AI Tutor generates question

↓

UI displays dialogue

### **5\. Event System**

### **Event Bus**

All systems communicate through a centralized event bus.

### **Event Types**

TypeScript

type GameEvent =

| 'INPUT_RECEIVED'

| 'MOVE_REQUEST_SENT'

| 'SERVER_VALIDATED'

| 'WORLD_UPDATED'

| 'BOMB_PLACED'

| 'BOMB_EXPLODED'

| 'STATE_SYNCED'

| 'PACKET_DROPPED'

| 'LESSON_STEP_COMPLETED'

### **Example Event**

TypeScript

interface EventPayload {

type: 'MOVE_REQUEST_SENT';

tick: number;

playerId: string;

direction: 'UP';

timestamp: number;

}

### **Benefits**

- Loose coupling
- Easy debugging
- Replayable simulations
- Visualization can subscribe independently
- AI tutor can observe without interfering

### **6\. Simulation State Model**

### **Global State**

TypeScript

interface SimulationState {

tick: number;

arena: ArenaState;

players: PlayerState\[\];

bot: BotState;

bombs: BombState\[\];

effects: EffectState\[\];

network: NetworkState;

}

### **Player State**

TypeScript

interface PlayerState {

id: string;

position: { x: number; y: number };

direction: Direction;

lives: number;

bombs: number;

}

### **Network State**

TypeScript

interface NetworkState {

latency: number;

packetLoss: number;

jitter: number;

pendingPackets: Packet\[\];

}

### **7\. Distributed Systems Core**

### **7.1 Server Authority**

### **Concept**

The client requests movement.

The server validates movement.

The world updates only after validation.

### **Simulation Flow**

Player presses UP

Client sends request

Server validates

World state changes

Client receives update

### **Educational Outcome**

User understands:

- The client does not own the world.
- The server is the source of truth.
- Requests can be rejected.

### **7.2 State Synchronization**

### **Concept**

Multiple clients must see the same world.

### **Visualization**

Client A

Server

Client B

World Update Broadcast

### **7.3 Latency**

### **Concept**

Messages take time to travel.

### **Implementation**

TypeScript

setTimeout(() => {

deliverPacket(packet);

}, networkState.latency);

### **Visualization**

- Packet leaves client
- Packet travels
- Packet reaches server
- Response travels back
- World updates

### **7.4 Client Prediction**

### **Concept**

Client predicts the result before server confirmation.

### **Flow**

Player presses UP

Client moves immediately

Server responds later

Position confirmed or corrected

### **Visualization**

- Solid character = predicted
- Ghost character = server position
- Correction arrow = reconciliation

### **7.5 Server Reconciliation**

### **Concept**

Client prediction differs from server truth.

### **Implementation**

TypeScript

if (predictedPosition !== serverPosition) {

animateCorrection(predictedPosition, serverPosition);

}

### **7.6 Packet Loss**

### **Concept**

Some messages never arrive.

### **Implementation**

TypeScript

if (Math.random() < packetLoss) {

dropPacket(packet);

}

### **Visualization**

- Packet fades out
- Red X appears
- World does not update

### **7.7 Tick Loop**

### **Concept**

Server updates the world at fixed intervals.

### **Visualization**

Tick 120

Tick 121

Tick 122

Tick 123

A pulse indicator shows the server clock.

### **8\. Bot System**

### **Purpose**

The bot is not an AI opponent.

It is a scripted actor used to demonstrate concepts.

### **Scripted Path**

TypeScript

const lessonPath = \[

'UP',

'UP',

'LEFT',

'PLACE_BOMB',

'WAIT',

'RIGHT'

\];

### **Benefits**

- Predictable demonstrations
- Easy debugging
- Repeatable lessons
- No AI complexity

### **9\. File Structure**

src/

├── app/

├── components/

│ ├── Arena/

│ ├── HUD/

│ ├── LessonPanel/

│ ├── PacketFlow/

│ └── Dialogue/

├── features/

│ ├── lessons/

│ ├── simulation/

│ ├── visualization/

│ └── tutor/

├── shared/

│ ├── types/

│ ├── constants/

│ └── events/

├── assets/

└── hooks/

### **10\. State Management**

### **Store Structure (Zustand)**

TypeScript

interface AppStore {

simulation: SimulationState;

lesson: LessonState;

ui: UIState;

tutor: TutorState;

actions: AppActions;

}

### **Separation**

| **Store**  | **Contains** |
| ---------- | ------------ |
| simulation | Arena state  |
| ---        | ---          |
| lesson     | Progress     |
| ---        | ---          |
| ui         | Panels       |
| ---        | ---          |
| tutor      | Messages     |
| ---        | ---          |

### **11\. Performance Considerations**

- Canvas rendering: Phaser handles arena rendering.
- React UI: overlays and panels.
- Memoized selectors: prevent unnecessary re-renders.
- Event batching: multiple events processed per tick.
- Animation queue: packet animations run independently.

### **12\. Security & Reliability**

### **MVP**

- No authentication
- No persistent user data
- No external multiplayer connections
- Local deterministic simulation

### **AI Safety**

- Claude receives limited context.
- No arbitrary code execution.
- No direct state mutation.
- Responses sanitized before display.

### **13\. Debugging Tools**

### **Developer Overlay**

Tick: 120

Latency: 300ms

Pending Packets: 2

Packet Loss: 0%

Current Lesson: Server Authority

Current Step: 2

### **Event Log**

\[120\] INPUT_RECEIVED

\[120\] MOVE_REQUEST_SENT

\[121\] SERVER_VALIDATED

\[122\] WORLD_UPDATED

### **14\. Extensibility**

### **Adding a New Lesson**

To add a new distributed systems concept:

- Create a lesson definition.
- Add triggers.
- Add visualizations.
- Add tutor prompts.
- Reuse existing simulation.

### **No New Engine Required**

The same arena can teach:

- Latency
- Packet loss
- Consistency
- Replication
- Ordering
- Tick loops

### **15\. Deployment Architecture**

Vercel

React + Phaser App

Client Browser

Simulation + UI

Claude API

Tutor Responses

### **MVP Deployment**

- Single frontend application
- No backend required for simulation
- Optional serverless function for Claude API

### **16\. Architecture Decisions**

| **Decision**             | **Reason**                      |
| ------------------------ | ------------------------------- |
| Deterministic simulation | Repeatable lessons              |
| ---                      | ---                             |
| Scripted bot             | Reduce complexity               |
| ---                      | ---                             |
| Event bus                | Loose coupling                  |
| ---                      | ---                             |
| Separate lesson engine   | Easy expansion                  |
| ---                      | ---                             |
| Claude as tutor only     | Reliable gameplay               |
| ---                      | ---                             |
| Phaser + React           | Best separation of arena and UI |
| ---                      | ---                             |

### **17\. MVP Implementation Order**

- Arena rendering
- Grid movement
- Tick loop
- Event bus
- Lesson engine
- Packet visualization
- Dialogue system
- Claude tutor integration
- Lesson 1 completion flow

### **18\. Final Architecture Summary**

### **The architecture is intentionally simple:**

- Simulation Engine creates deterministic world behavior.
- Lesson Engine controls educational progression.
- Visualization Engine exposes invisible system operations.
- AI Tutor provides adaptive explanations.
- UI Layer presents everything cleanly.

This separation is what makes the project scalable.

New distributed systems concepts can be added as lessons, not as entirely new games.

That is the key architectural insight:

Distribomb is a reusable simulation platform with pluggable educational modules.