export default {
  async fetch(request, env) {
    // Static files from dist. The manifest sets spa: true for the router paths.
    return env.ASSETS.fetch(request);
  },
};
