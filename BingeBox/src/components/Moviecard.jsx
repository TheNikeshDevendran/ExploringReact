function MovieCard({movie}){
    function OnFavouriteClick(){
        alert('clicked');
    }

    return <>
    <div className="movie-card">
        <div className="movie-poster">
            <img src="" alt="" />
            <div className="movie-overlay">
                <button className="favourite-btn" onClick={OnFavouriteClick}>
                    🤍
                </button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.date}</p>
        </div>
    </div>
    </>
}

export default MovieCard