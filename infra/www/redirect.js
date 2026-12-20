export default {
  fetch(request) {
    const url = new URL(request.url);
    if (url.hostname !== 'www.gtechgo.com') return new Response(null, { status: 404 });
    url.protocol = 'https:';
    url.host = 'gtechgo.com';
    url.port = '';
    return Response.redirect(url.href, 301);
  },
};
