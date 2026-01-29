# Quiz: ZT Brand Identity Mastery

Test your understanding of ZT brand guidelines. Each question has detailed explanations.

---

## Question 1: Color Usage

You're building a primary CTA button. Which approach is correct?

A) `className="bg-purple-500 hover:bg-purple-600"`
B) `className="bg-primary hover:bg-primary/90"`
C) `className="bg-[#8B5CF6] hover:bg-[#7C3AED]"`
D) `style={{ backgroundColor: '#8B5CF6' }}`

<details>
<summary>Answer</summary>

**B) `className="bg-primary hover:bg-primary/90"`**

**Why?**
Design tokens (`primary`) are the single source of truth. If the brand color changes, only the token definition changes—not every component.

**Why not the others?**
- A) `purple-500` is a Tailwind default, not our brand color
- C) Hardcoded hex values can't be updated centrally
- D) Inline styles break the design system and are harder to maintain

**Example of token benefit:**
```tsx
// If brand color changes from #8B5CF6 to #6366F1:
// Option B: Change ONE file (design-tokens.json)
// Option C: Find and replace across EVERY file
```

</details>

---

## Question 2: Dark Mode Implementation

How should you implement dark mode in ZT components?

A) Use separate files: `Button.tsx` and `ButtonDark.tsx`
B) Use CSS media query `@media (prefers-color-scheme: dark)`
C) Use semantic tokens that automatically adapt: `bg-background text-foreground`
D) Add conditional checks: `isDarkMode ? '#0A0A0A' : '#FFFFFF'`

<details>
<summary>Answer</summary>

**C) Use semantic tokens that automatically adapt: `bg-background text-foreground`**

**Why?**
Semantic tokens like `background` and `foreground` are defined for both light and dark modes. The theme system handles the switching automatically.

**How it works:**
```css
/* In your CSS/Tailwind config */
:root {
  --background: #FFFFFF;
  --foreground: #0A0A0A;
}
.dark {
  --background: #0A0A0A;
  --foreground: #FAFAFA;
}
```

```tsx
// Component uses semantic tokens
<div className="bg-background text-foreground">
  {/* Automatically correct in both modes */}
</div>
```

**Why not the others?**
- A) Duplicates code, maintenance nightmare
- B) Can't be controlled by user preference toggle
- D) Every component needs conditional logic

</details>

---

## Question 3: Typography Choices

What font should be used for the main heading on ZT portfolio?

A) Roboto Bold
B) JetBrains Mono Bold
C) Inter SemiBold/Bold
D) System font stack

<details>
<summary>Answer</summary>

**C) Inter SemiBold/Bold**

**Why?**
According to ZT design tokens:
- **Headings**: Inter, weight 600-700
- **Body**: Inter, weight 400
- **Code**: JetBrains Mono, weight 400

**Usage:**
```tsx
<h1 className="font-sans font-bold text-4xl">
  Hello, I'm ZT
</h1>
```

**Why Inter?**
- Highly legible at all sizes
- Modern, clean aesthetic
- Excellent for both headings and body
- Great support for numeric data

</details>

---

## Question 4: Voice & Tone Scenario

You need to write an error message for a failed form submission. Which is correct?

A) "Oops! Something went wrong! Please try again!"
B) "Error: Form submission failed. Check inputs."
C) "Something went wrong. Please check your information and try again."
D) "We couldn't submit your form. Don't worry—just verify your details and resubmit."

<details>
<summary>Answer</summary>

**C) "Something went wrong. Please check your information and try again."**

**Why?**
- No exclamation points (ZT voice guideline)
- Direct and clear (active voice)
- Helpful without being overly casual
- Concise—no filler words

**Analysis of others:**
- A) Too many exclamation points, "Oops" is too casual
- B) Too terse, robotic, unhelpful
- D) "Don't worry" is filler, slightly patronizing

**ZT voice principles applied:**
- Professional ✅
- Approachable ✅
- Direct ✅
- No exclamation points ✅

</details>

---

## Question 5: Component Pattern

You're creating a navigation component. Which technology combination is correct?

A) Bootstrap Navbar + jQuery for mobile menu
B) Tailwind CSS + Framer Motion + Lucide icons
C) CSS Modules + React Spring + Font Awesome
D) Styled-components + CSS animations + Material Icons

<details>
<summary>Answer</summary>

**B) Tailwind CSS + Framer Motion + Lucide icons**

**Why?**
According to ZT tech stack rules:
- ✅ **MUST USE**: Tailwind CSS, Framer Motion, Lucide React
- ❌ **FORBIDDEN**: jQuery, Bootstrap, styled-components, Font Awesome

