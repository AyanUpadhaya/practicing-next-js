import Link from "next/link";
import { Suspense } from "react";

export const metadata = {
  title: "Dashboard Users Page",
  description: "Programming hero next js learning app dashboard users page",
};


// const userData = {
//   id: 1,
//   name: "Leanne Graham",
//   username: "Bret",
//   email: "Sincere@april.biz",
//   address: {
//     street: "Kulas Light",
//     suite: "Apt. 556",
//     city: "Gwenborough",
//     zipcode: "92998-3874",
//     geo: {
//       lat: "-37.3159",
//       lng: "81.1496",
//     },
//   },
//   phone: "1-770-736-8031 x56442",
//   website: "hildegard.org",
//   company: {
//     name: "Romaguera-Crona",
//     catchPhrase: "Multi-layered client-server neural-net",
//     bs: "harness real-time e-markets",
//   },
// };

const UsersList = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div className="mt-3 overflow-x-auto">
      <table className="table">
        {/* head */}
        <thead className="bg-gray-800 text-white">
          <tr>
            <th></th>
            <th>Name</th>
            <th>Email</th>
            <th>Website</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {/* row 1 */}
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <th>{user.id}</th>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.website}</td>
                <td>
                    <Link className="btn btn-primary" href={`/dashboard/users/${user.id}`}>View</Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const UsersPage = () => (
  <main>
    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
      Users Page
    </h1>
    <Suspense
      fallback={
        <div role="status" className="overflow-x-auto">
          Loading users...
        </div>
      }
    >
      <UsersList />
    </Suspense>
  </main>
);

export default UsersPage;
