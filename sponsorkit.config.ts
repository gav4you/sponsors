import { defineConfig, tierPresets } from 'sponsorkit'

// Larger than tierPresets.xl, so Enterprise Sponsors get top billing.
const xxl = {
  avatar: { size: 120 },
  boxWidth: 160,
  boxHeight: 180,
  container: { sidePadding: 20 },
  name: { maxLength: 22 },
}

// Builds sponsors.svg, the sponsors wall embedded in the READMEs of gav4you's projects.
// Tiers match the GitHub Sponsors tiers: $1+, $25, $100, $500 and $1,000 a month.
// From $25 up the wall shows each sponsor's name as well as their avatar.
export default defineConfig({
  github: {
    login: 'gav4you',
    type: 'user',
  },
  outputDir: '.',
  formats: ['svg'],
  width: 800,
  renderer: 'tiers',
  // Only current sponsors are shown; anyone who cancels drops off on the next run.
  includePastSponsors: false,
  // Sponsors who chose "private" on GitHub are never drawn.
  includePrivate: false,
  // With no sponsors yet, sponsorkit draws an empty strip. Show an invitation instead.
  onSvgGenerated(svg) {
    if (svg.includes('class="sponsorkit-tier-title"'))
      return svg
    return svg.replace(
      '</svg>',
      '<a href="https://github.com/sponsors/gav4you" class="sponsorkit-link" target="_blank">'
      + '<text x="400" y="26" text-anchor="middle">Be the first to sponsor this work on GitHub Sponsors</text>'
      + '</a>\n</svg>',
    )
  },
  tiers: [
    // Default tier: everyone below $25 a month, including custom amounts.
    // sponsorkit needs exactly one tier without monthlyDollars.
    {
      title: 'Supporters',
      preset: tierPresets.small,
    },
    {
      title: 'Go SaaS Builders',
      monthlyDollars: 25,
      preset: tierPresets.medium,
    },
    {
      title: 'Team Backers',
      monthlyDollars: 100,
      preset: tierPresets.large,
    },
    {
      title: 'Founding Corporate Sponsors',
      monthlyDollars: 500,
      preset: tierPresets.xl,
    },
    {
      title: 'Enterprise Sponsors',
      monthlyDollars: 1000,
      preset: xxl,
    },
  ],
})
