import { Share2, Facebook, Twitter, Instagram, Youtube, Linkedin, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function SocialSettings() {
  const [socialLinks, setSocialLinks] = useState({
    facebook: "https://facebook.com/bartanbazar",
    twitter: "https://twitter.com/bartanbazar",
    instagram: "https://instagram.com/bartanbazar",
    youtube: "https://youtube.com/@bartanbazar",
    linkedin: "https://linkedin.com/company/bartanbazar",
    whatsapp: "+919876543210",
  });

  const handleChange = (platform: keyof typeof socialLinks, value: string) => {
    setSocialLinks({ ...socialLinks, [platform]: value });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Social Media Links */}
      <div className="admin-card p-8 border-l-4 border-l-blue-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-500/10 rounded-xl">
            <Share2 className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Social Media Links</h2>
            <p className="text-sm text-muted-foreground">Connect your social media profiles</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Facebook */}
          <SocialInput
            icon={Facebook}
            label="Facebook"
            placeholder="https://facebook.com/yourpage"
            value={socialLinks.facebook}
            onChange={(value) => handleChange('facebook', value)}
            color="blue"
          />

          {/* Twitter */}
          <SocialInput
            icon={Twitter}
            label="Twitter / X"
            placeholder="https://twitter.com/yourhandle"
            value={socialLinks.twitter}
            onChange={(value) => handleChange('twitter', value)}
            color="sky"
          />

          {/* Instagram */}
          <SocialInput
            icon={Instagram}
            label="Instagram"
            placeholder="https://instagram.com/yourprofile"
            value={socialLinks.instagram}
            onChange={(value) => handleChange('instagram', value)}
            color="pink"
          />

          {/* YouTube */}
          <SocialInput
            icon={Youtube}
            label="YouTube"
            placeholder="https://youtube.com/@yourchannel"
            value={socialLinks.youtube}
            onChange={(value) => handleChange('youtube', value)}
            color="red"
          />

          {/* LinkedIn */}
          <SocialInput
            icon={Linkedin}
            label="LinkedIn"
            placeholder="https://linkedin.com/company/yourcompany"
            value={socialLinks.linkedin}
            onChange={(value) => handleChange('linkedin', value)}
            color="blue"
          />

          {/* WhatsApp */}
          <SocialInput
            icon={MessageCircle}
            label="WhatsApp Business"
            placeholder="+91 98765 43210"
            value={socialLinks.whatsapp}
            onChange={(value) => handleChange('whatsapp', value)}
            color="green"
          />
        </div>
      </div>

      {/* Social Sharing */}
      <div className="admin-card p-8 border-l-4 border-l-purple-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-500/10 rounded-xl">
            <Share2 className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Social Sharing</h2>
            <p className="text-sm text-muted-foreground">Configure social sharing options</p>
          </div>
        </div>

        <div className="space-y-4">
          <ToggleOption
            label="Enable Social Sharing Buttons"
            description="Show social share buttons on product pages"
            defaultChecked={true}
          />
          <ToggleOption
            label="Show Social Icons in Header"
            description="Display social media icons in website header"
            defaultChecked={true}
          />
          <ToggleOption
            label="Show Social Icons in Footer"
            description="Display social media icons in website footer"
            defaultChecked={true}
          />
          <ToggleOption
            label="Open Graph Meta Tags"
            description="Add Open Graph tags for better social media previews"
            defaultChecked={true}
          />
        </div>
      </div>

      {/* Preview */}
      <div className="admin-card p-8 border-l-4 border-l-green-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-green-500/10 rounded-xl">
            <Share2 className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Social Icons Preview</h2>
            <p className="text-sm text-muted-foreground">How your social icons will appear</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {socialLinks.facebook && (
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
          )}
          {socialLinks.twitter && (
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="p-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
          )}
          {socialLinks.instagram && (
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
          )}
          {socialLinks.youtube && (
            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="p-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
              <Youtube className="h-5 w-5" />
            </a>
          )}
          {socialLinks.linkedin && (
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
          )}
          {socialLinks.whatsapp && (
            <a href={`https://wa.me/${socialLinks.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
              <MessageCircle className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function SocialInput({ icon: Icon, label, placeholder, value, onChange, color }: {
  icon: any;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  color: string;
}) {
  const colorClasses = {
    blue: 'text-blue-600 bg-blue-500/10',
    sky: 'text-sky-600 bg-sky-500/10',
    pink: 'text-pink-600 bg-pink-500/10',
    red: 'text-red-600 bg-red-500/10',
    green: 'text-green-600 bg-green-500/10',
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-foreground mb-2">
        {label}
      </label>
      <div className="relative">
        <div className={`absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
          <Icon className="h-4 w-4" />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border-2 border-border bg-background pl-16 pr-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}

function ToggleOption({ label, description, defaultChecked }: {
  label: string;
  description: string;
  defaultChecked: boolean;
}) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <div className="flex items-start justify-between p-4 border-2 border-border rounded-lg hover:bg-secondary/20 transition-colors">
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-foreground mb-1">{label}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <label className="relative inline-flex items-center cursor-pointer ml-4">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => setChecked(!checked)}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
      </label>
    </div>
  );
}
