import React from 'react';
import { Container, Typography } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import Henkilolista from './components/Henkilolista.tsx';

const App: React.FC = (): React.ReactElement => {
  return (
    <Container>
      <Typography variant="h5" sx={{ marginBottom: 2, marginTop: 2 }}>Henkilöstöhakemisto</Typography>

      <Routes>
        <Route path="/" element={<Henkilolista />} />
      </Routes>
   </Container>
  );
};

export default App;
