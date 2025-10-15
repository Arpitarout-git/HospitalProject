import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import InvestigationMasterList from './pages/InvestigationMasterList';
import AddInvestigationForm from './pages/AddInvestigationForm';

// Inner component that is rendered inside <BrowserRouter> so hooks work
const AppRoutes: React.FC = () => {
  const navigate = useNavigate();
  const handleAddNewInvestigation = () => navigate('/investigation-master/add');

  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/investigation-master" replace />}
      />
      <Route
        path="/investigation-master"
        element={<InvestigationMasterList onAddNew={handleAddNewInvestigation} />}
      />
      <Route
        path="/investigation-master/add"
        element={<AddInvestigationForm onCancel={() => navigate('/investigation-master')} />}
      />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '20px', backgroundColor: '#f9f9f9' }}>
          <AppRoutes />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;