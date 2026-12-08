"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Search,
  Share2,
  Brain,
  Sparkles,
  CheckCircle2,
  User,
  ArrowLeft
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [authStatus, setAuthStatus] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // Check existing session
  useEffect(() => {
    const savedSession = localStorage.getItem("relio_user_session");
    if (savedSession) {
      try {
        const user = JSON.parse(savedSession);
        setCurrentUser(user);
        setAuthStatus(`Logged in as ${user.email}`);
      } catch (e) {}
    }
  }, []);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter a valid email address");
      return;
    }
    if (!password) {
      alert("Please enter your password");
      return;
    }
    setIsLoading(true);

    const emailName = email.includes("@") ? email.split("@")[0] : "Relio Merchant";
    const formattedName = fullName.trim() || (emailName.charAt(0).toUpperCase() + emailName.slice(1));
    const userSession = {
      name: formattedName,
      email: email,
      provider: isSignUp ? "Email Register" : "Email",
      isLoggedIn: true,
      loginTime: new Date().toLocaleTimeString()
    };
    localStorage.setItem("relio_user_session", JSON.stringify(userSession));
    setIsLoading(false);
    router.push("/");
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    const googleUserSession = {
      name: "Raina Goel",
      email: "rainagoel.dev@gmail.com",
      provider: "Google",
      avatar: "G",
      isLoggedIn: true,
      loginTime: new Date().toLocaleTimeString()
    };
    localStorage.setItem("relio_user_session", JSON.stringify(googleUserSession));
    setIsLoading(false);
    router.push("/");
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    alert(`A password reset link has been sent to ${email || 'your email address'}.`);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      fontFamily: "'Inter', sans-serif",
      background: "#F8F3ED",
      color: "#2C3630",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background Curved Pastel Blobs */}
      <div style={{
        position: "absolute",
        top: "-10%",
        right: "45%",
        width: 600,
        height: 600,
        borderRadius: "50%",
        background: "#F0E5D8",
        opacity: 0.5,
        pointerEvents: "none",
        zIndex: 0
      }} />
      <div style={{
        position: "absolute",
        bottom: "-15%",
        left: "-5%",
        width: 500,
        height: 500,
        borderRadius: "50%",
        background: "#EBDDD0",
        opacity: 0.6,
        pointerEvents: "none",
        zIndex: 0
      }} />

      {/* Left Column — Brand Showcase & Features */}
      <div style={{
        flex: "1.1",
        padding: "56px 64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        zIndex: 1
      }}>
        {/* Brand Header */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
            {/* Relio Custom Leaf Logo */}
            <div style={{ width: 36, height: 36, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
                <path d="M12 22C12 16.4772 16.4772 12 22 12C22 17.5228 17.5228 22 12 22Z" fill="#8CAE96" />
                <path d="M10 10C15.5228 10 20 14.4772 20 20C14.4772 20 10 15.5228 10 10Z" fill="#D99BAE" opacity="0.9" />
              </svg>
            </div>
            <div>
              <span style={{ fontFamily: "'Lora', serif", fontSize: 30, fontWeight: 700, color: "#2C3E35", letterSpacing: "-0.5px" }}>
                Relio
              </span>
              <div style={{ fontSize: 13, color: "#77887E", fontWeight: 500, marginTop: -2 }}>
                Smarter Insights. Better Choices.
              </div>
            </div>
          </div>

          {/* Main Hero Tagline */}
          <div style={{ maxWidth: 480, marginTop: 32 }}>
            <h1 style={{
              fontFamily: "'Lora', serif",
              fontSize: 42,
              fontWeight: 700,
              lineHeight: 1.22,
              color: "#2A3630",
              marginBottom: 18,
              letterSpacing: "-0.5px"
            }}>
              Discover what people buy, understand why, and{" "}
              <span style={{ color: "#B36881" }}>what's next.</span>
            </h1>
            <p style={{
              fontSize: 15,
              color: "#66756D",
              lineHeight: 1.65,
              marginBottom: 44
            }}>
              Relio uses AI and NLP to analyze shopping patterns, find product associations and recommend what comes next.
            </p>

            {/* 2x2 Feature Grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
              marginTop: 20
            }}>
              {/* Feature 1 */}
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#E4EDE5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#3D6E42",
                  flexShrink: 0
                }}>
                  <Search size={22} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#2A3630", marginBottom: 3 }}>
                    Basket Analysis
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: "#77887E", lineHeight: 1.4 }}>
                    Understand what customers buy.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#F6E7EE",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#B36881",
                  flexShrink: 0
                }}>
                  <Share2 size={22} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#2A3630", marginBottom: 3 }}>
                    Associations
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: "#77887E", lineHeight: 1.4 }}>
                    Find products that go together.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#EFE6F5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#7B4A8E",
                  flexShrink: 0
                }}>
                  <Brain size={22} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#2A3630", marginBottom: 3 }}>
                    NLP Insights
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: "#77887E", lineHeight: 1.4 }}>
                    Understand intent and key products.
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#F9EFE3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#B0824B",
                  flexShrink: 0
                }}>
                  <Sparkles size={22} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#2A3630", marginBottom: 3 }}>
                    Recommendations
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: "#77887E", lineHeight: 1.4 }}>
                    Suggest what comes next.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Left Footer Link */}
        <div style={{ marginTop: 40 }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              color: "#66756D",
              textDecoration: "none",
              fontWeight: 500
            }}
          >
            <ArrowLeft size={16} /> Back to Relio Dashboard
          </Link>
        </div>
      </div>

      {/* Right Column — Authentication Card */}
      <div style={{
        flex: "1",
        background: "#FFFFFF",
        padding: "48px 64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: "-10px 0 30px rgba(0,0,0,0.03)",
        position: "relative",
        zIndex: 2
      }}>
        <div style={{ width: "100%", maxWidth: 400 }}>
          {/* Centered Relio Logo Icon */}
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M12 22C12 16.4772 16.4772 12 22 12C22 17.5228 17.5228 22 12 22Z" fill="#8CAE96" />
                <path d="M10 10C15.5228 10 20 14.4772 20 20C14.4772 20 10 15.5228 10 10Z" fill="#D99BAE" opacity="0.9" />
              </svg>
              <span style={{ fontFamily: "'Lora', serif", fontSize: 32, fontWeight: 700, color: "#2C3E35", letterSpacing: "-0.5px" }}>
                Relio
              </span>
            </div>
          </div>

          {/* Form Header */}
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 style={{
              fontFamily: "'Lora', serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#2C3630",
              margin: "12px 0 6px 0"
            }}>
              {isSignUp ? "Create an account!" : "Welcome back!"}
            </h2>
            <p style={{ margin: 0, fontSize: 14, color: "#77887E" }}>
              {isSignUp ? "Sign up to start analyzing basket insights" : "Log in to your account to continue"}
            </p>

            {currentUser && (
              <div style={{
                marginTop: 12,
                padding: "10px 14px",
                background: "#E4EDE5",
                border: "1px solid #D1E3CF",
                borderRadius: 10,
                fontSize: 12,
                color: "#3D6E42",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8
              }}>
                <div style={{ textAlign: "left" }}>
                  <strong>Active Session:</strong> {currentUser.name || currentUser.email}
                </div>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  <button
                    type="button"
                    onClick={() => { window.location.href = "/"; }}
                    style={{ background: "#3D6E42", color: "#fff", padding: "4px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, border: "none", cursor: "pointer" }}
                  >
                    Dashboard →
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      localStorage.removeItem("relio_user_session");
                      setCurrentUser(null);
                      setAuthStatus("Logged out successfully.");
                    }}
                    style={{ background: "none", color: "#B36881", fontSize: 11, fontWeight: 600, border: "none", cursor: "pointer", textDecoration: "underline" }}
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}

            {authStatus && !currentUser && (
              <div style={{ marginTop: 10, padding: "8px 12px", background: "#E4EDE5", borderRadius: 8, color: "#3D6E42", fontSize: 12, fontWeight: 600 }}>
                {authStatus}
              </div>
            )}
          </div>

          {/* Authentication Form */}
          <form onSubmit={handleAuthSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {isSignUp && (
              <div style={{ position: "relative" }}>
                <User size={18} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#99A49E" }} />
                <input
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "14px 14px 14px 44px",
                    borderRadius: 10,
                    border: "1px solid #E2E8F0",
                    fontSize: 14,
                    outline: "none",
                    background: "#FAFAFA",
                    boxSizing: "border-box"
                  }}
                  required
                />
              </div>
            )}

            {/* Email Field */}
            <div style={{ position: "relative" }}>
              <Mail size={18} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#99A49E" }} />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  padding: "14px 14px 14px 44px",
                  borderRadius: 10,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  outline: "none",
                  background: "#FAFAFA",
                  boxSizing: "border-box"
                }}
                required
              />
            </div>

            {/* Password Field */}
            <div style={{ position: "relative" }}>
              <Lock size={18} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#99A49E" }} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  padding: "14px 44px 14px 44px",
                  borderRadius: 10,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  outline: "none",
                  background: "#FAFAFA",
                  boxSizing: "border-box"
                }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#99A49E",
                  cursor: "pointer",
                  padding: 0
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Remember Me & Forgot Password Row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", color: "#66756D" }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ accentColor: "#B36881", width: 16, height: 16, borderRadius: 4 }}
                />
                Remember me
              </label>
              <a
                href="#"
                onClick={handleForgotPassword}
                style={{ color: "#B36881", textDecoration: "none", fontWeight: 600 }}
              >
                Forgot password?
              </a>
            </div>

            {/* Primary Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: 10,
                background: "#B36881",
                color: "#FFFFFF",
                border: "none",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: "0 4px 12px rgba(179, 104, 129, 0.25)",
                transition: "all 0.2s ease"
              }}
            >
              {isLoading ? "Authenticating..." : (isSignUp ? "Create Account" : "Log In")}{" "}
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Divider */}
          <div style={{
            display: "flex",
            alignItems: "center",
            margin: "24px 0",
            color: "#A0AEC0",
            fontSize: 13
          }}>
            <div style={{ flex: 1, height: 1, background: "#E2E8F0" }} />
            <span style={{ padding: "0 14px", color: "#99A49E" }}>or</span>
            <div style={{ flex: 1, height: 1, background: "#E2E8F0" }} />
          </div>

          {/* Google SSO Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 10,
              background: "#FFFFFF",
              color: "#2D3748",
              border: "1px solid #CBD5E1",
              fontSize: 14,
              fontWeight: 600,
              cursor: isLoading ? "wait" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow: "0 2px 5px rgba(0,0,0,0.04)",
              transition: "all 0.15s ease"
            }}
          >
            {/* Google Official Color G Logo SVG */}
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            {isLoading ? "Connecting to Google..." : "Continue with Google"}
          </button>

          {/* Footer Navigation */}
          <div style={{ textAlign: "center", marginTop: 28, fontSize: 14, color: "#66756D" }}>
            {isSignUp ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setIsSignUp(false)}
                  style={{ background: "none", border: "none", color: "#B36881", fontWeight: 700, cursor: "pointer", padding: 0 }}
                >
                  Log in
                </button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setIsSignUp(true)}
                  style={{ background: "none", border: "none", color: "#B36881", fontWeight: 700, cursor: "pointer", padding: 0 }}
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
