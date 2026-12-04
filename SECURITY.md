# Security Policy

## Supported Versions

The following versions of CuboSapiens are currently receiving security updates:

| Version | Supported |
|---|---|
| v1.x | ✅ Supported |
| < v1.0 | ❌ Not supported |

---

## Reporting a Vulnerability

**Please do not open public GitHub Issues for security vulnerabilities.**

We take security seriously. If you discover a security vulnerability in CuboSapiens, please report it through one of the following channels:

1. **GitHub Private Vulnerability Reporting** (preferred):
   Use GitHub's built-in [Private Vulnerability Reporting](https://github.com/CuboSapiens/cubosapiens/security/advisories/new) feature to submit a report confidentially.

2. **Email**:
   Send details to **cubosapiens@gmail.com** with the subject line: `[SECURITY] Vulnerability Report`.

---

## Information to Include

When reporting a vulnerability, please provide as much of the following as possible:

- **Description**: A clear and concise description of the vulnerability
- **Steps to Reproduce**: Detailed steps to reproduce the issue
- **Impact**: The potential impact or severity of the vulnerability
- **Affected Versions**: Which version(s) are affected
- **Proof of Concept**: A minimal PoC if it can be shared safely (do not include active exploits)
- **Suggested Fix**: If you have a suggestion for how to fix it

---

## Response Timeline

| Stage | Timeline |
|---|---|
| Acknowledge receipt | Within **48 hours** |
| Initial triage & assessment | Within **7 days** |
| Fix for critical/high severity | Within **30 days** |
| Fix for medium/low severity | Best effort, typically within 60 days |

We will keep you informed of our progress throughout the process.

---

## Disclosure Policy

We follow **coordinated disclosure**:

1. You report the vulnerability privately
2. We confirm and investigate the report
3. We develop and test a fix
4. We release the fix and publish a security advisory
5. You may publicly disclose after the fix is released or after **90 days** from the initial report, whichever comes first

We ask that you:
- Give us reasonable time to respond before any public disclosure
- Avoid exploiting the vulnerability beyond what is needed to demonstrate the issue
- Avoid accessing or modifying other users' data

---

## Security Updates

Security fixes will be noted in [CHANGELOG.md](CHANGELOG.md) and may be announced via GitHub Security Advisories.

---

## Out of Scope

The following are **out of scope** for this security policy:

- Vulnerabilities in **Cloudflare** infrastructure or the Cloudflare Workers runtime (report to [Cloudflare](https://www.cloudflare.com/disclosure/))
- Vulnerabilities in **Supabase** infrastructure (report to [Supabase](https://supabase.com/docs/guides/platform/security))
- Social engineering attacks targeting maintainers
- Denial of service attacks
- Issues in third-party dependencies (report to the respective maintainer; we will update our dependencies as patches become available)
- Bugs that are purely cosmetic or UX issues with no security impact

---

Thank you for helping keep CuboSapiens and its users safe. We appreciate responsible disclosure.
