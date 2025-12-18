import React from 'react';
import { NavLink } from 'react-router-dom';
import CarouselDashboard from '../../components/CarouselDashboard/CarouselDashboard';
import JadwalPelayanan from '../../components/JadwalPelayanan/JadwalPelayanan';
import VideoBeranda from '../../components/VideoBeranda/VideoBeranda';
import TarifPelayanan from '../../components/TarifLayanan/TarifLayanan';
import TenagaMedis from '../../components/TenagaMedis/TenagaMedis';
import layananData from '../../data/layananData'; // Pastikan path import ini benar
import './Beranda.css';

const Beranda = () => {
  return (
    <div className="beranda-page-wrapper">
      <CarouselDashboard />
      
      <div className="beranda-content">
        <section className="layanan-section">
          <h2>Layanan Kami</h2>

          {/* Kita lakukan Looping (Mapping) data di sini */}
          {Object.entries(layananData).map(([klasterKey, klasterData]) => (
            <div key={klasterKey} className="klaster-wrapper">
              
              {/* Render Judul Banner Klaster */}
              <div className={`layanan-banner ${klasterData.bgClass}`}>
                {klasterData.mainTitle}
              </div>

              {/* Render Grid Tombol Layanan */}
              <div className={klasterData.subKategoris.length === 1 ? "layanan-grid-item" : "layanan-grid"}>
                {klasterData.subKategoris.map((sub) => (
                  <NavLink 
                    key={sub.id}
                    to={`/layanan/klaster/${klasterKey}/${sub.id}`} 
                    className="layanan-box"
                  >
                    {sub.name}
                  </NavLink>
                ))}
              </div>
              
            </div>
          ))}

        </section>

        <VideoBeranda />
        <JadwalPelayanan />
        <TarifPelayanan />
        <TenagaMedis />
      </div>
    </div>
  );
};

export default Beranda;