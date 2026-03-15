import { CheckOutlined, CreditCardOutlined } from '@ant-design/icons'
import { Button, Modal } from 'antd'

interface PricingModalProps {
    open: boolean
    onClose: () => void
}

export default function PricingModal({ open, onClose }: PricingModalProps) {
    const handleCheckout = () => {
        // Redirect to Stripe Checkout page
        window.location.href = 'https://buy.stripe.com/eVq9AUea08gogUb0He7g402'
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
            closable={false}
            maskClosable={false}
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
                        <span className="text-5xl font-bold text-gray-900">$35</span>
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
                    <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                        Secure payment powered by Stripe
                    </p>
                </div>
            </div>
        </Modal>
    )
}