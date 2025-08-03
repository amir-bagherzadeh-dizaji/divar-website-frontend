import { sendOTP } from "../../services/auth";
import styles from "./SendOTPForm.module.css";

function SendOTPForm({ setStep, mobile, setMobile }) {
  const submitHandler = async (event) => {
    event.preventDefault();
    if (mobile.length !== 11) return;
    const { response, error } = await sendOTP(mobile);
    if (response) setStep(2);
    if (error) console.log(error.message);
    console.log({ response, error });
  };
  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <p>ورود به حساب کاربری</p>
      <span>
        برای استفاده از امکانات دیوار، شمارۀ تلفن همراه خود را وارد کنید. <br />
        کد تأیید به این شماره پیامک خواهد شد.
      </span>
      <label htmlFor="input">شمارۀ تلفن همراه خود را وارد کنید.</label>
      <input
        type="text"
        id="input"
        placeholder="شمارۀ تلفن همراه"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      ></input>
      <button type="submit">ارسال کد تأیید</button>
    </form>
  );
}

export default SendOTPForm;
