const listingData = {
  title: "Stillwater Treehouse - A Luxury Experience",
  subtitle: "Entire treehouse in Lakemont, Georgia, United States",
  type: "Entire treehouse",
  location: {
    city: "Lakemont",
    state: "Georgia",
    country: "United States",
    description: "Lakemont is a serene mountain community nestled in the Blue Ridge Mountains of northeast Georgia. The area is known for its natural beauty, hiking trails, and proximity to Lake Rabun and Lake Seed.",
    coordinates: { lat: 34.7834, lng: -83.5771 }
  },
  capacity: { guests: 6, bedrooms: 3, beds: 3, baths: 2 },
  host: {
    name: "Peter",
    avatar: "/images/host-avatar.jpg",
    isSuperhost: true,
    yearsHosting: 8,
    reviewCount: 624,
    rating: 4.98,
    responseRate: "100%",
    responseTime: "within an hour",
    description: "Born and raised in Georgia, I've spent my entire life exploring the beautiful Blue Ridge Mountains. After years of corporate life, my wife and I decided to follow our passion for architecture and sustainable living by building Stillwater Treehouse."
  },
  rating: {
    overall: 4.95,
    totalReviews: 384,
    categories: [
      { name: "Cleanliness", score: 5.0 },
      { name: "Accuracy", score: 4.97 },
      { name: "Check-in", score: 4.99 },
      { name: "Communication", score: 5.0 },
      { name: "Location", score: 4.89 },
      { name: "Value", score: 4.85 }
    ]
  },
  pricing: {
    perNight: 585,
    cleaningFee: 150,
    serviceFee: 248,
    nights: 5,
    currency: "$"
  },
  photos: [
    { id: 1, url: "/images/photo-1.jpg", alt: "Treehouse exterior at golden hour", caption: "Welcome to Stillwater Treehouse" },
    { id: 2, url: "/images/photo-2.jpg", alt: "Living room with panoramic forest views", caption: "Living area with floor-to-ceiling windows" },
    { id: 3, url: "/images/photo-3.jpg", alt: "Master bedroom with canopy views", caption: "Master bedroom surrounded by treetops" },
    { id: 4, url: "/images/photo-4.jpg", alt: "Wraparound deck with mountain views", caption: "Wraparound deck with mountain panorama" },
    { id: 5, url: "/images/photo-5.jpg", alt: "Modern kitchen with natural wood finishes", caption: "Fully equipped chef's kitchen" },
    { id: 6, url: "/images/photo-6.jpg", alt: "Outdoor hot tub under the stars", caption: "Private hot tub among the trees" },
    { id: 7, url: "/images/photo-7.jpg", alt: "Bathroom with rainfall shower", caption: "Spa-inspired bathroom" },
    { id: 8, url: "/images/photo-8.jpg", alt: "Sunrise view from the treehouse", caption: "Wake up to mountain sunrises" },
    { id: 9, url: "/images/photo-9.jpg", alt: "Cozy reading nook", caption: "Curl up in the reading nook" },
    { id: 10, url: "/images/photo-10.jpg", alt: "Fireplace in the evening", caption: "Warm evenings by the fireplace" }
  ],
  highlights: [
    { icon: "door", title: "Self check-in", description: "Check yourself in with the lockbox." },
    { icon: "superhost", title: "Peter is a Superhost", description: "Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests." },
    { icon: "location", title: "Great location", description: "95% of recent guests gave the location a 5-star rating." },
    { icon: "calendar", title: "Free cancellation before Nov 14", description: "Get a full refund if you change your mind." }
  ],
  description: {
    summary: "Nestled 30 feet up in a white oak canopy, the Stillwater Treehouse offers an unforgettable escape into nature without sacrificing luxury. This architectural gem features floor-to-ceiling windows, a wraparound deck, and a private hot tub — all surrounded by the stunning Blue Ridge Mountains.",
    space: "The treehouse spans 1,200 sq ft across three levels connected by a custom spiral staircase. The main level features an open-concept living area with a chef's kitchen, dining space, and living room with a gas fireplace. The upper level houses the master bedroom with an ensuite bathroom and private balcony. The lower level includes two additional bedrooms and a full bathroom.",
    guestAccess: "Guests have full access to the entire treehouse, the wraparound deck, hot tub, fire pit area, and 2 acres of private woodland trails. Kayaks and paddleboards are available for use on nearby Lake Rabun.",
    otherThings: "The treehouse is located on a private 5-acre wooded lot. While you'll feel completely secluded, you're just 10 minutes from restaurants, grocery stores, and the charming town of Clayton, Georgia."
  },
  amenities: [
    { icon: "wifi", name: "Wifi", category: "Essentials" },
    { icon: "kitchen", name: "Kitchen", category: "Essentials" },
    { icon: "parking", name: "Free parking on premises", category: "Essentials" },
    { icon: "tv", name: "TV with standard cable", category: "Essentials" },
    { icon: "washer", name: "Washer", category: "Essentials" },
    { icon: "dryer", name: "Dryer", category: "Essentials" },
    { icon: "ac", name: "Air conditioning", category: "Essentials" },
    { icon: "heating", name: "Heating", category: "Essentials" },
    { icon: "workspace", name: "Dedicated workspace", category: "Essentials" },
    { icon: "hottub", name: "Private hot tub", category: "Standout" },
    { icon: "firepit", name: "Fire pit", category: "Standout" },
    { icon: "grill", name: "BBQ grill", category: "Standout" },
    { icon: "fireplace", name: "Indoor fireplace", category: "Standout" },
    { icon: "patio", name: "Patio or balcony", category: "Standout" },
    { icon: "mountainview", name: "Mountain view", category: "Standout" },
    { icon: "gardenview", name: "Garden view", category: "Standout" },
    { icon: "breakfast", name: "Breakfast", category: "Standout" },
    { icon: "iron", name: "Iron", category: "Essentials" },
    { icon: "hangers", name: "Hangers", category: "Essentials" },
    { icon: "hairdryer", name: "Hair dryer", category: "Essentials" },
    { icon: "shampoo", name: "Shampoo", category: "Essentials" },
    { icon: "extrapillows", name: "Extra pillows and blankets", category: "Essentials" },
    { icon: "firstaid", name: "First aid kit", category: "Safety" },
    { icon: "smokedetector", name: "Smoke alarm", category: "Safety" },
    { icon: "codetector", name: "Carbon monoxide alarm", category: "Safety" },
    { icon: "fireextinguisher", name: "Fire extinguisher", category: "Safety" }
  ],
  reviews: [
    { id: 1, author: "Sarah", avatar: "/images/avatar-1.jpg", date: "October 2024", rating: 5, yearsOnAirbnb: "3 years on Airbnb", text: "This treehouse exceeded all expectations! The views are absolutely breathtaking, and the attention to detail in the design is remarkable. We spent every morning on the deck watching the sunrise with our coffee. The hot tub under the stars was magical. Peter was incredibly responsive and even left local recommendations that made our trip extra special. Already planning our return visit!" },
    { id: 2, author: "Michael", avatar: "/images/avatar-2.jpg", date: "September 2024", rating: 5, yearsOnAirbnb: "5 years on Airbnb", text: "We've stayed in many unique properties, but Stillwater Treehouse is in a league of its own. The architecture is stunning — you truly feel like you're floating in the treetops. The kitchen is fully stocked, beds are incredibly comfortable, and the overall ambiance is pure magic. Highly recommend for a romantic getaway or a family retreat." },
    { id: 3, author: "Emily", avatar: "/images/avatar-3.jpg", date: "September 2024", rating: 5, yearsOnAirbnb: "2 years on Airbnb", text: "A dream come true! The treehouse is even more beautiful than the photos suggest. We loved hiking the private trails and using the kayaks on Lake Rabun. Peter thought of everything — the local guidebook, the quality linens, the complimentary breakfast basket. This is what a 5-star experience should feel like." },
    { id: 4, author: "James", avatar: "/images/avatar-4.jpg", date: "August 2024", rating: 5, yearsOnAirbnb: "4 years on Airbnb", text: "Perfect in every way. The treehouse is architecturally stunning and the surrounding nature is peaceful and beautiful. We saw deer from the deck! The self check-in was seamless, and Peter's communication was top-notch throughout our stay." },
    { id: 5, author: "Lisa", avatar: "/images/avatar-5.jpg", date: "August 2024", rating: 5, yearsOnAirbnb: "6 years on Airbnb", text: "An absolute gem in the Blue Ridge Mountains. The treehouse is luxurious yet feels completely connected to nature. The wraparound deck is the perfect spot for morning yoga. We can't wait to come back in the fall when the leaves change!" },
    { id: 6, author: "David", avatar: "/images/avatar-6.jpg", date: "July 2024", rating: 5, yearsOnAirbnb: "7 years on Airbnb", text: "One of the most memorable stays we've ever had. The treehouse is a masterpiece of design and craftsmanship. The hot tub experience at night with the sounds of the forest is something you'll never forget. Peter is the gold standard for hosting." }
  ],
  sleepingArrangements: [
    { room: "Bedroom 1", beds: "1 king bed", icon: "bed" },
    { room: "Bedroom 2", beds: "1 queen bed", icon: "bed" },
    { room: "Bedroom 3", beds: "1 queen bed", icon: "bed" }
  ],
  houseRules: {
    checkIn: "4:00 PM - 10:00 PM",
    checkout: "11:00 AM",
    maxGuests: 6,
    rules: [
      "No smoking",
      "No pets",
      "No parties or events",
      "Quiet hours: 10 PM - 8 AM"
    ]
  },
  safety: [
    "Smoke alarm",
    "Carbon monoxide alarm",
    "Fire extinguisher",
    "First aid kit"
  ],
  cancellationPolicy: {
    type: "Free cancellation before Nov 14",
    description: "Cancel before Nov 14 for a partial refund. After that, this reservation is non-refundable.",
    details: [
      "Free cancellation for 48 hours after booking.",
      "Cancel before Nov 14 for a partial refund.",
      "After Nov 14, the reservation is non-refundable."
    ]
  }
};

module.exports = { listingData };
