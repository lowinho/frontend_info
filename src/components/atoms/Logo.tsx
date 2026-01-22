import { Box, Typography } from "@mui/material"
import Link from "next/link"

export const Logo = () => {
  return (
    <Link href="/" style={{ textDecoration: 'none' }}>
      <Box display="flex" flexDirection="column" lineHeight={1.1}>
        <Typography
          variant="h6"
          fontWeight={800}
          sx={{ color: '#1351B4' }}
        >
          CGDF
        </Typography>

        <Typography
          variant="caption"
          fontWeight={600}
          sx={{ color: 'success.main', letterSpacing: '0.5px' }}
        >
          Transparência • LGPD
        </Typography>
      </Box>
    </Link>
  )
}
