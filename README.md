# Flip Card UI Upgrade — Runnable Project

Recreation of the uploaded **“FLIP CARD UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Flip Card UI
- San Francisco / California, USA destination card.
- Golden Gate Bridge image.
- Premium Economy · Round Trip label.
- JFK → SFO route context and $240 starting price.
- Airport SFO.
- Save/favourite heart.
- Book Now and View Details actions.

### Premium Flip Card UI
- Lavender premium card with soft shadow.
- Destination image with curved lower edge.
- “BEST DEAL” badge.
- Starting price and airport stat tiles.
- Favourite, Book Now and View Details buttons.
- 3D Y-axis flip to a Flight Details back face.
- Back face includes JFK / New York, SFO / San Francisco, $240, Confirm Booking and Back to Trip.

## Functional interactions
- View Details flips the premium card to Flight Details.
- Back to Trip flips it back.
- Book Now / Confirm Booking display a demo confirmation; no real booking or payment is made.
- Heart buttons toggle favourite state.
- Keyboard focus styles and responsive layout included.

## Readable source code transcribed from the video

### HTML (visible source structure)

```html
<div class="flip-card premium-card">
  <div class="flip-card-inner">
    <div class="flip-card-front">
      <div class="premium-image"></div>
      <div class="premium-content">
        <div class="button-flex">
          <button class="favorite-button"></button>
          <button class="book-btn premium-button">
            Confirm Booking
          </button>
          <button class="flip-btn premium-flip-btn"
            data-flip="premiumCard"></button>
        </div>
      </div>
    </div>
    <div class="flip-card-back">
      <button class="flip-btn premium-flip-btn"
        data-flip="premiumCard">Back to Trip</button>
    </div>
  </div>
</div>
```

### CSS (readable on-screen portions)

```css
.premium-card .flip-card-inner {
  background: #eeecff;
  transform-style: preserve-3d;
}

.premium-image img {
  -webkit-mask-image: url(mask-image.png);
  mask-image: url(mask-image.png);
}

.flip-card {
  perspective: 1400px;
}

.flip-card-front,
.flip-card-back {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.flip-card.is-flipped .flip-card-inner,
.flip-card-back {
  transform: rotateY(180deg);
}

.premium-button {
  background: linear-gradient(110deg, #9846f7, #5226dc);
  box-shadow: 0 8px 18px rgba(103, 56, 237, .25);
}
```

The visible HTML and CSS fragments are preserved in the source section. The original code editor is small, so some markup is not fully readable; the rest of the standalone implementation is reconstructed to reproduce the visible card and flip behavior.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
flip-card-ui-upgrade-project/
├── index.html
├── README.md
├── assets/
│   └── san-francisco-golden-gate.jpg
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

The Golden Gate Bridge image asset is cropped from the supplied video. Readable source snippets are transcribed; the complete runnable project is a functional recreation, not a byte-for-byte extraction of the creator's original source project.
