import { useRouter, useSegments } from 'expo-router';
import * as React from 'react';

const AuthContext = React.createContext<any>(null);

export const useAuth = () => {
  return React.useContext(AuthContext);
};

export function AuthProvider({ children }: React.PropsWithChildren) {
  const segment = useSegments()[0];
  const router = useRouter();

  const [user, setUser] = React.useState<string | undefined>('');

  const signIn = () => {
    setUser('Tosin');
  };
  const signOut = () => {
    setUser(undefined);
  };

  React.useEffect(() => {
    // if (user === undefined) return;

    if (!user && segment !== '(auth)') {
      // router.replace("/(auth)/onboarding/")
      router.replace('/(auth)/login');
    } else if (user && segment !== '(app)') {
      router.replace('/');
    }
  }, [user, signIn, signOut]);
  return (
    <AuthContext.Provider
      value={{
        user: user,
        signIn: signIn,
        signOut: signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
