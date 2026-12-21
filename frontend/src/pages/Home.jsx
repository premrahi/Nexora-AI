import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../utils/firebase";
import api from "../utils/axios";
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../../redux/userSlice";
import Sidebar from "../components/Sidebar";
import Chat from "../components/Chat";
import Artifact from "../components/Artifact";

const Home = () => {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch() ;
  // console.log(userData); 

  const handleLogin = async (token) => {
    try {
      const { data } = await api.post("/api/auth/login", { token });
      console.log(data);
      dispatch(setUserData(data)) ;
    } catch (e) {
      console.log(e.response?.status, e.response?.data);
    }
  };

  const googleLogin = async () => {
    const data = await signInWithPopup(auth, googleProvider);
    const token = await data.user.getIdToken();
    console.log(token);
    await handleLogin(token);

    // console.log(data) ;
  };

  return (
    <div className="h-screen  flex bg-[#0d0f14]   text-white overflow-hidden">



      <Sidebar />
      <Chat />
      <Artifact />



      {!userData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-[340px] bg-[#13151c] border border-white/[0.08]  rounded-2xl p-7 flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h2 className="text-[17px] font-semibold text-slate-100 tracking-tight">
                Welcome to{" "}
                <span className="text-xl text-pink-300/95">Nexora AI</span>,
                Intelligence of Next Generation
              </h2>
              <p className="text-[13px] text-slate-500 ">
                Please login to continue using the app.{" "}
              </p>
            </div>
            <button
              className="w-full flex item-center justify-center gap-3 py-[11px] rounded-xl text-sm font-medium text-black/60  hover:bg-gray-400 bg-white transition-all duration-150 cursor-pointer"
              onClick={googleLogin}
            >
              <FcGoogle size={15} className="text-white" />
              Continue with Google
            </button>
          </div>
        </div>
      )}


    </div>
  );
};

export default Home;
