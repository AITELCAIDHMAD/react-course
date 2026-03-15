import { LoadingOutlined } from '@ant-design/icons';
import FingerprintJS from '@fingerprintjs/fingerprintjs';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { Modal, Spin } from 'antd';
import { jwtDecode } from 'jwt-decode';
import { useState } from 'react';
import { saveUserData } from './fetchServer';


export interface UserData {
    _id?: string
    userName: string
    userEmail: string
    userAvatar?: string
    browserId: string
    isPaid?: boolean
    paidAt?: string
}

interface LoginModalProps {
    open: boolean
    onClose: () => void
    onSuccess: ({ isPaid }: { isPaid: boolean }) => void
}


const getFingerprint = async () => {
    const fingerprint = await FingerprintJS.load()
    const result = await fingerprint.get()
    const borwserId = result.visitorId

    return borwserId
}




export default function LoginModal({ open, onClose, onSuccess }: LoginModalProps) {
    const [isLoadingGmail, setIsLoadingGmail] = useState(false)

    const handleGoogleSuccess = async (credentialResponse: any) => {
        setIsLoadingGmail(true)
        // Handle successful Google login
        console.log('Google login success:', credentialResponse)

        const decoded: any = jwtDecode(credentialResponse.credential)
        const userData: UserData = {
            userName: decoded.name,
            userEmail: decoded.email,
            userAvatar: decoded.picture,
            browserId: await getFingerprint(),
        }

        const savedUserData = await saveUserData(userData)
        console.log('Saved user data:', savedUserData)

        localStorage.setItem('userEmail', savedUserData.userEmail)
        localStorage.setItem('_id', savedUserData._id || '')
        localStorage.setItem('browserId', savedUserData.browserId)
        localStorage.setItem('isPaid', savedUserData.isPaid ? 'true' : 'false')
        localStorage.setItem('userName', savedUserData.userName)

        setIsLoadingGmail(false)
        onClose()
        onSuccess({
            isPaid: savedUserData?.isPaid || true,
        } as { isPaid: boolean })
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
                    <GoogleOAuthProvider clientId="22267248470-3hajsi7qn6h6unmvmaev272s9oj1tt35.apps.googleusercontent.com">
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