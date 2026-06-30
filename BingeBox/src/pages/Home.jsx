import MovieCard from "../components/Moviecard";

function Home(){
    const movies=[
        {id:1,title:'RRR',date:'2021'},
        {id:1,title:'RRR',date:'2021'},
        {id:1,title:'RRR',date:'2021'}
    ]

    const handleOnSubmit=()=>{

    };

    return (
        <div className="home">
            <form onSubmit={handleOnSubmit} className="search-form">
                <input placeholder="Search the movies"  className="search-input"/>
                <button type="submit" className="search-button" >Search</button>
            </form>
        <div className="movie-grid">
           {movies.map((movie)=>(<MovieCard movie={movie}/>))}
        </div>
        </div>
    )
}

export default Home