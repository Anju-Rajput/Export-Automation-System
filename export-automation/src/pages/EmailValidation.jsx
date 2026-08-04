import { useState } from "react";
import api from "../services/api";

function EmailValidation() {

  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);

  async function validate() {
    try {
      const response = await api.post("validate-email/", {
        email,
      });

      setResult(response.data);

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-5">
        Email Validation
      </h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-3 rounded w-full"
      />

      <button
        onClick={validate}
        className="bg-blue-600 text-white px-5 py-2 rounded mt-4"
      >
        Validate
      </button>

      {result && (
        <div className="mt-5 p-4 border rounded">

          <p>
            <strong>Email:</strong> {result.email}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {result.valid ? (
              <span className="text-green-600">Valid</span>
            ) : (
              <span className="text-red-600">Invalid</span>
            )}
          </p>

        </div>
      )}

    </div>
  );
}

export default EmailValidation;