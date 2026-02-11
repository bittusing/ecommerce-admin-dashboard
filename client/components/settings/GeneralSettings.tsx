import { Globe, Upload, Image as ImageIcon, Mail } from "lucide-react";
import { useState } from "react";

export default function GeneralSettings() {
  const [formData, setFormData] = useState({
    siteName: "BartanBazar",
    siteTagline: "Your Kitchen, Our Priority",
    siteUrl: "https://bartanbazar.netlify.app",
    logo: "https://via.placeholder.com/200x60?text=BartanBazar",
    favicon: "https://via.placeholder.com/32x32?text=BB",
    contactEmail: "info@bartanbazar.com",
    contactPhone: "+91 98765 43210",
    address: "123 Market Street, Mumbai, Maharashtra 400001",
    currency: "INR",
    timezone: "Asia/Kolkata",
    language: "en",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Website Identity */}
      <div className="admin-card p-8 border-l-4 border-l-blue-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-500/10 rounded-xl">
            <Globe className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Website Identity</h2>
            <p className="text-sm text-muted-foreground">Basic information about your website</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Site Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="siteName"
                value={formData.siteName}
                onChange={handleChange}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Your Site Name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Site Tagline
              </label>
              <input
                type="text"
                name="siteTagline"
                value={formData.siteTagline}
                onChange={handleChange}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Your tagline"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Site URL <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              name="siteUrl"
              value={formData.siteUrl}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="https://yoursite.com"
            />
          </div>
        </div>
      </div>

      {/* Branding */}
      <div className="admin-card p-8 border-l-4 border-l-purple-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-500/10 rounded-xl">
            <ImageIcon className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Branding</h2>
            <p className="text-sm text-muted-foreground">Logo and visual identity</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Logo */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Website Logo
            </label>
            <input
              type="url"
              name="logo"
              value={formData.logo}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="Logo URL"
            />
            {formData.logo && (
              <div className="mt-4 p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10">
                <p className="text-xs text-muted-foreground mb-2">Preview:</p>
                <img src={formData.logo} alt="Logo" className="h-16 object-contain" />
              </div>
            )}
            <div className="mt-3 border-2 border-dashed border-border rounded-lg p-6 bg-secondary/10 hover:bg-secondary/20 transition-colors cursor-pointer text-center">
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-foreground">Click to upload logo</p>
              <p className="text-xs text-muted-foreground">PNG, SVG recommended (200x60px)</p>
            </div>
          </div>

          {/* Favicon */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Favicon
            </label>
            <input
              type="url"
              name="favicon"
              value={formData.favicon}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="Favicon URL"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Small icon that appears in browser tabs (32x32px)
            </p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="admin-card p-8 border-l-4 border-l-green-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-green-500/10 rounded-xl">
            <Mail className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Contact Information</h2>
            <p className="text-sm text-muted-foreground">How customers can reach you</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Contact Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-green-500 focus:outline-none transition-colors"
                placeholder="info@yoursite.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Contact Phone
              </label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-green-500 focus:outline-none transition-colors"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Business Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-green-500 focus:outline-none transition-colors resize-none"
              placeholder="Your business address"
            />
          </div>
        </div>
      </div>

      {/* Regional Settings */}
      <div className="admin-card p-8 border-l-4 border-l-orange-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-orange-500/10 rounded-xl">
            <Globe className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Regional Settings</h2>
            <p className="text-sm text-muted-foreground">Currency, timezone, and language</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Currency
            </label>
            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-orange-500 focus:outline-none transition-colors"
            >
              <option value="INR">₹ INR - Indian Rupee</option>
              <option value="USD">$ USD - US Dollar</option>
              <option value="EUR">€ EUR - Euro</option>
              <option value="GBP">£ GBP - British Pound</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Timezone
            </label>
            <select
              name="timezone"
              value={formData.timezone}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-orange-500 focus:outline-none transition-colors"
            >
              <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
              <option value="America/New_York">America/New_York (EST)</option>
              <option value="Europe/London">Europe/London (GMT)</option>
              <option value="Asia/Dubai">Asia/Dubai (GST)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Language
            </label>
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-orange-500 focus:outline-none transition-colors"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="mr">मराठी (Marathi)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
