import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

const buttonVariants = cva('admin-btn', {
  variants: {
    variant: {
      default: 'admin-btn--primary',
      primary: 'admin-btn--primary',
      destructive: 'admin-btn--destructive',
      outline: 'admin-btn--outline',
      secondary: 'admin-btn--secondary',
      ghost: 'admin-btn--ghost',
      link: 'admin-btn--link',
    },
    size: {
      default: 'admin-btn--md',
      sm: 'admin-btn--sm',
      lg: 'admin-btn--lg',
      icon: 'admin-btn--icon',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

const Button = React.forwardRef(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      isLoading = false,
      children,
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const classes = cn(buttonVariants({ variant, size }), className);

    if (asChild) {
      return (
        <Slot className={classes} ref={ref} {...props}>
          {children}
        </Slot>
      );
    }

    return (
      <button
        type={type}
        className={classes}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="admin-btn__spinner" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
