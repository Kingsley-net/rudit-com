import { createServerSupabaseClient } from "@/utils/supabaseServer";

export default async function DashboardPage() {
  // 1. Create server-side Supabase client
  const supabase = createServerSupabaseClient();

  // 2. Get currently logged-in user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    // If not logged in, redirect to login page
    return (
      <div className="p-10">
        <h1>You are not logged in.</h1>
        <a href="/login" className="text-blue-500 underline">Go to login</a>
      </div>
    );
  }

  // 3. Fetch the school profile linked to this user
  const { data: school, error } = await supabase
    .from("schools")
    .select("*")
    .eq("id", user.id)   // ID = user id
    .single();

  if (error) {
    return (
      <div className="p-10">
        <h1>Error loading school data.</h1>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div className="p-10 space-y-8">

      <h1 className="text-3xl font-bold">Rudit Dashboard</h1>
      <p className="text-gray-600">Welcome back, {school.school_name}</p>

      <div className="border rounded-xl p-6 bg-white shadow-lg max-w-xl">

        <h2 className="text-xl font-semibold mb-4">School Profile</h2>

        <div className="space-y-3">
          <p><strong>School Name:</strong> {school.school_name}</p>
          <p><strong>Username:</strong> {school.username}</p>
          <p><strong>Email:</strong> {school.email}</p>
          <p><strong>Joined:</strong> {new Date(school.created_at).toLocaleString()}</p>
        </div>
      </div>

    </div>
  );
}
