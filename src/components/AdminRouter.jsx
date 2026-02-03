import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../App';

function AdminRouter({ children }) {
    const { userRole } = useContext(AuthContext);

    if (userRole !== 'admin') {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default AdminRouter;