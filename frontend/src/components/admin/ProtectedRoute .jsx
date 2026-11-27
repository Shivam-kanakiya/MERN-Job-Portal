import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const { user } = useSelector(store => store.auth);

    // const navigate = useNavigate();

    // useEffect(() => {
    //     if (user === null || user.role !== 'recruiter') {
    //         navigate("/");
    //     }
    // }, []);
    if (!user || user.role !== "recruiter") {
    return <Navigate to="/" replace />;
}

    return (
        <>
            {children}
        </>
    );
};

export default ProtectedRoute;