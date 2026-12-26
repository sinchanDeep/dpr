import AuthFormLayout from '@/components/AuthFormLayout/AuthFormLayout'
import SignInCtaSection from '@/components/SignInCtaSection/SignInCtaSection'
import SignInPageHeader from '@/components/SignInPageHeader/SignInPageHeader'
import TextBoxSection from '@/components/TextBoxSection/TextBoxSection'

const SignInScreen = () => {
  return (
    <AuthFormLayout>
        <SignInPageHeader />
        <TextBoxSection />
        <SignInCtaSection />
    </AuthFormLayout>
  )
}

export default SignInScreen