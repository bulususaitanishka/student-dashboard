import React, { memo, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiAlertCircle, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { ROUTE_PATHS } from "../../routes/routePaths";

const portalDefaults = {
  admin: {
    email: "admin@university.edu",
    password: "Admin@123",
    redirectTo: ROUTE_PATHS.admin.dashboard,
  },
  student: {
    email: "student@university.edu",
    password: "Student@123",
    redirectTo: ROUTE_PATHS.student.dashboard,
  },
};

function LoginForm({ role }) {
  const navigate = useNavigate();
  const { authError, clearAuthError, login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const defaults = portalDefaults[role];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: defaults.email,
      password: defaults.password,
      rememberMe: true,
    },
    mode: "onBlur",
  });

  useEffect(() => {
    clearAuthError();
  }, [clearAuthError, role]);

  function handleLogin(formValues) {
    const result = login({
      email: formValues.email,
      password: formValues.password,
      rememberMe: formValues.rememberMe,
      role,
    });

    if (result.success) {
      navigate(defaults.redirectTo, { replace: true });
    }
  }

  return (
    <form className="loginForm" onSubmit={handleSubmit(handleLogin)} noValidate>
      {authError ? (
        <div className="formAlert" role="alert">
          <FiAlertCircle />
          <span>{authError}</span>
        </div>
      ) : null}

      <label className="formField">
        <span>Email Address</span>

        <div className={`inputShell ${errors.email ? "inputShellError" : ""}`}>
          <FiMail />
          <input
            type="email"
            autoComplete="email"
            placeholder="name@university.edu"
            {...register("email", {
              required: "Email address is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid university email address.",
              },
            })}
          />
        </div>

        {errors.email ? <small className="fieldError">{errors.email.message}</small> : null}
      </label>

      <label className="formField">
        <span>Password</span>

        <div className={`inputShell ${errors.password ? "inputShellError" : ""}`}>
          <FiLock />
          <input
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter password"
            {...register("password", {
              required: "Password is required.",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters.",
              },
            })}
          />

          <button
            className="iconOnlyButton"
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((currentValue) => !currentValue)}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>

        {errors.password ? <small className="fieldError">{errors.password.message}</small> : null}
      </label>

      <div className="formMetaRow">
        <label className="checkboxField">
          <input type="checkbox" {...register("rememberMe")} />
          <span>Remember me</span>
        </label>

        <Link to={ROUTE_PATHS.auth.forgotPassword}>Forgot password?</Link>
      </div>

      <button className="primaryButton largeButton formSubmitButton" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign in securely"}
      </button>

      <div className="demoCredentials">
        <strong>Demo credentials</strong>
        <span>{defaults.email}</span>
        <span>{defaults.password}</span>
      </div>
    </form>
  );
}

export default memo(LoginForm);