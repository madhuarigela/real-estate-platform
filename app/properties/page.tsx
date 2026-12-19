import type {Metadata} from "next";
import {Suspense} from "react";
import Filters from "@/components/filters";
export const metadata:Metadata={title:"Explore properties"};
export default function Properties(){return <><section className="wrap page-intro"><span className="kicker">— THE COLLECTION</span><h1>Find your <em>perfect place.</em></h1><p>Distinctive spaces with character, comfort and possibility.</p></section><section className="wrap listing"><Suspense fallback={<p>Loading properties…</p>}><Filters/></Suspense><p className="demo">All property details and prices are fictional demo content, not offers to sell.</p></section></>}