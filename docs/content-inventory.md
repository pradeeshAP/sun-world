# Hotel Sun World — Content & Asset Inventory (SOURCE OF TRUTH)

> Crawled from the live site **https://hotelsunworld.com** (Aug-2023 map embed, 2025 tariff).
> Nothing in the rebuild may add, remove, reword, or re-image anything on this list.
> Raw source HTML saved under `docs/design/sw_*.html`. Real images downloaded to `assets/img/`.

## Pages / routes to recreate
| Route (original) | New file | Purpose |
|---|---|---|
| index.php | index.html | Home |
| aboutus.php | aboutus.html | About Us |
| services.php | services.html | Services |
| ayurvedic.php | ayurvedic.html | Ayurvedic Massage & Spa (Services sub-page) |
| facilities.php | facilities.html | Facilities |
| virtualtour.php | virtualtour.html | Virtual Tour |
| roomtariff.php | roomtariff.html | Room Tariff |
| contact.php | contact.html | Contact Us |
| onlinebooking.php | (external only) | Parked loader on live site; real booking = external eglobe URL. Footer "Online Booking" link → external booking URL. |

---

## GLOBAL ELEMENTS (appear on every page)

### Brand / logo
- Name: **Hotel Sun World** (title tag: "Hotel Sunworld").
- Logo image: `assets/img/logo.jpg`.
- Header reservations strip: **Reservations: 04652-247755** (with `green_phone.png` icon).

### ⚠️ v3 CLIENT CHANGE — booking is now DIRECT-CALL (eglobe removed)
> The client requested **removing all online-booking / eglobe references**. There is no booking
> page or booking widget anymore. Guests **book by phone** (`tel:+919442058000` / `tel:04652247755`).
> All former "Book Now / Book Online / Card Booking / Online Booking / For Online Booking" CTAs are now
> **"Call to Book"** tel: links. The interior-page sidebar "Tourist Spots" and purple "Book now" image
> widgets were removed and replaced with a **Reserve-by-Phone** call card + a **Reach Us** card.
> Footer credit "Powered By Rathnasoft" → **"Crafted by APREYON"**. The original eglobe details below are
> kept for historical reference only — do NOT re-add them.

### Booking (ORIGINAL eglobe — REMOVED per client request, kept for reference only)
- **Booking URL (do NOT replace with a local form):**
  `https://hotels.eglobe-solutions.com/hotelsunworld/booking/detail#bookingsteps`
- Homepage booking widget (posts to booking URL, method POST, name `frmHotelDetails`):
  - Heading text: **"Book Hotel Sun World Online, Get Instant Confirmation"**
  - Field **Check-In Date** → `DateInput('checkInDateParam', true, 'DD-MON-YYYY')` (external script `https://www.eglobe-solutions.com/images/calendarDateInput2.js`)
  - Field **Nights** → `<select name="selStay">` options **1–10**, mirrored to hidden `numNightsParam`
  - Submit = image button `https://www.eglobe-solutions.com/mailer/IframeBookingEngine/RectButton.gif`
  - Credit-cards image `https://www.eglobe-solutions.com/images/creditcards.gif`

### Main navigation (functional structure must stay identical)
Home · About Us · **Services** ▾ · Facilities · Virtual Tour · Room Tariff · Contact Us

Services dropdown (exact items, exact order):
1. Room Services → services.html
2. Ayurvedic Massage & Spa → ayurvedic.html
3. Laundry Services → services.html
4. Open Lawn Services → services.html
5. Valet Car Parking → services.html
6. Travel Arrangements → services.html
7. Baby Sitting → services.html
8. Secretarial service → services.html
9. Postal service → services.html

