import { useNavigate } from "react-router-dom";
import { checkOTP } from "../../services/auth";
import { setCookie } from "../../utils/cookie";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../../services/user";
import styles from "./CheckOTPForm.module.css";

function CheckOTPForm({ step, setStep, mobile, setMobile, code, setCode }) {
  const navigate = useNavigate();
  const { data, isLoading, error } = useQuery(["profile"], getProfile);
  const submitHandler = async (event) => {
    event.preventDefault();
    if (code.lendth !== 5) return;
    const { response, error } = await checkOTP(mobile, code);
    if (response) {
      setCookie(response.data);
      navigate("/");
    }
    if (error) console.log(error.response.data.message);
  };
  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <p>تأیید کد پیامک‌شده</p>
      <span>کد ارسال‌شده به شمارۀ «{mobile}» را وارد کنید</span>
      <label htmlFor="input">کد تأیید را وارد کنید.</label>
      <input
        type="text"
        id="input"
        placeholder="کد تأیید"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      ></input>
      <button type="submit">ورود</button>
      <button onClick={() => setStep(1)} className={styles.backButton}>تغییر شمارۀ تلفن همراه</button>
    </form>
  );
}

export default CheckOTPForm;
