function Landing() {
  return (
    <div>
      {/* Hero Section */}
      <section className="text-white" style={{ backgroundColor: '#EBEBEB' }}>
        <div className="container">
          <div className="row align-items-center min-vh-100 py-5">
            <div className="col-lg-8 mx-auto text-center">
              <div className="mb-5">
                <i className="bi bi-camera-reels display-1 mb-4" style={{color: '#113780'}}></i>
                <h1 className="display-4 fw-bold mb-4" style={{color:'#000000ff'}}>
                  Welcome to <span style={{color: '#113780'}}>Kordim</span>
                </h1>
                <p className="lead fs-4 mb-5 opacity-75" style={{color:'#000000ff'}}>
                  Your personal movie collection manager. Organize, rate, and discover your favorite films.
                </p>
              </div>
              
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                <a 
                  href="/register" 
                  className="btn btn-lg px-5 py-3 fw-semibold"
                  style={{backgroundColor: '#74B4DA'}}
                >
                  <i className="bi bi-rocket-takeoff me-2"></i>
                  Get Started Free
                </a>
                <a 
                  href="/login" 
                  className="btn btn-outline-dark btn-lg px-5 py-3 fw-semibold"
                >
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Sign In
                </a>
              </div>
              
              <div className="mt-5">
                <small className="opacity-75" style={{color:'#000000ff'}}>
                  No credit card required • Start managing your collection in seconds
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5" style={{backgroundColor: '#EBEBEB'}}>
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <h2 className="display-5 fw-bold mb-3" style={{color: '#113780'}}>
                Why Choose Kordim?
              </h2>
              <p className="lead text-dark">
                Everything you need to manage your movie collection effectively
              </p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="feature-icon bg-opacity-10 text-dark rounded-circle mx-auto mb-4" style={{width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#74B4DA'}}>
                    <i className="bi bi-collection-play fs-1"></i>
                  </div>
                  <h4 className="fw-bold mb-3">Manage Movies</h4>
                  <p className="text-muted mb-0">
                    Keep track of all your favorite movies in one organized place with detailed information and custom categories.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="feature-icon bg-opacity-10 text-dark rounded-circle mx-auto mb-4" style={{width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#74B4DA'}}>
                    <i className="bi bi-star-fill fs-1"></i>
                  </div>
                  <h4 className="fw-bold mb-3">Add Ratings</h4>
                  <p className="text-muted mb-0">
                    Store your personal ratings, reviews, and notes for each movie. Never forget what you thought about a film again.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="feature-icon bg-opacity-10 text-dark rounded-circle mx-auto mb-4" style={{width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#74B4DA'}}>
                    <i className="bi bi-phone fs-1"></i>
                  </div>
                  <h4 className="fw-bold mb-3">Easy Access</h4>
                  <p className="text-muted mb-0">
                    Access your movie collection from anywhere, anytime. Your personal library is always at your fingertips.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 text-white" style={{backgroundColor: '#EBEBEB'}}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h2 className="display-6 fw-bold mb-4 text-dark">
                Ready to Organize Your Movie Collection?
              </h2>
              <a 
                href="/register" 
                className="btn btn-lg px-5 py-3 fw-semibold"
                style={{backgroundColor: '#74B4DA'}}
              >
                <i className="bi bi-lightning-charge me-2"></i>
                Start Your Collection Now
              </a>
              <div className="mt-3">
                <small className="opacity-75 text-dark">
                  Free forever • No hidden fees • Setup in 30 seconds
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;