import AdminLogin from "@/components/admin/AdminLogin";
import type {Metadata} from "next";
export const metadata:Metadata={title:"Admin dashboard",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
export default function AdminPage(){return <AdminLogin/>}
