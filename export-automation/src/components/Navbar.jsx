import { useNavigate } from "react-router-dom";


function Navbar(){
const navigate = useNavigate();

 function logout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/");
  }

return(

<div className="bg-white shadow p-5 flex justify-between">

<h2 className="text-2xl font-bold">
Dashboard
</h2>

<div>

Welcome Admin

</div>
 <div>
      <button onClick={logout}>
        Logout
      </button>
    </div>

</div>

)

}

export default Navbar;