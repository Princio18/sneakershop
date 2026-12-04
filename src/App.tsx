import { Navigate, Route, Routes } from 'react-router-dom';
import CategoryPage from './components/CategoryPage/CategoryPage';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Hero from './components/Hero/Hero';
import { navLinks } from './data/navigation';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Hero />} />
        {navLinks.map((link) => (
          <Route key={link.to} path={link.to} element={<CategoryPage title={link.title} />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
