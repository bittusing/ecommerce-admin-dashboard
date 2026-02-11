import { AdminLayout } from "@/components/AdminLayout";
import { Globe, Mail, Share2, FileText, Menu as MenuIcon, Save } from "lucide-react";
import { useState } from "react";
import GeneralSettings from "@/components/settings/GeneralSettings";
import EmailSettings from "@/components/settings/EmailSettings";
import SocialSettings from "@/components/settings/SocialSettings";
import PagesSettings from "@/components/settings/PagesSettings";
import MenuSettings from "@/components/settings/MenuSettings";

export default function Settings() {
  const [activeTab, setActiveTab] = useState<'general' | 'email' | 'social' | 'pages' | 'menu'>('general');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'email', label: 'Email & Notifications', icon: Mail },
    { id: 'social', label: 'Social Media', icon: Share2 },
    { id: 'pages', label: 'Pages', icon: FileText },
    { id: 'menu', label: 'Menu & Navigation', icon: MenuIcon },
  ];

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-6 lg:px-8 sticky top-0 z-10">
          <div className="mx-auto max-w-full">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-1">
                  Settings
                </h1>
                <p className="text-sm text-muted-foreground">
                  Configure your website and application settings
                </p>
              </div>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                <Save className="h-4 w-4" />
                Save All Changes
              </button>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {saveSuccess && (
          <div className="bg-green-100 border-b border-green-200 px-6 py-3 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-200">
            <p className="font-medium text-center">✓ Settings saved successfully!</p>
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-border bg-card/50 sticky top-[88px] z-10">
          <div className="mx-auto max-w-full px-6 lg:px-8">
            <div className="flex gap-1 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-primary text-primary'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-full px-6 py-8 lg:px-8">
          {activeTab === 'general' && <GeneralSettings />}
          {activeTab === 'email' && <EmailSettings />}
          {activeTab === 'social' && <SocialSettings />}
          {activeTab === 'pages' && <PagesSettings />}
          {activeTab === 'menu' && <MenuSettings />}
        </div>
      </div>
    </AdminLayout>
  );
}
