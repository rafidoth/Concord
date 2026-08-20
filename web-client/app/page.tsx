import {auth0} from '@/lib/auth0';

export default async function Home() {
    const session = await auth0.getSession();
    const user = session?.user;

    let secureText = "";

    // If the user is logged in, grab the access token and call the .NET API
    if (user) {
        try {
            // Automatically handles getting the token (and refreshing it if expired)
            const {token} = await auth0.getAccessToken();
            console.log("THE TOKEN IS:", token.substring(0, 30) + "...");

            // Make the authenticated call to the .NET backend
            const response = await fetch("http://localhost:5056/api/secure-text", {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                // We use no-store just to always fetch the latest during testing
                cache: 'no-store'
            });

            if (response.ok) {
                const data = await response.json();
                secureText = data.text;
            } else {
                secureText = `Error fetching data: ${response.status} ${response.statusText}`;
            }
        } catch (err: any) {
            secureText = `Failed to get access token: ${err.message}`;
        }
    }

    return (
        <div>
            <main>
                <h1>Auth0 Next.js & .NET Integration</h1>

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

                        <div style={{margin: "20px 0", padding: "10px", border: "1px solid black"}}>
                            <h3>Message from Secure .NET Backend:</h3>
                            <p><strong>{secureText}</strong></p>
                        </div>

                        <div>
                            <a href="/auth/logout">Log Out</a>
                        </div>
                    </div>
                ) : (
                    <div>
                        <p>You are not logged in.</p>
                        <div>
                            <a href="/auth/login">Log In</a>
                            <br/>
                            <a href="/auth/login?screen_hint=signup">Sign Up</a>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
