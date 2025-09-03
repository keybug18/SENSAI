import { redirect } from "next/navigation";
import { industries } from "@/data/industries";
import OnboardingForm from "./_components/onboarding-form";
import { getUserOnboardingStatus } from "@/actions/user";


const onboardingPage = async () => {
  // check if user is already onboarded

  const { isOnboarded } = await getUserOnboardingStatus();

  if(isOnboarded){
    redirect("/dashboard");
  }

  return (
    <main>
      <OnboardingForm industries={industries} />
    </main>
  );
};

export default onboardingPage;
