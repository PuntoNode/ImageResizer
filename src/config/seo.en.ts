import type { PlatformId } from "./formats";
import type { PlatformSeo } from "./seo";

/** SEO texts in English (title ≤ 60 characters, description ≤ 160). */
export const PLATFORM_SEO_EN: Record<PlatformId, PlatformSeo> = {
  instagram: {
    title: "Instagram Image Size 2026: Resize to 1080×1350 Free",
    description:
      "Resize photos for Instagram: 1080×1350 portrait post (4:5), 1080×1080 square, 1080×1920 stories and reels, and profile photo. Free and private.",
    intro: "Upload a photo and download it ready for your Instagram feed, stories, reels and profile, framed the way you want.",
    tips: [
      { title: "Post in 4:5 portrait", text: "1080 × 1350 px takes up more of the screen than a square photo, so it stands out in the feed." },
      { title: "Respect the safe zone", text: "In stories and reels, leave about 250 px free at the top and bottom: that's where your name, captions and buttons appear." },
      { title: "Circular profile photo", text: "Instagram crops your profile photo into a circle. Center your face and keep text away from the edges." },
    ],
    faq: [
      { q: "Does Instagram crop portrait photos?", a: "Yes, if they're taller than a 4:5 ratio. To avoid cropping when you post, upload them at 1080 × 1350 px." },
      { q: "What size is an Instagram story or reel?", a: "1080 × 1920 px, a 9:16 ratio. It's the size of a phone's full screen." },
    ],
  },
  youtube: {
    title: "YouTube Thumbnail 1280×720 & Banner 2560×1440 Free",
    description:
      "Create your YouTube thumbnail (1280×720), channel banner (2560×1440) and profile photo (800×800) from a single image. Free, nothing gets uploaded.",
    intro: "Turn one image into your video thumbnail, channel banner and YouTube profile photo, at the exact sizes.",
    tips: [
      { title: "Thumbnails as JPG", text: "YouTube limits thumbnails to 2 MB. Download them as JPG at 85–90% quality to stay under it without losing sharpness." },
      { title: "Banner: think mobile", text: "Of the 2560 × 1440 banner, only the central 1546 × 423 px strip is always visible. Put your name and logo there." },
      { title: "Small profile photo", text: "The profile photo shows as a small circle. Use a logo or a large face, without fine detail." },
    ],
    faq: [
      { q: "What is the YouTube thumbnail size?", a: "1280 × 720 px, a 16:9 ratio, and 2 MB maximum. It matches the video format, so it shows fully on any screen." },
      { q: "Why is my channel banner cut off on mobile?", a: "Because phones only show the center of the image (1546 × 423 px). Everything important must be inside that area." },
    ],
  },
  tiktok: {
    title: "TikTok Size 1080×1920: Resize Photos for Free",
    description:
      "Fit your photos to TikTok's vertical format (1080×1920, 9:16) and profile photo, framed the way you prefer. Free, fast and nothing gets uploaded.",
    intro: "Get your photos ready for TikTok in full-screen vertical format and create your profile photo without losing what matters.",
    tips: [
      { title: "Full screen 9:16", text: "1080 × 1920 px fills the whole phone screen. Other ratios show black bars." },
      { title: "Mind the edges", text: "The caption covers the bottom and the buttons cover the right side. Keep faces and text in the center." },
      { title: "Landscape photos", text: "If you don't want to crop, use “Fit without cropping” with a blurred background: the photo shows fully, without black bars." },
    ],
    faq: [
      { q: "Why do my photos have black bars on TikTok?", a: "Because they aren't in a 9:16 vertical ratio. Resize them to 1080 × 1920 px and they'll fill the whole screen." },
      { q: "Can I post a landscape photo on TikTok without cropping it?", a: "Yes. Choose “Fit without cropping” and a blurred background: the whole photo fits into the vertical format." },
    ],
  },
  facebook: {
    title: "Facebook Cover Photo Size 851×315 & Post Sizes",
    description:
      "Resize photos for Facebook: 851×315 cover, 1080×1350 portrait post, square post, 1200×630 link image, stories and profile photo. Free.",
    intro: "Fit your photos to Facebook's cover, posts, stories and profile photo, all at once.",
    tips: [
      { title: "A cover for two screens", text: "On desktop the cover shows at 851 × 315 and on phones the sides get cropped. Keep the important parts centered." },
      { title: "Portrait posts", text: "4:5 photos (1080 × 1350) take up more space in the mobile feed than landscape ones." },
      { title: "Link image", text: "If you share a web page, its image should be 1200 × 630 px to show fully in the preview." },
    ],
    faq: [
      { q: "Why does my Facebook cover look cut off on mobile?", a: "On phones Facebook shows the cover taller and crops the sides. Center text and faces so they show in both versions." },
      { q: "What size should a Facebook link image be?", a: "1200 × 630 px (1.91:1 ratio). At that size the link preview shows fully and sharply." },
    ],
  },
  x: {
    title: "X (Twitter) Image Sizes: 1600×900 Post, 1500×500 Header",
    description: "Resize photos for X (Twitter): 1600×900 post image, 1500×500 header and 400×400 profile photo. Free, in your browser, no sign-up.",
    intro: "Create your post images, header and profile photo for X (formerly Twitter) at the recommended sizes.",
    tips: [
      { title: "16:9 shows fully", text: "A 1600 × 900 px image appears whole in the timeline, without automatic cropping." },
      { title: "The header gets covered", text: "Your profile photo covers part of the header's bottom-left corner. Don't put text there." },
      { title: "Sharp profile photo", text: "Upload your profile photo at 400 × 400 px: it shows as a circle and X scales it down without losing quality." },
    ],
    faq: [
      { q: "What image size should I use for an X (Twitter) post?", a: "1600 × 900 px, a 16:9 ratio. That way the image shows fully in the timeline." },
      { q: "How big is the X (Twitter) header?", a: "1500 × 500 px (3:1 ratio). Keep in mind your profile photo covers part of the bottom-left corner." },
    ],
  },
  linkedin: {
    title: "LinkedIn Image Sizes: 1584×396 Cover & Post Sizes",
    description: "Resize photos for LinkedIn: 1584×396 profile cover, 1200×627 post, 1080×1080 square and 400×400 profile photo. Free and private.",
    intro: "Prepare your LinkedIn cover, posts and profile photo with a professional look and exact sizes.",
    tips: [
      { title: "Leave room on the cover", text: "Your profile photo covers the left side of the cover. Place text or logos toward the right." },
      { title: "Square posts", text: "1080 × 1080 images take up more height in the feed than 1200 × 627 landscape ones." },
      { title: "Professional profile photo", text: "Frame from the shoulders up and center your face: LinkedIn shows it as a circle." },
    ],
    faq: [
      { q: "What size is the LinkedIn profile cover?", a: "1584 × 396 px, a 4:1 ratio. Leave the left area free, as it sits behind your profile photo." },
      { q: "What image size works best for LinkedIn posts?", a: "1200 × 627 px for landscape images, or 1080 × 1080 px if you want them to take up more space in the feed." },
    ],
  },
  whatsapp: {
    title: "WhatsApp Profile Photo & Status Size: Resize Free",
    description:
      "Fit your WhatsApp profile photo (500×500, shown as a circle) and status (1080×1920) with perfect framing. Free, and your photos never get uploaded.",
    intro: "Create a well-centered WhatsApp profile photo and full-screen statuses without cutting off what matters.",
    tips: [
      { title: "Circular profile photo", text: "WhatsApp crops your profile photo into a circle. Use the editor's circle guide to center your face." },
      { title: "Full-screen status", text: "1080 × 1920 px (9:16) fills the screen without black bars." },
      { title: "Less compression", text: "WhatsApp compresses images when sending them. Starting from the exact size avoids losing more quality." },
    ],
    faq: [
      { q: "What size is the WhatsApp profile photo?", a: "A square image of at least 500 × 500 px is recommended. WhatsApp shows it cropped into a circle." },
      { q: "What size are WhatsApp statuses?", a: "1080 × 1920 px, a 9:16 vertical ratio, just like stories on other networks." },
    ],
  },
};

export const HOME_SEO_EN = {
  title: "Redimensionador: Free Social Media Image Resizer Online",
  description:
    "Free online image resizer: resize and crop your photos for Instagram, TikTok, YouTube, Facebook, X, LinkedIn and WhatsApp in one click. No sign-up, no uploads.",
};
