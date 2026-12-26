import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as SystemUI from "expo-system-ui";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider } from "react-redux";
import { store } from "@/store/store"
import SignInScreen from "./SignInScreen/SignInScreen";
import { ClerkProvider, useAuth } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { LogBox } from 'react-native';

LogBox.ignoreLogs(['Clerk has been loaded with development keys']);

const SCREEN_BACKGROUND = "#0F0F14";
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

// The native stack paints the view *behind* screens from the theme, not from
// contentStyle. On back that surface is visible before the previous screen,
// so it has to match the app background or it flashes the light default.
const withScreenBackground = (theme: typeof DarkTheme) => ({
  ...theme,
  colors: {
    ...theme.colors,
    background: SCREEN_BACKGROUND,
    card: SCREEN_BACKGROUND,
  },
});

SystemUI.setBackgroundColorAsync(SCREEN_BACKGROUND);

const queryClient = new QueryClient();

function Routes(){
  const {isLoaded,isSignedIn} = useAuth();
  return(
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_left",
        contentStyle: {
          backgroundColor: SCREEN_BACKGROUND,
        },
      }}
      
    >
      <Stack.Protected guard= {!!isSignedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="player/VideoPlayer" options={{ orientation: "landscape" }} />
      </Stack.Protected>

      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name = "SignInScreen/SignInScreen"/>
        <Stack.Screen name = "SignUpScreen/SignUpScreen"/>
        <Stack.Screen name = "ForgotPasswordScreen/ForgotPasswordScreen"/>
      </Stack.Protected>

    </Stack>
  )
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const navigationTheme = withScreenBackground(
    colorScheme === "dark" ? DarkTheme : DefaultTheme,
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={navigationTheme}>
        <StatusBar style="auto" />
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
              <Routes />
            </ClerkProvider>


          </QueryClientProvider>
        </Provider>

      </ThemeProvider>
    </GestureHandlerRootView>

  );
}