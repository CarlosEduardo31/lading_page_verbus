import { RouterProvider } from 'react-router';
import { useEffect } from 'react';
import { router } from './routes';
import '../styles/verbos.css';

export default function App() {
  useEffect(() => {
    // Define o idioma da página como pt-br
    document.documentElement.lang = 'pt-BR';
  }, []);

  return <RouterProvider router={router} />;
}