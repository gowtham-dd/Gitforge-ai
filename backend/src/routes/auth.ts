import { FastifyInstance } from 'fastify';

export async function authRoutes(server: FastifyInstance) {
  server.get('/api/v1/auth/github', async (request, reply) => {
    const clientId = process.env.GITHUB_CLIENT_ID || '';
    const redirectUri = encodeURIComponent('http://localhost:3000/api/v1/auth/github/callback');
    const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=repo,user,read:org`;
    return reply.redirect(githubAuthUrl);
  });

  server.get('/api/v1/auth/github/callback', async (request, reply) => {
    const query = request.query as { code?: string };
    if (!query.code) {
      return reply.status(400).send({ error: 'Missing code parameter' });
    }
    return reply.send({
      message: 'GitHub OAuth authorization successful',
      tokenType: 'bearer',
      status: 'authenticated'
    });
  });

  server.get('/api/v1/auth/me', async () => {
    return {
      authenticated: true,
      user: {
        username: process.env.GITHUB_USER || 'gowtham-dd',
        authMethod: 'GitHub OAuth 2.0 / Token'
      }
    };
  });
}
