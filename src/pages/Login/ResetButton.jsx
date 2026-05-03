import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase";
import { toast } from "react-toastify";

const ResetButton = ({ email }) => {
    const handleReset = () => {
       sendPasswordResetEmail(auth, email)
       .then(() => toast.info("Şifre sıfırlama epostası gönderildi. Mailinizi kontrol edin")
    )
    .catch(err => toast.error("Bir hata oluştu" + err.code))
    };
  return ( 
  <button onClick={handleReset} className="text-red-500s">Şifrenizimi unuttunuz</button>
  )
}

export default ResetButton
