import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeContext";
import { SocketProvider } from "../context/SocketContext";

export const AppProviders = ({ children }) => (
  <ThemeProvider>
    <AuthProvider>
      <SocketProvider>{children}</SocketProvider>
    </AuthProvider>
  </ThemeProvider>
);
