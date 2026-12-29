import { useState, useEffect, useRef } from "react";
import googleLogo from "../assets/images/icons8-google-50.png";
import { EmailTest } from "../lib/EmailTest";
import { PasswordTest } from "../lib/PasswordTest";
import { SignUp } from "../SQL/SignUp";
import { LogIn } from "../SQL/LogIn";
type SignInUpProps = {
  onClose: () => void;
          setRefreshOperator:React.Dispatch<React.SetStateAction<boolean>>
            refreshOperator:boolean
};

export function SignInUp({ onClose,refreshOperator,setRefreshOperator }: SignInUpProps) {
  const [Password, setPassword] = useState<string>("");
  const [Email, setEmail] = useState<string>("");

  const [IsSignUp, setIsSignUp] = useState<boolean>(true);
  const [Hid, setHid] = useState<boolean>(true);
  const [ShowError, setShowError] = useState<boolean>(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [SignErrors, setSingError] = useState<string>("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (emailResult.statue === "OK" && passwordResult.statue === "OK") {
      if (IsSignUp) {
        setStatus("loading")
        const { status, data } = await SignUp(Email, Password);
        if (status == 200) {
          setRefreshOperator(!refreshOperator)
        setStatus("idle")
          setSingError("");
          setShowError(false);
          onClose();
        }
        if (status === 409) {
          setSingError(
            data.error ?? "Network error check your connection & try again",
          );
        }
        setSingError(
          data.error ?? "Network error check your connection & try again",
        );
      } else {
        setStatus("loading")
        const { status, data } = await LogIn(Email, Password);

        if (status === 200) {
          setRefreshOperator(!refreshOperator)
        setStatus("idle")
          setSingError("");
          setShowError(false);
          onClose();
          return;
        }
        if (status === 401) {
          setSingError(
            data.error ?? "Network error check your connection & try again",
          );
        }
      }
    }
    setStatus("error")
    setShowError(true);
  }

  const emailResult = EmailTest(Email.trim());
  const passwordResult = PasswordTest(Password);
  return (
    <dialog
      ref={dialogRef}
      className="Signing-dialog"
      onCancel={(e) => e.preventDefault()}
    >
      <form className="form-content" onSubmit={handleSubmit}>
        <div className="Sign-in">
          <h1>{IsSignUp ? "Sign up" : "Log in"}</h1>
          <div className="form-group">
            <input
            className="input-form"
              type="email"
              id="email"
              autoFocus
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              value={Email}
              placeholder=""
            />
            <label htmlFor="email" className="form-label">Email</label>
          </div>

          {ShowError && emailResult.errorMessage !== "" && (
            <p className="error-message" role="alert">
              {emailResult.errorMessage}
            </p>
          )}

          <div className="input-Hid-btn">
            <div className="form-group">
              <input
                type={Hid ? "password" : "text"}
                id="password"
                className="input-form"
                value={Password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                placeholder=""
              />
              <label htmlFor="password" className="form-label">Password</label>
            </div>

            <button
              type="button"
              aria-label="show password"
              aria-pressed={!Hid}
              onClick={() => setHid(!Hid)}
            >
              {Hid ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
                  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                  <path d="m2 2 20 20" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          <div></div>
          {ShowError && passwordResult.errorMessage !== "" && (
            <p className="error-message" role="alert">
              {passwordResult.errorMessage}
            </p>
          )}
          {SignErrors !== "" && <p>{SignErrors}</p>}
          <button type="submit" className="Continue">
            <span>{status==="loading"?"...Checking":"Continue"}</span>
          </button>
        </div>
        <div className="OR">
          <hr />
          <p>OR</p>
          <hr />
        </div>
        <div className="Other-options">
          <button
            type="button"
            onClick={() => {}}
            className="Continue-with-Google"
          >
            <span>Soon Continue with Google</span>
            <img className="google-Logo" src={googleLogo} alt="google-Logo" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!IsSignUp);
              setPassword("");
              setEmail("");
              setSingError("");
              setShowError(false);
              setStatus("idle")
              setHid(true)
            }}
            className="Log-in"
          >
            <span>{IsSignUp ? "Log in" : "Sign up"}</span>
          </button>
        </div>
      </form>
    </dialog>
  );
}
