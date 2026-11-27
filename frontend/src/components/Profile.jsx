import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs '

// const skills = ["Html", "Css", "Javascript", "Reactjs"]
const isResume = true;

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const { user } = useSelector(store => store.auth);

    return (
        <div>
            <Navbar />
            <div className='max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8'>
                <div className='flex justify-between'>
                    <div className='flex items-center gap-4'>
                        <Avatar className="h-24 w-24">
                            <AvatarImage src="data:image/png;base64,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"
                                alt="profile"
                            />
                        </Avatar>
                        <div>
                            <h1 className='font-medium text-xl'>{user?.fullname}</h1>
                            <p>{user?.profile?.bio}</p>
                        </div>
                    </div>
                    <Button onClick={() => setOpen(true)} className="text-right" variant='outline'><Pen /></Button>
                </div>

                <div className='my-5'>
                    <div className='flex items-center gap-3 my-2'>
                        <Mail />
                        <span>{user?.email}</span>

                    </div>
                    <div className='flex items-center gap-3 my-2'>
                        <Contact />
                        <span>{user?.phoneNumber}</span>
                    </div>
                </div>
                <div className='my-5'>
                    <h1>Skill</h1>
                    <div className='flex items-center gap-1'>
                        {
                            user?.profile?.skills.length != 0 ? user?.profile?.skills.map((item, index) => <Badge key={index}>{item}</Badge>) : <span>NA</span>
                        }
                    </div>
                </div>
                <div className='grid w-full max-w-sm items-center gap-1.5'>
                    <Label className="text-md font-bold">Resume</Label>
                    {
                        isResume ? <a target='blank' href={user?.profile?.resume} className='text-blue-500 w-full hover:underline cursor-pointer'>{user?.profile?.resumeOriginalName}</a> : <span>NA</span>
                    }
                </div>
            </div>
            <div className='max-w-4xl mx-auto bg-white rounded-2xl'>
                <h1 className='font-bold text-lg my-5'>Applied Job</h1>

                <AppliedJobTable />
            </div>
            <UpdateProfileDialog open={open} setOpen={setOpen} />
        </div>
    )
}

export default Profile
