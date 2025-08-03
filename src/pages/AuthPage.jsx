import { useState } from "react";
import CheckOTPForm from "../components/templates/CheckOTPForm";
import SendOTPForm from "../components/templates/SendOTPForm";

function AuthPage() {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");

  return (
    <div>
      {step === 1 && (
        <SendOTPForm
          step={step}
          setStep={setStep}
          mobile={mobile}
          setMobile={setMobile}
          code={code}
          setCode={setCode}
        />
      )}
      {step === 2 && (
        <CheckOTPForm
          step={step}
          setStep={setStep}
          mobile={mobile}
          setMobile={setMobile}
          code={code}
          setCode={setCode}
        />
      )}
    </div>
  );
}

export default AuthPage;
