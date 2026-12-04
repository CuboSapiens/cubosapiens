import {
  BarChart3,
  Camera,
  Database,
  Mail,
  MapPinned,
  Mic,
  ShieldCheck,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title:       "Privacy Policy",
  description: "CUBOSAPIENS privacy policy. We process all data in your browser with a privacy-first approach.",
}

export default function PrivacyPage() {
  const highlights = [
    {
      icon:  <ShieldCheck className="h-6 w-6 text-[#C1FF72]" />,
      title: "No File Uploads",
      desc:  "Your files stay on your device and are never stored on our servers.",
    },
    {
      icon:  <Zap className="h-6 w-6 text-[#C1FF72]" />,
      title: "Browser Processing",
      desc:  "Tools execute directly inside your browser using modern Web APIs.",
    },
    {
      icon:  <BarChart3 className="h-6 w-6 text-[#C1FF72]" />,
      title: "Minimal Analytics",
      desc:  "We only collect basic anonymous visit statistics with no personal profiles.",
    },
  ]

  return (
    <div className="page-container">
      <div className="page-hero">
        <span className="section-tag">Privacy • Transparency • Security</span>
        <h1 className="page-hero-title">Privacy Policy</h1>
        <p className="page-hero-sub">
          We believe privacy should be simple, transparent, and easy to understand.
        </p>
        <div className="flex flex-wrap gap-2.5 mt-5">
          <Badge variant="brand">Last Updated: 22 April 2026</Badge>
          <Badge variant="default">Privacy-First Platform</Badge>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        {highlights.map(item => (
          <div key={item.title} className="cg-goldbar-surface rounded-2xl p-6 flex flex-col gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C1FF72]/25 bg-[#C1FF72]/10">
              {item.icon}
            </div>
            <h2 className="text-base font-bold text-white">{item.title}</h2>
            <p className="text-sm text-white/65 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="privacyLayout">
        <aside className="privacySidebar">
          <div className="sidebarCard cg-goldbar-surface">
            <h4>Contents</h4>
            <a href="#who">Who We Are</a>
            <a href="#collect">Data Collection</a>
            <a href="#permissions">Permissions</a>
            <a href="#rights">Your Rights</a>
            <a href="#contact">Contact</a>
          </div>
        </aside>

        <div className="privacyContent">
          <div className="contentCard cg-goldbar-surface" id="who">
            <div className="contentTop">
              <span className="contentNumber">01</span>
              <div>
                <h2>Who We Are</h2>
                <p className="sectionSubtitle">Open-source browser tools built with privacy in mind.</p>
              </div>
            </div>
            <p>
              CUBOSAPIENS operates browser-based tools designed to work without accounts,
              subscriptions, or invasive tracking systems.
            </p>
          </div>

          <div className="contentCard cg-goldbar-surface" id="collect">
            <div className="contentTop">
              <span className="contentNumber">02</span>
              <div>
                <h2>What We Collect</h2>
                <p className="sectionSubtitle">Only the minimum required information.</p>
              </div>
            </div>

            <div className="featureList">
              <div className="featureItem">
                <div className="featureTitle">
                  <BarChart3 size={18} />
                  <h4>Anonymous Analytics</h4>
                </div>
                <p>Simple visit counts without identifying users.</p>
              </div>

              <div className="featureItem">
                <div className="featureTitle">
                  <Database size={18} />
                  <h4>Local Preferences</h4>
                </div>
                <p>Stored locally in your browser for convenience.</p>
              </div>

              <div className="featureItem">
                <div className="featureTitle">
                  <Mail size={18} />
                  <h4>Contact Forms</h4>
                </div>
                <p>Securely processed through Formspree.</p>
              </div>
            </div>
          </div>

          <div className="contentCard cg-goldbar-surface" id="permissions">
            <div className="contentTop">
              <span className="contentNumber">03</span>
              <div>
                <h2>Device Permissions</h2>
                <p className="sectionSubtitle">Always optional and browser-controlled.</p>
              </div>
            </div>

            <div className="permissionsGrid">
              <div className="permissionCard">
                <Camera size={30} />
                <h4>Camera</h4>
              </div>
              <div className="permissionCard">
                <MapPinned size={30} />
                <h4>Location</h4>
              </div>
              <div className="permissionCard">
                <Mic size={30} />
                <h4>Microphone</h4>
              </div>
            </div>
          </div>

          <div className="contentCard cg-goldbar-surface" id="rights">
            <div className="contentTop">
              <span className="contentNumber">04</span>
              <div>
                <h2>Your Rights</h2>
                <p className="sectionSubtitle">Transparency and control over your data.</p>
              </div>
            </div>
            <div className="rightsBanner">
              You can clear local browser data anytime and opt out of personalized ads.
            </div>
          </div>

          <div className="contentCard cg-goldbar-surface" id="contact">
            <div className="contentTop">
              <span className="contentNumber">05</span>
              <div>
                <h2>Questions About Privacy?</h2>
                <p className="sectionSubtitle">Reach out anytime for privacy-related questions or requests.</p>
              </div>
            </div>
            <a href="mailto:cubosapiens@gmail.com" className="about-link font-semibold">
              cubosapiens@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
