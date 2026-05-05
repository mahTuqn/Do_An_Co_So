import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteCookie } from "../../cookieUtils/cookieUtils";
import { useEffect } from "react";
import { checkLogin } from "../../action/action";

function Logout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  deleteCookie();

  useEffect(() => {
    dispatch(checkLogin(false));
    navigate("/");
  });
  return <></>;
}

export default Logout;
