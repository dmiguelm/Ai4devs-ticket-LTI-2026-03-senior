import { MantineProvider, createTheme } from '@mantine/core';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { CandidateForm } from './components/CandidateForm';
import '@mantine/core/styles.css';

const theme = createTheme({
  primaryColor: 'blue',
  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
});

function App() {
  return (
    <MantineProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard onAddCandidate={() => window.location.href = '/add'} />} />
          <Route path="/add" element={<CandidateForm />} />
        </Routes>
      </BrowserRouter>
    </MantineProvider>
  );
}

export default App;
