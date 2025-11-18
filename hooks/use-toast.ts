import toast from 'react-hot-toast';

interface ToastOptions {
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

export function useToast() {
  const showToast = ({ title, description, variant = 'default' }: ToastOptions) => {
    const message = description ? `${title}\n${description}` : title;

    if (variant === 'destructive') {
      toast.error(message, {
        duration: 4000,
        style: {
          background: '#ef4444',
          color: '#fff',
        },
      });
    } else {
      toast.success(message, {
        duration: 3000,
        style: {
          background: '#10b981',
          color: '#fff',
        },
      });
    }
  };

  return {
    toast: showToast,
  };
}
