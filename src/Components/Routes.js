// Routes.js

const Contact = require("./Contact");
const Home = require("./Home");
const Industries = require("./Industries");
const Services = require("./Services");

const routes = [
  { path: "/", component: Home },
  { path: "/services", component: Services },
  { path: "/contact", component: Contact },
  { path: "/industries", component: Industries },
  // Other route objects...
];

module.exports = routes;
