"use client";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  //   const { token, loading } = useAuth();
  //   const router = useRouter();

  //   useEffect(() => {
  //     if (loading) return;
  //     router.replace(token ? "/dashboard" : "/login");
  //   }, [token, loading, router]);

  //   return <p className="p-6">Loading...</p>;
  // }

  const { user, loading, logout } = useAuth();

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <h1>Welcome {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </>
  );
}
