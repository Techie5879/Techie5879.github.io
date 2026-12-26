/**
 * Photo sets, one per place. Files live in src/assets/photos/<slug>/<name>.jpg.
 *
 * `layout` sets both the order and the sizes: each line is a full-width row,
 * a list inside a row is a column, a list inside that is a row again, and so on.
 * Fewer photos in a row means bigger ones. Nothing gets cropped.
 *
 * Photos in `framed` open at that width on a black mat instead of filling the screen.
 */
export const places = [
  {
    slug: "san-francisco",
    title: "San Francisco",
    layout: [
      [
        ["sentinel-golden", "ascending", "street-sunset"],
        ["wires-mix", ["golden-gate-pen-nib", "door-signals-centered"], "streetcar-gold"]
      ],
      [
        ["tower-silhouette", "tower-lamp", "one-light-on"],
        ["lightning-bronze", "sentinel-bw"]
      ],
      ["agents-bus", ["golden-gate", "door-diagonal"]]
    ],
    framed: { "golden-gate-pen-nib": "11rem", "golden-gate": "57rem" },
    alt: {
      "sentinel-golden": "The green Sentinel Building beside the Transamerica Pyramid under a blue sky",
      "sentinel-bw": "The tops of the Sentinel Building and Transamerica Pyramid in black and white",
      "one-light-on": "A dark apartment tower with one orange door lit",
      "streetcar-gold": "A yellow and blue vintage streetcar against streaks of light",
      "lightning-bronze": "Lit concrete braces at the base of the Transamerica Pyramid, turned on their side, in bronze",
      "street-sunset": "A line of cars on a downtown street with the sun setting at the far end",
      "golden-gate-pen-nib": "The tip of a Golden Gate Bridge tower pointing down at a glow in the fog",
      "door-diagonal": "Rows of red, yellow and blue apartment doors running diagonally",
      "door-signals-centered": "Ten coloured doors in two even rows",
      "wires-mix": "Trolley wires crossing above a downtown corner, with towers lit gold behind it",
      "golden-gate": "The Golden Gate Bridge at night, its towers lighting up the fog above",
      "agents-bus": "A Muni bus with an ad reading AGENTS, sharp against a blurred street at night",
      "ascending": "Four coloured doors climbing diagonally into darkness",
      "tower-lamp": "The Transamerica Pyramid upside down against a teal sky, with one street lamp lit",
      "tower-silhouette": "The curved front of an apartment tower at night, with a few red and yellow doors"
    }
  }
];
