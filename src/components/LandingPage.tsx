import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { 
  CheckCircle2, ArrowRight, Zap, Shield, Globe, 
  BarChart3, Users, Calendar, Kanban, Bell, 
  Sparkles, Star, TrendingUp, Clock, Target,
  Layers, GitBranch, Award, ChevronRight, Play
} from 'lucide-react';
import { PlanovaLogo } from './PlanovaLogo';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigateToAuth: () => void;
}

export function LandingPage({ onGetStarted, onNavigateToAuth }: LandingPageProps) {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <Kanban className="w-6 h-6" />,
      title: 'Kanban Boards',
      description: 'Visualize your workflow with drag-and-drop Kanban boards',
      color: 'from-[#0A2463] to-[#1E3A8A]'
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Calendar View',
      description: 'See all your tasks in a beautiful calendar interface',
      color: 'from-[#1E3A8A] to-[#3B82F6]'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Analytics Dashboard',
      description: 'Track productivity with insightful charts and metrics',
      color: 'from-[#3B82F6] to-[#60A5FA]'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Team Collaboration',
      description: 'Work together with role-based access control',
      color: 'from-[#0A2463] to-[#3B82F6]'
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: 'Smart Notifications',
      description: 'Stay updated with real-time activity tracking',
      color: 'from-[#1E3A8A] to-[#60A5FA]'
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Subtasks & Tags',
      description: 'Break down complex tasks and organize with tags',
      color: 'from-[#3B82F6] to-[#0A2463]'
    }
  ];

  const stats = [
    { value: '10K+', label: 'Active Users' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '50M+', label: 'Tasks Completed' },
    { value: '150+', label: 'Countries' }
  ];

  const benefits = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: '3x More Productive',
      description: 'Users report 3x increase in task completion rates',
      color: 'from-[#0A2463] to-[#1E3A8A]'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Save 10 Hours/Week',
      description: 'Streamline your workflow and reclaim your time',
      color: 'from-[#1E3A8A] to-[#3B82F6]'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Hit Your Goals',
      description: 'Achieve 95% of your planned objectives consistently',
      color: 'from-[#3B82F6] to-[#60A5FA]'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Thompson',
      role: 'Product Manager at TechCorp',
      avatar: 'ST',
      text: 'PLANOVA completely transformed how our team manages projects. The Kanban boards and analytics are game-changers. We\'ve reduced our project completion time by 40%!',
      rating: 5
    },
    {
      name: 'Michael Rodriguez',
      role: 'Freelance Designer',
      avatar: 'MR',
      text: 'As a freelancer juggling multiple clients, PLANOVA keeps me organized and on track. The calendar view and priority system ensure I never miss a deadline.',
      rating: 5
    },
    {
      name: 'Emily Chen',
      role: 'Startup Founder',
      avatar: 'EC',
      text: 'We tried every task management tool out there. PLANOVA is the only one that our entire team actually uses every day. The role-based access is perfect for our growing company.',
      rating: 5
    },
    {
      name: 'David Park',
      role: 'Software Engineer',
      avatar: 'DP',
      text: 'The analytics dashboard gives me incredible insights into my productivity patterns. I can see exactly where my time goes and optimize my workflow. Absolutely love it!',
      rating: 5
    },
    {
      name: 'Lisa Anderson',
      role: 'Marketing Director',
      avatar: 'LA',
      text: 'PLANOVA\'s team collaboration features are unmatched. We manage campaigns with dozens of tasks seamlessly. The activity tracking keeps everyone accountable.',
      rating: 5
    },
    {
      name: 'James Wilson',
      role: 'Entrepreneur',
      avatar: 'JW',
      text: 'I\'ve been using PLANOVA for 2 years now. It\'s been instrumental in growing my business from a solo operation to a team of 15. Can\'t imagine working without it!',
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: 'Personal',
      price: 'Free',
      description: 'Perfect for individuals',
      features: [
        'Unlimited personal tasks',
        'Kanban boards',
        'Calendar view',
        'Basic analytics',
        'Mobile app access'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Team',
      price: '$12',
      period: '/user/month',
      description: 'For growing teams',
      features: [
        'Everything in Personal',
        'Team collaboration',
        'Role-based access',
        'Advanced analytics',
        'Priority support',
        'Custom workflows'
      ],
      cta: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: [
        'Everything in Team',
        'Unlimited teams',
        'Advanced security',
        'Custom integrations',
        'Dedicated support',
        'SLA guarantee'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  const faqs = [
    {
      question: 'Is PLANOVA really free?',
      answer: 'Yes! Our Personal plan is 100% free forever with no credit card required. You get unlimited tasks, Kanban boards, calendar view, and basic analytics.'
    },
    {
      question: 'Can I use PLANOVA on mobile?',
      answer: 'Absolutely! PLANOVA works perfectly on all devices. We have a responsive web app that works great on phones and tablets, with dedicated mobile apps coming soon.'
    },
    {
      question: 'How secure is my data?',
      answer: 'Security is our top priority. We use industry-standard encryption, secure data centers, and regular backups. Your data is always safe and private.'
    },
    {
      question: 'Can I collaborate with my team?',
      answer: 'Yes! Our Team plan includes full collaboration features with role-based access control, team boards, task assignments, and activity tracking.'
    },
    {
      question: 'Do you offer a free trial?',
      answer: 'All paid plans come with a 14-day free trial. No credit card required. Try all premium features risk-free!'
    },
    {
      question: 'Can I import my existing tasks?',
      answer: 'Yes! We support importing from popular task management tools. Our support team can help you migrate your data seamlessly.'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <header className="border-b bg-white/95 dark:bg-gray-900/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <PlanovaLogo size="md" />
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center gap-6 mr-4">
                <a href="#features" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">Features</a>
                <a href="#pricing" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">Pricing</a>
                <a href="#testimonials" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">Testimonials</a>
              </nav>
              <Button variant="ghost" onClick={onNavigateToAuth}>
                Login
              </Button>
              <Button onClick={onGetStarted} className="bg-gradient-to-r from-[#0A2463] to-[#1E3A8A] hover:from-[#1E3A8A] hover:to-[#3B82F6]">
                Get Started Free
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#3B82F6] dark:bg-[#1E3A8A] rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#60A5FA] dark:bg-[#0A2463] rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#1E3A8A] dark:bg-[#3B82F6] rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <Badge className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border-0">
                <Sparkles className="w-3 h-3 mr-1" />
                Trusted by 10,000+ professionals worldwide
              </Badge>

              <h1 className="text-5xl lg:text-7xl leading-tight">
                Organize your life.
                <span className="block bg-gradient-to-r from-[#0A2463] to-[#3B82F6] bg-clip-text text-transparent">
                  Achieve more.
                </span>
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
                The complete task management system that helps individuals and teams stay organized, collaborate seamlessly, and achieve their goals with confidence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-[#0A2463] to-[#1E3A8A] hover:from-[#1E3A8A] hover:to-[#3B82F6] text-lg px-8"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="text-lg px-8 group"
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </Button>
              </div>

              {/* Social Proof */}
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {['ST', 'MR', 'EC', 'DP'].map((initials, i) => (
                    <div 
                      key={i} 
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#0A2463] border-2 border-white dark:border-gray-900 flex items-center justify-center text-white text-sm"
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-semibold">4.9/5</span> from 2,500+ reviews
                  </p>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span>Bank-level security</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Globe className="w-5 h-5 text-blue-600" />
                  <span>Available worldwide</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column - App Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Floating Card 1 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -left-8 z-10"
              >
                <Card className="shadow-xl bg-white dark:bg-gray-800 border-2 border-blue-200 dark:border-blue-900">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#22C55E] to-[#0A2463] flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm">Task Completed!</p>
                      <p className="text-xs text-gray-500">+150 productivity points</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Floating Card 2 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -right-8 z-10"
              >
                <Card className="shadow-xl bg-white dark:bg-gray-800 border-2 border-blue-200 dark:border-blue-900">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
                      <p className="text-sm">Weekly Progress</p>
                    </div>
                    <div className="flex gap-1">
                      {[40, 60, 45, 80, 65, 90, 75].map((height, i) => (
                        <div 
                          key={i}
                          className="w-6 bg-gradient-to-t from-[#3B82F6] to-[#0A2463] rounded-t"
                          style={{ height: `${height}px` }}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Main App Preview */}
              <div className="bg-gradient-to-br from-[#0A2463] to-[#3B82F6] rounded-2xl p-2 shadow-2xl">
                <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden">
                  {/* Window Chrome */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                  </div>
                  
                  {/* App Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#0A2463]" />
                        <div>
                          <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                          <div className="h-2 w-16 bg-gray-100 dark:bg-gray-800 rounded mt-2" />
                        </div>
                      </div>
                      <Button size="sm" className="bg-gradient-to-r from-[#0A2463] to-[#1E3A8A]">
                        <span className="text-xs">+ New Task</span>
                      </Button>
                    </div>

                    {/* Task Cards */}
                    {[
                      { color: 'bg-green-500', width: '75%', checked: true },
                      { color: 'bg-blue-500', width: '60%', checked: false },
                      { color: 'bg-purple-500', width: '85%', checked: false }
                    ].map((task, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className={`w-5 h-5 border-2 ${task.checked ? task.color : 'border-gray-300 dark:border-gray-600'} rounded ${task.checked ? '' : 'bg-transparent'}`}>
                          {task.checked && <CheckCircle2 className="w-4 h-4 text-white" />}
                        </div>
                        <div className="flex-1">
                          <div className={`h-3 ${task.color} rounded`} style={{ width: task.width, opacity: 0.7 }} />
                          <div className="h-2 w-20 bg-gray-200 dark:bg-gray-600 rounded mt-2" style={{ opacity: 0.5 }} />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl lg:text-5xl bg-gradient-to-r from-[#0A2463] to-[#3B82F6] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border-0 mb-4">
              Features
            </Badge>
            <h2 className="text-4xl lg:text-5xl mb-4">
              Everything you need to
              <span className="block bg-gradient-to-r from-[#0A2463] to-[#3B82F6] bg-clip-text text-transparent">
                stay organized
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Powerful features designed to help you manage tasks, collaborate with teams, and boost your productivity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onMouseEnter={() => setActiveFeature(i)}
                className={`group p-6 rounded-xl border-2 transition-all cursor-pointer ${
                  activeFeature === i
                    ? 'border-[#3B82F6] shadow-xl scale-105'
                    : 'border-gray-200 dark:border-gray-700 hover:border-[#60A5FA]'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                <div className="mt-4 flex items-center text-[#3B82F6] dark:text-[#60A5FA] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm">Learn more</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-4">
              Why teams choose PLANOVA
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${benefit.color} text-white mb-6`}>
                  {benefit.icon}
                </div>
                <h3 className="text-2xl mb-3">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-32 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 border-0 mb-4">
              Testimonials
            </Badge>
            <h2 className="text-4xl lg:text-5xl mb-4">
              Loved by thousands
              <span className="block bg-gradient-to-r from-[#0A2463] to-[#3B82F6] bg-clip-text text-transparent">
                worldwide
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex gap-0.5 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      "{testimonial.text}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#0A2463] flex items-center justify-center text-white">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 lg:py-32 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 border-0 mb-4">
              Pricing
            </Badge>
            <h2 className="text-4xl lg:text-5xl mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Choose the plan that's right for you. All plans include a 14-day free trial.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-[#0A2463] to-[#3B82F6] text-white border-0">
                      <Award className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <Card className={`h-full ${plan.popular ? 'border-2 border-[#3B82F6] shadow-2xl scale-105' : ''}`}>
                  <CardContent className="p-8">
                    <h3 className="text-2xl mb-2">{plan.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-5xl">{plan.price}</span>
                      {plan.period && <span className="text-gray-500 dark:text-gray-400">{plan.period}</span>}
                    </div>
                    <Button 
                      className={`w-full mb-6 ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-[#0A2463] to-[#1E3A8A] hover:from-[#1E3A8A] hover:to-[#3B82F6]' 
                          : ''
                      }`}
                      variant={plan.popular ? 'default' : 'outline'}
                      onClick={onGetStarted}
                    >
                      {plan.cta}
                    </Button>
                    <ul className="space-y-3">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-4">
              Frequently asked questions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Everything you need to know about PLANOVA
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-lg mb-2 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 text-sm">
                        ?
                      </div>
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 ml-8">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-[#0A2463] via-[#1E3A8A] to-[#0A2463] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-6xl">
              Ready to transform your productivity?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of professionals who are achieving more with PLANOVA. Start your free trial today—no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="bg-white text-[#0A2463] hover:bg-gray-100 text-lg px-8"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 text-lg px-8"
              >
                Contact Sales
              </Button>
            </div>
            <p className="text-sm opacity-75">
              ✓ Free forever for personal use  ✓ 14-day trial for teams  ✓ No credit card required
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2">
              <PlanovaLogo size="md" className="mb-4" />
              <p className="text-gray-400 mb-6 max-w-sm">
                The complete task management system for individuals and teams who want to achieve more.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                  <GitBranch className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                  <Users className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Roadmap</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press Kit</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4">Resources</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">
                © 2025 PLANOVA. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
