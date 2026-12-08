# Privacy policy migration

The legacy policy was read from the public application bundle served by https://www.msdm.in/privacy-policy on 8 December 2026 (its initial HTML is a JavaScript shell). It referred to course enrolments, newsletters, DART cookies, Consent Mode v2 and “GDPR Ready”. The current repository does not implement these visitor features, so the local page does not repeat those claims.

Verified from code: enquiry form opens an email draft; WhatsApp is an external link; NextAuth credentials protect admin access with necessary session cookies; admin account records and login attempts are in MongoDB; editorial uploads use Cloudinary. No visitor analytics or ad-pixel script was found in the application source. Hosting-level logging and provider processing are described conditionally. No fixed retention period, compliance certification or universal statutory deadline is invented.

Owner review still needed: operational retention periods, any analytics or tags injected outside the repository, providers enabled at deployment, and handling of privacy requests. Update the page when these change. The revised policy reflects the inspected application; this is not a legal compliance certification.

The local route is /privacy-policy/, both footer links now point there, and the route is included in the sitemap when indexing is enabled. The date shown is the revision date, not a claim about a historical effective date.
