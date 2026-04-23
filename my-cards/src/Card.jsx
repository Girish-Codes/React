import profile from './assets/Girish.jpg'

function Card() {
    return(
        <div className="card">
            <img className = "card-image" src={profile} alt="Profile Picture" />
            <h2 className='title'>Girish</h2>
            <p className='text'>I'm Learning React Js....</p>
        </div>
    );
}

export default Card