/** Copy for design D only. New copy, not on the live site. */
export const reviewsDialog = {
  openLabel: "See what our customers say",
  title: "What our customers say",
  summary: (count: number) => `Average from over ${count.toLocaleString("en-NZ")} Google reviews`,
  readOneLabel: "Read on Google",
  readAllLabel: (count: number) => `Read all ${count.toLocaleString("en-NZ")} reviews on Google`,
  previousLabel: "Previous review",
  nextLabel: "Next review",
  ctaTitle: "Ready to get a quote?",
  ctaLabel: "Get a quote",
  closeLabel: "Close",
};
