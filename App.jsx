import React from 'react';
import { Routes, Route } from 'react-router-dom';
import EquipmentList from './EquipmentList';
import EquipmentDetail from './EquipmentDetail';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<EquipmentList />} />
      <Route path="/equipment/:id" element={<EquipmentDetail />} />
    </Routes>
  );
};

export default App;