import { Resend } from "resend";

let client: Resend | undefined;

function getClient(): Resend {
  if (!client) {
    client = new Resend(process.env.RESEND_API_KEY!);
  }
  return client;
}

// Lazily constructed behind a Proxy so importing this module never reads or
// validates RESEND_API_KEY. Resend's constructor throws synchronously on a
// falsy key, which would otherwise fail `next build` in any environment
// (including this one, before Katalin has created a Resend account) that
// doesn't have the key set yet. The constructor only runs on first real
// property access, i.e. the first actual API call.
export const resend = new Proxy({} as Resend, {
  get(_target, prop, receiver) {
    return Reflect.get(getClient(), prop, receiver);
  },
});
