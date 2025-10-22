import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const EquipmentList = () => {
  const [equipments, setEquipments] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://recensa.ru/api/equipments/')
      .then(res => res.json())
      .then(data => {
        setEquipments(data);
        setLoading(false);
      });
  }, []);

  const displayedEquipments = showAll ? equipments : equipments.slice(0, 6);

  return (
    <section>
      <h2>Оборудование</h2>
      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <div className="equipment-grid">
          {displayedEquipments.map(item => (
            <Link
              key={item.id}
              to={`/equipment/${item.id}`}
              className="equipment-card"
            >
              <img src={item.image_card} alt={item.image_card_alt} title={item.image_card_alt} />
              <h3>{item.name}</h3>
            </Link>
          ))}
        </div>
      )}
      {equipments.length > 6 && (
        <button onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Скрыть' : 'Смотреть все'}
        </button>
      )}
    </section>
  );
};

export default EquipmentList;