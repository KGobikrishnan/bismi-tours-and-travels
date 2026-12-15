# Future backend integration

The current site uses local mock data and requires no backend. This plan is for a separately approved production phase.

## Proposed architecture

- React frontend hosted as a static application.
- Supabase PostgreSQL for packages, destinations, vehicles, gallery entries, enquiries and bookings.
- Supabase Storage for approved media with controlled upload policies.
- Supabase Auth for authorized staff, with Row Level Security on every protected table.
- Server-side functions for sensitive operations, validation, notifications and integration secrets.

## Data and access

Public users should read only published packages, approved media and public vehicle descriptions. Enquiries and bookings should be private. Staff access should be role-based and enforced in database policies and server-side functions. Use a least-privilege approach and test both allowed and denied operations.

Never place service-role keys or database credentials in frontend code. Public client configuration can be supplied through deployment environment variables once the backend is authorized.

## Migration

1. Confirm the business data, retention policy, consent wording and permitted staff roles.
2. Create schema migrations and RLS policies. Add approved media and publishable records.
3. Replace `src/services/catalog.js` read methods with an asynchronous adapter and loading/error states.
4. Add a server-side enquiry endpoint with validation, abuse controls and explicit consent. Connect the enquiry CRM and booking workflow.
5. Build a secure staff interface for package, vehicle, gallery and business content management. Retire the mock admin preview.
6. Test access controls, data deletion, backups and operational monitoring before launch.
