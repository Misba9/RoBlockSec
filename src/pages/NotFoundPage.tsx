import React from 'react';
import { Helmet } from 'react-helmet-async';
import Button from '../components/ui/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 text-center">
      <Helmet>
        <title>404 - Page Not Found | Roblocksec</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-lg">
        <p className="text-sm font-mono uppercase tracking-widest text-brand-cyan mb-3">Error 404</p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-400 text-sm sm:text-base mb-8">
          The page you requested does not exist or may have been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">
            Back to Home
          </Button>
          <Button href="/services" variant="outline">
            Explore Services
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
