import { AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <div className="card w-full max-w-md mx-4" style={{maxWidth: '400px', padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
        <div className="flex mb-4 gap-2 items-center">
          <AlertCircle className="h-8 w-8 text-red-500" style={{color: '#ef4444', marginRight: '10px'}} />
          <h1 className="text-2xl font-bold text-gray-900" style={{margin: 0}}>404 Page Not Found</h1>
        </div>

        <p className="mt-4 text-sm text-gray-600">
          Did you forget to add the page to the router?
        </p>
        <Link href="/">
            <a style={{display: 'inline-block', marginTop: '20px', color: '#2563eb', textDecoration: 'none'}}>Return to Home</a>
        </Link>
      </div>
    </div>
  );
}
