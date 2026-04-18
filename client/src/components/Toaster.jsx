// ToasterComponent.jsx - DevPulse Redesigned
import { Toaster } from "react-hot-toast";

const ToasterComponent = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={12}
      toastOptions={{
        duration: 4000,
        style: {
          background: '#ffffff',
          color: 'var(--color-text-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 10px 15px -3px rgba(46, 204, 113, 0.1), 0 4px 6px -2px rgba(46, 204, 113, 0.05)',
          fontSize: '14px',
          fontWeight: '500',
          maxWidth: '420px',
        },
        
        // Success Toast
        success: {
          duration: 3000,
          style: {
            background: 'linear-gradient(to right, #ffffff, #f0fdf4)',
            border: '1px solid var(--color-primary)',
            borderLeft: '4px solid var(--color-primary)',
          },
          iconTheme: {
            primary: 'var(--color-primary)',
            secondary: 'white',
          },
        },
        
        // Error Toast
        error: {
          duration: 4000,
          style: {
            background: 'linear-gradient(to right, #ffffff, #fef2f2)',
            border: '1px solid var(--color-critical)',
            borderLeft: '4px solid var(--color-critical)',
          },
          iconTheme: {
            primary: 'var(--color-critical)',
            secondary: 'white',
          },
        },
        
        // Loading Toast
        loading: {
          duration: Infinity,
          style: {
            background: 'linear-gradient(to right, #ffffff, #f0f9ff)',
            border: '1px solid var(--color-primary)',
            borderLeft: '4px solid var(--color-primary)',
          },
          iconTheme: {
            primary: 'var(--color-primary)',
            secondary: 'white',
          },
        },
        
        // Custom/Info Toast (Default)
        blank: {
          duration: 4000,
          style: {
            background: 'linear-gradient(to right, #ffffff, #f8f9fa)',
            border: '1px solid var(--color-border)',
            borderLeft: '4px solid var(--color-primary)',
          },
        },
      }}
    />
  );
};

export default ToasterComponent;