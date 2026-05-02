import { exportToCSV } from "../utils/exportCSV";

export default function LeadTable({ leads }) {
  const sendWhatsApp = (phone) => {
    if (!phone || phone === "N/A") return;

    const msg = "Hi, I can help grow your business with a website.";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
  };

  return (
    <div>
      {leads.length > 0 && (
        <button
          onClick={() => exportToCSV(leads)}
          className="mb-3 bg-green-500 text-white px-3 py-2"
        >
          Export CSV
        </button>
      )}

      <table className="w-full border">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Rating</th>
            <th>Website</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((l, i) => (
            <tr key={i}>
              <td>{l.name}</td>
              <td>{l.phone}</td>
              <td>{l.rating}</td>
              <td>{l.website}</td>
              <td>
                <button
                  onClick={() => sendWhatsApp(l.phone)}
                  className="bg-blue-400 text-white px-2 py-1"
                >
                  WhatsApp
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}