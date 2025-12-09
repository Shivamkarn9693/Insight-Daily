const mockArticles = [
  {
    title: 'Global markets rally as tech leads renewed surge',
    description:
      'Investors return to growth stocks following strong earnings and cooling inflation data.',
    url: 'https://news.example.com/markets',
    urlToImage:
      'https://images.unsplash.com/photo-1549421263-5ec394a5ad77?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2025-12-08T12:00:00Z',
    content:
      'Stocks climbed worldwide with tech giants leading the way. Analysts pointed to easing inflation and resilient consumer spending as catalysts for the rally.',
    author: 'Sarah Quinn',
    source: { name: 'The Global Times' },
    category: 'business',
  },
  {
    title: 'Breakthrough battery doubles range for electric vehicles',
    description:
      'A new solid-state battery prototype promises faster charging and twice the energy density.',
    url: 'https://news.example.com/batteries',
    urlToImage:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2025-12-08T07:30:00Z',
    content:
      'Researchers revealed a battery that could accelerate EV adoption. Automakers are already lining up to license the technology, which could enter production within two years.',
    author: 'Lena Ortiz',
    source: { name: 'TechNow' },
    category: 'technology',
  },
  {
    title: 'Championship showdown ends with dramatic late winner',
    description:
      'A stoppage-time goal sealed the title in what fans are calling one of the greatest finals ever.',
    url: 'https://news.example.com/finals',
    urlToImage:
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2025-12-08T15:45:00Z',
    content:
      'The final kept fans on edge until the very end. Coaches praised the resilience shown by both sides, while analysts highlighted tactical adjustments made at halftime.',
    author: 'Daniel Hart',
    source: { name: 'SportsDaily' },
    category: 'sports',
  },
  {
    title: 'Inside the rise of climate-resilient architecture',
    description:
      'Designers are blending sustainability with beauty as cities prepare for extreme weather.',
    url: 'https://news.example.com/architecture',
    urlToImage:
      'https://images.unsplash.com/photo-1496309732348-3627f3f040ee?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2025-12-09T09:15:00Z',
    content:
      'New projects emphasize passive cooling, green roofs, and flood-proof foundations. Residents report lower utility bills and improved quality of life.',
    author: 'Maya Singh',
    source: { name: 'CityLab' },
    category: 'science',
  },
  {
    title: 'Streaming wars shift as platforms focus on live experiences',
    description:
      'From sports to concerts, streaming giants bet on live content to keep subscribers engaged.',
    url: 'https://news.example.com/streaming',
    urlToImage:
      'https://images.unsplash.com/photo-1515162305284-8f4c97b38d4b?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2025-12-08T19:20:00Z',
    content:
      'Executives say live programming creates appointment viewing and drives community. Analysts warn of rising rights costs but see strong advertiser demand.',
    author: 'Jon Cho',
    source: { name: 'CultureWire' },
    category: 'entertainment',
  },
  {
    title: 'New study links daily walks with improved brain health',
    description:
      'Researchers found a strong correlation between light exercise and cognitive longevity.',
    url: 'https://news.example.com/health-walks',
    urlToImage:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2025-12-07T21:05:00Z',
    content:
      'The study tracked 10,000 adults over five years and found that 30 minutes of walking was associated with sharper memory and reduced stress.',
    author: 'Priya Patel',
    source: { name: 'HealthLine' },
    category: 'health',
  },
  {
    title: 'Space agency schedules ambitious return-to-the-moon mission',
    description:
      'Engineers complete final tests on the next-generation lunar lander and crew capsule.',
    url: 'https://news.example.com/moon',
    urlToImage:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2025-12-09T04:10:00Z',
    content:
      'The mission will deliver new instruments to the lunar surface and pave the way for sustained human presence. Launch is targeted for early next year.',
    author: 'Alex Rivers',
    source: { name: 'Orbital News' },
    category: 'science',
  },
  {
    title: 'Communities embrace urban farming to cut food costs',
    description:
      'Neighborhood co-ops are turning rooftops and vacant lots into productive green spaces.',
    url: 'https://news.example.com/farming',
    urlToImage:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2025-12-06T18:00:00Z',
    content:
      'Residents cite fresher produce and stronger community ties as benefits. City councils are offering grants and streamlined permits to support the movement.',
    author: 'Evelyn Moore',
    source: { name: 'Local Source' },
    category: 'world',
  },
]

export default mockArticles

