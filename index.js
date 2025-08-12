import{ moviesData} from"./data.js";

// console.log(moviesData)

const moodRadios=document.getElementById("mood-radios")
const getMovieBtn=document.getElementById("get-movie-btn")
const movieModal=document.getElementById("movie-modal")
const movieModalInner=document.getElementById("movie-modal-inner")
const MoviesOnlyOptions=document.getElementById("classics-only-option")
const movieModalCloseBtn=document.getElementById("movie-modal-close-btn")



movieModalCloseBtn.addEventListener("click",function(){
    movieModal.style.display="none"
})

// console.log(getMovieBtn)

function getMoodArray(movies){
    const moodArray=[];

    for(let movie of movies){
        for(let mood of movie.moodTags){


            if(!moodArray.includes(mood)){
                moodArray.push(mood);
            }
        }
    }
    return moodArray
}

function rendermoodRadios(movies){
    let radioItems="";
    const moods=getMoodArray(movies)

    for(let mood of moods ){
        radioItems+=`<div class="radio">
                        <input type="radio" id="${mood}" value="${mood}" name="moods" />
                        <label for="${mood}">${mood}</label>
    
                     </div>`
    }

    moodRadios.innerHTML=radioItems;

}

rendermoodRadios(moviesData)


moodRadios.addEventListener("change",highLightCheckedOption)

function highLightCheckedOption(e){
    const radios=document.getElementsByClassName("radio")

    for(let radio of radios){
        radio.classList.remove("highlight")
    }

    document.getElementById(e.target.id).parentElement.classList.add("highlight")
}

getMovieBtn.addEventListener("click",renderMovie)

function renderMovie(){
    const movieObject=getSingleMovieObject();

    movieModalInner.innerHTML=`<img class="movie-poster" src= "${movieObject.poster}" />
                                <h3 class="movie-title">${movieObject.title}</h3>
                                <div class="movie-details">
                                    <p> Year: ${movieObject.year}</p>
                                    <p>Rating:${movieObject.rating}</p>
                                </div>
                                <p class="movie-genre">${movieObject.genre}</p>`
    

    console.log(movieObject.poster)

    movieModal.style.display="flex"
}


function getSingleMovieObject(){
    const moviesArray=getMatchingMoviesArray();

    if(moviesArray.length===1){
        return moviesArray[0]
    }
    else{
        const randomNumber = Math.floor(Math.random() * moviesArray.length);
        return moviesArray[randomNumber];
    }
}


function getMatchingMoviesArray(){
    if(document.querySelector(`input[type="radio"]:checked`)){
            const isMovie=MoviesOnlyOptions.Checked;

            const selectedMovie=document.querySelector(`input[type="radio"]:checked`).value

            const matchingMovieArray=moviesData.filter(function(movie){
                if (isMovie) {
                    return movie.moodTags.includes(selectedMovie) && movie.isMovie === true;
                } 
                else {
                    return movie.moodTags.includes(selectedMovie);
                }
            })

            return matchingMovieArray;
    }
}