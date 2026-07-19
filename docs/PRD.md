# **Distribomb**

## **Product Requirements Document (PRD)**

**Version:** v1.0 MVP

**Status:** Design Phase

**Author:** Angelina Deol

# **1\. Vision**

## **Mission**

Create an interactive educational platform that teaches core distributed systems concepts through short, playable simulations instead of traditional lectures.

Rather than reading documentation or watching videos, users discover concepts by interacting with a deterministic game environment where every action visualizes what is happening inside a distributed system.

The arena is the medium.

The lesson is the product.

# **2\. Product Goals**

### **Primary Goal**

Help CS students intuitively understand distributed systems by experiencing them rather than memorizing definitions.

### **Secondary Goal**

Demonstrate strong software engineering skills through:

- Systems architecture
- State management
- Event-driven design
- Interactive visualization
- Educational product design
- Component architecture
- AI-assisted tutoring

### **Success Criteria**

A user should finish Lesson 1 and confidently explain:

- What a client is
- What a server is
- Why the server owns the truth
- Why clients send requests instead of changing the world directly

without reading documentation.

# **3\. Target Audience**

Primary

- CS Students
- Software Engineering Students
- Systems Programming learners

Secondary

- Interview preparation
- Recruiters evaluating engineering projects
- Engineers learning networking fundamentals

# **4\. Product Philosophy**

The project should never feel like:

- Reading a textbook
- Watching a tutorial
- Clicking through slides

Instead it should feel like:

A small interactive science experiment.

Every lesson should encourage curiosity.

Players should observe first.

Theory comes second.

# **5\. Core Learning Model**

Every lesson follows the same educational loop.

Observe

↓

Interact

↓

Predict

↓

Visualize

↓

Explain

↓

Challenge

↓

Complete

Example

Player presses UP.

Character doesn't move.

Player asks

"Why?"

The game visualizes the packet.

Robot explains.

Player immediately tries again.

# **6\. MVP Scope**

Included

- Landing Page
- Lesson Select
- One Playable Lesson
- Packet Animation
- AI Tutor
- Progress Tracking
- Completion Screen

Not Included

- Multiplayer
- Real networking
- User authentication
- Inventory
- Cosmetics
- Leaderboards
- Save files
- Complex AI
- Combat

# **7\. Gameplay Philosophy**

The arena is not a competitive game.

It is a sandbox.

There are:

- No enemies
- No time pressure
- No scores

The player experiments with systems.

The arena exists only to make invisible networking concepts visible.

# **8\. Core Architecture**

Player Input

↓

Lesson Engine

↓

Simulation Engine

↓

Visualization Engine

↓

AI Tutor

↓

Player Feedback

Every layer has a single responsibility.

# **9\. System Components**

## **UI Layer**

Responsible for

- Rendering
- HUD
- Buttons
- Dialogue
- Animations

No game logic.

## **Simulation Engine**

Responsible for

- Player movement
- Bot movement
- Arena state
- Bomb placement
- Tick updates

No educational logic.

## **Lesson Engine**

Responsible for

- Objectives
- Progress
- Triggers
- Completion conditions
- Unlocking lessons

The lesson engine controls the simulation.

## **Visualization Engine**

Responsible for

Showing

- Packet flow
- Server validation
- State synchronization
- Tick progression
- Network latency
- World updates

This is the educational heart of the product.

## **AI Tutor**

Claude receives

- Current lesson
- Current step
- User action
- Current simulation state

Claude responds with

- Hints
- Questions
- Explanations
- Analogies
- Interview insights

Claude never controls gameplay.

# **10\. Distributed Systems Curriculum**

## **Lesson 1**

Server Authority

Concept

The client requests.

The server decides.

Visualization

YOU

↓

MOVE REQUEST

↓

SERVER

↓

WORLD UPDATE

↓

YOU

## **Lesson 2**

State Synchronization

Two clients.

One shared world.

Visualize world updates.

## **Lesson 3**

Latency

Introduce

100ms

300ms

500ms

Watch delayed packets.

## **Lesson 4**

Client Prediction

Player moves instantly.

Ghost position appears.

Server corrects later.

## **Lesson 5**

Server Reconciliation

Prediction differs.

Smooth correction animation.

## **Lesson 6**

Packet Loss

Drop

30%

of packets.

Observe failures.

## **Lesson 7**

Event Ordering

Both players

Place bomb.

Who wins?

Server determines order.

## **Lesson 8**

