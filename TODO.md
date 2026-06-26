# TODO - Login “Invalid credentials” (Next.js + Express)

- [ ] Reproduce and identify which login flow is failing (police vs tourist) from the browser/network payload.
- [ ] Inspect server police login inputs/fields (Police model + login query) and confirm what the UI sends (policeId vs phn_no vs name).
- [ ] Patch police login OR UI mapping so the credential field matches the server’s expected identifier.
- [ ] Add better error logging (server-side) to log which identifier was provided (without passwords).
- [ ] Verify by registering a police user and then logging in with the same credentials.
- [ ] Run Next dev build (Turbopack) and confirm error is gone.

