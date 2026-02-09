"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function DemoPage() {

    const [loading, setLoading] = useState(false);
    const [loading2, setLoading2] = useState(false);

     
    const handleBlocking = async () => {
        setLoading(true);
        await fetch("/api/demo/blocking", { method: "POST" });
        setLoading(false);
    };
     const handleBackground = async () => {
        setLoading2(true);
        await fetch("/api/demo/background", { method: "POST" });
        setLoading2(false);
    };

    return (
        <div className="p-8 space-x-4">
            <Button disabled={loading} onClick={handleBlocking}> {/* button disabled while loading the page */}
                {loading ? "Loading..." : "Blocking"} {/* if the page is loading show "Loading..." otherwise "Blocking" */}
            </Button>
             <Button disabled={loading2} onClick={handleBackground}> {/* button disabled while loading the page */}
                {loading2 ? "Loading..." : "Background"} {/* if the page is loading show "Loading..." otherwise "Blocking" */}
            </Button>
        </div>
    )
}