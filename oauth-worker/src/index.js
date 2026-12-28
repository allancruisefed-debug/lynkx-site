// Decap CMS GitHub OAuth proxy for Cloudflare Workers
// Routes:  GET /auth  -> redirect to GitHub
//          GET /callback -> exchange code for token, postMessage to opener

const GITHUB_AUTHORIZE = 'https://github.com/login/oauth/authorize';
const GITHUB_TOKEN = 'https://github.com/login/oauth/access_token';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/auth') {
      const state = crypto.randomUUID();
      const params = new URLSearchParams({
        client_id: env.GITHUB_CLIENT_ID,
        redirect_uri: `${url.origin}/callback`,
        scope: 'repo,user',
        state,
      });
      return Response.redirect(`${GITHUB_AUTHORIZE}?${params}`, 302);
    }

    if (path === '/callback') {
      const code = url.searchParams.get('code');
      if (!code) return new Response('No code', { status: 400 });

      const resp = await fetch(GITHUB_TOKEN, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
        }),
      });
      const data = await resp.json();
      const token = data.access_token;
      if (!token) return new Response('Token exchange failed', { status: 500 });

      // Decap CMS expects this handshake in the popup
      const payload = JSON.stringify({ token, provider: 'github' });
      const html = `<!doctype html><script>
        (function(){
          function receiveMessage(e){
            window.opener.postMessage(
              'authorization:github:success:${payload.replace(/'/g, "\\'")}',
              '*'
            );
            window.removeEventListener('message', receiveMessage, false);
          }
          window.addEventListener('message', receiveMessage, false);
          window.opener.postMessage('authorizing:github', '*');
        })();
      </script>`;
      return new Response(html, { headers: { 'Content-Type': 'text/html' } });
    }

    return new Response('Not found', { status: 404 });
  },
};
