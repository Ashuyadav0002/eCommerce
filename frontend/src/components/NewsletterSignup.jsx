import React from "react";

const NewsletterSignup = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-12 border-t">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight">
          Join Our Newsletter
        </h2>

        <p className="text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto">
          Stay informed with the latest updates, exclusive deals, and product
          launches. No spam — just great content!
        </p>

        <form className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full sm:w-96 px-5 py-3 rounded-lg border border-gray-300 focus:ring-4 focus:ring-indigo-100 focus:outline-none text-gray-800 placeholder-gray-500 transition-all"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-neutral-900 text-white font-medium rounded-lg hover:bg-neutral-800 transition-all"
          >
            Subscribe
          </button>
        </form>

        <p className="text-sm text-neutral-400">
          You can unsubscribe at any time. We respect your inbox.
        </p>
      </div>
    </section>
  );
};

export default NewsletterSignup;
