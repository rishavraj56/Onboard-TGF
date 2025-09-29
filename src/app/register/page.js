"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Import useRouter for redirection
import DomainSelector from '@/components/onboarding/DomainSelector';

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    domain: '',
  });
  // New state for API feedback
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter(); // Initialize router

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDomainSelect = (domainName) => {
    setFormData({ ...formData, domain: domainName });
  };

  const nextStep = () => {
    setStep(step + 1);
  };

  // UPDATED handleSubmit function
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.domain) {
      setError('Please select a domain!');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // If response is not OK, throw an error with the message from the API
        throw new Error(data.message || 'Something went wrong');
      }

      // If successful:
      console.log('Success:', data);
      alert('Registration successful! You will now be redirected.');
      router.push('/'); // Redirect to the home page

    } catch (err) {
      // Catch any errors and display them to the user
      setError(err.message);
      console.error('Registration failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-gray-900 rounded-lg shadow-xl p-8">
        <h1 className="text-4xl font-bold text-center mb-2">Join The Forge</h1>
        <p className="text-center text-gray-400 mb-8">
          Step {step} of 2: {step === 1 ? 'Create Your Account' : 'Select Your Domain'}
        </p>

        {/* Display API error message here */}
        {error && (
          <div className="bg-red-500 text-white p-3 rounded-md mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            // ... no changes needed inside the first step's JSX
            <div className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-300">Username</label>
                <input
                  type="text"
                  name="username"
                  id="username"
                  className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300">Password</label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button
                type="button"
                onClick={nextStep}
                className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-500 transition-colors duration-300"
              >
                Next: Choose Domain
              </button>
            </div>
          )}

          {step === 2 && (
            // ... no changes needed inside the second step's JSX
             <div>
              <DomainSelector selectedDomain={formData.domain} onSelectDomain={handleDomainSelect} />
              <div className="mt-8 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-gray-400 hover:text-white"
                >
                  &larr; Back to Account Details
                </button>
                <button
                  type="submit"
                  className="bg-green-600 text-white font-bold py-3 px-6 rounded-md hover:bg-green-500 transition-colors duration-300 disabled:bg-gray-500"
                  disabled={!formData.domain || isLoading}
                >
                  {isLoading ? 'Registering...' : 'Complete Registration'}
                </button>
              </div>
            </div>
          )}
        </form>

        <p className="text-center text-gray-500 mt-6">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-indigo-400 hover:text-indigo-300">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}