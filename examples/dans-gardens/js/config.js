/*
  Dan's Gardens: editable content lives in this file.
  Change the text between the quotes, save, and refresh the page.
  Headings and section text are in index.html. The phone number is also in index.html.
*/
const CONFIG = {
  // Leave empty until confirmed: the page then shows "TO BE ADDED".
  email: "hello@example.com",
  hours: [["Monday to Friday", "8am to 6pm"], ["Saturday", "9am to 2pm"]],

  // Paste the URL from a form service (such as Formspree) to make the form send.
  // While this is empty the form is a preview and sends nothing.
  formEndpoint: "",

  // icon names are defined in js/app.js
  services: [
    { icon: "sprout", name: "General Garden Maintenance", text: "Keeping your garden clean and tidy: clearing overgrown areas, tidying flowerbeds, removing garden waste and general outdoor jobs." },
    { icon: "tree", name: "Tree Cutting and Trimming", text: "Cutting back branches and trimming trees to keep your outdoor space neat and manageable." },
    { icon: "leaf", name: "Leaf and Garden Clearance", text: "Clearing fallen leaves and garden debris so your garden looks clean and presentable." },
    { icon: "wash", name: "Patio and Driveway Pressure Washing", text: "Removing built-up dirt, moss and grime to freshen up patios, paving and other suitable surfaces." },
    { icon: "weed", name: "Weeding and Garden Tidying", text: "Removing unwanted weeds, tidying flowerbeds and keeping your garden under control." },
    { icon: "lawn", name: "Lawn and Hedge Maintenance", text: "Lawn mowing, edging and hedge trimming to keep everything looking neat and cared for." },
    { icon: "rocks", name: "Rock and Garden Clearance", text: "Removing unwanted rocks, stones and debris, and digging out where needed for a cleaner, more usable space." },
  ],

  areas: ["Muswell Hill", "Highgate", "Crouch End", "Finchley", "East Finchley", "Hampstead", "Alexandra Palace"],

  // Illustrative photos, not Dan's Gardens jobs. Replace with your own.
  // An empty src shows a "Photo to follow" tile.
  work: [
    { src: "assets/photos/garden.jpg", icon: "sprout", title: "Tidy residential garden", alt: "Small fenced garden with a planted raised bed and patio table" },
    { src: "assets/photos/mowing.jpg", icon: "lawn", title: "Lawn mowing and edging", alt: "Person mowing a neat lawn beside a path" },
    { src: "assets/photos/hedge.jpg", icon: "lawn", title: "Hedge trimming", alt: "Gloved hands trimming an evergreen with secateurs" },
    { src: "assets/photos/lawncare.jpg", icon: "lawn", title: "Lawn care", alt: "Freshly cut lawn" },
    { src: "assets/photos/leaves.jpg", icon: "leaf", title: "Leaf and garden clearance", alt: "Rake gathering a pile of autumn leaves on grass" },
    { src: "assets/photos/maintenance.jpg", icon: "sprout", title: "General garden maintenance", alt: "Wheelbarrow beside a garden path" },
  ],

  // Add genuine reviews only, with permission: { text: "", author: "", area: "" }
  // While this list is empty the page shows labelled placeholders.
  reviews: [],
};
