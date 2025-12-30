import { useRouteError } from "react-router-dom";

const Error = () => {
  const errorResponse = useRouteError();
  console.log(errorResponse);
  return (
    <h3>{`${errorResponse.status} ${errorResponse.error.message} (${errorResponse.statusText})`}</h3>
  );
};
export default Error;
