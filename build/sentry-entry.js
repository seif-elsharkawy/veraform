/* The Sentry browser SDK, bundled into one file the page can inline.
   Rebuild with:  npm run bundle:sentry
   The output, build/sentry.bundle.min.js, is committed so that assembling the
   page never needs the network and the page stays a single file. */
import * as Sentry from '@sentry/browser';
window.Sentry = Sentry;
