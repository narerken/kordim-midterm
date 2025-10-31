import { useState, useEffect } from 'react';
import { api } from '../services/api';
import MovieForm from '../components/MovieForm';

function Home({ token }) {
  const [movies, setMovies] = useState([]);
  const [editingMovie, setEditingMovie] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [moviesPerPage] = useState(5);

  useEffect(() => {
    loadMovies();
  }, [token]);

  const normalizeMovie = (movie) => {
    if (!movie) return null;

    return {
      id: movie.ID || movie.id,
      title: movie.Title || movie.title,
      year: movie.Year || movie.year,
      director: movie.Director || movie.director || '',
      rating: movie.Rating || movie.rating,
      description: movie.Description || movie.description || '',
      genre: movie.Genre || movie.genre || '',
      posterURL: movie.PosterURL || movie.posterURL || '',
      userID: movie.UserID || movie.userID,
      createdAt: movie.CreatedAt || movie.createdAt,
      updatedAt: movie.UpdatedAt || movie.updatedAt
    };
  };

  const loadMovies = async () => {
    try {
      setLoading(true);
      const moviesData = await api.getMovies(token);

      let moviesArray = [];

      if (Array.isArray(moviesData)) {
        moviesArray = moviesData.map(normalizeMovie).filter(Boolean);
      } else if (moviesData && Array.isArray(moviesData.movies)) {
        moviesArray = moviesData.movies.map(normalizeMovie).filter(Boolean);
      } else if (moviesData && moviesData.data) {
        const data = Array.isArray(moviesData.data) ? moviesData.data : [moviesData.data];
        moviesArray = data.map(normalizeMovie).filter(Boolean);
      } else if (moviesData) {
        const normalized = normalizeMovie(moviesData);
        moviesArray = normalized ? [normalized] : [];
      }

      setMovies(moviesArray);
      setCurrentPage(1);

    } catch (err) {
      console.error('Error loading movies:', err);
      setError(`Failed to load movies: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const indexOfLastMovie = currentPage * moviesPerPage;
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
  const currentMovies = movies.slice(indexOfFirstMovie, indexOfLastMovie);
  const totalPages = Math.ceil(movies.length / moviesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleCreateMovie = async (movieData) => {
    try {
      setError('');
      setSuccess('');
      setLoading(true);

      await api.createMovie(movieData, token);
      setSuccess('Movie created successfully!');
      await loadMovies();

    } catch (err) {
      console.error('Error creating movie:', err);
      setError(`Failed to create movie: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateMovie = async (movieData) => {
    try {
      setError('');
      setSuccess('');
      setLoading(true);

      await api.updateMovie(editingMovie.id, movieData, token);
      setSuccess('Movie updated successfully!');
      setEditingMovie(null);
      await loadMovies();
    } catch (err) {
      console.error('Error updating movie:', err);
      setError(`Failed to update movie: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMovie = async (id) => {
    try {
      setError('');
      setSuccess('');

      if (window.confirm('Are you sure you want to delete this movie?')) {
        await api.deleteMovie(id, token);
        setSuccess('Movie deleted successfully!');
        await loadMovies();
      }
    } catch (err) {
      console.error('Error deleting movie:', err);
      setError(`Failed to delete movie: ${err.message}`);
    }
  };

  const startEdit = (movie) => {
    setEditingMovie(movie);
    setError('');
    setSuccess('');
  };

  const cancelEdit = () => {
    setEditingMovie(null);
  };

  const safeDisplay = (value, defaultValue = 'Not specified') => {
    if (value === null || value === undefined || value === '') {
      return defaultValue;
    }
    return value;
  };

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'success';
    if (rating >= 6) return 'warning';
    return 'danger';
  };

  const getPosterUrl = (posterURL) => {
    if (!posterURL) return '/images/default.jpg';
    
    if (posterURL.startsWith('http')) return posterURL;
    
    return `http://localhost:8080${posterURL}`;
  };

  const handleImageError = (e) => {
    console.log('Image failed to load, using default poster');
    e.target.src = '/images/default.jpg';
    e.target.style.display = 'block'; 
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return pageNumbers;
  };

  return (
    <div style={{ backgroundColor: '#EBEBEB', minHeight: '100vh' }}>
      <div className="container py-4">
        {/* Header */}
        <div className="row align-items-center mb-4">
          <div className="col">
            <h1 className="display-5 fw-bold" style={{ color: '#113780' }}>
              <i className="bi bi-collection-play me-3"></i>
              My Movie Collection
            </h1>
            <p className="text-dark">Manage your personal movie library</p>
          </div>
          <div className="col-auto">
            <button
              onClick={loadMovies}
              className="btn btn-outline"
              style={{ color: '#113780' }}
              disabled={loading}
            >
              <i className="bi bi-arrow-clockwise me-2"></i>
              Refresh
            </button>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError('')}
            ></button>
          </div>
        )}

        {success && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            <i className="bi bi-check-circle-fill me-2"></i>
            {success}
            <button
              type="button"
              className="btn-close"
              onClick={() => setSuccess('')}
            ></button>
          </div>
        )}

        <div className="row">
          {/* Movie Form Column */}
          <div className="col-lg-5 col-xl-4 mb-4">
            <MovieForm
              onSubmit={editingMovie ? handleUpdateMovie : handleCreateMovie}
              initialData={editingMovie || {}}
              buttonText={editingMovie ? 'Update Movie' : 'Create Movie'}
              disabled={loading}
            />
            {editingMovie && (
              <div className="d-grid mt-2">
                <button
                  onClick={cancelEdit}
                  className="btn btn-outline-primary"
                  disabled={loading}
                >
                  <i className="bi bi-x-circle me-2"></i>
                  Cancel Edit
                </button>
              </div>
            )}
          </div>

          {/* Movie List Column */}
          <div className="col-lg-7 col-xl-8">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="card-title mb-0">
                    <i className="bi bi-film me-2"></i>
                    My Movies
                    <span className="badge ms-2" style={{ backgroundColor: '#113780', color: '#ffffffff' }}>
                      {movies.length} total
                    </span>
                    <span className="badge bg-secondary ms-2">
                      Page {currentPage} of {totalPages}
                    </span>
                  </h5>
                  {movies.length > 0 && (
                    <span className="text-muted small">
                      {loading ? 'Updating...' : `Showing ${currentMovies.length} of ${movies.length}`}
                    </span>
                  )}
                </div>
              </div>

              <div className="card-body p-0">
                {loading && movies.length === 0 ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary mb-3" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="text-muted">Loading your movies...</p>
                  </div>
                ) : movies.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-inbox display-1 text-muted mb-3"></i>
                    <h5 className="text-muted">No movies yet</h5>
                    <p className="text-muted mb-0">Add your first movie to get started!</p>
                  </div>
                ) : (
                  <>
                    <div className="list-group list-group-flush">
                      {currentMovies.map((movie, index) => {
                        const posterUrl = getPosterUrl(movie.posterURL);
                        return (
                          <div key={movie.id || index} className="list-group-item border-0 py-4">
                            <div className="row align-items-start">
                              {/* Poster Column*/}
                              <div className="col-auto mb-3 mb-md-0">
                                <img
                                  src={posterUrl}
                                  alt={`${movie.title} poster`}
                                  className="img-fluid rounded shadow-sm"
                                  style={{
                                    width: '120px',
                                    height: '180px',
                                    objectFit: 'cover',
                                    border: '1px solid #dee2e6'
                                  }}
                                  onError={handleImageError}
                                />
                              </div>

                              <div className="col">
                                <div className="d-flex align-items-start mb-2">
                                  <h5 className="mb-0 me-2">
                                    {safeDisplay(movie.title, 'Untitled Movie')}
                                  </h5>
                                  {movie.year && (
                                    <span className="badge text-dark fs-6" style={{ backgroundColor: '#74B4DA' }}>
                                      {movie.year}
                                    </span>
                                  )}
                                </div>

                                <div className="row g-2 mb-3">
                                  {movie.director && (
                                    <div className="col-auto">
                                      <span className="text-muted">
                                        <i className="bi bi-person me-1"></i>
                                        {safeDisplay(movie.director)}
                                      </span>
                                    </div>
                                  )}
                                  {movie.genre && (
                                    <div className="col-auto">
                                      <span className="text-muted">
                                        <i className="bi bi-tag me-1"></i>
                                        {safeDisplay(movie.genre)}
                                      </span>
                                    </div>
                                  )}
                                </div>

                                {movie.rating && (
                                  <div className="mb-2">
                                    <span className={`badge bg-${getRatingColor(movie.rating)} me-2`}>
                                      <i className="bi bi-star-fill me-1"></i>
                                      {movie.rating}/10
                                    </span>
                                  </div>
                                )}

                                {movie.description && (
                                  <p className="text-muted mb-0">
                                    <i className="bi bi-chat-quote me-1"></i>
                                    {movie.description}
                                  </p>
                                )}
                              </div>

                              <div className="col-auto">
                                <div className="btn-group btn-group-sm" role="group">
                                  <button
                                    onClick={() => startEdit(movie)}
                                    className="btn btn-outline-dark"
                                    disabled={loading}
                                    title="Edit movie"
                                  >
                                    <i className="bi bi-pencil" style={{ color: '#2A323F' }}></i>
                                  </button>
                                  <button
                                    onClick={() => handleDeleteMovie(movie.id)}
                                    className="btn btn-outline-danger"
                                    disabled={loading}
                                    title="Delete movie"
                                  >
                                    <i className="bi bi-trash"></i>
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Created date */}
                            <div className="mt-2">
                              <small className="text-muted">
                                <i className="bi bi-clock me-1"></i>
                                Added {new Date(movie.createdAt).toLocaleDateString()}
                              </small>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="card-footer bg-white border-0 py-3">
                        <nav aria-label="Movie pagination">
                          <ul className="pagination justify-content-center mb-0">
                            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                              <button
                                className="page-link"
                                onClick={prevPage}
                                disabled={currentPage === 1}
                                style={{
                                  color: '#000000ff',
                                  outline: 'none', 
                                  boxShadow: 'none'
                                }}
                              >
                                <i className="bi bi-chevron-left"></i>
                              </button>
                            </li>

                            {getPageNumbers().map(number => (
                              <li key={number} className={`page-item ${currentPage === number ? 'active' : ''}`}>
                                <button
                                  className="page-link"
                                  onClick={() => paginate(number)}
                                  style={{
                                    backgroundColor: currentPage === number ? '#74B4DA' : '',
                                    borderColor: currentPage === number ? '#74B4DA' : '',
                                    color: '#2A323F',
                                    outline: 'none',
                                    boxShadow: 'none'
                                  }}
                                >
                                  {number}
                                </button>
                              </li>
                            ))}

                            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                              <button
                                className="page-link"
                                onClick={nextPage}
                                disabled={currentPage === totalPages}
                                style={{
                                  color: '#000000ff',
                                  outline: 'none', 
                                  boxShadow: 'none'
                                }}
                              >
                                <i className="bi bi-chevron-right"></i>
                              </button>
                            </li>
                          </ul>
                        </nav>

                        <div className="text-center mt-2">
                          <small className="text-muted">
                            Showing {indexOfFirstMovie + 1}-{Math.min(indexOfLastMovie, movies.length)} of {movies.length} movies
                          </small>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;