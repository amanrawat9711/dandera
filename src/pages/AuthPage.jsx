import React, { useState, useEffect } from "react";
import authAutoImg from "../assets/auto1.png";
import authBgImage from "../assets/round-icon.png";

const initialLoginState = {
  email: "",
  password: "",
  phone: "",
  loginOtp: "",
};

const initialSignupState = {
  fullName: "",
  username: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  signupOtp: "",
};

const AuthPage = () => {
  const [mode, setMode] = useState("login");
  const [loginMethod, setLoginMethod] = useState("email");
  const [loginData, setLoginData] = useState(initialLoginState);
  const [signupData, setSignupData] = useState(initialSignupState);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSentForLogin, setOtpSentForLogin] = useState(false);
  const [otpSentForSignup, setOtpSentForSignup] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setImageLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleChangeLogin = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleChangeSignup = (e) => {
    const { name, value } = e.target;
    setSignupData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validatePassword = (pass) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    return regex.test(pass);
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePhone = (phone) => {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 10;
  };

  const validateLogin = () => {
    const newErrors = {};
    if (loginMethod === "email") {
      if (!loginData.email) newErrors.email = "Email is required";
      else if (!validateEmail(loginData.email)) newErrors.email = "Enter a valid email";
      if (!loginData.password) newErrors.password = "Password is required";
    } else {
      if (!loginData.phone) newErrors.phone = "Phone number is required";
      else if (!validatePhone(loginData.phone)) newErrors.phone = "Enter a valid phone number";
      if (!otpSentForLogin) newErrors.loginOtp = "Please request OTP first";
      else if (!loginData.loginOtp) newErrors.loginOtp = "Enter the OTP";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateSignup = () => {
    const newErrors = {};
    if (!signupData.fullName.trim()) newErrors.fullName = "Name is required";
    if (!signupData.username.trim()) newErrors.username = "Username is required";
    else if (signupData.username.trim().length < 6) newErrors.username = "Username must be at least 6 characters";
    if (!signupData.email) newErrors.email = "Email is required";
    else if (!validateEmail(signupData.email)) newErrors.email = "Enter a valid email";
    if (!signupData.phone) newErrors.phone = "Phone number is required";
    else if (!validatePhone(signupData.phone)) newErrors.phone = "Enter a valid phone number";
    if (!signupData.password) newErrors.password = "Password is required";
    else if (!validatePassword(signupData.password)) newErrors.password = "Password must be 8+ chars, include uppercase, lowercase, number & special char";
    if (!signupData.confirmPassword) newErrors.confirmPassword = "Please confirm password";
    else if (signupData.confirmPassword !== signupData.password) newErrors.confirmPassword = "Passwords do not match";
    if (!otpSentForSignup) newErrors.signupOtp = "Please request OTP first";
    else if (!signupData.signupOtp) newErrors.signupOtp = "Enter the OTP";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    setMessage("");
    if (!validateLogin()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setMessage("✅ Logged in successfully");
      setLoginData(initialLoginState);
    }, 1000);
  };

  const handleSubmitSignup = (e) => {
    e.preventDefault();
    setMessage("");
    if (!validateSignup()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setMessage("✅ Account created successfully");
      setSignupData(initialSignupState);
      setMode("login");
    }, 1200);
  };

  const handleSendLoginOtp = () => {
    if (!loginData.phone || !validatePhone(loginData.phone)) {
      setErrors((prev) => ({ ...prev, phone: "Enter a valid phone number first" }));
      return;
    }
    setOtpSentForLogin(true);
    setMessage("📩 OTP sent to your phone");
  };

  const handleSendSignupOtp = () => {
    if (!signupData.phone || !validatePhone(signupData.phone)) {
      setErrors((prev) => ({ ...prev, phone: "Enter a valid phone number first" }));
      return;
    }
    setOtpSentForSignup(true);
    setMessage("📩 OTP sent to your phone");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row overflow-auto">
      {/* LEFT: FORM AREA */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-6 py-8 lg:py-0">
        <div className="w-full max-w-sm sm:max-w-md bg-white border border-gray-100 rounded-2xl shadow-lg p-6 sm:p-8 mb-8 lg:mb-0">
          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-md">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-gray-500 text-sm">
              {mode === "login" ? "Sign in to continue" : "Get started with your account"}
            </p>
          </div>

          {/* Toggle tabs - Made bigger */}
          <div className="flex mb-8 rounded-xl bg-gray-50 p-1 border border-gray-200">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setMessage("");
                setErrors({});
              }}
              className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all duration-300 ${
                mode === "login"
                  ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setMessage("");
                setErrors({});
              }}
              className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all duration-300 ${
                mode === "signup"
                  ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              }`}
            >
              Sign up
            </button>
          </div>

          {/* Message */}
          {message && (
            <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 text-sm border border-amber-200 animate-pulse">
              <div className="flex items-center">
                <div className="mr-2 text-lg">📩</div>
                <div>{message}</div>
              </div>
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === "login" && (
            <form onSubmit={handleSubmitLogin} className="space-y-6">
              {/* Login method toggle */}
              <div className="flex gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod("email");
                    setMessage("");
                    setErrors({});
                  }}
                  className={`px-4 py-2.5 text-sm rounded-lg border transition-all duration-300 flex-1 ${
                    loginMethod === "email"
                      ? "bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 border-amber-300 shadow-sm"
                      : "border-gray-200 text-gray-600 hover:border-amber-300 hover:bg-amber-50"
                  }`}
                >
                  📧 Email
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod("phone");
                    setMessage("");
                    setErrors({});
                  }}
                  className={`px-4 py-2.5 text-sm rounded-lg border transition-all duration-300 flex-1 ${
                    loginMethod === "phone"
                      ? "bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 border-amber-300 shadow-sm"
                      : "border-gray-200 text-gray-600 hover:border-amber-300 hover:bg-amber-50"
                  }`}
                >
                  📱 Phone
                </button>
              </div>

              {loginMethod === "email" ? (
                <>
                  <div className="animate-fadeIn">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-amber-500">📧</span>
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={loginData.email}
                        onChange={handleChangeLogin}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                        placeholder="you@example.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-2 text-xs text-red-500 animate-shake">
                        ⚠️ {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="animate-fadeIn">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-amber-500">🔒</span>
                      </div>
                      <input
                        type="password"
                        name="password"
                        value={loginData.password}
                        onChange={handleChangeLogin}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                        placeholder="••••••••"
                      />
                    </div>
                    {errors.password && (
                      <p className="mt-2 text-xs text-red-500 animate-shake">
                        ⚠️ {errors.password}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="animate-fadeIn">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className="px-4 py-3 text-sm rounded-lg border border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 font-medium shadow-sm hover:shadow transition-all duration-300"
                      >
                        +91 India
                      </button>
                      <div className="flex-1">
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-amber-500">📱</span>
                          </div>
                          <input
                            type="tel"
                            name="phone"
                            value={loginData.phone}
                            onChange={handleChangeLogin}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                            placeholder="98765 43210"
                          />
                        </div>
                        {errors.phone && (
                          <p className="mt-2 text-xs text-red-500 animate-shake">
                            ⚠️ {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="animate-fadeIn">
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          OTP Code
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-amber-500">🔐</span>
                          </div>
                          <input
                            type="text"
                            name="loginOtp"
                            value={loginData.loginOtp}
                            onChange={handleChangeLogin}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                            placeholder="Enter 6-digit OTP"
                          />
                        </div>
                        {errors.loginOtp && (
                          <p className="mt-2 text-xs text-red-500 animate-shake">
                            ⚠️ {errors.loginOtp}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={handleSendLoginOtp}
                        className="mt-7 px-4 py-3 rounded-lg border border-amber-500 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/30 hover:shadow-amber-600/40 transition-all duration-300 whitespace-nowrap"
                      >
                        {otpSentForLogin ? "🔄 Resend" : "📤 Send OTP"}
                      </button>
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/30 hover:shadow-amber-600/40 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></span>
                    Processing...
                  </span>
                ) : (
                  "Continue"
                )}
              </button>
            </form>
          )}

          {/* SIGNUP FORM */}
          {mode === "signup" && (
            <form onSubmit={handleSubmitSignup} className="space-y-4">
              <div className="animate-fadeIn">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-amber-500">👤</span>
                  </div>
                  <input
                    type="text"
                    name="fullName"
                    value={signupData.fullName}
                    onChange={handleChangeSignup}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    placeholder="John Doe"
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-2 text-xs text-red-500 animate-shake">
                    ⚠️ {errors.fullName}
                  </p>
                )}
              </div>

              <div className="animate-fadeIn">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-amber-500">🏷️</span>
                  </div>
                  <input
                    type="text"
                    name="username"
                    value={signupData.username}
                    onChange={handleChangeSignup}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    placeholder="johndoe123"
                  />
                </div>
                {errors.username && (
                  <p className="mt-2 text-xs text-red-500 animate-shake">
                    ⚠️ {errors.username}
                  </p>
                )}
              </div>

              <div className="animate-fadeIn">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-amber-500">📧</span>
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={signupData.email}
                    onChange={handleChangeSignup}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    placeholder="you@example.com"
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-xs text-red-500 animate-shake">
                    ⚠️ {errors.email}
                  </p>
                )}
              </div>

              <div className="animate-fadeIn">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-amber-500">📱</span>
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={signupData.phone}
                    onChange={handleChangeSignup}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    placeholder="+91 98765 43210"
                  />
                </div>
                {errors.phone && (
                  <p className="mt-2 text-xs text-red-500 animate-shake">
                    ⚠️ {errors.phone}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="animate-fadeIn">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-amber-500">🔐</span>
                    </div>
                    <input
                      type="password"
                      name="password"
                      value={signupData.password}
                      onChange={handleChangeSignup}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                      placeholder="••••••••"
                    />
                  </div>
                  {errors.password && (
                    <p className="mt-2 text-xs text-red-500 animate-shake">
                      ⚠️ {errors.password}
                    </p>
                  )}
                </div>

                <div className="animate-fadeIn">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-amber-500">✅</span>
                    </div>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={signupData.confirmPassword}
                      onChange={handleChangeSignup}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                      placeholder="Repeat password"
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-2 text-xs text-red-500 animate-shake">
                      ⚠️ {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              <div className="animate-fadeIn">
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone OTP
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-amber-500">🔢</span>
                      </div>
                      <input
                        type="text"
                        name="signupOtp"
                        value={signupData.signupOtp}
                        onChange={handleChangeSignup}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter 6-digit OTP"
                      />
                    </div>
                    {errors.signupOtp && (
                      <p className="mt-2 text-xs text-red-500 animate-shake">
                        ⚠️ {errors.signupOtp}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleSendSignupOtp}
                    className="mt-7 px-4 py-3 rounded-lg border border-amber-500 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/30 hover:shadow-amber-600/40 transition-all duration-300 whitespace-nowrap"
                  >
                    {otpSentForSignup ? "🔄 Resend" : "📤 Send OTP"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/30 hover:shadow-amber-600/40 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 mt-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></span>
                    Creating Account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>
          )}

          {/* Footer text */}
          <div className="mt-8 pt-4 border-t border-gray-100">
            <p className="text-center text-gray-500 text-xs">
              By continuing, you agree to our{" "}
              <a href="#" className="text-amber-600 hover:text-amber-700 font-medium">
                Terms
              </a>{" "}
              and{" "}
              <a href="#" className="text-amber-600 hover:text-amber-700 font-medium">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT: IMAGE AREA - Hidden on mobile, visible on desktop */}
      <div className="hidden lg:flex lg:w-1/2  from-amber-50 via-white to-amber-100 items-center justify-center p-8 relative overflow-hidden">
        {/* Background pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${authBgImage})`,
            backgroundSize: '200px',
            backgroundPosition: 'center',
            backgroundRepeat: 'repeat'
          }}
        />
        
        {/* Auto image container with improved animation */}
        <div
  className={`
    relative z-10 w-full max-w-3xl
    transform transition-all duration-1000 ease-out
    ${imageLoaded ? "translate-x-0 opacity-100 scale-100" : "translate-x-20 opacity-0 scale-95"}
  `}
>
  {/* Slightly larger auto image */}
  <div
  className={`
    relative z-10 w-full max-w-3xl
    transition-all duration-1000 ease-out
    ${imageLoaded ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"}
  `}
>
  <div className="relative pb-20">  {/* Increased padding for centered card fit during animation */}
  <img
    src={authAutoImg}
    alt="Electric auto"
    className="w-full max-w-2xl mx-auto rounded-xl transform hover:scale-[1.02] transition-transform duration-500"
    onLoad={() => setImageLoaded(true)}
  />

  {/* Centered overlay card */}
  <div
    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
               bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl
               p-6 w-5/6 max-w-md border border-amber-100 animate-float z-10"
  >
    <div className="flex items-start">
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-3 rounded-xl mr-4 shadow-lg">
        <span className="text-white text-lg">🚗</span>
      </div>
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">
          Premium Electric Auto
        </h3>
        <p className="text-sm text-gray-500 mb-3">
          Experience smart urban mobility
        </p>
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
            <span className="text-xs font-medium text-gray-600">
              Zero Emissions
            </span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-pulse" />
            <span className="text-xs font-medium text-gray-600">
              Smart Features
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

</div>

</div>

      </div>

      {/* Add custom animations to global CSS */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, -10px); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AuthPage;