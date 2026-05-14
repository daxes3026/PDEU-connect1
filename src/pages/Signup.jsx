import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, UserPlus } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { isPDEUEmail } from '../lib/utils'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const { signUp } = useAuth()
  const navigate = useNavigate()

  function validate() {
    const e = {}
    if (!email) e.email = 'Email is required'
    else if (!isPDEUEmail(email)) e.email = 'Only @pdeu.ac.in emails are allowed'
    if (!password) e.password = 'Password is required'
    else if (password.length < 6) e.password = 'Min 6 characters'
    if (password !== confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    const { error } = await signUp(email, password)
    setLoading(false)
    if (error) { toast.error(error.message) }
    else { toast.success('Account created! Check your email to verify.'); navigate('/login') }
  }

  return (
    <div className="min-h-screen flex bg-surface-50 dark:bg-surface-950">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0891b2, #6366f1, #7c3aed)' }}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl animate-float" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        </div>
        <div className="relative z-10 text-center text-white">
          <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
            <UserPlus className="h-10 w-10" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Join the Community</h2>
          <p className="text-white/80 text-lg max-w-md">Create your account and become part of PDEU Connect.</p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2.5 mb-10">
            <div className="h-10 w-10 rounded-xl gradient-bg flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-xl font-bold text-surface-900 dark:text-white">PDEU <span className="gradient-text">Connect</span></span>
          </Link>

          <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-2">Create Account</h1>
          <p className="text-surface-500 dark:text-surface-400 mb-8">Use your PDEU email to get started</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="PDEU Email" type="email" icon={Mail} placeholder="yourname@pdeu.ac.in"
              value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} id="signup-email" />
            <Input label="Password" type="password" icon={Lock} placeholder="Min. 6 characters"
              value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} id="signup-password" />
            <Input label="Confirm Password" type="password" icon={Lock} placeholder="Re-enter password"
              value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} error={errors.confirmPassword} id="signup-confirm" />

            {password && (
              <div className="flex gap-1">
                {[1,2,3,4].map((l) => (
                  <div key={l} className={`h-1.5 flex-1 rounded-full transition-colors ${
                    password.length >= l * 3 ? (l <= 2 ? 'bg-red-400' : l === 3 ? 'bg-yellow-400' : 'bg-green-400') : 'bg-surface-200 dark:bg-surface-700'
                  }`} />
                ))}
              </div>
            )}

            <Button type="submit" loading={loading} className="w-full" size="lg" id="signup-submit">Create Account</Button>
          </form>

          <p className="text-center text-sm text-surface-500 dark:text-surface-400 mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 dark:text-primary-400 font-semibold">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
