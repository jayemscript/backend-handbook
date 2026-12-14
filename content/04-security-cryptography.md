# Security and Cryptography

Explore practical security principles for protecting data and applications.

## Hashing
- Description: One-way conversion to a fixed-size value. Cannot be reversed.
- Usage: File integrity checks (SHA-256).

## Password Hashing
- Description: Deliberately slow hashing for passwords.
- Usage: Argon2id or bcrypt. Do not use plain SHA-256.

## Salt
- Description: Random value added before hashing.
- Usage: Same passwords produce different hashes.

## Encryption
- Description: Turning readable data into unreadable data using a key.
- Usage: Protecting sensitive fields and files.

## Decryption
- Description: Turning encrypted data back using the right key.
- Usage: Reading protected data when authorized.

## Symmetric Encryption
- Description: One key encrypts and decrypts.
- Usage: AES-256-GCM for stored data.

## Asymmetric Encryption
- Description: Public and private key pair.
- Usage: TLS, SSH, signing (RSA, elliptic curve).

## HMAC
- Description: Hash combined with a secret key.
- Usage: Verifying webhook signatures.

## Secrets Management
- Description: Safe storage of keys and passwords.
- Usage: Environment variables, Vault, cloud secret managers. Never commit to git.

## SQL Injection
- Description: Attacker input runs as SQL.
- Usage: Prevent with parameterized queries.

## XSS
- Description: Attacker script runs in a user's browser.
- Usage: Escape output, set a Content Security Policy.

## CSRF
- Description: Another site makes the browser send a request as the user.
- Usage: `SameSite` cookies, CSRF tokens.

## Rate Limiting
- Description: Capping requests per time window.
- Usage: Protect login and public APIs.
