/**
 * EVENT HIGHLIGHTS: the 4 past-event cards shown above the Luma calendar on the Events page.
 *
 * How to update:
 * 1. Put the event photo in:  public/assets/images/events/highlights/
 *    (landscape photos work best; .webp or .jpg, ideally under 300 KB)
 * 2. Edit one of the entries below. Keep the quotes around each value.
 *    - image:   the photo's path, starting from /assets/...
 *    - lumaUrl: the event's Luma page (open the event on Luma and copy the link)
 * 3. Newest event first. Exactly 4 entries fills the grid neatly.
 */

export interface EventHighlight {
  title: string;
  date: string;      // shown as written, e.g. "10.12.2026"
  image: string;
  lumaUrl: string;
}

export const eventHighlights: EventHighlight[] = [
  {
    title: "Founders House VIP Reception",
    date: "17.11.2026",
    image: "/assets/images/events/highlights/vip-reception.jpg",
    lumaUrl: "https://luma.com/2uh7ilh0",
  },
  {
    title: "Dev & Design Talent Matchmaking Night",
    date: "13.10.2026",
    image: "/assets/images/events/highlights/talent-matchmaking-night.jpg",
    lumaUrl: "https://luma.com/v68sls6i",
  },
  {
    title: "CTO demo night",
    date: "30.09.2026",
    image: "/assets/images/events/highlights/cto-demo-night.jpg",
    lumaUrl: "https://luma.com/65cpvkmg",
  },
  {
    title: "YC Application Workshop",
    date: "14.04.2026",
    image: "/assets/images/events/highlights/yc-application-workshop.jpg",
    lumaUrl: "https://luma.com/uz6e0uht",
  },
];
