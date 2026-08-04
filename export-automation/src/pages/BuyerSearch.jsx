import { useState } from "react";
import api from "../services/api";

function BuyerSearch() {

    const [website,setWebsite]=useState("");

    const [emails,setEmails]=useState([]);

    async function search(){

        const response=await api.post(
        "extract-email/",
        {
            website
        });

        setEmails(response.data.emails);

    }

    return(

<div className="p-6">

<input

value={website}

onChange={(e)=>setWebsite(e.target.value)}

placeholder="https://company.com"

className="border p-2 rounded w-full"

/>

<button

onClick={search}

className="bg-blue-600 text-white mt-3 px-5 py-2 rounded"

>

Extract Email

</button>

<div className="mt-5">

{

emails.map((email,index)=>(

<p key={index}>{email}</p>

))

}

</div>

</div>

)

}

export default BuyerSearch;