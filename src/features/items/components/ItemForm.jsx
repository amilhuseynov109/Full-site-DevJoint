import { useState } from 'react';
import { useItems } from '../context/ItemContext';

export const ItemForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const { addItem } = useItems();

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Başlıq tələb olunur';
    if (!description.trim()) newErrors.description = 'Təsvir tələb olunur';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    addItem({ title, description });
    setTitle('');
    setDescription('');
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <h3>Yeni Element Əlavə Et (Optimistic UI)</h3>
      <div className="form-group">
        <input
          type="text"
          placeholder="Başlıq..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Təsvir..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && <span className="error-text">{errors.description}</span>}
      </div>

      <button type="submit" className="btn-primary">
        Əlavə et
      </button>
    </form>
  );
};