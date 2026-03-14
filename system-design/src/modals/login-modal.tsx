import { LoadingOutlined } from '@ant-design/icons'
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google'
import { Modal, Spin } from 'antd'
import { useState } from 'react'

interface LoginModalProps {
    open: boolean
    onClose: () => void
}

export default function LoginModal({ open, onClose }: LoginModalProps) {
    const [isLoadingGmail, setIsLoadingGmail] = useState(false)

    const handleGoogleSuccess = (credentialResponse: any) => {
        setIsLoadingGmail(true)
        // Handle successful Google login
        console.log('Google login success:', credentialResponse)

        // Store user info in localStorage
        // You'll need to decode the JWT token to get user email
        // For now, we'll just mark as logged in
        localStorage.setItem('userEmail', 'user@example.com')

        setIsLoadingGmail(false)
        onClose()
    }

    const handleGoogleError = () => {
        console.error('Google login failed')
        setIsLoadingGmail(false)
    }

    const disabledStyle = {
        opacity: 0.6,
        pointerEvents: 'none' as const
    }

    return (
        <Modal
            title="Sign In"
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            width={400}
            closable={false}
            maskClosable={false}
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

                <div style={isLoadingGmail ? disabledStyle : {}} className="flex justify-center">
                    <GoogleOAuthProvider clientId="980382913325-bdrojr94hshe8lj8k319janka5t9p6ml.apps.googleusercontent.com">
                        {isLoadingGmail ? (
                            <div className="flex items-center gap-[8px] py-[8px]">
                                <Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
                                <span className="text-gray-600 dark:text-gray-300">Authenticating please wait...</span>
                            </div>
                        ) : (
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={handleGoogleError}
                                useOneTap
                                theme="filled_blue"
                                text="continue_with"
                                shape="rectangular"
                                width="100%"
                            />
                        )}
                    </GoogleOAuthProvider>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                        By signing in, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
        </Modal>
    )
}