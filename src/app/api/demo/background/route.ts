//POST localhost:3000/api/demo/background
import { inngest } from "@/inngest/client";

export async function POST() {
    await inngest.send({
        name: "demo/genrate",
        data: {},
});

    return Response.json({ stauts: "started" });
}

