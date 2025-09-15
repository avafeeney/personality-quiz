import { Link } from "react-router-dom";

export function Header () {
    return (
        <>
        <div className="centered">
        <h1>Which Element Are You?</h1>
        <h2>(based on completely random things)</h2>
        <div>
            <Link to="/" className="padding-right">Home</Link>
            <Link to="/quiz">Quiz</Link>
        </div>
        </div>
        </>
    )
}