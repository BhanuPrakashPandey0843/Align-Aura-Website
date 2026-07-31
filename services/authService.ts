// Service-layer placeholder for authentication. Not implementing Firebase
// Auth yet per the project brief — this stub defines the interface the
// forms already call, so wiring in Firebase later is a drop-in change.

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface SignUpValues extends AuthCredentials {
  fullName: string;
}

export async function login(_credentials: AuthCredentials): Promise<void> {
  throw new Error("login is not implemented yet. Connect Firebase Auth here.");
}

export async function signUp(_values: SignUpValues): Promise<void> {
  throw new Error("signUp is not implemented yet. Connect Firebase Auth here.");
}

export async function requestPasswordReset(_email: string): Promise<void> {
  throw new Error(
    "requestPasswordReset is not implemented yet. Connect Firebase Auth here."
  );
}
