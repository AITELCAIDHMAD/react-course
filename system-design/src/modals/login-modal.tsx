import { GoogleOutlined } from '@ant-design/icons'
import { Button, Modal } from 'antd'

interface LoginModalProps {
    open: boolean
    onClose: () => void
}

export default function LoginModal({ open, onClose }: LoginModalProps) {
    const handleGoogleLogin = () => {
        // Initialize Google OAuth2 flow
        const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
        const redirectUri = `${window.location.origin}/auth/callback`
        const scope = 'email profile'

        const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
            `client_id=${clientId}&` +
            `redirect_uri=${encodeURIComponent(redirectUri)}&` +
            `response_type=code&` +
            `scope=${encodeURIComponent(scope)}&` +
            `access_type=offline&` +
            `prompt=consent`

        window.location.href = authUrl
    }

    return (
        <Modal
            title="Sign In"
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            width={400}
        >
            <div className="py-6">
                <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Welcome to System Design
                    </h3>
                    <p className="text-sm text-gray-600">
                        Sign in to access premium content and save your progress
                    </p>
                </div>

                <Button
                    type="primary"
                    size="large"
                    icon={<GoogleOutlined />}
                    onClick={handleGoogleLogin}
                    className="w-full"
                    style={{ height: '48px' }}
                >
                    Continue with Google
                </Button>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                        By signing in, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
        </Modal>
    )
}