### Footer
- **Quick Links:** Home, About Us, Facilities, Online Booking (→ external booking URL), Contact Us
- **Quick Contact:** `04652-247755`, `+91 94420 58000`, `hotelsunworld@gmail.com`
- **Reach Us / Address:** 6/81-B, Kovalam Road, Kanyakumari-629702, Tamilnadu India.
- **Location Map:** Google Maps embed (see below)
- Bottom strip: `Powered By : Rathnasoft` (https://rathnasoft.com) · `Copyright © hotelsunworld. All rights reserved.`

### Google Maps embed (identical on Home footer + Contact page + all footers)
```
https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d493.7742928298965!2d77.54848579541813!3d8.08165276062815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOMKwMDQnNTMuOCJOIDc3wrAzMic1NS42IkU!5e0!3m2!1sen!2sin!4v1692299542314!5m2!1sen!2sin
```

### Interior-page sidebar (About, Services, Ayurvedic, Facilities, Virtual Tour, Room Tariff)
- **Tourist Spots** — image `touristspots.jpg` (links to siteseeing.php on original; page not present in crawl → keep image, link to `#`/booking as safe)
- **For Booking** — image `onlinebooking.jpg`, heading "For Online Booking Click Here" → external booking URL, sub "Book yours rooms online"

### Hero image slider (Home, About, Services, Ayurvedic, Facilities, Virtual Tour, Room Tariff, Contact)
Order as on live site:
`ban-1.jpg, ban-2.jpg, bann.jpg, banner1 copy.jpg, banner2 copy.jpg, banner9 copy.jpg, banner7 copy.jpg, banner8 copy.jpg, banner10 copy.jpg`

---

## SEO METADATA (preserve EXACTLY — used for local search)

**Keywords (identical on all pages):**
```
best hotels in kanyakumari,3 star hotels in kanyakumari near beach,Hotels Kanyakumari,book hotels in kanyakumari,sunset view point,Best sea view hotels,hotels in kanyakumari near temple,budget hotels in kanyakumari near beach,best beach resorts,kanyakumari lowest price lodge,hotels in kanyakumari near railway station,kanyakumari lodge list
```

**Description (identical on all pages):**
```
The Hotel Sun World is situated in Kanyakumari. It is famous for being the most affordable and greatest economy hotel with all necessary amenities. Another three-star hotel in Kanyakumari with a view of the beach is this one.
```

**Titles:**
- index, services, ayurvedic, facilities, virtualtour, roomtariff, contact → `Hotel Sunworld - Best Luxury sea facing Hotel in Kanyakumari for comfortable stay`
- aboutus → `Hotel Sunworld - best hotels in kanyakumari`

---

## HOME (index.html)

### About Us teaser block ("About Us" heading)
- Sub-heading link: **Sunrise & Sunset @ Kanyakumari**
- Copy: *"Hotel Sun World is situated in kovalm Road,Kanyakumari in the south of Tamil Nadu. Our unique and key feature is that we offer all amenities to suit ones needs. We provide instant reservation with all comforts. There is a lounge area with comfortable chairs and soothing music. Enjoy the sunrise & sunset from the room."*
- Read More → aboutus.html · image `aboutus.png`
- Carousel thumbs: **Room Services** (`roomservice-down.jpg`→services), **Card Booking** (`credit-cards-accepted.jpg`→booking URL), **Travel Desk** (`travel1.jpg`→services)

### "Our Features" — labelled FACILITIES / SERVICES (6 tiles, exact copy)
1. **Multicuisine Restaurant** — "offers various types of cuisines including Continental, Chinese..."
2. **Elegant Jolly Bar** — "An elegant bar serving alcoholic and other beverages to entertain business associates."
3. **Water 24x7** — "All rooms has both hot and cold water facilities 24x7."
4. **Car Parking** — "customers' vehicles are parked for them by a valet."
5. **Safety Lockers** — "Safe Deposit lockers are available for the guests to keep their valuables items."
6. **Doctor on Call** — "A round-the-clock helpline of Doctor & medical services is available in our hotel."

### "Accommodation" gallery (10 cards, all link → virtualtour.html)
| # | Label | Image |
|---|---|---|
| 1 | Reception | `reception-index.jpg` |
| 2 | Lobby | `lobby-index.jpg` |
| 3 | Suite Room | `suit copy.jpg` |
| 4 | Deluxe Room | `suiteroom-index.jpg` |
| 5 | Double Delux Room | `doubledeluxroom-index.jpg` |
| 6 | Standard Room | `standartroom-index.jpg` |
| 7 | Sea Facing Rooms | `slider1.jpg` |
| 8 | Roof Top View | `banner4.jpg` |
| 9 | NKR Resturant | `nkrresturant-index.jpg` |
| 10 | Jolly Bar | `jellybar-index.jpg` |

---

## ABOUT US (aboutus.html) — image `aboutus.jpg`
- **WELCOME TO HOTEL SUN WORLD** — *"Hotel Sun World is situated in kovalm Road,Kanyakumari in the south of Tamil Nadu. Our unique and key feature is that we offer all amenities to suit ones needs. We provide instant reservation with all comforts. There is a lounge area with comfortable chairs and soothing music. Enjoy the sunrise & sunset from the room. All rooms are sea facing. The hotel is elegantly designed with amazing space for parking. Hotel Sun World offers an experience that makes staying worthwhile and makes a stay more complete. Hotel Sun World offer gracefully decorated guest rooms with superb services at reasonable prices. We gracefully combine all comfort and convenience to provide a high standard of accommodation and elegant relaxation to our guests. Hotel Sun World provides an ideal environment for both the business and the leisure traveler. The ever smiling faces of the courteous staff and highly personalized services will make your stay really pleasurable."*
- **ABOUT KANYAKUMARI** — *"Surrounded by Majestic Hills and the plains bordered by colourful sea-shores, fringed with coconut trees and paddy fields, here and there are few elevated patches of red cliffs with undulating valleys and plains between the mountainous terrain and the sea - coast, so closely interwoven with Temples and Churches and other edifices lies the district, 'Kanyakumari'. ( The district name is spelled as ' Kanniyakumari ' in official records which is in tune with the spoken name of the district in Tamil language) . With an area of 1672 sq.km. it occupies 1.29% of the total extent of Tamil Nadu. It ranks first in literacy among other districts in Tamil Nadu."*
- **HOTEL OVERVIEW** — *"Our well-furnished rooms and our hospitality are known to complement each guest's stay whether it is for business or leisure. It is the perfect place for an indulgent experience of luxury and wellness. It continues to be the city's leading luxury hotel for business and leisure. Rooms are created, with an emphasis on the highest quality of materials, with smoke detectors, safe locks, working desks, LCD TV set with satellite reception, In-room 24*7 tea/coffee service facility, direct call phone, high-speed Internet connection and a mini bar. Regardless of why you have decided to visit, be it a short-term visit, long-term business trip, untraditional family holiday or comfortable honeymoon, or just looking for pleasant, quiet and luxury stay, Hotel Sun World is created especially for you…!"*

---

## SERVICES (services.html) — 8 blocks, image + exact copy (verbatim, incl. quirks)
1. **Room Services 6am to 11pm** (`roomservice.jpg`) — "Room service is available 6am to 11pm a day and can be taken in either the comfort of your room or if you prefer in the lounge. Should you have any special requirements or dietary needs please let us know in advance and we will endeavour to meet your request"
2. **Laundry** (`laundry.jpg`) — "Work in this case study of a hotel laundry is divided into two operations done by two separate groups of workers. Sorting, washing and drying towels is completed by one group of two workers. Drying (except for towels) and folding is completed by another group of six workers."
3. **Open Lawn Services** (`openlawn.jpg`) — "We provide well maintained gardens for marriage, party and general recreation activities on daily hire /rental basis."
4. **Valet Car Parking** (`valetcarparking.jpg`) — "In contrast to \"self-parking\", where customers find parking on their own, customers' vehicles are parked for them by a person called a valet. This service either requires a fee to be paid by the customer or is offered free of charge by the establishment."
5. **Travel Arrangements** (`travelarrangements.jpg`) — "We make your stay at The Sun Worldcomfortable by organising package tours in and around the district. Hotel Sun World takes care of all your travel needs. We can arrange for railway and airways ticket on the demand of our customers. Our travel desk assists our customers to plan their itinerary in the most efficient and cost effective way. They also arrange for sight seeing and business trips. For any queries regarding your travel in and around the city you could contact the Travel Desk for info and details."
6. **Baby Sitting** (`babysitting.jpg`) — "The Church of Our Lady of Ransom at Kanyakumari, north east of Cape point. Holly Mass Timimgs: Weekdays -0615 Hours Thursday - 0630 Hours Sunday - 0530, 0700 & 1600 Hours."
7. **Secretarial service** (`secretarialservice.jpg`) — "This is a circular Fort 3 km from Hotel SunworldKanyakumari. The 18 th Century fort over looking the sea is a fine picnic spot. The sea near here is calm and suitable for bathing."
8. **Postal service** (`postalservice.jpg`) — "It is near the land's end of the India. Hardly 13 kms from Hotel Sunworld kanykumari. It lies just by the side of Trivandrum - Cape Comorin road. This Place is noted for its temple called \"Thanumalayan -Temple\", Musical Pillars and a huge 18 foot high Hanuman Statue are proof of the artistic skills of that time. Inscriptions said to be of the 19 th Century A.D are found in this Temple. This unique Temple is dedicated to the Trimurthys Vishnu, Siva and Bhramah. Darshan Time : 4:00am to 12:00 noon 4:00 pm to 8:30 pm"

> NOTE: Copy for #6–#8 is mismatched/placeholder on the live site (describes tourist spots, not the service). Preserved verbatim for fidelity.

---

## AYURVEDIC MASSAGE & SPA (ayurvedic.html)
Title bar: **Ayurvedic Massage & Spa**. Photo gallery only, no body copy.
Images in display order: `ayurvedic1.jpg, ayurvedic2.jpg, ayurvedic4.jpg, ayurvedic3.jpg, ayurvedic5.jpg, ayurvedic7.jpg, ayurvedic6.jpg, ayurvedic8.jpg, ayurvedic9.jpg` (all under `assets/img/images/`).

---

## FACILITIES (facilities.html) — 8 blocks, exact copy
> **v2 luxury note:** The dated low-res green amenity icon PNGs (`lock-on-safe.png`, `hotwater.png`,
> `multicisain.png`, `jolly bar.png`, `valetcarparking.png`, `doctor_on_call.png`, `internet.png`)
> were replaced with premium Font Awesome icon tiles. **All facility names + descriptions below are
> preserved verbatim** — only the decorative icon presentation changed (per the ultra-luxury request).
> Original icon filenames still listed for reference.
1. **Safety Lockers** (`lock-on-safe.png`) — "Safe Deposit lockers are available for the guests to keep their valuables items."
2. **Hot Water 24x7** (`hotwater.png`) — "All rooms has both hot and cold water facilities 24x7."
3. **Multicuisine Restaurant** (`multicisain.png`) — "offers various types of cuisines including Continental, Chinese..."
4. **Elegant Jolly Bar** (`jolly bar.png`) — "An elegant bar serving alcoholic and other beverages to entertain business associates."
5. **Car Parking** (`valetcarparking.png`) — "customers' vehicles are parked for them by a valet."
6. **Doctor on Call** (`doctor_on_call.png`) — "A round-the-clock helpline of Doctor & medical services is available in our hotel."
7. **T.V With Satellite Channels** (`TVchannels-300x214.png` ⚠️ **MISSING — 404 on live site**) — "All rooms are provided with high definition T.V"
8. **Internet Service** (`internet.png`) — "WiFi internet access anywhere on the hotel"

Facilities sidebar "Accommodation" list: A/c STANDARD Rooms · Executive Suite · TWIN Rooms · Sea facing Rooms · Non sea facing Rooms

---

## VIRTUAL TOUR (virtualtour.html)
### Gallery 1 (main image + lightbox thumb per card)
| Label | Main | Lightbox / thumb |
|---|---|---|
| HOTEL OVERVIEW | `hoteloverview-main.jpg` | `hoteloverview-1.jpg` / `hoteloverview-1-s.jpg` |
| DOUBLE DELUX ROOM | `doubledeluxroom-main.jpg` | `doubledeluxroom-1.jpg` / `doubledeluxroom-s.jpg` |
| SUITE ROOM | `suiteroom-main.jpg` | `suiteroom-1.jpg` / `suiteroom-s.jpg` |
| STANDARD ROOMS | `standardroom-main.jpg` | `standardroom-1.jpg` / `standartroom-s.jpg` |
| NKR RESTURANT | `resturant-main.jpg` | `resturant-1.jpg` / `resturant-s.jpg` |
| FOOD COURT | `foodcourt-main.jpg` | `foodcourt-1.jpg` / `foodcourt-s.jpg` |
| CAR PARKING | `carparking-main.jpg` | `carparking-1.jpg` / `carparking-s.jpg` |
| BAR | `bar-main.jpg` | `bar-1.jpg` / `bar-s.jpg` |
| SEA FACING | `seafacing-main.jpg` | `seafacing-1.jpg` / `seafacing-s.jpg` |

### Gallery 2 — heading "CONFERENCE MINI HALL" (2 images, no labels)
- `conference4-main.jpg` (lightbox `conference-4.jpg` / thumb `conference-4-s.jpg`)
- `conference-main.jpg` (lightbox `conference-1.jpg` / thumb `conference1-s.jpg`)

---

## ROOM TARIFF (roomtariff.html) — two tables, verbatim

### Table 1 — "Tariff valid ( 10.01.25 to 19.12.25 )"
| Room Type | Tariff |
|---|---|
| double dlx non ac | Rs.1900 +12% gst |
| double dlx ac | Rs.2700 + 12% gst |
| double dlx ac sea facing | Rs.3500 +12% gst |
| triple bedded ac dlx | Rs.4000 +12% gst |
| four bedded ac dlx | Rs.5200 +12% gst |
| five bedded dlx sea facing | Rs.6500 +12% gst |
| DLX SUIT AC ROOM FULL SEA FACING | RS.7000 + 12% GST |
| DLX TWIN SUIT AC 4 SHARING | RS.9900 + 18% GST |

### Table 2 — "Tariff valid ( 20.12.25 to 09.01.26 ) peak season"
| Room Type | Tariff |
|---|---|
| double dlx non ac | Rs.3000 +12% gst |
| double dlx ac | Rs.4500 + 12% gst |
| double dlx ac sea facing | Rs.5500 +12% gst |
| triple bedded ac dlx | Rs.4900 +12% gst |
| four bedded ac dlx | Rs.6500 +12% gst |
| five bedded dlx sea facing | Rs.9500 +12% gst |
| DLX SUIT AC ROOM FULL SEA FACING (DOUBLE SHARING) | RS.9000 + 18% GST |
| ( DLX TWIN SUIT AC 4 SHARING ) SEA FACING | RS.12000 + 18% GST |

---

## CONTACT (contact.html)
### Contact info block
- **Address:** Hotel sun World, 6/81-B, Kovalam Road, Kanyakumari-629702, Tamilnadu India.
- **GM:** +91 94420 58000
- **Manager:** +91 94420 57000
- **Landline:** 04652-247755 · 04652-247899 · 04652-247852
- **Email:** hotelsunworld@gmail.com · sunworldreservation@gmail.com
- Google Maps embed (same as global)

### "Quick Enquiry" form
- action `gsend.php`, method POST (server-side PHP mailer — keep action identical so it works when hosted on the PHP backend)
- Fields: **Full name*** (`name`), **Email Address*** (`email`), **Message*** (`comments`), submit **SEND MESSAGE**

---

## ASSET STATUS
- **85 images downloaded** to `assets/img/` (+ 9 ayurvedic under `assets/img/images/`).
- ⚠️ **`TVchannels-300x214.png` — NOT retrievable (HTTP 404 on live site; already broken there).** Used only on the Facilities "T.V With Satellite Channels" tile. Rebuild renders that tile with an icon (no invented photo). No other asset is missing.
- The original site's `virtualtour` "NKR RESTURANT" lightbox href was `resturant-1.jpg` (broken path on live site); real file exists at `img/resturant-1.jpg` and was downloaded.
