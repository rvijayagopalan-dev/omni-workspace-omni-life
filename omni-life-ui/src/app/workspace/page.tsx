"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
export default function WorkspacePage() {
 const {status}=useSession(); const router=useRouter();
 useEffect(()=>{if(status==="unauthenticated")router.push("/")},[status,router]);
 if(status==="loading")return <div className="min-h-screen grid place-items-center">Loading workspace…</div>;
 if(status!=="authenticated")return null;
 return <main className="min-h-screen bg-slate-50">
  <header className="border-b bg-white"><div className="mx-auto max-w-6xl px-6 py-5"><Link href="/dashboard" className="text-lg font-bold">Omni Workspace</Link><nav className="mt-5 flex gap-7 text-sm"><span className="border-b-2 border-indigo-600 pb-3 font-semibold text-indigo-700">Overview</span><Link href="/workspace/learn/fde" className="pb-3 text-slate-500">Learn</Link></nav></div></header>
  <div className="mx-auto max-w-6xl px-6 py-10"><p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Workspace</p><h1 className="mt-2 text-3xl font-bold">Your learning and execution space</h1><p className="mt-3 max-w-2xl leading-7 text-slate-600">Explore structured learning paths, practical engineering guides and portfolio artifacts.</p>
   <Link href="/workspace/learn/fde" className="mt-8 block max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-indigo-300"><span className="text-xs font-semibold uppercase text-indigo-700">Learn</span><h2 className="mt-4 text-xl font-bold">Forward Deployed Engineering (FDE)</h2><p className="mt-2 leading-6 text-slate-600">Role overview, eight-week study plan, competency map, capstone and learning artifacts.</p><p className="mt-4 text-sm font-semibold text-indigo-700">Continue learning →</p></Link>
  </div></main>;
}