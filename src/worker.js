export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isWww = url.hostname === 'www.thechangeforce.com';

    if (url.protocol === 'http:' || isWww) {
      url.hostname = 'thechangeforce.com';
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
