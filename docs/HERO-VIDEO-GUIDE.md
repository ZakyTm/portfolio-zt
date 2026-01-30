# Hero Video Generation Guide 🎬

> Create an eye-catching background video for your portfolio hero section.

---

## 🎯 Video Concept

For a developer portfolio, you want something:
- **Subtle & Professional** — not distracting from your content
- **Tech/Abstract Theme** — code, particles, data flow, circuits
- **Dark with Accent Colors** — matches your purple/violet brand
- **Seamless Loop** — 5-10 seconds that loops perfectly

---

## 🛠️ AI Video Generation Tools

### Option 1: Google Veo 2 (via Flow/Wisk)

**Access:** https://labs.google/flow or https://labs.google/fx

**Best For:** High-quality, cinematic backgrounds

### Option 2: Runway ML

**Access:** https://runwayml.com (Gen-3 Alpha)

**Best For:** Motion control, image-to-video

### Option 3: Pika Labs

**Access:** https://pika.art

**Best For:** Stylized, artistic effects

### Option 4: Luma Dream Machine

**Access:** https://lumalabs.ai/dream-machine

**Best For:** Realistic motion, good free tier

---

## ✨ Recommended Prompts

### Style A: Particle Flow (My Recommendation)

```
Abstract digital particles flowing through deep space, 
violet and purple light streaks, 
subtle glowing orbs connecting with thin luminescent lines,
dark navy background,
slow ethereal movement,
cinematic, 4K, seamless loop
```

### Style B: Code/Matrix Aesthetic

```
Streams of glowing code symbols raining down,
purple and cyan accent lights,
bokeh effect with floating hexagons,
dark background transitioning to deep violet,
smooth slow motion,
tech/futuristic atmosphere,
seamless loop, 4K quality
```

### Style C: Neural Network / Data Flow

```
Abstract neural network visualization,
glowing nodes connected by flowing light pulses,
deep purple and electric violet color palette,
black background with subtle gradient,
particles flowing between connection points,
smooth camera drift, 
cinematic tech aesthetic, 4K, loopable
```

### Style D: Geometric Abstract

```
Floating 3D geometric shapes slowly rotating,
glowing edges in violet and magenta,
translucent wireframe cubes and spheres,
dark atmospheric fog,
depth of field blur effect,
minimal, elegant, modern tech vibe,
seamless loop, 4K
```

---

## 📐 Specifications

| Setting | Value |
|---------|-------|
| **Duration** | 5-10 seconds (loop) |
| **Resolution** | 1920x1080 or 4K |
| **Aspect Ratio** | 16:9 (landscape) |
| **Format** | MP4 or WebM |
| **File Size** | < 5MB (compressed) |

---

## 🖼️ Image-to-Video Workflow

If you want more control, start with an image:

### Step 1: Generate a Still Image

Use Midjourney, DALL-E, or my generate_image tool:

**Prompt for base image:**
```
Abstract digital landscape with flowing particles,
deep purple and violet gradient background,
glowing data streams and light orbs,
tech aesthetic, futuristic, dark mode,
cinematic lighting, 4K, wide angle
```

### Step 2: Animate with Video Tool

Upload the image to:
- **Runway** (Image + Motion brush)
- **Pika** (Image-to-video)
- **Luma** (End frame control)

Add motion prompt:
```
Slow particle drift, gentle camera pan, 
subtle pulsing light, seamless loop
```

---

## 🔧 Integration Steps

### Step 1: Place Video File

```
public/
  videos/
    hero-bg.mp4      ← Your video here
```

### Step 2: Update Hero Component

I'll add the video background with proper styling:
- Dark overlay (so text is readable)
- Autoplay, muted, loop
- Object-fit: cover
- Mobile fallback image

---

## 💡 Pro Tips

1. **Keep it subtle** — Background should complement, not compete
2. **Use overlay** — 40-60% dark overlay ensures text readability
3. **Compress well** — Use HandBrake or FFmpeg to reduce file size
4. **WebM format** — Smaller than MP4, good browser support
5. **Provide fallback** — First frame as image for slow connections

---

## 🎬 Quick Start

**Easiest path:**

1. Go to https://pika.art (free tier available)
2. Use **Style A prompt** above
3. Generate 5-second video
4. Download and compress
5. Tell me the filename and I'll integrate it

---

## Need an Image First?

I can generate a still image now that you can use as:
1. A reference for the video generation
2. An input for image-to-video tools
3. A fallback poster for the video

**Want me to generate sample images?** Just say yes!
