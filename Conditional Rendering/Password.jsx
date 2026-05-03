import InvalidPassword from "./InvalidPassword";
import ValidPassword from "./ValidPassword";
//!31-03-26
const Password = ({ isPasswordValid }) => {
  // if (isPasswordValid) {
  //   return <ValidPassword />;
  // } else {
  //   return <InvalidPassword />;
  // }
  return <> {isPasswordValid ? <ValidPassword /> : <InvalidPassword />}</>;
};

export default Password;
