"use client"
import { useParams } from 'next/navigation'
import { useUser } from '@/app/provider'
import {supabase} from'@/services/superbaseClient'
import { useEffect, useState } from 'react';
import InterveiwDetailsContainer from './_components/InterveiwDetailsContainer';
import CandidateLIst from './_components/CandidateLIst';

function InterviewDetail() {
    const {interview_id}=useParams();
    const { user } = useUser();
    const [interviewDetail,setInterviewDetail]=useState()
    const [loadError,setLoadError]=useState(false)
    useEffect(()=>{
      user&&GetInterveiwDetail();
    },[user])
    const GetInterveiwDetail=async()=>{
        const result=await supabase.from('interview')
        .select(`jobPosition,jobDescription,type,questionList,created_at,duration,
            interview_id,interview-feedback(userEmail,userName,feedback,created_at)`)
        .eq('userEmail', user?.email)
        .eq('interview_id',interview_id)
        if (result.error) {
            console.error("Failed to load interview details:", result.error)
            setLoadError(true)
            return
        }
        setInterviewDetail(result.data?.[0] ?? null)
    }
  return (
    <div className='mt-5'>
        <h2 className='font-bold text-2xl'>InterviewDetails</h2>
        {loadError && <p role="alert" className="mt-4 text-red-600">Could not load this interview.</p>}
        <InterveiwDetailsContainer interviewDetail={interviewDetail}/>
        <CandidateLIst candidateList={interviewDetail?.['interview-feedback'] ?? []}/>
    </div>
  )
}

export default InterviewDetail