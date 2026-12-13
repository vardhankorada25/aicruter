import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

function CandidateFeedbackDialog({candidate}) {
    const feedback=candidate?.feedback?.feedback
    const ratings = feedback?.rating ?? {}
    const scores = [
      Number(ratings.technicalSkills) || 0,
      Number(ratings.communication) || 0,
      Number(ratings.problemSolving) || 0,
      Number(ratings.experience) || 0,
    ]
    const totalRating = (scores.reduce((total, score) => total + score, 0) / scores.length).toFixed(1)
    const recommended = feedback?.recommendation === 'YES'
  return (
   <Dialog>
  <DialogTrigger asChild>
     <Button variant='outline' className='text-primary cursor-pointer'>View Report</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Feedback</DialogTitle>
      <DialogDescription asChild>
         <div className='mt-5'>
            <div className='flex justify-between items-center'>
            <div className='flex items-center gap-5'>
                        <h2 className='bg-primary p-3 px-4.5 font-bold text-white rounded-full'>
                          {candidate.userName?.[0] || ''}
                        </h2>
                        <div>
                          <h2 className='font-bold'>{candidate?.userName}</h2>
                          <h2 className='text-sm text-gray-500'>
                            {candidate?.userEmail}
                          </h2>
                        </div>
                      </div>
                      <div className='flex gap-3 items-center'>
                        <h2 className='text-primary text-2xl font-bold'>{totalRating}/10</h2>
            </div>
            </div>
            <div className='mt-5'>
                <h2 className='font-bold'>Skills Assesment</h2>
                <div className='mt-3 grid grid-cols-2 gap-10'>
                    <div>
                        <h2 className='flex justify-between'>Technical skills <span>{ratings.technicalSkills ?? 0}/10</span></h2>
                        <Progress value={scores[0] * 10} className='mt-1'/>
                    </div>
                    <div>
                        <h2 className='flex justify-between'>Communication<span>{feedback?.rating?.communication}/10</span></h2>
                        <Progress value={scores[1] * 10} className='mt-1'/>
                    </div>
                    <div>
                        <h2 className='flex justify-between'>Problem solving<span>{ratings.problemSolving ?? 0}/10</span></h2>
                        <Progress value={scores[2] * 10} className='mt-1'/>
                    </div>
                    <div>
                        <h2 className='flex justify-between'>Experience <span>{ratings.experience ?? 0}/10</span></h2>
                        <Progress value={scores[3] * 10} className='mt-1'/>
                    </div>
                </div>
            </div>
            <div className='mt-5'>
                <h2 className='font-bold'>Perfomance Summary</h2>
                <div className='p-5 bg-secondary my-3 rounded-md'>
                <p>{feedback?.summary || 'No performance summary was generated.'}</p>
                </div>
            </div>
            <div className={`p-5 flex mt-10 items-center justify-between rounded-md ${recommended?'bg-green-100':'bg-red-100'}`}>
                <div>
                <h2 className={`font-bold ${recommended?'text-green-700':'text-red-700'}`}>Recommendation: {recommended ? 'Yes' : 'No'}</h2>
                <p className={`${recommended?'text-green-700':'text-red-700'}`}>{feedback?.recommendationMessage}</p>
                </div>
            </div>
         </div>
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
  )
}

export default CandidateFeedbackDialog