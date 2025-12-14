export const dynamic = "force-dynamic"; // ⬅ ensures SSR every request (same as getServerSideProps)

export default async function Page({ params }) {
  const { id,courseid } = await params  // get dynamic route params

  // SSR fetch (runs on server)
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos",
    { cache: "no-store" } // ⬅ disable caching (pure SSR)
  );
  const todos = await res.json();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">
        Hello {id} — course {courseid}
      </h1>

      {todos.length === 0 ? (
        <div>...Loading</div>
      ) : (
        todos.map((todo) => (
          <div key={todo.id}>
            <p>
              {todo.id}. {todo.title}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

