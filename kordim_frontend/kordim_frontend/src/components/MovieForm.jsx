import { useState, useRef } from 'react';

function MovieForm({ onSubmit, initialData = {}, buttonText = "Create Movie", disabled = false }) {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    year: initialData.year || '',
    director: initialData.director || '',
    rating: initialData.rating || '',
    genre: initialData.genre || '',
    poster: null,
  });
  
  const [posterPreview, setPosterPreview] = useState(initialData.posterURL || '');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, GIF, WebP)');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }

      setFormData({
        ...formData,
        poster: file,
      });

      const reader = new FileReader();
      reader.onload = (e) => {
        setPosterPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePoster = () => {
    setFormData({
      ...formData,
      poster: null,
    });
    setPosterPreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const uploadPoster = async (file, token) => {
    const formData = new FormData();
    formData.append('poster', file);

    const response = await fetch('/api/upload/poster', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload poster');
    }

    const data = await response.json();
    return data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Please enter a movie title');
      return;
    }

    setUploading(true);

    try {
      const submitData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        year: formData.year ? parseInt(formData.year) : null,
        director: formData.director.trim(),
        rating: formData.rating ? parseFloat(formData.rating) : null,
        genre: formData.genre.trim(),
      };

      if (formData.poster) {
        const token = localStorage.getItem('token');
        const posterUrl = await uploadPoster(formData.poster, token);
        submitData.posterURL = posterUrl;
      } else if (initialData.posterURL && !posterPreview) {
        submitData.posterURL = '';
      }

      Object.keys(submitData).forEach(key => {
        if (submitData[key] === null || submitData[key] === '' || submitData[key] === undefined) {
          delete submitData[key];
        }
      });

      console.log('Submitting movie data:', submitData);
      await onSubmit(submitData);
      
      if (!initialData.id) {
        setFormData({
          title: '',
          description: '',
          year: '',
          director: '',
          rating: '',
          genre: '',
          poster: null,
        });
        setPosterPreview('');
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    } catch (error) {
      console.error('Error uploading poster:', error);
      alert('Failed to upload poster. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const isProcessing = disabled || uploading;

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header" style={{backgroundColor: '#74B4DA', color: '#2A323F'}}>
        <h5 className="card-title mb-0">
          <i className="bi bi-film me-2"></i>
          {buttonText}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          {/* Poster Upload */}
          <div className="mb-4">
            <label className="form-label fw-semibold d-block">
              <i className="bi bi-image me-2"></i>
              Movie Poster
            </label>
            
            {/* Poster Preview */}
            {(posterPreview || initialData.posterURL) && (
              <div className="text-center mb-3">
                <div className="position-relative d-inline-block">
                  <img 
                    src={posterPreview || initialData.posterURL} 
                    alt="Poster preview" 
                    className="img-fluid rounded shadow-sm"
                    style={{ maxHeight: '200px', maxWidth: '100%' }}
                  />
                  <button
                    type="button"
                    className="btn btn-danger btn-sm position-absolute top-0 end-0 m-1"
                    onClick={handleRemovePoster}
                    disabled={isProcessing}
                  >
                    <i className="bi bi-x"></i>
                  </button>
                </div>
              </div>
            )}

            {/* File Input */}
            <div className="input-group">
              <input
                type="file"
                ref={fileInputRef}
                className="form-control"
                accept="image/jpeg, image/jpg, image/png, image/gif, image/webp"
                onChange={handleFileChange}
                disabled={isProcessing}
              />
            </div>
            <div className="form-text">
              <i className="bi bi-info-circle me-1"></i>
              Supported formats: JPEG, PNG, GIF, WebP (Max 5MB)
            </div>
          </div>

          {/* Title */}
          <div className="mb-3">
            <label htmlFor="title" className="form-label fw-semibold">
              Title <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-control"
              placeholder="Enter movie title"
              value={formData.title}
              onChange={handleChange}
              required
              disabled={isProcessing}
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <label htmlFor="description" className="form-label fw-semibold">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              className="form-control"
              placeholder="Enter movie description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              disabled={isProcessing}
            />
          </div>

          <div className="row">
            {/* Year */}
            <div className="col-md-6 mb-3">
              <label htmlFor="year" className="form-label fw-semibold">
                Release Year
              </label>
              <input
                type="number"
                id="year"
                name="year"
                className="form-control"
                placeholder="2024"
                value={formData.year}
                onChange={handleChange}
                min="1900"
                max="2030"
                disabled={isProcessing}
              />
            </div>

            {/* Rating */}
            <div className="col-md-6 mb-3">
              <label htmlFor="rating" className="form-label fw-semibold">
                Rating
              </label>
              <div className="input-group">
                <input
                  type="number"
                  id="rating"
                  name="rating"
                  className="form-control"
                  placeholder="0-10"
                  value={formData.rating}
                  onChange={handleChange}
                  min="0"
                  max="10"
                  step="0.1"
                  disabled={isProcessing}
                />
                <span className="input-group-text">/10</span>
              </div>
            </div>
          </div>

          <div className="row">
            {/* Director */}
            <div className="col-md-6 mb-3">
              <label htmlFor="director" className="form-label fw-semibold">
                Director
              </label>
              <input
                type="text"
                id="director"
                name="director"
                className="form-control"
                placeholder="Director name"
                value={formData.director}
                onChange={handleChange}
                disabled={isProcessing}
              />
            </div>

            {/* Genre */}
            <div className="col-md-6 mb-3">
              <label htmlFor="genre" className="form-label fw-semibold">
                Genre
              </label>
              <input
                type="text"
                id="genre"
                name="genre"
                className="form-control"
                placeholder="Movie genre"
                value={formData.genre}
                onChange={handleChange}
                disabled={isProcessing}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="d-grid">
            <button 
              type="submit" 
              className="btn btn-lg"
              style={{backgroundColor: '#74B4DA'}}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  {uploading ? 'Uploading...' : 'Processing...'}
                </>
              ) : (
                <>
                  <i className="bi bi-plus-circle me-2"></i>
                  {buttonText}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MovieForm;