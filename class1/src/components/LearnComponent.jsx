export function LearnComponent(){
    const names=['Nikesh','John','Mike','Sara']
    {/* its a fragment tag through which we can return multiple child at once  */}
    return <>
            <h1>Hello Welcome to react</h1>
            <h4>Lets explore the react components...</h4>
            <ul>
            {names.map((name,index)=>(<li key={index}>{name}</li>))}
            </ul>
          </>
}
