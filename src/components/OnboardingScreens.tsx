import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  CheckCircle2, Bell, BarChart3, Users, 
  Kanban, Calendar, Zap, Sparkles,
  ArrowRight, ArrowLeft, Target, Award,
  TrendingUp, Shield, Globe, Rocket
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlanovaLogo } from './PlanovaLogo';

interface OnboardingScreensProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: <Rocket className="w-24 h-24" />,
    iconColor: 'from-[#0A2463] to-[#3B82F6]',
    title: 'Welcome to PLANOVA',
    subtitle: 'Your journey to better productivity starts here',
    description: 'Discover how PLANOVA helps you organize tasks, collaborate with teams, and achieve your goals faster than ever before.',
    features: [
      'Unlimited tasks and projects',
      'Beautiful, intuitive interface',
      'Works on all your devices'
    ],
    illustration: (
      <div className="relative w-full h-64">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        >
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#0A2463] opacity-20 blur-3xl" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-2xl bg-gradient-to-br from-[#0A2463] to-[#3B82F6] flex items-center justify-center shadow-2xl"
        >
          <Sparkles className="w-16 h-16 text-white" />
        </motion.div>
      </div>
    )
  },
  {
    icon: <CheckCircle2 className="w-24 h-24" />,
    iconColor: 'from-[#22C55E] to-[#1E3A8A]',
    title: 'Create & Organize Tasks',
    subtitle: 'Capture everything that matters',
    description: 'Add tasks in seconds with priorities, due dates, categories, and tags. Break down complex projects with subtasks and track every detail.',
    features: [
      'Quick task creation',
      'Priority levels & due dates',
      'Categories and tags',
      'Subtask management'
    ],
    illustration: (
      <div className="relative w-full h-64 flex items-center justify-center">
        {[
          { width: '80%', color: 'from-[#22C55E] to-[#0A2463]', delay: 0 },
          { width: '65%', color: 'from-[#3B82F6] to-[#1E3A8A]', delay: 0.1 },
          { width: '90%', color: 'from-[#0A2463] to-[#3B82F6]', delay: 0.2 }
        ].map((task, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: task.delay + 0.5, duration: 0.5 }}
            className="absolute"
            style={{ top: `${20 + i * 28}%` }}
          >
            <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg" style={{ width: '280px' }}>
              <div className="w-5 h-5 border-2 border-gray-300 rounded" />
              <div className={`h-3 bg-gradient-to-r ${task.color} rounded-full`} style={{ width: task.width }} />
            </div>
          </motion.div>
        ))}
      </div>
    )
  },
  {
    icon: <Kanban className="w-24 h-24" />,
    iconColor: 'from-[#1E3A8A] to-[#3B82F6]',
    title: 'Visualize Your Work',
    subtitle: 'See the big picture',
    description: 'Choose between Kanban boards, calendar view, or list view. Drag and drop tasks, organize by status, and track progress visually.',
    features: [
      'Drag-and-drop Kanban boards',
      'Calendar timeline view',
      'Flexible list views',
      'Custom workflows'
    ],
    illustration: (
      <div className="relative w-full h-64 flex gap-4 items-center justify-center px-8">
        {['To Do', 'In Progress', 'Done'].map((status, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.2 }}
            className="flex-1"
          >
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 mb-2">
              <div className="text-xs font-semibold text-gray-600 dark:text-gray-400">{status}</div>
            </div>
            <div className="space-y-2">
              {i === 0 && (
                <>
                  <div className="bg-blue-100 dark:bg-blue-900 rounded p-2 text-xs">Task 1</div>
                  <div className="bg-blue-100 dark:bg-blue-900 rounded p-2 text-xs">Task 2</div>
                </>
              )}
              {i === 1 && (
                <div className="bg-purple-100 dark:bg-purple-900 rounded p-2 text-xs">Task 3</div>
              )}
              {i === 2 && (
                <div className="bg-green-100 dark:bg-green-900 rounded p-2 text-xs">Task 4</div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    )
  },
  {
    icon: <Users className="w-24 h-24" />,
    iconColor: 'from-[#3B82F6] to-[#60A5FA]',
    title: 'Collaborate Seamlessly',
    subtitle: 'Work better together',
    description: 'Create teams, assign tasks, share boards, and track activity. Role-based permissions ensure everyone has the right access.',
    features: [
      'Team boards & workspaces',
      'Task assignments',
      'Role-based permissions',
      'Real-time activity feed'
    ],
    illustration: (
      <div className="relative w-full h-64 flex items-center justify-center">
        <div className="relative">
          {[
            { initials: 'ST', color: 'from-[#0A2463] to-[#1E3A8A]', position: 'top-0 left-0' },
            { initials: 'MR', color: 'from-[#1E3A8A] to-[#3B82F6]', position: 'top-0 right-0' },
            { initials: 'EC', color: 'from-[#3B82F6] to-[#60A5FA]', position: 'bottom-0 left-0' },
            { initials: 'DP', color: 'from-[#60A5FA] to-[#0A2463]', position: 'bottom-0 right-0' }
          ].map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
              className={`absolute ${member.position} w-16 h-16 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-white shadow-lg border-4 border-white dark:border-gray-900`}
            >
              <span className="text-sm">{member.initials}</span>
            </motion.div>
          ))}
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
            <Users className="w-12 h-12 text-gray-600 dark:text-gray-400" />
          </div>
        </div>
      </div>
    )
  },
  {
    icon: <BarChart3 className="w-24 h-24" />,
    iconColor: 'from-[#0A2463] to-[#60A5FA]',
    title: 'Track Your Progress',
    subtitle: 'Measure what matters',
    description: 'Get insights into your productivity with beautiful analytics. See completion rates, time tracking, and identify patterns to work smarter.',
    features: [
      'Productivity analytics',
      'Completion tracking',
      'Performance insights',
      'Custom reports'
    ],
    illustration: (
      <div className="relative w-full h-64 flex items-end justify-center gap-2 px-8 pb-8">
        {[65, 45, 80, 55, 90, 70, 85].map((height, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
            className="flex-1 bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-lg max-w-[40px]"
          />
        ))}
      </div>
    )
  },
  {
    icon: <Target className="w-24 h-24" />,
    iconColor: 'from-green-500 to-blue-500',
    title: 'You\'re All Set!',
    subtitle: 'Ready to achieve more',
    description: 'Everything is ready for you to start organizing your tasks and boosting your productivity. Let\'s make today count!',
    features: [
      '✓ Account created',
      '✓ Profile configured',
      '✓ Ready to start',
      '✓ Support available 24/7'
    ],
    illustration: (
      <div className="relative w-full h-64 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="relative"
        >
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-green-400 to-blue-600 flex items-center justify-center">
            <Award className="w-20 h-20 text-white" />
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-4 border-dashed border-green-300 dark:border-green-700"
          />
        </motion.div>
      </div>
    )
  }
];

export function OnboardingScreens({ onComplete }: OnboardingScreensProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const currentSlideData = slides[currentSlide];
  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-50 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-50 animate-blob animation-delay-2000"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 p-6 flex justify-between items-center">
        <PlanovaLogo size="md" />
        <Badge variant="outline" className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
          <Sparkles className="w-3 h-3 mr-1" />
          Quick Setup
        </Badge>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-200px)] p-4">
        <div className="max-w-5xl w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.4 }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-200 dark:border-gray-700"
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left Side - Content */}
                <div className="space-y-6">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${currentSlideData.iconColor} text-white shadow-lg`}
                  >
                    {currentSlideData.icon}
                  </motion.div>

                  {/* Badge */}
                  <Badge className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border-0">
                    Step {currentSlide + 1} of {slides.length}
                  </Badge>

                  {/* Title & Subtitle */}
                  <div>
                    <h2 className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                      {currentSlideData.subtitle}
                    </h2>
                    <h1 className="text-4xl lg:text-5xl mb-4">
                      {currentSlideData.title}
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                      {currentSlideData.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {currentSlideData.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                      >
                        {feature.startsWith('✓') ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                            <span>{feature.replace('✓ ', '')}</span>
                          </>
                        ) : (
                          <>
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${currentSlideData.iconColor}`} />
                            <span>{feature}</span>
                          </>
                        )}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Right Side - Illustration */}
                <div className="relative">
                  {currentSlideData.illustration}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress & Controls */}
          <div className="mt-8 space-y-6">
            {/* Progress Indicator */}
            <div className="flex items-center justify-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? 'w-12 bg-gradient-to-r from-blue-600 to-purple-600'
                      : index < currentSlide
                      ? 'w-2 bg-green-500'
                      : 'w-2 bg-gray-300 dark:bg-gray-600'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4">
              <Button 
                variant="ghost" 
                onClick={handleSkip}
                className="text-gray-600 dark:text-gray-400"
              >
                {isLastSlide ? 'Skip to Dashboard' : 'Skip Tutorial'}
              </Button>

              <div className="flex gap-3">
                {currentSlide > 0 && (
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    className="gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous
                  </Button>
                )}
                
                <Button 
                  onClick={handleNext}
                  className={`gap-2 ${
                    isLastSlide
                      ? 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                  }`}
                >
                  {isLastSlide ? (
                    <>
                      Start Using PLANOVA
                      <Zap className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Help Text */}
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              {isLastSlide 
                ? 'Click "Start Using PLANOVA" to begin your productivity journey'
                : `${slides.length - currentSlide - 1} more step${slides.length - currentSlide - 1 === 1 ? '' : 's'} to complete setup`
              }
            </p>
          </div>
        </div>
      </div>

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
      `}</style>
    </div>
  );
}
