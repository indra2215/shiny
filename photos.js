// Unique photos in /photos mapped to each surprise route.
// Note: H- prefix photos stored rotated 90° sideways are straightened via CSS rotation.

window.surprisePhotos = [
  // Route: /first-birthday (Static Thread Timeline)
  { file: "H-shiny-1+birthday.jpeg", route: "first-birthday", orient: "land", rot: -90, title: "1st Birthday Cake!", caption: "Confetti raining down on your very first birthday with Mom & Dad." },
  { file: "H-shiny-3.jpeg", route: "first-birthday", orient: "land", rot: -90, title: "Cradle Ceremony", caption: "Tiny Shiny surrounded by blessings in a flower-decorated cradle." },
  { file: "H-fam.jpeg", route: "first-birthday", orient: "land", rot: 90, title: "First Family Frame", caption: "Baby Shiny in red & gold right between Mom and Dad." },
  { file: "H-shiny+dad+mom.jpeg", route: "first-birthday", orient: "land", rot: 90, title: "Little Prayer Time", caption: "Folding tiny hands with Mom and Dad during pooja." },
  { file: "H-shiny-8.jpeg", route: "first-birthday", orient: "land", rot: 90, title: "Grandma's Warm Hug", caption: "Safe and happy in Grandma's arms." },
  { file: "V-shiny+grnadmother.jpeg", route: "first-birthday", orient: "port", rot: 0, title: "Grandma's Little Star", caption: "Sweetest baby eyes sitting on Grandma's lap." },

  // Route: /little-years (Horizontal Rolling Clothesline)
  { file: "V-shiny+fancy dress.jpeg", route: "little-years", orient: "port", rot: 0, title: "1st Fancy Dress Star", caption: "Fearless little warrior ready for the stage!" },
  { file: "V-shiny+craze.jpeg", route: "little-years", orient: "port", rot: 0, title: "Very Important Call", caption: "Baby Shiny on the giant cordless phone — pure craze!" },
  { file: "H-shiny.jpeg", route: "little-years", orient: "land", rot: -90, title: "Traditional Cutie", caption: "Pink pattu pavadai, mehndi hands & the prettiest maang tikka." },
  { file: "H-shiny-6.jpeg", route: "little-years", orient: "land", rot: -90, title: "Sunshine Bonnet", caption: "Bright eyes peeking out from a lacy white bonnet." },
  { file: "V-shiny-3.jpeg", route: "little-years", orient: "port", rot: 0, title: "That Little Smirk", caption: "Red lacy hat and a heart-stealing smile." },
  { file: "V-shiny-4.jpeg", route: "little-years", orient: "port", rot: 0, title: "Garden Princess", caption: "Tiny bangles, maroon & cream dress, posing by the plants." },
  { file: "V-shiny.jpeg", route: "little-years", orient: "port", rot: 0, title: "Mini Boss Swag", caption: "Shades on the head, cargo jeans, full attitude mode." },
  { file: "v-shiny-2.jpeg", route: "little-years", orient: "port", rot: 0, title: "Cool Kid Pose", caption: "Curly hair, sunglasses up, already owning the camera." },

  // Route: /wild-and-sweet (Static Pinboard Collage)
  { file: "H-shiny-2.jpeg", route: "wild-and-sweet", orient: "land", rot: -90, title: "Peach Princess", caption: "All dressed up like a doll in soft peach." },
  { file: "H-shiny-5.jpeg", route: "wild-and-sweet", orient: "land", rot: -90, title: "Future Driver", caption: "Behind the steering wheel way before getting a license!" },
  { file: "H-shiny+indraa.jpeg", route: "wild-and-sweet", orient: "port", rot: 0, title: "Young Siblings", caption: "Classic studio frame of you and Indra." },
  { file: "shiny+indra(yound age).jpeg", route: "wild-and-sweet", orient: "land", rot: 0, title: "Bunny Trouble Duo", caption: "Still the funniest throwback edit ever!" },
  { file: "shiny-simple.jpeg", route: "wild-and-sweet", orient: "port", rot: 0, title: "Keep It Fun", caption: "Bucket hat, glasses & pure D-Mart energy." },
  { file: "shiny+indra-5.jpeg", route: "wild-and-sweet", orient: "wide", rot: 0, title: "Everyday Goofiness", caption: "Big grins and classic sibling chaos." },

  // Route: /golden-glow (Static Magazine Editorial Grid)
  { file: "shiny+diwali+signal.jpeg", route: "golden-glow", orient: "port", rot: 0, title: "Diwali Glow", caption: "Lighting up the whole room with a plate full of diyas." },
  { file: "mom+shiny.jpeg", route: "golden-glow", orient: "port", rot: 0, title: "With Mom", caption: "Warm hugs and glowing smiles beside the diyas." },
  { file: "shiny+mom.jpeg", route: "golden-glow", orient: "port", rot: 0, title: "Traditional Grace", caption: "Lavender half-saree & Mom radiant in emerald and red." },
  { file: "shiny+dad.jpeg", route: "golden-glow", orient: "port", rot: 0, title: "Daddy's Girl", caption: "Blue skies, orange outfits & matching shades with Dad." },
  { file: "shiny+dad-3.jpeg", route: "golden-glow", orient: "port", rot: 0, title: "Always His Little One", caption: "The tightest, happiest hug with Dad." },

  // Route: /now-and-always (Dual Vertical Rolling Reels)
  { file: "WhatsApp Image 2027-01-01 at 21.37.17.jpeg", route: "now-and-always", orient: "port", rot: 0, title: "Golden Hour You", caption: "Soft sunlight, yellow top, effortlessly glowing." },
  { file: "shiny+mom+indra.jpeg", route: "now-and-always", orient: "port", rot: 0, title: "Pure Laughter Trio", caption: "Mom, Indra, and you laughing like no one's watching." },
  { file: "shiny+indra.jpeg", route: "now-and-always", orient: "port", rot: 0, title: "Partner in Crime", caption: "Balcony poses and silly faces with Indra." },
  { file: "shiny+indra-2.jpeg", route: "now-and-always", orient: "port", rot: 0, title: "Best Sister Ever", caption: "Always teasing each other, always loving each other." },

  // Route: /dr-rajyalakshmi (Doctor Tribute Page)
  { file: "dr.jpeg", route: "dr-rajyalakshmi", orient: "land", rot: 0, title: "Serving With Kindness", caption: "Bringing care, patience, and healthier smiles to the community dental camp." },
  { file: "dr-2.jpeg", route: "dr-rajyalakshmi", orient: "square", rot: 0, title: "Steady Hands, Gentle Heart", caption: "Every patient cared for with dedication, calm patience, and hard work." }
];

window.doctorNameBoard = {
  file: "dr-nameboard.jpg",
  title: "DR. KATTA RAJYALAKSHMI REDDY",
  caption: "Dental Doctor · Dedicated to Every Smile"
};

window.photoSrc = function (photo) {
  return "/photos/" + encodeURIComponent(photo.file);
};
