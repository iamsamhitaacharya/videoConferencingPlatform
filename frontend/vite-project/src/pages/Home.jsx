import withAuth  from "../utils/withAuth.jsx";

function Home(){
    return(<>
        <h1>Home</h1>
    </>)    
}
export default withAuth(Home);