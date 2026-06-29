import { Alert, Box, CircularProgress } from '@mui/material'

export default function RequestState({ loading, error, children }) {
  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          width: '100%',
          py: 6,
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <Alert severity="error">{error}</Alert>
      </Box>
    )
  }

  return children
}
