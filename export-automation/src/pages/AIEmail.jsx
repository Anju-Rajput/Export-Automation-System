import { useState } from "react";
import api from "../services/api";

function AIEmail() {

  const [company, setCompany] = useState("");
  const [product, setProduct] = useState("");
  const [email, setEmail] = useState("");

  async function generate() {

    try {

      const response = await api.post("generate-email/", {
        company,
        product,
      });

      setEmail(response.data.email);

    } catch (error) {
      console.log(error);
    }

  }

  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-5">
        AI Email Generator
      </h1>

      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="border p-3 rounded w-full mb-3"
      />

      <input
        type="text"
        placeholder="Product"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        className="border p-3 rounded w-full mb-3"
      />

      <button
        onClick={generate}
        className="bg-blue-600 text-white px-5 py-2 rounded"
      >
        Generate Email
      </button>

      {email && (
        <div className="mt-5 p-4 border rounded bg-gray-50 whitespace-pre-wrap">
          {email}
        </div>
      )}

    </div>

  );
}

export default AIEmail;