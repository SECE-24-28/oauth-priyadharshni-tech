import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { useState } from "react";

function App() {
  const [user, setUser] = useState(null);

  const handleSuccess = (credentialResponse) => {
    const token = credentialResponse.credential;

    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    setUser(payload);
  };

  return (
    <GoogleOAuthProvider clientId="643715555345-qmvv9mn8qulj92miqhmg6n80p0lcusc4.apps.googleusercontent.com">
      <div
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        <h1>OAuth Authentication</h1>

        {!user ? (
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => console.log("Login Failed")}
          />
        ) : (
          <>
            <img
              src={user.picture}
              alt="Profile"
              width="120"
              style={{ borderRadius: "50%" }}
            />

            <h2>{user.name}</h2>

            <p>{user.email}</p>

            <button
              onClick={() => setUser(null)}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;