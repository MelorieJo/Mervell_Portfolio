# Output Preview
## Images of Digital Artworks (Boids Painting)

### Title: Blue Rose
<img width="782" height="815" alt="blue_rose" src="https://github.com/user-attachments/assets/4116126a-71d4-4d91-b3aa-4eefb5af5b3e" />

### Title: Watersplashes
<img width="777" height="811" alt="watersplashes" src="https://github.com/user-attachments/assets/462289ac-6c63-4ffe-88a6-48a7ac8e4cca" />

### Title: Transition zone in the Ocean
<img width="776" height="807" alt="ocean_transition" src="https://github.com/user-attachments/assets/6b99ed9a-225a-45cc-81d9-a9ebbefbda3b" />

## Video of a creation process (Sped up 8 times)
https://github.com/user-attachments/assets/1581800d-3559-4669-b60b-520aaea35f3d

# About the work
## Artistic Concept 
These paintings explores the push-and-pull tension of anxious and avoidant behaviours within human relationships. Rather than following a pre-scripted path, each visual trace emerges organically from competing desires for closeness and independence, coupled with the artist's real-time emotional state and interactive decisions. Every rendered canvas is a one-of-a-kind artifact shaped by the balance of forces active during the creation process. 
## Technical Implementation
- Reynolds' Steering Behaviours: Implements autonomous agents governed by Newtonian force accumulation, balancing the three following local neighbourhood rules
  1. Separation: Repulsive steering when neighbours breach a minimum-personal space radius (modelling avoidant withdrawal)
  2. Cohesion: Attractive steering toward the local flock centroid (modelling anxious proximity seeking)
  3. Alignment: Velocity matching across neighbouring agents to sustain collective flow
- Momentum function was used to apply velocity limits and drag damping so trajectories curve organically like brushstrokes
     
# AI Acknowledgments 
In accordance with academic integrity and transparency guidelines, the following generative AI tools were used during the development of this project:
- **GitHub Copilot (in Visual Studio Code):** Used as an interactive learning aid to explain existing code logic, understand unfamiliar syntax, and debug errors. All final code implementation and architecture decisions were verified by the author.
- **Google Gemini:** Used to structure and refine the wording of this `README.md` documentation.

# Original Author Contributions 
All conceptual framing, artistic narratives, personal reflections, experimental design, and critical analyses presented in this document are entirely my own original work.
