import { Footer } from "@/src/components/organisms/Footer";
import { Header } from "@/src/components/organisms/Header";
import theme from "@/src/theme/theme";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />

          {/* Wrapper principal */}
          <Box
            sx={{
              minHeight: '100vh',
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: '#F8F8F8',
            }}
          >
            <Header />

            {/* Conteúdo cresce */}
            <Box component="main" sx={{ flex: 1 }}>
              {children}
            </Box>

            <Footer />
          </Box>
        </ThemeProvider>
      </body>
    </html>
  );
}
