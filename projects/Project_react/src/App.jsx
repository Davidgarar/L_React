import './App.css'
import { TwitterCard } from './TwitterCard'

export function App(){
    const Format = (userName) => `@${userName}`
    return(
        <section className="App">
            <TwitterCard formatUserName={Format} isFollowing={true} username="davidgarar" name="David García" />
            <TwitterCard formatUserName={Format} username="midudev" name="Miguel" />
        </section>
    )
}
    