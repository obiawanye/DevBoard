import { useSignIn } from "@clerk/react"
import { FcGoogle } from "react-icons/fc"
import { FaGithub } from "react-icons/fa"

function SignIn() {
    const { signIn } = useSignIn()

    const signInWithGoogle = async () => {
        try {
            await signIn.sso({
                strategy: "oauth_google",
                redirectCallbackUrl: "/sso-callback",
                redirectUrl: "/"
            })
        } catch (error) {
            console.error("Google sign-in failed:", error)
        }
    }

    const signInWithGithub = async () => {
        try {
            await signIn.sso({
                strategy: "oauth_github",
                redirectCallbackUrl: "/sso-callback",
                redirectUrl: "/"
            })
        } catch (error) {
            console.error("Github sign-in failed:", error)
        }
    }

    return (
        <main className="min-h-screen">
            {/* Main Content */}
            <section className="flex w-full min-h-screen font-inter">

                {/* Left Half */}
                <div className="bg-[#0E131C] w-1/2">
                    <h4 className="justify-start mt-[48px] ml-[52px] text-[#FFFFFF] font-inter font-[700] text-[22px]">
                        DevBoard
                    </h4>

                    <h1 className="mt-[205px] ml-[52px] text-[42px] text-[#FFFFFF] font-[700]">
                        Ship better software,
                    </h1>

                    <h1 className="ml-[52px] text-[42px] text-[#FFFFFF] font-[700]">
                        together
                    </h1>

                    <h5 className="ml-[52px] mt-[27px] text-[17px] text-[#B8C2D1] font-[400]">
                        Manage projects, track issues, and keep your
                    </h5>

                    <h5 className="ml-[52px] text-[17px] text-[#B8C2D1] font-[400]">
                        development workflow organized in one place.
                    </h5>

                    <h6 className="ml-[52px] mt-[300px] mb-[10px] text-[13px] text-[#808CA1] font-[400]">
                        Brought to you by Obichukwu Awanye
                    </h6>
                </div>

                {/* Right Half */}
                <div className="bg-[#F6F7FA] w-1/2">
                    <h2 className="ml-[130px] mt-[205px] text-[30px] text-[#171C24] font-[700]">
                        Welcome back
                    </h2>

                    <h6 className="ml-[130px] text-[15px] text-[#666E7A] font-[400]">
                        Sign in to continue to your workspace.
                    </h6>

                    <button
                        onClick={signInWithGoogle}
                        className="flex items-center justify-center gap-2 ml-[130px] mt-[80px] border border-[#DEE3EB] bg-[#FFFFFF] rounded-[10px] w-[320px] h-[55px] hover:bg-[#F8F9FB]"
                    >
                        <FcGoogle className="text-[20px]" />
                        Continue with Google
                    </button>

                    <button
                        onClick={signInWithGithub}
                        className="flex items-center justify-center gap-2 ml-[130px] mt-[11px] border border-[#DEE3EB] bg-[#FFFFFF] rounded-[10px] w-[320px] h-[55px] hover:bg-[#F8F9FB]"
                    >
                        <FaGithub className="text-[20px]" />
                        Continue with Github
                    </button>
                </div>

            </section>
        </main>
    )
}

export default SignIn