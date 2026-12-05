import { BrowserRouter } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { createRoot } from 'react-dom/client';
import { system } from './theme';
import { App } from './app/App';
import '../../assets/style.css';
import './site.css';
const base=import.meta.env.BASE_URL;
createRoot(document.getElementById('root')!).render(<ChakraProvider value={system}><BrowserRouter basename={base.replace(/\/$/,'')}><App/></BrowserRouter></ChakraProvider>);
