// Serves the files here, always at https://alfodr.in.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isLocal = url.hostname === "localhost";
    if (!isLocal && (url.protocol === "http:" || url.hostname === "www.alfodr.in")) {
      url.protocol = "https:";
      url.hostname = "alfodr.in";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
