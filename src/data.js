// Your Birthday Date (Format: yyyy-mm-ddTHH:MM:SS)
export const BIRTHDAY_DATE = "2026-02-24T09:00:00";

// Add recipient's name here.
export const NAME = "Pyaari Madam Jii"


// Special Messages Screen
// You can edit each card from here.
// - "title" is optional, if you don’t want it, just remove it.
// - "showIcon" is true to show icon, false to hide it.
// - You can change the "color" and "message" as you like.
export const messages = [
    {
        id: 1,
        color: "from-pink-500 to-rose-500",
        title: "With Love",
        message: "Meri pyaari madam ji aap sabse special person ho mere liye ! happy birthday beta.",
        showIcon: true,
    },
    {
        id: 2,
        color: "from-yellow-500 to-orange-500",
        title: "Dream Big",
        message: "Mera baccha hamesha mere saath rahe aur khush rahe bhagwan ji se yhi dua h meri ✨",
        showIcon: true,
    },
    {
        id: 3,
        color: "from-purple-500 to-indigo-500",
        title: "New Adventures",
        message: "Tum bahut special ho bbu mere liye timhe duniya ki har wo khushi mile jo milni chahiye! 🌟",
        showIcon: true,
    },
    {
        id: 4,
        color: "from-green-500 to-teal-500",
        message: "Aur aaj main bahut exicted hu kyuki mere sath mere Babu ka 1st birthday h🌟",
        title: "You're Amazing",
        showIcon: true,
    },
];


// Photo Gallery Screen
// Heading text for the Photo Gallery section (displayed at the top)
export const photoScreenHeading = "Moments With You"

// Subheading text for the Photo Gallery section (optional - you can remove or leave it blank if not needed)
export const photoScreenSubHeading = "Beautiful moments with Madam Jii"

// List of photo objects to display in the gallery
// - Add more photos by copying the same line and changing the id and src
// - Make sure each id is unique and the src points to a valid image path
// Make sure all image files are placed in the `/public/images/` folder
export const photos = [
    { id: 1, src: "/images/1.jpg" },
    { id: 2, src: "/images/2.jpg" },
    { id: 3, src: "/images/3.jpg" },
    { id: 4, src: "/images/4.jpg" },
]


// Letter Screen
// Main heading for the letter screen
export const letterScreenHeading = "A Special Letter"

// Optional subheading for the letter screen
// If you don't want any subheading, just leave it blank like this: ""
export const letterScreenSubHeading = "Just for you, on your special day 💌"

// Actual letter content to display on the screen
export const letterText = `My Dearest Madam Jii,

Aaj ke iss super special din pe main bas ye kehna chahta hoon ki mujhe kitna lucky feel hota hai ki aap meri life ka hissa ho ❤️
Aapka birthday sirf ek aur saal ka celebration nahi hai —
ye celebration hai uss khushi, hassi aur un saari khoobsurat yaadon ka jo aap iss duniya mein laati ho ✨

Aap mein ek alag hi magic hai —
aap jahan jaati ho wahan room instantly bright ho jaata hai,
logon ke chehre pe smile aa jaati hai,
aur darkest days mein bhi aap positivity faila deti ho 🌸

Aapka dil bilkul sone jaisa pure hai,
aur aapki energy… honestly, next level infectious hai 😄
Aapke paas reh ke cheezein apne aap better lagne lagti hain.

Thank you for being itni wonderful, amazing aur absolutely fantastic ho jaise aap ho 🤍
Sach mein, ye duniya aapki wajah se aur zyada khoobsurat lagti hai🎂✨

With all my love and warmest wishes,
Forever Yours 💕`

// Background Music file path
// Place your .mp3 file inside the "public/audio" folder and give the path like below.
export const backgroundMusic = "/audio/bg.mp3"
