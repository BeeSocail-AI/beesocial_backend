// src/App.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Facebook, Chrome } from "lucide-react";

// Zod schema for validation
const passwordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassword: z
      .string()
      .min(8, "Confirm password must be at least 8 characters long"),
    email: z.string().email("Invalid email address"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const LoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: async (data) => {
      z;
      try {
        passwordSchema.parse(data);
        return { values: data, errors: {} };
      } catch (error) {
        return { values: {}, errors: error.formErrors.fieldErrors };
      }
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Simulate an API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Login submitted:", data);
      alert("Login successful!");
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Initiating login with ${provider}`);
    alert(`Login with ${provider} clicked!`);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Left Side Image - Hidden on Mobile */}
      <div
        className="hidden md:block w-full md:w-1/2 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')",
        }}
      ></div>

      {/* Right Side Form */}
      <div className="w-full md:w-1/2 min-h-screen items-center flex flex-col justify-center bg-white shadow-lg rounded-lg p-6">
        <div className="w-full space-y-6">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800">
              Enter your password
            </h2>
          </div>

          {/* Email Display */}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                {...register("email")}
                className={`border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } rounded-md focus:ring-2 focus:ring-yellow-400 focus:border-transparent py-5`}
                placeholder="Enter your email"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email.message}</p>
            )}
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                {...register("password")}
                className={`border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } rounded-md focus:ring-2 focus:ring-yellow-400 focus:border-transparent`}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password.message}</p>
            )}
            <div className="text-right">
              <a
                href="#"
                onClick={() => alert("Forgot password clicked!")}
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot password?
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center space-x-2">
            <hr className="w-1/4 border-gray-300" />
            <span className="text-gray-500 text-sm">Or sign in with</span>
            <hr className="w-1/4 border-gray-300" />
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full flex items-center justify-center space-x-2 border-gray-300 rounded-md"
              onClick={() => handleSocialLogin("Facebook")}
            >
              <Facebook className="w-5 h-5 text-blue-600" />
              <span>Continue with Facebook</span>
            </Button>
            <Button
              variant="outline"
              className="w-full flex items-center justify-center space-x-2 border-gray-300 rounded-md"
              onClick={() => handleSocialLogin("Google")}
            >
              <Chrome className="w-5 h-5 text-red-500" />
              <span>Continue with Google</span>
            </Button>
          </div>

          {/* Sign In Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className={`w-full py-6 bg-yellow-400 text-black font-medium rounded-md ${
              isLoading
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-yellow-500"
            }`}
            onClick={handleSubmit(onSubmit)}
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
