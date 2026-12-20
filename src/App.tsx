import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import StandardPage from './pages/StandardPages';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<StandardPage kind="about" />} />
        <Route path="/academics" element={<StandardPage kind="academics" />} />
        <Route path="/admissions" element={<StandardPage kind="admissions" />} />
        <Route path="/campus" element={<StandardPage kind="campus" />} />
        <Route path="/student-life" element={<StandardPage kind="student" />} />
        <Route path="/gallery" element={<StandardPage kind="gallery" />} />
        <Route path="/news" element={<StandardPage kind="news" />} />
        <Route path="/careers" element={<StandardPage kind="careers" />} />
        <Route path="/contact" element={<StandardPage kind="contact" />} />
        <Route path="/parent-corner" element={<StandardPage kind="portal" />} />
        <Route path="/student-corner" element={<StandardPage kind="portal" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}