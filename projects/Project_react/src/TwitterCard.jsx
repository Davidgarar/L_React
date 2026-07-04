export function TwitterCard({ formatUserName, username, name, isFollowing=false }) {
    const Imgsrc = `https://unavatar.io/github/${username}`

    return(
            <article className='tw-card'>
            <header className='tw-card-header'>
                <img className='tw-card-avatar' alt="Avatar" src={Imgsrc}/> 
                <div className='tw-card-info'>
                    <strong>{name}</strong>
                    <span className='tw-card-header-span'>{formatUserName(username)}</span>
                </div>
            </header>

            <aside>
                <button className='tw-card-button'>
                    {isFollowing ? 'Following' : 'Follow'}
                </button>
            </aside>


        </article> 
    )
}