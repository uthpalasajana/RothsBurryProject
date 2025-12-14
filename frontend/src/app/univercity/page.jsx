import Link from "next/link";
export const revalidate = 10; // ISR (Increamental static regenaration ) karanne me code line eken..meka variable ekak nemei
                              // 10s sarayak site eke content load wenawa ethakam thiyana deval static so anawashsha widihata load karanne na
export default function Page() {
  const uni = [
    { id: 1, name: "MalaysiaUniversity" },
    { id: 2, name: "UKUniversity" },
    { id: 3, name: "MoratuwaUniversity" },
  ];

      console.log("⏳ Regenerating page at:", new Date().toISOString());


  return (


    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Universities</h1>

      <ul>
        {uni.map((u) => (
          <li key={u.id} className="mb-2">
            <Link
              href={`/univercity/${u.id}`}
              className="text-blue-600 hover:underline"
            >
              {u.name}
            </Link>
          </li>
        ))}
      </ul>

      <p className="text-gray-500">
        Generated at: {new Date().toLocaleTimeString()}
      </p>
    </div>
  );
}