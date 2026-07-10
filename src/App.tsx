import { Routes, Route, Navigate } from 'react-router-dom';
import HotelView from './HotelView';

function App() {
  return (
    <Routes>
      {/* If someone goes to the root, we can either show a 404, or redirect to a default hotel */}
      <Route path="/" element={<Navigate to="/bosanic" replace />} />
      <Route path="/:slug" element={<HotelView />} />
    </Routes>
  );
}

export default App;
