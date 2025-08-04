import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface SignUpProps {
  role: 'student' | 'admin';
}

const SignUp: React.FC<SignUpProps> = ({ role }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSignUp = () => {
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    // Your signup logic here
    navigate('/subjects', { replace: true });

  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
      {/* Back Arrow */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
      >
        <ArrowLeft className="h-5 w-5 mr-1" />
        Back to Home
      </button>

      <h2 className="text-2xl font-bold mb-4 text-center">
        {role === 'admin' ? 'Admin Sign Up' : 'Student Sign Up'}
      </h2>

      <Input
        placeholder="Email"
        className="mb-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        type="password"
        placeholder="Password"
        className="mb-3"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Input
        type="password"
        placeholder="Confirm Password"
        className="mb-3"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <Button
        onClick={handleSignUp}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
      >
        Sign Up
      </Button>

      <p className="mt-4 text-center text-sm text-gray-600">
        Already have an account?{' '}
        <Link to="/signin" className="text-blue-600 hover:underline font-semibold">
          Sign In
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
