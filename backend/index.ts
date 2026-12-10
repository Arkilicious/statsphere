import { router, json, error, db } from '@appdeploy/sdk';

type NewsletterPayload = {
  email?: unknown;
  name?: unknown;
  consent?: unknown;
};

export const handler = router({
  'GET /api/_healthcheck': [
    async () => json({ status: 'ok', service: 'statsphere-api' }),
  ],
  'POST /api/newsletter': [
    async ({ body }) => {
      const payload = (body ?? {}) as NewsletterPayload;
      const email =
        typeof payload.email === 'string'
          ? payload.email.trim().toLowerCase()
          : '';
      const name =
        typeof payload.name === 'string'
          ? payload.name.trim().slice(0, 100)
          : '';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return error('A valid email address is required.', 400);
      }
      if (payload.consent !== true) {
        return error('Consent is required before subscribing.', 400);
      }

      const [id] = await db.add('newsletter_subscribers', [
        {
          email,
          name,
          consent: true,
          source: 'public_homepage',
          createdAt: new Date().toISOString(),
        },
      ]);

      if (!id) {
        return error('Subscription could not be saved. Please try again.', 503);
      }

      return json({ subscribed: true, id });
    },
  ],
});
