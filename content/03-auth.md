# Authentication and Authorization

Learn how systems verify identity and control access to resources.

## Authentication
- Description: Proving who you are.
- Usage: Login.

## Authorization
- Description: Deciding what you are allowed to do.
- Usage: Only admins can delete users.

## Credentials
- Description: What proves identity, such as email and password.
- Usage: Login input. Never log them.

## Session
- Description: Login state kept on the server, referenced by a cookie.
- Usage: Web apps that need easy logout.

## Token
- Description: String that represents identity or permission.
- Usage: `Authorization: Bearer <token>`

## JWT
- Description: Signed token containing claims. Signed is not encrypted; anyone can read it.
- Usage: Stateless auth between services. Always verify signature and expiry.

## Access Token
- Description: Short-lived token for calling APIs.
- Usage: Expires in minutes.

## Refresh Token
- Description: Longer-lived token that gets new access tokens.
- Usage: Store securely, rotate, allow revocation.

## API Key
- Description: Secret that identifies an application.
- Usage: Server-to-server access. Store hashed, allow rotation.

## OAuth 2.0
- Description: Standard for granting limited access without sharing a password.
- Usage: "Allow this app to read your calendar".

## OpenID Connect (OIDC)
- Description: Identity layer on top of OAuth 2.0.
- Usage: "Sign in with Google".

## RBAC
- Description: Permissions based on roles.
- Usage: admin, staff, customer.

## MFA / 2FA
- Description: A second proof on top of the password.
- Usage: Authenticator app, passkey.
