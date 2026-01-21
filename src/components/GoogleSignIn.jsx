// const GoogleSignIn = () => {
//   const handleSignIn = () => {
//     // Fake sign-in (frontend)
//     localStorage.setItem("user", JSON.stringify({ name: "stylishgraphica" }));
//   };

//   return (
//     <button
//       onClick={handleSignIn}
//       className="px-4 py-2 bg-cyan-500 text-black rounded-lg font-medium hover:bg-cyan-400"
//     >
//       Sign in with Google
//     </button>
//   );
// };

// export default GoogleSignIn;

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const GoogleSignIn = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignIn = () => {
    // Fake Google user
    const fakeGoogleUser = {
      name: "stylishgraphica",
      email: "stylish@gmail.com",
      avatar: "https://i.pravatar.cc/150?img=12",
    };

    login(fakeGoogleUser);

    // Redirect after sign-in
    navigate("/");
  };

  return (
    <button
      onClick={handleSignIn}
      className="px-4 py-2 bg-cyan-500 text-black rounded-lg font-medium hover:bg-cyan-400"
    >
      Sign in with Google
    </button>
  );
};

export default GoogleSignIn;

