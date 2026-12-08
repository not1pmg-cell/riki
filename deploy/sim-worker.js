// Isolated RIKI simulation: serve the prebuilt static artifact only.
// The build stamps index.html with data-riki-training="isolated", so the app
// runs in virtual-GRAM mode without a query parameter. Nothing here talks to
// the production API, wallet or bot.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  }
};
