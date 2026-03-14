import { CheckOutlined, CreditCardOutlined } from '@ant-design/icons'
import { Button, Modal } from 'antd'

interface PricingModalProps {
    open: boolean
    onClose: () => void
}

export default function PricingModal({ open, onClose }: PricingModalProps) {
    const handleCheckout = async () => {
        try {
            // TODO: Replace with your actual Stripe publishable key
            const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

            // Create checkout session
            const response = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    priceId: 'price_lifetime_access', // Replace with your Stripe price ID
                }),
            })

            const { sessionId } = await response.json()

            // Redirect to Stripe Checkout
            const stripe = (window as any).Stripe(stripePublishableKey)
            await stripe.redirectToCheckout({ sessionId })
        } catch (error) {
            console.error('Error during checkout:', error)
            // Handle error (show notification, etc.)
        }
    }

    const features = [
        'Access to all system design concepts',
        'Beginner to Expert level content',
        'Regular updates and new topics',
        'No recurring fees',
        'Lifetime access',
        'Learn at your own pace',
    ]

    return (
        <Modal
            title={null}
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            width={500}
        >
            <div className="py-6">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Lifetime Access
                    </h2>
                    <p className="text-gray-600">
                        One-time payment. Forever yours.
                    </p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-8 mb-6 text-center">
                    <div className="mb-4">
                        <span className="text-5xl font-bold text-gray-900">$20</span>
                    </div>
                    <p className="text-sm text-gray-600 font-medium">
                        One-time payment • Lifetime access
                    </p>
                </div>

                <div className="mb-8">
                    <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
                        What's Included
                    </h3>
                    <ul className="space-y-3">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                                <CheckOutlined className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                                <span className="text-gray-700">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <Button
                    type="primary"
                    size="large"
                    icon={<CreditCardOutlined />}
                    onClick={handleCheckout}
                    className="w-full bg-green-600 hover:bg-green-700"
                    style={{ height: '48px' }}
                >
                    Get Lifetime Access
                </Button>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                        Secure payment powered by Stripe
                    </p>
                </div>
            </div>
        </Modal>
    )
}