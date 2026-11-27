import { setSingleCompany } from '@/redux/companySlice';
import { setAllJobs } from '@/redux/jobSlice';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';

const useGetCompanyById = (companyId) => {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(setSingleCompany(null));
        const fetchSingleCompany = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`,{withCredentials:true});
                if(res.data.success){
                    dispatch(setSingleCompany(res.data.company));
                }
            } catch (error) {
    dispatch(setSingleCompany(null));
    toast.error(error.response?.data?.message || "Unauthorized access", {
    id: "company-access-error"
});
}
        }
        fetchSingleCompany();
    },[companyId , dispatch])
}

export default useGetCompanyById
