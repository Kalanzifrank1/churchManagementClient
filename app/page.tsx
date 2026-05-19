"use client"
import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";
import { Button } from "@/components/ui/button";
import { useGetUsers } from "@/hooks/useUsers";

export default function Home() {
  const { data: users = [], isLoading, isError, error } = useGetUsers()

  if (!users && error) {
    throw new Error("an error occured")
  }

  console.log(users)

  return (
    <div>
      <div>
        <NavBar />
        <Button>Button</Button>
        <div className="divide-y divide-gray-100 dark:divide-zinc-800">
          {users.map((user) => (
            <div key={user.id} className="py-3 flex justify-between items-center text-sm">
              <span className="font-medium">{user.firstName}</span>
              <span className="text-gray-500">{user.email}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
