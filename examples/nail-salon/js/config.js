/*
  Rose Nail Studio: editable content lives in this file.
  Change the text between the quotes, save, and refresh the page.
  Headings and section text are in index.html. The phone number is also in index.html.
*/
const CONFIG = {
  // Leave empty until confirmed: the page then shows "TO BE ADDED".
  email: "hello@example.com",
  hours: [["Tuesday to Friday", "10am to 7pm"], ["Saturday", "9am to 5pm"]],

  // Paste the URL from a form service (such as Formspree) to make the form send.
  // While this is empty the form is a preview and sends nothing.
  formEndpoint: "",

  // icon names are defined in js/app.js
  services: [
    { icon: "sprout", name: "Classic Manicure", text: "Shaping, cuticle care and your choice of polish." },
    { icon: "leaf", name: "Gel Manicure", text: "A glossy, long-wearing colour finish." },
    { icon: "wash", name: "Pedicure", text: "Soak, tidy and polish to refresh your feet." },
    { icon: "tree", name: "Extensions", text: "Added length, shaped to the style you like." },
    { icon: "weed", name: "Nail Art", text: "From a single accent to a full custom set." },
    { icon: "lawn", name: "French Tips", text: "A clean, classic look that goes with everything." },
    { icon: "rocks", name: "Removal and Tidy", text: "Careful removal of old gel or extensions." },
  ],

  areas: ["Muswell Hill", "Highgate", "Crouch End", "Finchley", "East Finchley", "Hampstead", "Alexandra Palace"],

  // Illustrative photos, not Rose Nail Studio jobs. Replace with your own.
  // An empty src shows a "Photo to follow" tile.
  work: [
    { src: "assets/photos/w1.jpg", title: "Black and tortoiseshell", alt: "Black and tortoiseshell manicure" },
    { src: "assets/photos/w2.jpg", title: "Soft grey and glitter", alt: "Grey, white and glitter manicure" },
    { src: "assets/photos/w3.jpg", title: "Lettering and hearts", alt: "Red nails with lettering" },
    { src: "assets/photos/w4.jpg", title: "Bright pink polish", alt: "Pink polish being applied" },
    { src: "assets/photos/w5.jpg", title: "Natural nude", alt: "Nude manicure" },
    { src: "assets/photos/w6.jpg", title: "Colourful nail art", alt: "Multicoloured nail art" },
  ],

  // Add genuine reviews only, with permission: { text: "", author: "", area: "" }
  // While this list is empty the page shows labelled placeholders.
  reviews: [],
};
