import {auth0} from '@/lib/auth0';

export default async function Home() {
    const session = await auth0.getSession();
    const user = session?.user;

    let secureText = "";

    // Because of the layout redirect, we know user exists here
    if (user) {
        try {
            const {token} = await auth0.getAccessToken();
            const response = await fetch("http://localhost:5056/api/secure-text", {
                headers: { Authorization: `Bearer ${token}` },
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
        <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            
            <div className="bg-content1 rounded-large shadow-small p-6 border border-divider">
                <h2 className="text-xl font-semibold mb-2">Welcome back, {user?.name}!</h2>
                <p className="text-default-500 mb-6">{user?.email}</p>

                <div className="bg-default-100 p-4 rounded-medium">
                    <h3 className="text-sm font-semibold text-default-600 mb-2">Message from Secure .NET Backend:</h3>
                    <p className="font-mono text-sm">{secureText}</p>
                </div>
            </div>
        </div>
    );
}
