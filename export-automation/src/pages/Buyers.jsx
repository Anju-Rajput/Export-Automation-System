import { useEffect, useState } from "react";
import api from "../services/api";

function Buyers() {
    const [buyers, setBuyers] = useState([]);
    const [company, setCompany] = useState("");
    const [email, setEmail] = useState("");
    const [search, setSearch] = useState("");
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchBuyers();
    }, []);


    async function fetchBuyers() {
        try {
            setLoading(true);
            const response = await api.get("buyers/");
            setBuyers(response.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    async function addBuyer(e) {
        e.preventDefault();

        if (!company || !email) return;

        try {
            await api.post("buyers/", {
                company,
                email,
                status: "Pending",
            });

            setCompany("");
            setEmail("");

            fetchBuyers();

        } catch (error) {
            console.log(error);
        }
    }

    async function deleteBuyer(id) {

        const confirmDelete = window.confirm(
            "Are you sure?"
        );

        if (!confirmDelete) return;

        await api.delete(`buyers/${id}/`);

        fetchBuyers();

    }
    const filteredBuyers = buyers.filter((buyer) =>
        buyer.company.toLowerCase().includes(search.toLowerCase())
    );
    async function updateBuyer(e) {
        e.preventDefault();

        try {
            await api.put(`buyers/${editId}/`, {
                company,
                email,
                status: "Pending",
            });

            setEditId(null);
            setCompany("");
            setEmail("");

            fetchBuyers();

        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-5">
                Buyer Management
            </h1>

            <form
                onSubmit={editId ? updateBuyer : addBuyer}
                className="bg-white shadow rounded-lg p-5 mb-5"
            >
                <input
                    type="text"
                    placeholder="Search Company..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-2 rounded w-full mb-4"
                />
                <input
                    type="text"
                    placeholder="Company Name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="border p-2 rounded w-full mb-3"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 rounded w-full mb-3"
                />

                <button className="bg-blue-600 text-white px-5 py-2 rounded">
                    {editId ? "Update Buyer" : "Add Buyer"}
                </button>


            </form>

            <table className="w-full bg-white shadow rounded-lg">

                <thead>

                    <tr className="bg-gray-200">
                        <th className="p-3">Company</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {filteredBuyers.length === 0 ? (

                        <tr>
                            <td colSpan="4" className="text-center p-5">
                                No Buyers Found
                            </td>
                        </tr>

                    ) : (

                        filteredBuyers.map((buyer) => (

                            <tr key={buyer.id}>
                                <td>{buyer.company}</td>
                                <td>{buyer.email}</td>
                                <td>{buyer.status}</td>
                                <td>
                                    <button
                                        onClick={() => deleteBuyer(buyer.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                    <button
                                        onClick={() => {
                                            setEditId(buyer.id);
                                            setCompany(buyer.company);
                                            setEmail(buyer.email);
                                        }}
                                        className="bg-yellow-500 ml-3  text-white px-3 py-1 rounded mr-2"
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
}

export default Buyers;