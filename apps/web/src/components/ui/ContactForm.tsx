"use client"

import { useState } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input }  from "@/components/ui/input"

const socials = [
  {
    name: "Instagram",
    url:  "https://www.instagram.com/cubosapiens/",
    icon: "fa-brands fa-instagram",
  },
  {
    name: "YouTube",
    url:  "https://www.youtube.com/channel/UCsG60rRXZ302vmYDYg4j97g",
    icon: "fa-brands fa-youtube",
  },
  {
    name: "LinkedIn",
    url:  "https://www.linkedin.com/company/cubosapiens",
    icon: "fa-brands fa-linkedin",
  },
]

export default function ContactForm() {
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch("https://formspree.io/f/mykldlbj", {
        method:  "POST",
        body:    data,
        headers: { Accept: "application/json" },
      })

      if (res.ok) {
        setSent(true)
      } else {
        setError("Something went wrong. Please try again or email us directly.")
      }
    } catch {
      setError("Network error. Please check your connection.")
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="form-success cg-goldbar-surface rounded-2xl p-8">
        <CheckCircle2 className="h-10 w-10 text-[#C1FF72]" />
        <h3>Message sent!</h3>
        <p>We will get back to you within 2–3 business days.</p>
      </div>
    )
  }

  return (
    <div className="contact-layout">
      {/* ── Form ── */}
      <form className="contact-form cg-goldbar-surface rounded-3xl p-6 md:p-8" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="contact-name">Your Name</label>
            <Input
              id="contact-name"
              name="name"
              placeholder="e.g. Ravi Kumar"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="contact-email">Email Address</label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Type of Issue</label>
          <div className="form-options">
            {[
              { value: "bug",      icon: "fa-solid fa-bug",         label: "Bug Report"         },
              { value: "feature",  icon: "fa-solid fa-lightbulb",   label: "Feature Request"    },
              { value: "tool",     icon: "fa-solid fa-wrench",      label: "Tool Issue"         },
              { value: "general",  icon: "fa-solid fa-comment",     label: "General Enquiry"    },
              { value: "business", icon: "fa-solid fa-briefcase",   label: "Business"           },
              { value: "gssoc",    icon: "fa-solid fa-code-branch", label: "GSSoC Contribution" },
            ].map(opt => (
              <label key={opt.value} className="form-option">
                <input type="radio" name="subject" value={opt.value} required />
                <span className="form-option-box">
                  <i className={opt.icon} aria-hidden="true" />
                  <span>{opt.label}</span>
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="contact-message">Description</label>
          <textarea
            id="contact-message"
            name="message"
            className="form-input form-textarea"
            placeholder="Describe your issue or message in detail..."
            required
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <Button
          type="submit"
          variant="brand"
          size="lg"
          disabled={loading}
          className="w-full"
        >
          <span>{loading ? "Sending..." : "Send Message"}</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      {/* ── Right panel ── */}
      <div className="contact-side">
        <div className="contact-info cg-goldbar-surface rounded-3xl p-6">
          <h3 className="contact-info-title">Get in touch</h3>

          <a href="mailto:cubosapiens@gmail.com" className="contact-detail-item">
            <div className="contact-detail-icon">
              <i className="fa-solid fa-envelope" aria-hidden="true" />
            </div>
            <div>
              <p className="contact-detail-label">General</p>
              <p className="contact-detail-value">cubosapiens@gmail.com</p>
            </div>
          </a>

          <a href="mailto:cubosapiens+support@gmail.com" className="contact-detail-item">
            <div className="contact-detail-icon">
              <i className="fa-solid fa-headset" aria-hidden="true" />
            </div>
            <div>
              <p className="contact-detail-label">Support</p>
              <p className="contact-detail-value">cubosapiens+support@gmail.com</p>
            </div>
          </a>

          <a href="mailto:cubosapiens+contact@gmail.com" className="contact-detail-item">
            <div className="contact-detail-icon">
              <i className="fa-solid fa-paper-plane" aria-hidden="true" />
            </div>
            <div>
              <p className="contact-detail-label">Contact</p>
              <p className="contact-detail-value">cubosapiens+contact@gmail.com</p>
            </div>
          </a>

          <div className="contact-detail-item">
            <div className="contact-detail-icon">
              <i className="fa-solid fa-clock" aria-hidden="true" />
            </div>
            <div>
              <p className="contact-detail-label">Response time</p>
              <p className="contact-detail-value">Within 2–3 business days</p>
            </div>
          </div>
        </div>

        <div className="contact-socials cg-goldbar-surface rounded-3xl p-6">
          <h3 className="contact-info-title">Follow us</h3>
          <div className="contact-social-grid">
            {socials.map(s => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-box"
                title={s.name}
              >
                <i className={`${s.icon} contact-social-icon`} aria-hidden="true" />
                <span className="contact-social-name">{s.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
