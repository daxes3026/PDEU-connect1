import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const { resetPassword } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email) { toast.error('Please enter your email'); return }
    setLoading(true)
    const { error } = await resetPassword(email)
    setLoading(false)
    if (error) toast.error(error.message)
    else setSent(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-50 dark:bg-surface-950 p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2.5 mb-10">
          <div className="h-10 w-10 rounded-xl gradient-bg flex items-center justify-center">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <span className="text-xl font-bold text-surface-900 dark:text-white">PDEU <span className="gradient-text">Connect</span></span>
        </Link>

        {sent ? (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">Check Your Email</h1>
            <p className="text-surface-500 dark:text-surface-400 mb-8">
              We&apos;ve sent a password reset link to <strong>{email}</strong>
            </p>
            <Link to="/login">
              <Button variant="outline" icon={ArrowLeft}>Back to Sign In</Button>
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-2">Reset Password</h1>
            <p className="text-surface-500 dark:text-surface-400 mb-8">Enter your email and we&apos;ll send you a reset link</p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input label="Email" type="email" icon={Mail} placeholder="yourname@pdeu.ac.in"
                value={email} onChange={(e) => setEmail(e.target.value)} id="forgot-email" />
              <Button type="submit" loading={loading} className="w-full" size="lg">Send Reset Link</Button>
            </form>
            <p className="text-center text-sm text-surface-500 mt-6">
              <Link to="/login" className="text-primary-600 dark:text-primary-400 font-semibold inline-flex items-center gap-1">
                <ArrowLeft className="h-4 w-4" /> Back to Sign In
              </Link>
            </p>
          </>
        )}
      </motion.div>
    </div>
  )
}
