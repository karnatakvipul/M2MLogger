import { Routes, Route } from 'react-router-dom';
import './App.css';

import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

import Home from './pages/Home';
import SolarEnergy from './pages/applications/SolarEnergy';
import EnvironmentMonitoring from './pages/applications/EnvironmentMonitoring';
import EnergyMonitoring from './pages/applications/EnergyMonitoring';
import ColdStorage from './pages/applications/ColdStorage';
import StreetLight from './pages/applications/StreetLight';
import WaterTreatment from './pages/applications/WaterTreatment';
import SmartGrid from './pages/applications/SmartGrid';
import SolarFront from './pages/products/SolarFront';
import EnviroFront from './pages/products/EnviroFront';
import WebFront from './pages/products/WebFront';
import SolarFrontLogin from './pages/products/SolarFrontLogin';
import EnviroFrontLogin from './pages/products/EnviroFrontLogin';
import WebFrontLogin from './pages/products/WebFrontLogin';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/applications/solar-energy" element={<SolarEnergy />} />
        <Route path="/applications/environment-monitoring" element={<EnvironmentMonitoring />} />
        <Route path="/applications/energy-monitoring" element={<EnergyMonitoring />} />
        <Route path="/applications/cold-storage-monitoring" element={<ColdStorage />} />
        <Route path="/applications/intelligent-street-light" element={<StreetLight />} />
        <Route path="/applications/water-treatment" element={<WaterTreatment />} />
        <Route path="/applications/smart-grid" element={<SmartGrid />} />
        <Route path="/products/solarfront" element={<SolarFront />} />
        <Route path="/products/envirofront" element={<EnviroFront />} />
        <Route path="/products/webfront" element={<WebFront />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="/products/solarfront/login" element={<SolarFrontLogin />} />
        <Route path="/products/envirofront/login" element={<EnviroFrontLogin />} />
        <Route path="/products/webfront/login" element={<WebFrontLogin />} />
      </Route>
    </Routes>
  );
}
