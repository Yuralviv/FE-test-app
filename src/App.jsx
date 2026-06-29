import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import Board from './components/Board/Board'

const theme = createTheme()

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Board />
    </ThemeProvider>
  )
}

export default App
