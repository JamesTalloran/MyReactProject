export default function ErrorMessage({ error }) {
    
    if(!error) return null

    return(
        <div>
         <p>{error}</p>
        </div>
    )
}