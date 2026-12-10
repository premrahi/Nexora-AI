import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./utils/firebase";
import api from "./utils/axios";

const App = () => {

  const handleLogin = async(token ) => {
    try{
      const {data} = await api.post("/auth/login" , {token})
      console.log(data) ;
    }
    catch(e){
      console.log(e); 
    }

  }
  
  const googleLogin = async() => {
    const data = await signInWithPopup(auth , googleProvider) ;
    const token = await data.user.getIdToken() ;
    console.log(token) ;
    await handleLogin(token)

    // console.log(data) ;
  }

  return (
    <div className="h-screen w-screen flex justify-center items-center  bg-black">
      <button className="bg-cyan-400 p-4 w-100 text-3xl h-24" onClick={googleLogin}>
        continue with Google
      </button>
    </div>
  )
}

export default App