# Hero Video

Download the hero background video and save it as `hero-background.mp4` in this directory.

Source: https://clinicboom.co/wp-content/uploads/2025_CoreMedicalCenter_Video_Header_v7.mp4

Quick download:
  curl -L "https://clinicboom.co/wp-content/uploads/2025_CoreMedicalCenter_Video_Header_v7.mp4" \
       -o "$(dirname $0)/hero-background.mp4"

The Hero.astro component references /video/hero-background.mp4.
Without this file, the hero falls back to a dark gradient poster.
