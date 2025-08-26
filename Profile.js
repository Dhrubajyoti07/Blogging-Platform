import React, { useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

const Profile = () => {
  const { user } = useSelector((state) => state.auth); // ✅ gets logged-in user
  const [activeTab, setActiveTab] = useState("overview");

  // Profile update form state
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    bio: user?.bio || "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ✅ Handle profile update
  const handleUpdateProfile = (e) => {
    e.preventDefault();
    // TODO: Call backend API -> PUT /api/users/:id
    console.log("Profile update payload:", formData);
    toast.success("Profile updated successfully (mock)");
  };

  // ✅ Handle password change
  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    // TODO: Call backend API -> PUT /api/users/:id/password
    console.log("Password change payload:", passwordData);
    toast.success("Password changed successfully (mock)");
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Profile header */}
      <div className="flex items-center gap-6 mb-8">
        <img
          src={user?.avatar || "/default-avatar.png"}
          alt="Profile"
          className="w-20 h-20 rounded-full border"
        />
        <div>
          <h1 className="text-2xl font-bold">{user?.firstName} {user?.lastName}</h1>
          <p className="text-gray-600">{user?.email}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b mb-6">
        <button
          onClick={() => setActiveTab("overview")}
          className={`pb-2 px-4 ${activeTab === "overview" ? "border-b-2 border-blue-600 font-semibold" : "text-gray-600"}`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab("posts")}
          className={`pb-2 px-4 ${activeTab === "posts" ? "border-b-2 border-blue-600 font-semibold" : "text-gray-600"}`}
        >
          My Posts
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`pb-2 px-4 ${activeTab === "settings" ? "border-b-2 border-blue-600 font-semibold" : "text-gray-600"}`}
        >
          Settings
        </button>
      </div>

      {/* Overview tab */}
      {activeTab === "overview" && (
        <div>
          <h2 className="text-xl font-bold mb-4">About Me</h2>
          <p className="text-gray-700">{user?.bio || "No bio added yet."}</p>
        </div>
      )}

      {/* Posts tab */}
      {activeTab === "posts" && (
        <div>
          <h2 className="text-xl font-bold mb-4">My Posts</h2>
          <p className="text-gray-700">Here you can show the list of user’s posts.</p>
          {/* TODO: Map user posts here */}
        </div>
      )}

      {/* Settings tab */}
      {activeTab === "settings" && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>

          <div className="space-y-6">
            {/* Profile Update Form */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h3>
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio
                  </label>
                  <textarea
                    rows="4"
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Update Profile
                </button>
              </form>
            </div>

            {/* Change Password Form */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h3>
              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  Change Password
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
