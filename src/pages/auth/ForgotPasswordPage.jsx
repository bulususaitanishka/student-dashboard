import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiCheckCircle, FiMail, FiShield } from "react-icons/fi";
import { ROUTE_PATHS } from "../../routes/routePaths";

function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
    },
    mode: "onBlur",
  });

  function handleRecoverySubmit() {
    setIsSubmitted(true);
  }

  return (
    <main className="authShell">
      <section className="authPanel">
        <Link className="backLink" to={ROUTE_PATHS.landing}>
          <FiArrowLeft />
          Back to home
        </Link>

        <div className="authCard recoveryCard">
          <div className="authIcon">
            {isSubmitted ? <FiCheckCircle /> : <FiShield />}
          </div>

          <span className="eyebrow">Account Recovery</span>

          {isSubmitted ? (
            <>
              <h1>Recovery request received.</h1>
              <p>
                If this email belongs to a University ERP account, a mock recovery
                instruction has been generated. Since this project has no backend,
                no real email is sent.
              </p>

              <div className="recoverySuccessBox">
                <strong>Demo reminder</strong>
                <span>Admin: admin@university.edu / Admin@123</span>
                <span>Student: student@university.edu / Student@123</span>
              </div>

              <div className="recoveryActions">
                <Link className="primaryButton largeButton linkButton" to={ROUTE_PATHS.auth.adminLogin}>
                  Admin Login
                </Link>

                <Link className="secondaryButton largeButton linkButton" to={ROUTE_PATHS.auth.studentLogin}>
                  Student Login
                </Link>
              </div>
            </>
          ) : (
            <>
              <h1>Reset your password.</h1>
              <p>
                Enter your university email address. We will simulate the recovery
                flow and show the available demo credentials.
              </p>

              <form className="loginForm" onSubmit={handleSubmit(handleRecoverySubmit)} noValidate>
                <label className="formField">
                  <span>University Email</span>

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
                          message: "Enter a valid email address.",
                        },
                      })}
                    />
                  </div>

                  {errors.email ? <small className="fieldError">{errors.email.message}</small> : null}
                </label>

                <button className="primaryButton largeButton formSubmitButton" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Preparing recovery..." : "Send recovery instructions"}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default ForgotPasswordPage;