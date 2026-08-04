const buyers = [
  {
    id: 1,
    company: "ABC Pvt Ltd",
    email: "abc@gmail.com",
    status: "Valid",
  },
  {
    id: 2,
    company: "XYZ Industries",
    email: "xyz@gmail.com",
    status: "Pending",
  },
  {
    id: 3,
    company: "Global Export",
    email: "global@gmail.com",
    status: "Sent",
  },
];

function BuyerTable() {
  return (
    <div className="bg-white rounded-lg shadow p-5 mt-5">

      <h2 className="text-xl font-bold mb-4">
        Recent Buyers
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left p-2">Company</th>
            <th className="text-left p-2">Email</th>
            <th className="text-left p-2">Status</th>

          </tr>

        </thead>

        <tbody>

          {buyers.map((buyer) => (

            <tr key={buyer.id} className="border-b">

              <td className="p-2">{buyer.company}</td>
              <td className="p-2">{buyer.email}</td>
              <td className="p-2">{buyer.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default BuyerTable;