export function toAuthErrorMessage(err) {
  const code = err?.code;

  switch (code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/missing-email":
      return "Email is required.";
    case "auth/missing-password":
      return "Password is required.";
    case "auth/operation-not-allowed":
      return 'Email/Password sign-in is disabled in Firebase. Enable it in Firebase Console → Authentication → Sign-in method.';
    case "auth/user-not-found":
    case "auth/invalid-credential":
    case "auth/wrong-password":
      return "Incorrect email or password.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/email-already-in-use":
      return "An account already exists with this email.";
    case "auth/weak-password":
      return "Password is too weak. Please use at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    case "auth/network-request-failed":
      return "Network error. Check your connection and try again.";
    case "auth/configuration-not-found":
      return "Firebase Auth isn't configured for this project/app. In Firebase Console: enable Authentication, create/select a Web app, copy its config into .env, and ensure 'localhost' is an authorized domain.";
    default:
      return err?.message || "Something went wrong. Please try again.";
  }
}

