# Screenshots Needed

The README references these files, but none exist yet — they need to be
captured from the live (or locally running) site and placed at these exact
paths so the README's image links resolve.

Suggested tool: your browser's device toolbar (Chrome DevTools → Toggle
device toolbar) for the mobile shots, and a plain maximized window for
desktop. Keep desktop shots ≥ 1440px wide, compress everything to `.png` or
`.webp` under ~300KB each (use `squoosh.app` or `pngquant`).

| #   | File                           | Section                            | Notes                                                         |
| --- | ------------------------------ | ---------------------------------- | ------------------------------------------------------------- |
| 1   | `docs/images/hero.png`         | Hero                               | Full hero section, desktop width, above the fold              |
| 2   | `docs/images/services.png`     | Treatment Directory                | The treatments grid                                           |
| 3   | `docs/images/doctors.png`      | Meet the Dentist / doctors section | Doctor cards                                                  |
| 4   | `docs/images/gallery.png`      | The Boulevard Standard             | Clinic photo gallery grid                                     |
| 5   | `docs/images/results.png`      | Real Results                       | Before/after slider                                           |
| 6   | `docs/images/testimonials.png` | Patient Stories                    | Testimonial cards                                             |
| 7   | `docs/images/booking.png`      | Booking modal                      | Open the modal (step 1) before capturing                      |
| 8   | `docs/images/contact.png`      | Visit Us                           | Map + contact details section                                 |
| 9   | `docs/images/mobile.png`       | Full homepage                      | 390×844 (iPhone 12/13/14 width), full page, not just viewport |

Once captured, the README's screenshot table will render automatically —
no other changes needed.

## Also needed (referenced by `index.html`, not the README)

These aren't screenshots, but are the other placeholder assets flagged
during the audit — see `AUDIT.md` for full context:

| File                          | Spec                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| `public/og-image.jpg`         | 1200×630, social share preview (WhatsApp/Facebook/X/iMessage) |
| `public/apple-touch-icon.png` | 180×180                                                       |
| `public/icon-192.png`         | 192×192, referenced by `manifest.json`                        |
| `public/icon-512.png`         | 512×512, referenced by `manifest.json`                        |

Once these exist, uncomment the corresponding tags in `index.html` (they're
commented out with clear markers, not deleted).
