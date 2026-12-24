import React from 'react';
import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  icon: Icon,
  fullWidth = false,
  type = 'button',
  disabled = false,
}) {
  if (variant === 'link') {
    const linkClass = `group inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#C5F443] hover:text-[#F5F5F2] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443] ${className}`;
    const inner = (
      <>
        <span className="border-b border-transparent group-hover:border-[#C5F443] pb-0.5 transition-colors">
          {children}
        </span>
        {Icon && (
          <Icon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </>
    );

    if (href) {
      return (
        <a href={href} onClick={onClick} className={linkClass}>
          {inner}
        </a>
      );
    }

    return (
      <button type={type} disabled={disabled} onClick={onClick} className={linkClass}>
        {inner}
      </button>
    );
  }

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-3 min-h-[48px] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.15em] transition-colors duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-[#C5F443] text-[#101010] hover:bg-[#d4ff58] border border-[#C5F443]',
    secondary:
      'bg-[#101010]/55 text-[#F5F5F2] border border-[#303030] hover:border-[#C5F443] hover:text-[#C5F443] backdrop-blur-sm',
    nav:
      'bg-[#C5F443] text-[#101010] hover:bg-[#d4ff58] min-h-[40px] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] border border-[#C5F443]',
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const combinedClass = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {Icon && (
        <Icon className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={combinedClass}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className={combinedClass}
    >
      {content}
    </motion.button>
  );
}
