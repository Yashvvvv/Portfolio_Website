// Sends www.yashsharma054.dev to the main domain, keeping the path and query.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = 'https:';
    url.hostname = 'yashsharma054.dev';
    url.port = '';
    return Response.redirect(url.href, 301);
  },
};
