# Output Preview
<img width="500" alt="4" src="https://github.com/user-attachments/assets/c9d38401-1165-4cb6-bec5-7f66bd1d619a" />

### Artwork's Title: Who's that? 
<img width="500" height="750" alt="1" src="https://github.com/user-attachments/assets/f5a7a007-784a-40c4-970b-ccc8acd27a16" /> <br>

<img width="500" height="750" alt="2" src="https://github.com/user-attachments/assets/b52e2033-f8a0-4ebc-9734-0c21940911f2" /> <br>

<img width="500" alt="3" src="https://github.com/user-attachments/assets/25713514-2c16-4389-bb6e-4e8b673b4c9e" />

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
To overcome single-domain GAN rigidity and apply imaginative effects onto personal photography, I conducted a comparative study across two modern models using the similar natural-language prompt and style/content reference images: <br>
| Evaluation Dimension | Model 1: ByteDance USO | Model 2: Gemini Image Generation |
| :--- | :--- | :--- |
| **Conditioning Mechanism** | Multimodal text-prompt + Image Input + Reference Style Image Conditioning with tunable parameters | Multimodal text-prompt + Image Input + Reference Style Image Conditioning |
| **Reference Fidelity** | **High:** Preserves structural layout and transfers the reference image's visual style with strong accuracy | **High:** Prioritises semantic adherence to the text prompt over strict palette and structural transfer from the reference images |
| **Colour & Aesthetic Behaviour** | Closely adopts the colour grading and brushwork of the target style reference | Retains more of the original photograph's natural colour scheme while integrating prompted elements |
| **Creative "Control"** | **High Parameter Control:** Explicit generation controls for deterministic tuning, constrained by input token limits | **High Generative Freedom:** Requires less manual parameter guidance, allowing the model to autonomously interpret ambiguous visual details |

### Model 1's Settings, Inputs and Outputs 
Prompt: A young woman in a beige cap, cream crochet vest, dark denim midi skirt, white sneakers, and a brown leather shoulder bag bends forward beside the thick roots of an old park tree, looking down in quiet curiosity at dense clusters of soft white dandelion fluff resting heavily on the mossy earth, rendered in a luminous Studio Ghibli and Makoto Shinkai anime illustration style with delicate ink linework, lush painterly grass, and dappled morning light.<br>
Number of Steps: 25<br>
Guidance: 4<br>
Seed (-1 for random): -1<br>
**Content Reference Img**<br>
<img width="350" alt="photo_4_2026-11-21_15-02-37" src="https://github.com/user-attachments/assets/0a10f776-955c-48b0-b573-34ba23bad36c" /><br>

**Style Reference Img**<br> 
<img width="350" alt="Reference Style Image" src="https://github.com/user-attachments/assets/7b9eb550-a9da-40aa-ba07-e6754a3a8f31" /><br>

**Output Img**<br>
<img width="350" alt="Output_USO" src="https://github.com/user-attachments/assets/f73447de-9ff0-4bde-8cc6-b8ffd49877bc" /><br>

### Model 2's Settings, Inputs and Outputs 
Prompt: Generate for me A four-panel anime comic grid divided into four rows, illustrating a continuous story of a young woman in a beige cap, cream crochet vest, dark denim skirt, white sneakers, and a brown leather crossbody bag beside an old park tree covered in white dandelion fluff. In the top panel, she bends forward near the tree roots, gazing thoughtfully at dense white dandelion seeds resting heavily on the mossy earth. In the second panel, she crouches low and sweeps her right hand near the ground to fan the fluff upward, while the heavy seeds barely lift from the soil. In the third panel, she crouches quietly with her hand held gently near her shoulder in a calm, centered posture as a few glowing white dandelion seeds begin floating upward in soft spirals. In the bottom panel, she stands upright beside the tree trunk, looking with quiet awe and a gentle smile at her raised open hand as luminous dandelion seeds drift high into the golden sunlit sky. Rendered in a dreamy Studio Ghibli and Makoto Shinkai anime illustration style where reality and imagination merge, featuring delicate ink linework, warm morning sunbeams, and lush painterly park foliage across all four panels.

**Content Reference Img**<br>
<img width="350" alt="Input Image" src="https://github.com/user-attachments/assets/31294b08-c1e5-4cb5-bd43-9a34eb254acd" /><br>

**Style Reference Img**<br> 
<img width="350" alt="Reference Style Image" src="https://github.com/user-attachments/assets/f0f8f4e7-2bbf-48fa-bad7-005868c1520c" /><br>
<img width="350" alt="Output_USO" src="https://github.com/user-attachments/assets/3c121cd2-84e9-45c2-905e-fec7798f456a" />

**Output Img**<br>
<img width="350" alt="Output_Gemini" src="https://github.com/user-attachments/assets/23d2431c-3766-4c71-bf50-6b0c2be3d146" /><br>

# References
- Reynolds, C. W. (1987). Flocks, herds and schools: A distributed behavioral model. ACM SIGGRAPH Computer Graphics, 21(4), 25–34.
- Isola, P., Zhu, J. Y., Zhou, T., & Efros, A. A. (2017). Image-to-Image Translation with Conditional Adversarial Networks (pix2pix). CVPR.
- ByteDance Research. USO: Unified Style and Subject-Driven Generation. https://github.com/bytedance/USO

# AI Acknowledgments 
In accordance with academic integrity and transparency guidelines, the following generative AI tools were used during the development of this project:
- **GitHub Copilot (in Visual Studio Code):** Used as an interactive learning aid to explain existing code logic, understand unfamiliar syntax, and debug errors. All final code implementation and architecture decisions were verified by the author.
- **Google Gemini:** Used to structure and refine the wording of this `README.md` documentation.

# Original Author Contributions 
All conceptual framing, artistic narratives, personal reflections, experimental design, and critical analyses presented in this document are entirely my own original work.

