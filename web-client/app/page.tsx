import { auth0 } from '@/lib/auth0';

export default async function Home() {
  const session = await auth0.getSession();
  const user = session?.user;

  return (
    <div>
      <main>
        <h1>Auth0 Next.js SDK v4</h1>

        {user ? (
          <div>
            {user.picture && (
              <img
                src={user.picture}
                alt={user.name || "User avatar"}
              />
            )}
            <h2>Welcome, {user.name}!</h2>
            <p>{user.email}</p>
            <div>
              <a href="/auth/logout">Log Out</a>
            </div>
          </div>
        ) : (
          <div>
            <p>You are not logged in.</p>
            <div>
              <a href="/auth/login">Log In</a>
              <br />
              <a href="/auth/login?screen_hint=signup">Sign Up</a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
