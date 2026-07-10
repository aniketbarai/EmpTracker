import React from "react";
import { useAuth } from "@/context/AuthContext";
import Card from "@/components/common/Card";

const Profile = () => {
  const { user } = useAuth();
  return (
    <Card className="max-w-lg">
      <h2 className="text-lg font-semibold mb-4">My Profile</h2>
      <div className="space-y-2 text-sm">
        <p><span className="text-textlight/60">Name:</span> {user?.name}</p>
        <p><span className="text-textlight/60">Email:</span> {user?.email}</p>
        <p><span className="text-textlight/60">Role:</span> {user?.role}</p>
      </div>
    </Card>
  );
};

export default Profile;
