import {NextResponse} from "next/server";
export async function POST(){return NextResponse.json({error:"Direct lead submission is not configured. Please use the email enquiry flow."},{status:501})}