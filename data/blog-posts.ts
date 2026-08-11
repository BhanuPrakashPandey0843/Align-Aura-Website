import type { BlogPost } from "@/types/blog";
import { getCategoryBySlug } from "@/data/blog-categories";

// Sample editorial content for the AlignAura Journal. Written for the
// brand's actual offerings (Vastu, Numerology, Numero-Vastu) rather than
// placeholder text — this is the interim "backend" until posts are
// authored through /admin and stored in Firestore.
//
// `content` uses a light markup convention rendered by
// components/blog/ArticleContent.tsx:
//   "## heading"   -> subheading
//   "> quote"      -> pull quote
//   "- tip"        -> highlight / tip list item (consecutive lines group)
//   blank line     -> paragraph break
const RAW_POSTS: Array<Omit<BlogPost, "category"> & { categorySlug: string }> = [
  {
    id: "post-1",
    slug: "energy-of-your-home",
    title: "How the Energy of Your Home Shapes Your Everyday Life",
    excerpt:
      "A practical guide to understanding how the layout, direction, and flow of your home quietly influence your mood, focus, and relationships.",
    coverImageUrl: null,
    categorySlug: "vastu",
    status: "published",
    authorName: "Ananya Rao",
    createdAt: "2026-08-04T09:00:00.000Z",
    updatedAt: "2026-08-04T09:00:00.000Z",
    publishedAt: "2026-08-04T09:00:00.000Z",
    content: `Most of us think of our homes as backdrops — the fixed setting our lives happen inside of. Vastu asks a different question: what if the setting isn't fixed at all, but a quiet participant in how you feel, think, and show up each day?

Every home carries a directional flow of energy, shaped by where its openings sit, where its heaviest rooms are placed, and how light and air move through it. When that flow is supported, life inside the home tends to feel steadier. When it's working against itself, you often feel it before you can explain it — restlessness in a room that should feel calm, a kitchen that never quite feels warm, a bedroom that keeps you a little too alert.

## Start With the Main Door

The main entrance is considered the mouth of the home — the point where energy, opportunity, and information enter your life. A door that is cluttered, poorly lit, or blocked by furniture can subtly dampen how easily good things find their way to you.

- Keep the entrance well lit, especially in the evening
- Clear away shoes, bins, or clutter directly in the doorway's path
- A small plant or clean threshold mat signals a considered, cared-for entry

## Notice Where You Spend Unplanned Time

Pay attention to the corners of your home you gravitate toward without thinking — and the ones you avoid. That instinct is often your body responding to the space's energy before your mind catches up.

> The goal isn't to follow every rule perfectly. It's to notice what your home is already telling you, and make small, intentional adjustments from there.

## Small Shifts, Real Difference

You don't need a renovation to feel a difference. Rearranging where you sit to face a more supportive direction, decluttering the space beneath your bed, or simply improving the light in one room can shift how that space feels within days.

If you're curious what your specific home is asking for, a personal Vastu consultation looks at your actual floor plan and orientation — not generic advice, but guidance built around the space you actually live in.`,
  },
  {
    id: "post-2",
    slug: "life-path-number-meaning",
    title: "What Your Life Path Number Can Reveal About You",
    excerpt:
      "Your Life Path Number is calculated from your date of birth and offers a surprisingly clear lens on your natural tendencies, challenges, and gifts.",
    coverImageUrl: null,
    categorySlug: "numerology",
    status: "published",
    authorName: "Ananya Rao",
    createdAt: "2026-07-28T09:00:00.000Z",
    updatedAt: "2026-07-28T09:00:00.000Z",
    publishedAt: "2026-07-28T09:00:00.000Z",
    content: `In numerology, your Life Path Number is often described as the single most revealing number in your chart — a distilled signature of the lessons you're here to learn and the natural strengths you carry into them.

It's calculated by reducing your full date of birth down to a single digit (with a few meaningful exceptions), and unlike a personality quiz, it doesn't ask you anything. It simply reflects a pattern that was already there.

## Why a Single Number Can Say So Much

Skeptics reasonably ask how one number could capture something as complex as a person. The honest answer: it doesn't capture all of you. What it offers is a starting lens — a way of naming tendencies you likely already recognize in yourself, once they're named.

- Some numbers point toward natural leadership and independence
- Others reveal a pull toward partnership, harmony, and diplomacy
- Some carry a deep need for structure, discipline, and long-term building
- Others are wired for expression, communication, and creative risk

## Reading the Number Honestly

- Notice which parts feel immediately true, and sit with the ones that don't
- Treat it as a mirror for reflection, not a fixed prediction of your future
- Pair it with your Expression and Soul Urge numbers for a fuller picture

> A number doesn't decide who you become. It simply offers language for patterns you were already living.

Most people find the most value not in the Life Path Number alone, but in seeing how it interacts with the other numbers in a full reading — where the pattern either reinforces itself or offers useful tension to grow from.`,
  },
  {
    id: "post-3",
    slug: "main-door-direction",
    title: "Why the Direction of Your Main Door Matters",
    excerpt:
      "In Vastu, the direction your main door faces shapes how energy, opportunity, and even finances flow into your household.",
    coverImageUrl: null,
    categorySlug: "vastu",
    status: "published",
    authorName: "AlignAura Editorial",
    createdAt: "2026-07-19T09:00:00.000Z",
    updatedAt: "2026-07-19T09:00:00.000Z",
    publishedAt: "2026-07-19T09:00:00.000Z",
    content: `Of all the elements a Vastu consultation examines, the direction of the main door is one of the first — and one of the most consequential. It's treated as the primary channel through which energy enters a home, which is why even small adjustments here tend to ripple outward.

## Each Direction Carries a Different Quality

North-facing doors are associated with the flow of wealth and opportunity. East-facing entrances are linked to clarity, health, and fresh starts. South-facing doors, often considered more demanding, call for careful balancing with light and colour. West-facing entries tend to favour stability, gains, and steady long-term growth.

None of these are a verdict on a home. They're a starting orientation — information you use, not a rule that overrides everything else about the space.

## What If You Can't Change the Direction?

Most people can't move their front door, and Vastu doesn't ask you to. Instead, it works with what's already there:

- Use direction-appropriate colours near the entrance
- Correct for a challenging direction with light, mirrors, or plants
- Keep the path to the door clear and the threshold well maintained

> A well-oriented door that's cluttered will still struggle. A modest direction that's cared for consistently can still support the home well.

The most useful readings look at your door's direction together with the rest of your floor plan, since a single element is rarely the whole story.`,
  },
  {
    id: "post-4",
    slug: "birth-date-more-than-a-date",
    title: "Your Birth Date Is More Than a Date",
    excerpt:
      "Beyond marking the day you were born, your birth date carries a numerical pattern that numerology reads as a quiet blueprint of your character.",
    coverImageUrl: null,
    categorySlug: "numerology",
    status: "published",
    authorName: "Ananya Rao",
    createdAt: "2026-07-10T09:00:00.000Z",
    updatedAt: "2026-07-10T09:00:00.000Z",
    publishedAt: "2026-07-10T09:00:00.000Z",
    content: `We treat our birth dates mostly as logistics — the number on a form, the reason for a yearly celebration. Numerology asks us to look again, treating the date itself as a set of numbers worth reading closely.

## The Day You Were Born

Beyond the full Life Path calculation, the specific day of the month you were born carries its own smaller signature — often described as your Birth Day Number. It's considered a secondary talent or trait layered on top of your broader Life Path, sometimes reinforcing it and sometimes offering a useful counterbalance.

## Numbers Repeat for a Reason

- Recurring numbers in your date can point to areas of natural strength
- Missing numbers often mark places where growth takes more conscious effort
- A date heavy in a single digit can suggest an intense, concentrated focus in that area of life

> Numerology doesn't claim your birth date wrote your whole story. It suggests your story has a rhythm — and the date is where that rhythm begins.

For many people, the most meaningful moment in a reading isn't a number they didn't expect. It's finally having language for a pattern they'd noticed in themselves for years.`,
  },
  {
    id: "post-5",
    slug: "spaces-that-support-inner-peace",
    title: "Creating Spaces That Support Inner Peace",
    excerpt:
      "Inner peace isn't only an internal practice — the spaces we return to every day either support that calm or quietly work against it.",
    coverImageUrl: null,
    categorySlug: "spirituality",
    status: "published",
    authorName: "Priya Nair",
    createdAt: "2026-06-30T09:00:00.000Z",
    updatedAt: "2026-06-30T09:00:00.000Z",
    publishedAt: "2026-06-30T09:00:00.000Z",
    content: `Meditation teachers often say the same thing in different ways: peace is a practice, not a destination. What's discussed less often is how much the physical space around that practice either helps or hinders it.

## A Space Doesn't Need to Be Large

A dedicated corner — even a single chair by a window — can become a meaningful anchor if you return to it consistently. What matters more than square footage is intention: a space that is kept relatively clear, associated only with stillness, and visited often enough that your body starts to recognise it as a cue to settle.

- Choose one consistent spot, however small
- Keep it visually uncluttered — peace struggles to take root in visual noise
- Natural light and a single meaningful object (a candle, a plant) are often enough

## Letting the Rest of the Home Support You

You don't need every room to feel like a meditation studio. But small, considered choices throughout the home — softer lighting in the evening, fewer competing colours, a clearer path through shared spaces — reduce the low-grade friction that makes stillness harder to find later.

> Inner peace is built in minutes, not hours. A space that makes those minutes easier to return to is doing real work.

If your home currently feels like it's working against your practice rather than for it, a Vastu consultation can help identify where that friction is actually coming from.`,
  },
  {
    id: "post-6",
    slug: "numbers-and-space-same-story",
    title: "When Your Numbers and Your Space Tell the Same Story",
    excerpt:
      "Numerology and Vastu are often practiced separately, but read together, they frequently point to the same underlying pattern in someone's life.",
    coverImageUrl: null,
    categorySlug: "energy-wellness",
    status: "published",
    authorName: "AlignAura Editorial",
    createdAt: "2026-06-20T09:00:00.000Z",
    updatedAt: "2026-06-20T09:00:00.000Z",
    publishedAt: "2026-06-20T09:00:00.000Z",
    content: `It's easy to think of Numerology and Vastu as two separate systems — one reading a birth date, the other reading a floor plan. In practice, they're often two views of the same underlying pattern, which is exactly why we offer a combined Numero-Vastu reading rather than treating them as unrelated services.

## Two Languages, One Subject

Numerology reads the energetic pattern a person carries with them. Vastu reads the energetic pattern of the space they live in. When those two patterns are in tension — a home's layout working against a person's natural rhythm — the friction tends to show up as a low, persistent sense that something isn't quite aligned, even when nothing is obviously wrong.

- A home number that clashes with your Life Path can feel subtly unsettling, even in a well-designed space
- Personal timing (from your numerology) can suggest better windows for renovations or moves
- Space alone rarely resolves what's fundamentally a personal-rhythm issue, and vice versa

> Alignment isn't about forcing two systems to agree. It's about understanding where they're already speaking to the same thing, so your effort goes to the right place.

For anyone who has tried adjusting their space or their habits individually without quite landing on relief, looking at both together is often where the clearer answer shows up.`,
  },
  {
    id: "post-7",
    slug: "five-ways-better-home-energy",
    title: "5 Simple Ways to Bring Better Energy Into Your Home",
    excerpt:
      "You don't need a full consultation to start noticing a difference. These five small, low-effort shifts are a genuine place to begin.",
    coverImageUrl: null,
    categorySlug: "mindful-living",
    status: "published",
    authorName: "Priya Nair",
    createdAt: "2026-06-08T09:00:00.000Z",
    updatedAt: "2026-06-08T09:00:00.000Z",
    publishedAt: "2026-06-08T09:00:00.000Z",
    content: `A full Vastu consultation looks closely at your specific floor plan — but you don't need one to start noticing a difference this week. These five shifts are small enough to do today, and honest enough that they won't promise more than they deliver.

## 1. Clear the Space Under Your Bed

Storage under the bed is common, but a densely packed space here is thought to disturb rest. If you can't clear it entirely, keep what's stored soft, light, and loosely arranged rather than dense and heavy.

## 2. Fix the First Thing You See

Whatever greets you first when you open your eyes sets a tone. A cluttered dresser, a pile of laundry, an overflowing nightstand — moving these out of your direct sightline is a small change with an outsized effect on how mornings feel.

## 3. Let the Kitchen Breathe

- Keep counters mostly clear at the end of each day
- A well-lit stove area is associated with better health and vitality in the home
- Fix dripping taps promptly — considered a quiet, ongoing energy leak

## 4. Give the Entrance Real Attention

Your front door is the first impression your home makes on every visitor, and on you, every single day. A clean, well-lit, unobstructed entrance genuinely changes how it feels to come home.

## 5. Sit With One Room a Week

> You don't need to fix your whole home at once. Give one room real attention for a week, and let the next one follow.

Choose a single room, spend a week simply noticing how it feels at different times of day, and make one small adjustment based on what you notice. Real, lasting change in a home tends to come from this kind of attention — not from doing everything at once.`,
  },
];

export const BLOG_POSTS: BlogPost[] = RAW_POSTS.map(({ categorySlug, ...post }) => ({
  ...post,
  category: getCategoryBySlug(categorySlug) ?? null,
}));

export function getFeaturedPost(): BlogPost {
  return BLOG_POSTS[0];
}

export function getRelatedPosts(current: BlogPost, count = 3): BlogPost[] {
  const sameCategory = BLOG_POSTS.filter(
    (post) => post.id !== current.id && post.category?.id === current.category?.id
  );
  const rest = BLOG_POSTS.filter(
    (post) => post.id !== current.id && post.category?.id !== current.category?.id
  );
  return [...sameCategory, ...rest].slice(0, count);
}
