import React from 'react'
import moment from 'moment'
import { Button } from '@/components/ui/button'
import { ArrowRight, Copy, Send } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'
function InterviewCard({interview , viewDetail=false}) {
  const getUrl = () => new URL(`/interview/${interview?.interview_id}`, window.location.origin).toString()

  const Copylink = async () => {
    try {
      await navigator.clipboard.writeText(getUrl())
      toast.success('Interview link copied')
    } catch {
      toast.error('Unable to copy the interview link')
    }
  }

  const onSend = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent('AI interview invitation')}&body=${encodeURIComponent(getUrl())}`
  }

  return (
    <div className='p-5 bg-white rounded-lg border'>
      <div className='flex items-center justify-between'>
        <div className='h-[40px] w-[40px] bg-primary rounded-full'></div>
        <h2 className='text-sm'>{moment(interview?.created_at).format('DD MMM yyyy')}</h2>
      </div>
      <h2 className='mt-3 font-bold text-lg'>{interview?.jobPosition}</h2>
      <h2 className='mt-2 flex justify-between text-gray-500'>{interview?.duration} min
        {/* <span className='text-green-700'> {interview[interview-feedback]?.length} candidate</span> */}
      </h2>
      {!viewDetail?<div className='flex gap-3 mt-5'>
        <Button variant={'outline'}  onClick={Copylink} className='cursor-pointer'><Copy /> Copylink</Button>
        <Button onClick={onSend} className='cursor-pointer'><Send /> send</Button>
      </div>
      : 
      <Link href={'/schedule-interview/'+interview?.interview_id+"/details"}>
      <Button className='mt-5 w-full' variant={'outline'}> View Detail <ArrowRight /></Button>
      </Link>
      }
    </div>
  )
}

export default InterviewCard
