import { AnimatedThemeToggler, ThemeProvider } from "@/components/ui/animated-theme-toggler";

export default function App({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (

        <ThemeProvider>
              <AnimatedThemeToggler />

            {children}
        </ThemeProvider>


    );
}
