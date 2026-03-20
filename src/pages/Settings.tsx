import { api } from '../utils/api';
import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Bell, Lock, Smartphone, Globe, Loader2, Save, AlertCircle, User, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Settings() {
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [devices, setDevices] = useState([
    { id: 1, name: 'iPhone 14 Pro', type: 'mobile', location: 'Dublin, Ireland', status: 'Active now', current: true },
    { id: 2, name: 'MacBook Air (Chrome)', type: 'desktop', location: 'Dublin, Ireland', status: 'Last active 2 hours ago', current: false }
  ]);

  const handleLogoutDevice = (id: number) => {
    setDevices(devices.filter(d => d.id !== id));
  };

  const handleLogoutAll = () => {
    setDevices(devices.filter(d => d.current));
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.new !== passwordForm.confirm) {
      alert("Passwords don't match");
      return;
    }
    // Simulate password change
    setTimeout(() => {
      setShowPasswordModal(false);
      setPasswordForm({ current: '', new: '', confirm: '' });
      alert("Password updated successfully");
    }, 500);
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.fetch('/api/settings')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch settings');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setSettings(data.data);
        } else {
          setError(data.message || 'Failed to load settings');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch settings", err);
        setError('An error occurred while loading settings. Please try again.');
        setLoading(false);
      });
  }, []);

  const handleSave = () => {
    setSaving(true);
    setError(null);
    api.fetch('/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to save settings');
        return res.json();
      })
      .then(data => {
        if (data.success) {
          setSettings(data.data);
        } else {
          setError(data.message || 'Failed to save settings');
        }
        setSaving(false);
      })
      .catch(err => {
        console.error("Failed to save settings", err);
        setError('An error occurred while saving settings. Please try again.');
        setSaving(false);
      });
  };

  const toggleSetting = (key: string) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-black tracking-tight">Account Settings</h1>
          <p className="text-[14px] text-[#666666] mt-1">Manage your preferences and security.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSave}
            disabled={saving || loading}
            className="inline-flex items-center px-4 py-2 bg-black text-white text-[13px] font-medium rounded-lg hover:bg-[#333333] transition-colors shadow-sm disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Changes
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3 text-red-700 shadow-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-[13px] font-medium">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-[#CCCCCC] animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sidebar Navigation */}
          <div className="md:col-span-1 space-y-1">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-[14px] font-medium transition-colors ${activeTab === 'profile' ? 'bg-[#FAFAFA] border border-[#E5E5E5] text-black' : 'hover:bg-[#FAFAFA] text-[#666666]'}`}
            >
              <User className={`w-4 h-4 ${activeTab === 'profile' ? 'text-[#666666]' : 'text-[#999999]'}`} />
              Profile
            </button>
            <button 
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-[14px] font-medium transition-colors ${activeTab === 'notifications' ? 'bg-[#FAFAFA] border border-[#E5E5E5] text-black' : 'hover:bg-[#FAFAFA] text-[#666666]'}`}
            >
              <Bell className={`w-4 h-4 ${activeTab === 'notifications' ? 'text-[#666666]' : 'text-[#999999]'}`} />
              Notifications
            </button>
            <button 
              onClick={() => setActiveTab('privacy')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-[14px] font-medium transition-colors ${activeTab === 'privacy' ? 'bg-[#FAFAFA] border border-[#E5E5E5] text-black' : 'hover:bg-[#FAFAFA] text-[#666666]'}`}
            >
              <ShieldCheck className={`w-4 h-4 ${activeTab === 'privacy' ? 'text-[#666666]' : 'text-[#999999]'}`} />
              Privacy & Consent
            </button>
            <button 
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-[14px] font-medium transition-colors ${activeTab === 'security' ? 'bg-[#FAFAFA] border border-[#E5E5E5] text-black' : 'hover:bg-[#FAFAFA] text-[#666666]'}`}
            >
              <Lock className={`w-4 h-4 ${activeTab === 'security' ? 'text-[#666666]' : 'text-[#999999]'}`} />
              Security
            </button>
            <button 
              onClick={() => setActiveTab('devices')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-[14px] font-medium transition-colors ${activeTab === 'devices' ? 'bg-[#FAFAFA] border border-[#E5E5E5] text-black' : 'hover:bg-[#FAFAFA] text-[#666666]'}`}
            >
              <Smartphone className={`w-4 h-4 ${activeTab === 'devices' ? 'text-[#666666]' : 'text-[#999999]'}`} />
              Devices
            </button>
            <button 
              onClick={() => setActiveTab('language')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-[14px] font-medium transition-colors ${activeTab === 'language' ? 'bg-[#FAFAFA] border border-[#E5E5E5] text-black' : 'hover:bg-[#FAFAFA] text-[#666666]'}`}
            >
              <Globe className={`w-4 h-4 ${activeTab === 'language' ? 'text-[#666666]' : 'text-[#999999]'}`} />
              Language & Region
            </button>
          </div>

          {/* Settings Content */}
          <div className="md:col-span-2 space-y-6">
            {activeTab === 'profile' && (
              <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#E5E5E5]">
                  <h2 className="text-[16px] font-semibold text-black mb-1">Profile Information</h2>
                  <p className="text-[13px] text-[#666666]">Update your personal details.</p>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-[13px] font-medium text-black mb-2">Full Name</label>
                    <input 
                      type="text"
                      value={settings?.profile?.name || ''}
                      onChange={(e) => setSettings({ ...settings, profile: { ...settings.profile, name: e.target.value } })}
                      className="block w-full px-3 py-2 border border-[#E5E5E5] rounded-lg leading-5 bg-white text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[14px] transition-colors shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-black mb-2">Email Address</label>
                    <input 
                      type="email"
                      value={settings?.profile?.email || ''}
                      onChange={(e) => setSettings({ ...settings, profile: { ...settings.profile, email: e.target.value } })}
                      className="block w-full px-3 py-2 border border-[#E5E5E5] rounded-lg leading-5 bg-white text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[14px] transition-colors shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-black mb-2">Phone Number</label>
                    <input 
                      type="tel"
                      value={settings?.profile?.phone || ''}
                      onChange={(e) => setSettings({ ...settings, profile: { ...settings.profile, phone: e.target.value } })}
                      className="block w-full px-3 py-2 border border-[#E5E5E5] rounded-lg leading-5 bg-white text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[14px] transition-colors shadow-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#E5E5E5]">
                  <h2 className="text-[16px] font-semibold text-black mb-1">Data Privacy & Consent</h2>
                  <p className="text-[13px] text-[#666666]">Manage your data usage preferences and AI features consent (GDPR Compliant).</p>
                </div>
                <div className="divide-y divide-[#E5E5E5]">
                  <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                    <div>
                      <h3 className="text-[14px] font-medium text-black mb-1">Data Usage Consent</h3>
                      <p className="text-[13px] text-[#666666]">Allow us to process your data to provide core application features.</p>
                    </div>
                    <button 
                      onClick={() => setSettings({ ...settings, privacy: { ...settings.privacy, dataUsageConsent: !settings?.privacy?.dataUsageConsent } })}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.privacy?.dataUsageConsent ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.privacy?.dataUsageConsent ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                  <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                    <div>
                      <h3 className="text-[14px] font-medium text-black mb-1">AI Features Consent</h3>
                      <p className="text-[13px] text-[#666666]">Allow AI to analyze your documents and events for smart categorization.</p>
                    </div>
                    <button 
                      onClick={() => setSettings({ ...settings, privacy: { ...settings.privacy, aiFeaturesConsent: !settings?.privacy?.aiFeaturesConsent } })}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.privacy?.aiFeaturesConsent ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.privacy?.aiFeaturesConsent ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                  <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                    <div>
                      <h3 className="text-[14px] font-medium text-black mb-1">Third-Party Sharing</h3>
                      <p className="text-[13px] text-[#666666]">Allow sharing anonymized data with trusted third-party partners.</p>
                    </div>
                    <button 
                      onClick={() => setSettings({ ...settings, privacy: { ...settings.privacy, thirdPartySharing: !settings?.privacy?.thirdPartySharing } })}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.privacy?.thirdPartySharing ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.privacy?.thirdPartySharing ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <>
                <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-[#E5E5E5]">
                    <h2 className="text-[16px] font-semibold text-black mb-1">Notification Preferences</h2>
                    <p className="text-[13px] text-[#666666]">Choose how you want to be notified about updates.</p>
                  </div>
                  <div className="divide-y divide-[#E5E5E5]">
                    <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                      <div>
                        <h3 className="text-[14px] font-medium text-black mb-1">Email Notifications</h3>
                        <p className="text-[13px] text-[#666666]">Receive daily summaries and important alerts via email.</p>
                      </div>
                      <button 
                        onClick={() => toggleSetting('emailNotifications')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.emailNotifications ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.emailNotifications ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>
                    <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                      <div>
                        <h3 className="text-[14px] font-medium text-black mb-1">Push Notifications</h3>
                        <p className="text-[13px] text-[#666666]">Get instant alerts on your mobile device.</p>
                      </div>
                      <button 
                        onClick={() => toggleSetting('pushNotifications')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.pushNotifications ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.pushNotifications ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>
                    <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                      <div>
                        <h3 className="text-[14px] font-medium text-black mb-1">Weekly Digest</h3>
                        <p className="text-[13px] text-[#666666]">A summary of the past week's activities and upcoming events.</p>
                      </div>
                      <button 
                        onClick={() => toggleSetting('weeklyDigest')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.weeklyDigest ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.weeklyDigest ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-[#E5E5E5]">
                    <h2 className="text-[16px] font-semibold text-black mb-1">AI Processing</h2>
                    <p className="text-[13px] text-[#666666]">Manage how AI interacts with your data.</p>
                  </div>
                  <div className="divide-y divide-[#E5E5E5]">
                    <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                      <div>
                        <h3 className="text-[14px] font-medium text-black mb-1">Auto-Categorization</h3>
                        <p className="text-[13px] text-[#666666]">Automatically assign categories to scanned documents.</p>
                      </div>
                      <button 
                        onClick={() => toggleSetting('autoCategorize')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.autoCategorize ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.autoCategorize ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'security' && (
              <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#E5E5E5]">
                  <h2 className="text-[16px] font-semibold text-black mb-1">Security Settings</h2>
                  <p className="text-[13px] text-[#666666]">Keep your account and family data secure.</p>
                </div>
                <div className="divide-y divide-[#E5E5E5]">
                  <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                    <div>
                      <h3 className="text-[14px] font-medium text-black mb-1">Two-Factor Authentication</h3>
                      <p className="text-[13px] text-[#666666]">Add an extra layer of security to your account.</p>
                    </div>
                    <button 
                      onClick={() => toggleSetting('twoFactor')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.twoFactor ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.twoFactor ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                  <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                    <div>
                      <h3 className="text-[14px] font-medium text-black mb-1">Biometric Login</h3>
                      <p className="text-[13px] text-[#666666]">Use Face ID or Touch ID to log in on supported devices.</p>
                    </div>
                    <button 
                      onClick={() => toggleSetting('biometricLogin')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${settings?.biometricLogin ? 'bg-black' : 'bg-[#CCCCCC]'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings?.biometricLogin ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                  <div className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                    <div>
                      <h3 className="text-[14px] font-medium text-black mb-1">Change Password</h3>
                      <p className="text-[13px] text-[#666666]">Update your password regularly to keep your account secure.</p>
                    </div>
                    <button 
                      onClick={() => setShowPasswordModal(true)}
                      className="px-4 py-2 bg-white border border-[#E5E5E5] text-black text-[13px] font-medium rounded-lg hover:bg-[#FAFAFA] transition-colors shadow-sm"
                    >
                      Update
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showPasswordModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl"
                >
                  <h2 className="text-xl font-semibold mb-4">Change Password</h2>
                  <form onSubmit={handlePasswordChange} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                      <input 
                        type="password" 
                        value={passwordForm.current}
                        onChange={e => setPasswordForm({...passwordForm, current: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                      <input 
                        type="password" 
                        value={passwordForm.new}
                        onChange={e => setPasswordForm({...passwordForm, new: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                      <input 
                        type="password" 
                        value={passwordForm.confirm}
                        onChange={e => setPasswordForm({...passwordForm, confirm: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                        required
                      />
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                      <button 
                        type="button"
                        onClick={() => setShowPasswordModal(false)}
                        className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="px-4 py-2 text-sm font-medium text-white bg-black hover:bg-gray-800 rounded-lg transition-colors"
                      >
                        Update Password
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            )}

            {activeTab === 'devices' && (
              <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#E5E5E5] flex justify-between items-center">
                  <div>
                    <h2 className="text-[16px] font-semibold text-black mb-1">Logged In Devices</h2>
                    <p className="text-[13px] text-[#666666]">Manage devices that have access to your account.</p>
                  </div>
                  {devices.length > 1 && (
                    <button 
                      onClick={handleLogoutAll}
                      className="text-[13px] font-medium text-red-600 hover:text-red-700 transition-colors"
                    >
                      Log out all
                    </button>
                  )}
                </div>
                <div className="divide-y divide-[#E5E5E5]">
                  {devices.map(device => (
                    <div key={device.id} className="p-6 flex items-center justify-between hover:bg-[#FAFAFA] transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center">
                          {device.type === 'mobile' ? (
                            <Smartphone className="w-5 h-5 text-[#666666]" />
                          ) : (
                            <Globe className="w-5 h-5 text-[#666666]" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-[14px] font-medium text-black mb-1">
                            {device.name}
                            {device.current && (
                              <span className="text-[11px] font-mono uppercase tracking-widest text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-100 ml-2">Current</span>
                            )}
                          </h3>
                          <p className="text-[13px] text-[#666666]">{device.location} • {device.status}</p>
                        </div>
                      </div>
                      {!device.current && (
                        <button 
                          onClick={() => handleLogoutDevice(device.id)}
                          className="text-[13px] font-medium text-[#666666] hover:text-black transition-colors"
                        >
                          Log out
                        </button>
                      )}
                    </div>
                  ))}
                  {devices.length === 0 && (
                    <div className="p-6 text-center text-[#666666] text-[13px]">
                      No devices found.
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'language' && (
              <div className="bg-white rounded-xl border border-[#E5E5E5] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#E5E5E5]">
                  <h2 className="text-[16px] font-semibold text-black mb-1">Language & Region</h2>
                  <p className="text-[13px] text-[#666666]">Customize your language and regional formatting.</p>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-[13px] font-medium text-black mb-2">Language</label>
                    <select 
                      value={settings?.language || 'en'}
                      onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                      className="block w-full px-3 py-2 border border-[#E5E5E5] rounded-lg leading-5 bg-white text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[14px] transition-colors shadow-sm"
                    >
                      <option value="en">English (US)</option>
                      <option value="en-gb">English (UK)</option>
                      <option value="es">Español</option>
                      <option value="fr">Français</option>
                      <option value="de">Deutsch</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-black mb-2">Timezone</label>
                    <select 
                      value={settings?.timezone || 'Europe/Dublin'}
                      onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                      className="block w-full px-3 py-2 border border-[#E5E5E5] rounded-lg leading-5 bg-white text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[14px] transition-colors shadow-sm"
                    >
                      <option value="Europe/Dublin">Europe/Dublin (GMT+0)</option>
                      <option value="Europe/London">Europe/London (GMT+0)</option>
                      <option value="America/New_York">America/New_York (GMT-5)</option>
                      <option value="America/Los_Angeles">America/Los_Angeles (GMT-8)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-black mb-2">Date Format</label>
                    <select 
                      value={settings?.dateFormat || 'MM/DD/YYYY'}
                      onChange={(e) => setSettings({ ...settings, dateFormat: e.target.value })}
                      className="block w-full px-3 py-2 border border-[#E5E5E5] rounded-lg leading-5 bg-white text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black sm:text-[14px] transition-colors shadow-sm"
                    >
                      <option value="MM/DD/YYYY">MM/DD/YYYY (e.g., 12/31/2026)</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY (e.g., 31/12/2026)</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD (e.g., 2026-12-31)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
