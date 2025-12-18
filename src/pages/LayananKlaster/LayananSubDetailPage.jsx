// src/pages/LayananKlaster/LayananSubDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa'; 
// import GridItem from '../../components/GridItem/GridItem'; // <-- KITA TIDAK PAKAI INI LAGI DI SINI
import Modal from '../../components/Modal/Modal';
import layananData from '../../data/layananData';
import './LayananSubDetailPage.css';

const LayananSubDetailPage = () => {
  const { klasterId, subLayananId } = useParams(); 
  const navigate = useNavigate();

  const [subLayananInfo, setSubLayananInfo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const klaster = layananData[klasterId];
    if (klaster) {
      const subKategori = klaster.subKategoris.find(sub => sub.id === subLayananId);
      if (subKategori) {
        setSubLayananInfo(subKategori);
      } else {
        navigate('/not-found'); 
      }
    } else {
      navigate('/not-found'); 
    }
  }, [klasterId, subLayananId, navigate]);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  if (!subLayananInfo) {
    return (
      <div className="sub-detail-page-wrapper loading-center">
        <h3>Memuat data...</h3>
      </div>
    );
  }

  const hasDetailItems = subLayananInfo.detailItems && subLayananInfo.detailItems.length > 0;

  return (
    <div className="sub-detail-page-wrapper">
      <div className="sub-detail-container">
        
        {/* TOMBOL KEMBALI */}
        <div className="header-nav">
          <button className="btn-back" onClick={() => navigate('/')}>
            <FaArrowLeft className="icon-back" /> Kembali ke Beranda
          </button>
        </div>

        {/* JUDUL */}
        <div className="content-header">
          <h1 className="main-title">{subLayananInfo.name}</h1>
          {subLayananInfo.description && (
            <p className="description-text">{subLayananInfo.description}</p>
          )}
        </div>

        {/* AREA KARTU (MANUAL RENDER) */}
        {hasDetailItems ? (
          <div className="items-section">
            <p className="instruction-text">Silakan klik kartu di bawah untuk melihat detail:</p>
            
            <div className="cards-list-container">
              {subLayananInfo.detailItems.map((item) => (
                // KITA BIKIN KARTU SENDIRI DI SINI BIAR BISA DIATUR LEBARNYA
                <div 
                  key={item.id} 
                  className="custom-wide-card" 
                  onClick={() => handleItemClick(item)}
                >
                   {/* Gambar di Kiri */}
                   <div className="card-image-wrapper">
                      <img src={item.imageUrl} alt={item.title} />
                   </div>
                   
                   {/* Teks di Kanan */}
                   <div className="card-text-wrapper">
                      <h3>{item.title}</h3>
                      <p className="card-subtitle">{item.subtitle}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <p>Belum ada detail layanan tersedia.</p>
          </div>
        )}

        {/* MODAL POPUP */}
        {isModalOpen && selectedItem && (
          <Modal
            title={selectedItem.title}
            description={selectedItem.description}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default LayananSubDetailPage;