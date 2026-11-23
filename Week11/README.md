# Output Preview
<img width="810" height="1155" alt="4" src="https://github.com/user-attachments/assets/c9d38401-1165-4cb6-bec5-7f66bd1d619a" />

### Artwork's Title: Who's that? 
<img width="934" height="899" alt="1" src="https://github.com/user-attachments/assets/f5a7a007-784a-40c4-970b-ccc8acd27a16" />
<img width="935" height="985" alt="2" src="https://github.com/user-attachments/assets/b52e2033-f8a0-4ebc-9734-0c21940911f2" />
<img width="937" height="548" alt="3" src="https://github.com/user-attachments/assets/25713514-2c16-4389-bb6e-4e8b673b4c9e" />

# About the work (Neural Style Transfer)
## Creative & Technical Objective 
Building on the class materials, I first evaluated a "edges2pikachu" model where 2D contour sketches are translated into cartoon Pikachu illustrations. After facing creative constraints, I independently investigated modern multimodal architectures to project imaginative visual effects onto real photographs in ways impossible to capture physically in real time. 

## Stage 1: In-class GAN Sketch-to-Image / Pikachu Comic Strip
Strengths: 
- Provided immediate and sketchable customisation for single character ideation. Small changes to 2D input contours rapidly yield consistent comic-style variations.

Limitations:
- Low Controllability: The generator's learned weights are locked to a limited training distribution, lowering the range of customisation possibilities. 
- Opaque Training Dataset: To achieve predictable results, repeated trial-and-error sketching is required to understand the model's comic-style variations.
- Domain Rigidity: The model cannot generalise beyond its single target character or support multi-subject scenes.
## Stage 2: Independent Exploration / Dandelions Comic Strip
To overcome single-domain GAN rigidity and apply imaginative effects onto personal photography, I conducted a comparative study across two modern models using the same natural-language prompt and style/content reference images:
