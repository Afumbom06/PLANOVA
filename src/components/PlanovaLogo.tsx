interface PlanovaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon';
  showText?: boolean;
}

export function PlanovaLogo({ 
  className = '', 
  size = 'md',
  variant = 'full',
  showText = true 
}: PlanovaLogoProps) {
  const sizes = {
    sm: { icon: 24, text: 'text-lg' },
    md: { icon: 32, text: 'text-2xl' },
    lg: { icon: 40, text: 'text-3xl' },
    xl: { icon: 48, text: 'text-4xl' }
  };

  const iconSize = sizes[size].icon;
  const textSize = sizes[size].text;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Logo Icon */}
      <div 
        className="relative flex items-center justify-center rounded-lg bg-gradient-to-br from-[#0A2463] to-[#1E3A8A] p-1.5 shadow-lg"
        style={{ width: iconSize, height: iconSize }}
      >
        {/* Checkmark/Plan symbol */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Document/Plan outline */}
          <path
            d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 2V8H20"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Checkmark */}
          <path
            d="M8 13L10.5 15.5L16 10"
            stroke="#60A5FA"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* App Name */}
      {showText && variant === 'full' && (
        <span className={`${textSize} font-bold bg-gradient-to-r from-[#0A2463] to-[#1E3A8A] bg-clip-text text-transparent`}>
          PLANOVA
        </span>
      )}
    </div>
  );
}
