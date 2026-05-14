import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, BookOpen, GraduationCap, Heart, FileText, Save } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'

const branches = [
  'Computer Engineering', 'IT Engineering', 'Mechanical Engineering',
  'Civil Engineering', 'Electrical Engineering', 'Chemical Engineering',
  'Petroleum Engineering', 'ICT', 'Other',
]

const interestOptions = [
  'Coding', 'Music', 'Sports', 'Photography', 'Gaming', 'Entrepreneurship',
  'Design', 'AI/ML', 'Robotics', 'Dance', 'Drama', 'Literature', 'Finance',
  'Fitness', 'Travel', 'Cooking', 'Social Work',
]

export default function ProfileSetup() {
  const { user, updateProfile, profile } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: profile?.name || '',
    branch: profile?.branch || '',
    year: profile?.year || '',
    bio: profile?.bio || '',
    interests: profile?.interests || [],
  })

  function update(field, value) {
    setForm((p) => ({ ...p, [field]: value }))
  }

  function toggleInterest(interest) {
    setForm((p) => ({
      ...p,
      interests: p.interests.includes(interest)
        ? p.interests.filter((i) => i !== interest)
        : [...p.interests, interest],
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim()) { toast.error('Name is required'); return }
    if (!form.branch) { toast.error('Please select your branch'); return }
    if (!form.year) { toast.error('Please select your year'); return }

    setLoading(true)
    const { error } = await updateProfile({
      name: form.name.trim(),
      branch: form.branch,
      year: parseInt(form.year),
      bio: form.bio.trim(),
      interests: form.interests,
    })
    setLoading(false)

    if (error) toast.error(error.message)
    else { toast.success('Profile saved!'); navigate('/dashboard') }
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 py-12 px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-2">Set Up Your Profile</h1>
          <p className="text-surface-500 dark:text-surface-400">Tell us about yourself to personalize your experience</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-8 space-y-6">
          <Input label="Full Name" icon={User} placeholder="Your full name"
            value={form.name} onChange={(e) => update('name', e.target.value)} id="profile-name" />

          {/* Branch */}
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
              <span className="inline-flex items-center gap-1"><BookOpen className="h-4 w-4" /> Branch</span>
            </label>
            <select value={form.branch} onChange={(e) => update('branch', e.target.value)}
              className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 px-4 py-3 text-sm text-surface-900 dark:text-surface-100 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
              id="profile-branch">
              <option value="">Select branch</option>
              {branches.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
              <span className="inline-flex items-center gap-1"><GraduationCap className="h-4 w-4" /> Year</span>
            </label>
            <select value={form.year} onChange={(e) => update('year', e.target.value)}
              className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 px-4 py-3 text-sm text-surface-900 dark:text-surface-100 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
              id="profile-year">
              <option value="">Select year</option>
              {[1,2,3,4].map((y) => <option key={y} value={y}>Year {y}</option>)}
            </select>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
              <span className="inline-flex items-center gap-1"><FileText className="h-4 w-4" /> Bio</span>
            </label>
            <textarea value={form.bio} onChange={(e) => update('bio', e.target.value)}
              placeholder="Tell us about yourself..."
              rows={3}
              className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 px-4 py-3 text-sm text-surface-900 dark:text-surface-100 placeholder:text-surface-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
              id="profile-bio" />
          </div>

          {/* Interests */}
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-3">
              <span className="inline-flex items-center gap-1"><Heart className="h-4 w-4" /> Interests</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((interest) => (
                <button key={interest} type="button" onClick={() => toggleInterest(interest)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    form.interests.includes(interest)
                      ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300 ring-2 ring-primary-500/30'
                      : 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-600'
                  }`}>
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" loading={loading} className="w-full" size="lg" icon={Save} id="profile-save">
            Save Profile
          </Button>
        </form>
      </motion.div>
    </div>
  )
}
