import Link from "next/link";
export default function NotFound() {
  return (<div className="wrap narrow"><h1>Page not found</h1><p><Link href="/shop/">Browse our products</Link></p></div>);
}