**Example:**
```tsx
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4">
      <span className="font-bold text-xl">ZT</span>
      <motion.button
        whileHover={{ scale: 1.05 }}
        className="p-2"
      >
        <Menu className="w-6 h-6" />
      </motion.button>
    </nav>
  );
}
```

</details>

---

## Question 6: Animation Timing

What's the recommended animation duration for a button hover effect?

A) 500ms - noticeable and smooth
B) 200-300ms - quick but perceivable  
C) 50ms - instant feedback
D) 1000ms - elegant and luxurious

<details>
<summary>Answer</summary>

**B) 200-300ms - quick but perceivable**

**Why?**
According to ZT animation guidelines:
- **Micro-interactions**: 200-300ms
- **Page transitions**: 300-500ms
- **Easing**: `ease-out` for entrances

**The psychology:**
- Under 100ms feels instant (no animation perceived)
- 200-300ms feels responsive yet smooth
- Over 400ms feels sluggish for micro-interactions

**Example:**
```tsx
<motion.button
  whileHover={{ scale: 1.02 }}
  transition={{ duration: 0.2, ease: "easeOut" }}
>
  Get Started
</motion.button>
```

</details>

---

## Question 7: True or False

"ZT brand allows exclamation points in button labels to convey excitement."

<details>
<summary>Answer</summary>

**False**

**Explanation:**
ZT voice guidelines explicitly forbid exclamation points in UI copy. This applies to:
- Button labels
- Error messages
- Success messages
- Headings

**Why?**
Exclamation points feel:
- Desperate ("Buy Now!")
- Unprofessional ("Welcome!")
- Salesy ("Sign Up Today!")

**ZT alternative:**
Convey confidence through word choice, not punctuation.
- ❌ "Get Started!"
- ✅ "Get Started"

</details>

---

## Question 8: Spacing Decisions

You need padding for a card component. Which value aligns with ZT design tokens?

A) `p-5` (20px)
B) `p-6` (24px)
C) `p-7` (28px)
D) `p-[22px]`

<details>
<summary>Answer</summary>

**B) `p-6` (24px)**

**Why?**
ZT design tokens specify:
- **Base unit**: 4px
- **Card padding**: 1.5rem (24px)

24px = 6 × 4px (follows the base unit)

**Why not others?**
- A) 20px doesn't align with 4px grid
- C) 28px doesn't align with 4px grid
- D) Arbitrary values break the system

**Tailwind space scale (4px base):**
- `p-4` = 16px
- `p-5` = 20px (not on 4px grid!)
- `p-6` = 24px ✅
- `p-8` = 32px

</details>

---

## Question 9: Scenario - Component Creation

You're asked to create a "testimonial card" component. What's the correct approach?

A) Build from scratch with custom styles
B) Check `assets/components/Card.tsx` first, then customize
C) Copy styles from another portfolio site
D) Use a third-party component library

<details>
<summary>Answer</summary>

**B) Check `assets/components/Card.tsx` first, then customize**

**Why?**
The brand identity skill includes pre-built components that are already brand-compliant. Using them ensures:
- Consistent styling
- Correct tokens used
- Proper animation patterns
- Faster development

**Workflow:**
1. Check if `Card.tsx` exists in `assets/components/`
2. Use it as the base
3. Customize content only

**Example:**
```tsx
import { Card } from '@/components/ui/Card';

export function TestimonialCard({ quote, author }) {
  return (
    <Card>
      <blockquote className="text-lg italic">"{quote}"</blockquote>
      <p className="text-muted-foreground mt-4">— {author}</p>
    </Card>
  );
}
```

</details>

---

## Question 10: Brand Consistency Check

Which of these violates ZT brand guidelines?

A) Using `text-muted-foreground` for secondary text
B) Importing icons from `lucide-react`
C) Adding a Bootstrap grid system for layout
D) Animating with Framer Motion

<details>
<summary>Answer</summary>

**C) Adding a Bootstrap grid system for layout**

**Why?**
Bootstrap is on the FORBIDDEN list:
- Conflicts with Tailwind CSS
- Different design system values
- Adds unnecessary bloat
- Breaks visual consistency

**The other options are correct:**
- A) `text-muted-foreground` is a ZT semantic token ✅
- B) Lucide React is the required icon library ✅
- D) Framer Motion is required for animations ✅

**What to use instead of Bootstrap grid:**
```tsx
// Tailwind CSS grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Cards */}
</div>
```

</details>

---

## Scoring Guide

| Score | Assessment |
|-------|------------|
| 10/10 | Brand Expert - Ready to create on-brand content |
| 8-9/10 | Proficient - Review missed concepts |
| 6-7/10 | Developing - Re-read LEARNING.md |
| <6/10 | Beginner - Start with EXAMPLES.md walkthroughs |