Tick Loops

Slow server

30Hz

Fast server

60Hz

Observe simulation differences.

## **Lesson 9**

Replication

One world.

Many clients.

Watch updates broadcast.

## **Lesson 10**

Scaling

Multiple arenas.

Match Manager visualization.

One server.

Many games.

# **11\. UI Principles**

The interface should communicate

Playfulness

Curiosity

Clarity

Never complexity.

## **Inspiration**

- Clash Royale
- Brawl Stars
- Monument Valley
- Human Resource Machine
- Portal

Not

- Hacker UI
- Matrix
- Cyberpunk
- Terminal aesthetics

## **Design Language**

Large rounded cards

Friendly characters

Bright environments

Soft shadows

Smooth animations

Minimal text

Illustrations over paragraphs

# **12\. Visual Identity**

Primary

Royal Blue

Accent

Orange

Background

Warm Cream

Arena

Bright Green

Highlights

Gold

Typography

Fredoka

Outfit

Nunito

# **13\. UX Principles**

Never lecture.

Always demonstrate.

If a concept can be animated,

animate it.

If it can be experienced,

never explain first.

# **14\. Core Interaction Pattern**

Every lesson follows

Goal

↓

Player Action

↓

Unexpected Result

↓

Question

↓

Visualization

↓

Explanation

↓

Experiment

↓

Lesson Complete

# **15\. AI Tutor Behavior**

Claude should act like

A patient teaching assistant.

Never dump information.

Instead

Ask questions.

Guide discovery.

Celebrate correct reasoning.

Provide real-world analogies.

Examples

Minecraft

Discord

Google Docs

Banking

Uber

Cloud Storage

# **16\. Technical Stack**

Frontend

- React
- TypeScript
- Phaser
- TailwindCSS

Animation

- Motion

State

- Zustand

AI

- Claude API

Hosting

- Vercel

# **17\. Engineering Architecture**

src/

app/

components/

features/

arena/

lessons/

simulation/

visualization/

tutor/

shared/

assets/

hooks/

# **18\. Development Phases**

## **Phase 1 - Foundation**

Deliverables:

- Project scaffolding
- Component library
- Design system
- Asset integration
- Home screen
- Lesson selection
- Navigation
- Basic state management

Goal:

- Establish the visual identity and reusable UI foundation.

## **Phase 2 - Simulation Engine**

Deliverables:

- Tile-based arena
- Grid movement
- Player character
- Teacher bot
- Arena rendering
- Fixed tick loop
- Basic interactions

Goal:

- Create a deterministic sandbox where lessons can take place.

## **Phase 3 - Lesson Engine**

Deliverables:

- Lesson state machine
- Step progression
- Objectives
- Trigger system
- Completion conditions
- Lesson unlock flow

Goal:

- Separate educational sequencing from gameplay logic.

## **Phase 4 - Visualization Engine**

Deliverables:

- Packet flow animations
- Request/response diagrams
- State update visualization
- Tick indicator
- Network event overlays

Goal:

- Make invisible distributed systems concepts visible and intuitive.

## **Phase 5 - AI Tutor**

Deliverables:

- Claude integration
- Context builder
- Hint system
- Socratic questioning
- Adaptive explanations
- "Explain differently" options

Goal:

- Personalize learning without controlling gameplay.

## **Phase 6 - Lesson 1: Server Authority**

Deliverables:

- Complete playable lesson
- Interactive prompts
- Guided discovery
- Completion flow
- Knowledge recap

Goal:

- Ship the first end-to-end educational experience.

## **Phase 7 - Polish & Launch**

Deliverables:

- Animations
- Sound effects
- Accessibility improvements
- Responsive layouts
- README
- Architecture diagrams
- Demo GIFs
- Deployment

Goal:

- Publish a polished portfolio-ready project.

# **19\. Future Roadmap**

Once the foundation is complete, future lessons become **content**, not new systems.

Potential modules include:

- CAP Theorem (consistency vs. availability through gameplay tradeoffs)
- Leader election (players compete to become coordinator)
- Consensus (simplified Raft-inspired voting puzzles)
- Sharding (split the world into regions managed independently)
- Distributed caching (visualize cache hits and misses)
- Load balancing (route simulated clients across multiple servers)
- Eventual consistency (watch clients temporarily disagree before converging)

This architecture is intentionally designed so that new concepts plug into the existing simulation, visualization, and tutoring engines instead of requiring a new game each time.