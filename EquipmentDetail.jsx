import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const EquipmentDetail = () => {
  const { id } = useParams();
  const [equipment, setEquipment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://recensa.ru/api/equipments/')
      .then(res => res.json())
      .then(data => {
        const item = data.find(eq => eq.id === parseInt(id));
        setEquipment(item);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Загрузка...</p>;
  if (!equipment) return <p>Оборудование не найдено</p>;

  return (
    <div>
      <h1>{equipment.name}</h1>
      <div dangerouslySetInnerHTML={{ __html: equipment.description }} />
    </div>
  );
};

export default EquipmentDetail;