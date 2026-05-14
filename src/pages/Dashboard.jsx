import { motion } from 'framer-motion'
import { Calendar, Users, Sparkles, ArrowRight, TrendingUp, Clock } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/ui/Card'
import { Link } from 'react-router-dom'

const quickActions = [
  { icon: Users, label: 'Browse Clubs', to: '/clubs', color: 'from-blue-500 to-indigo-600' },
  { icon: Calendar, label: 'Upcoming Events', to: '/events', color: 'from-purple-500 to-pink-600' },
  { icon: Sparkles, label: 'Social Connect', to: '#', color: 'from-amber-500 to-orange-600', soon: true },
]

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function Dashboard() {
  const { profile, user } = useAuth()
  const displayName = profile?.name?.split(' ')[0] || 'Student'
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening'

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Welcome Header */}
      <motion.div variants={item}>
        <div className="relative rounded-2xl overflow-hidden gradient-bg p-8 sm:p-10">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <p className="text-primary-100 text-sm font-medium mb-1">{greeting} 👋</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{displayName}</h1>
            <p className="text-primary-100 max-w-lg">Welcome to PDEU Connect. Explore clubs, discover events, and connect with your campus community.</p>
          </div>
        </div>
      </motion.div>

      {/* Profile completion prompt */}
      {(!profile?.name || !profile?.branch) && (
        <motion.div variants={item}>
          <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-surface-900 dark:text-white">Complete your profile</p>
                  <p className="text-sm text-surface-500">Add your details to get the most out of PDEU Connect</p>
                </div>
              </div>
              <Link to="/profile-setup">
                <button className="text-sm font-semibold text-amber-700 dark:text-amber-400 hover:underline inline-flex items-center gap-1">
                  Set up now <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div variants={item}>
        <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link key={action.label} to={action.to} className={action.soon ? 'pointer-events-none' : ''}>
              <Card className="group cursor-pointer relative overflow-hidden">
                {action.soon && (
                  <span className="absolute top-3 right-3 text-xs font-medium px-2 py-0.5 rounded-full bg-surface-100 text-surface-500 dark:bg-surface-700 dark:text-surface-400">
                    Coming Soon
                  </span>
                )}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-surface-900 dark:text-white">{action.label}</h3>
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Stats placeholder */}
      <motion.div variants={item}>
        <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-4">Your Activity</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: Users, label: 'Clubs Joined', value: '0', color: 'text-blue-600 dark:text-blue-400' },
            { icon: Calendar, label: 'Events Registered', value: '0', color: 'text-purple-600 dark:text-purple-400' },
            { icon: TrendingUp, label: 'Connections', value: '0', color: 'text-green-600 dark:text-green-400' },
            { icon: Clock, label: 'Days Active', value: '1', color: 'text-amber-600 dark:text-amber-400' },
          ].map((stat) => (
            <Card key={stat.label} hover={false}>
              <stat.icon className={`h-5 w-5 ${stat.color} mb-2`} />
              <p className="text-2xl font-bold text-surface-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-surface-500">{stat.label}</p>
            </Card>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
