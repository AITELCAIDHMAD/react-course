export default {
    async fetch(request) {
        const url = new URL(request.url);

        if (url.pathname === "/health") {
            return new Response("OK");
        }

        if (url.pathname === "/stripe" && request.method === "POST") {
            try {
                const payload = await request.text();
                const signature = request.headers.get("stripe-signature");

                // Parse the event
                const event = JSON.parse(payload);

                // Handle the payment event
                if (event.type === "payment_intent.succeeded") {
                    const paymentIntent = event.data.object;

                    console.log("Payment succeeded:", {
                        id: paymentIntent.id,
                        amount: paymentIntent.amount,
                        currency: paymentIntent.currency,
                        customer: paymentIntent.customer,
                        status: paymentIntent.status
                    });

                    // Add your payment success logic here
                    // e.g., update database, send confirmation email, etc.

                    return Response.json({
                        status: "success",
                        message: "Payment processed successfully",
                        paymentId: paymentIntent.id
                    });
                }

                // Handle other event types if needed
                return Response.json({
                    status: "success",
                    message: "Event received",
                    eventType: event.type
                });

            } catch (error) {
                console.error("Stripe webhook error:", error);
                return Response.json({
                    status: "error",
                    message: error.message
                }, { status: 400 });
            }
        }

        return new Response("Not Found", { status: 404 });
    }
};
