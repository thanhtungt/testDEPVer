import ErrorPage from "@/components/error/error-page"

export const getServerSideProps = async () => {
  return {
    props: { hideHeader: true },
  }
}

export default function LoginFailedPage(){
  return <ErrorPage errorType="login-failed" />
}