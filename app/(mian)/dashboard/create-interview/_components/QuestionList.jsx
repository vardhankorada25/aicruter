import { Button } from "@/components/ui/button";
import axios from "axios";
import { Loader2, Loader2Icon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import QuestionListContainer from './QuestionListContainer'
import { supabase } from "@/services/superbaseClient"
import { useUser } from "@/app/provider";
import { v4 as uuidv4 } from 'uuid';

function QuestionList({ formData , onCreateLink}) {
  const [loading, setLoading] = useState(false);
  const [questionsList, setQuestionsList] = useState(null);
  const {user, setUser}=useUser();
  const [saveLoading, setSaveLoading] = useState(false);

  useEffect(() => {
    if (formData) {
      GenerateQuestionList();
    }
  }, [formData]); 

  const GenerateQuestionList = async () => {
    setLoading(true);
    try {
      setQuestionsList(null);
      const { data } = await axios.post("/api/ai-model", formData);
      const content = data.content?.replace(/```(?:json)?\s*/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(content);
      if (!Array.isArray(parsed.interviewQuestions) || parsed.interviewQuestions.length === 0) {
        throw new Error("The generated response did not contain interview questions");
      }
      setQuestionsList(parsed.interviewQuestions);
    } catch (e) {
      console.error("Error generating questions:", e);
      toast.error("Failed to generate questions. Please try again.");
    } finally {
      setLoading(false);
    }
  };


const onFinish=async ()=>{
  if (!questionsList?.length || !user?.email) {
    toast.error("Generate questions and sign in before creating an interview.");
    return;
  }
  const credits = Number(user.credits);
  if (!Number.isInteger(credits) || credits < 1) {
    toast.error("You do not have enough credits to create an interview.");
    return;
  }
  setSaveLoading(true);
  const interview_id=uuidv4();
  try {
         const { error: insertError } = await supabase
          .from('interview')
          .insert([
            { ...formData,
              questionList:questionsList,
              userEmail:user?.email,
              interview_id:interview_id
             },
          ])
          .select()

          if (insertError) throw insertError
          const { data: updatedUser, error: updateError } = await supabase
              .from('users')
              .update({ credits: credits - 1 })
              .eq('email', user.email)
              .eq('credits', credits)
              .select()
          if (updateError || !updatedUser?.length) {
            const { error: rollbackError } = await supabase
              .from('interview')
              .delete()
              .eq('interview_id', interview_id)
              .eq('userEmail', user.email)
            if (rollbackError) console.error("Failed to roll back interview after credit update failure:", rollbackError)
            throw updateError || new Error("Your credits changed. Refresh and try again.")
          }
          setUser({ ...user, credits: credits - 1 })
          onCreateLink(interview_id, questionsList.length)
  } catch (error) {
    console.error("Failed to create interview:", error)
    toast.error("Unable to create the interview. Please try again.")
  } finally {
    setSaveLoading(false)
  }
    }

  return (
  <div>
    {loading && (
      <div className="p-5 bg-blue-100 rounded-xl border border-gray-100 flex gap-5 items-center">
        <Loader2Icon className="animate-spin" />
        <div>
          <h2>Generating Questions...</h2>
          <p>Our AI is crafting personalized questions based on your job position</p>
        </div>
      </div>
    )}

    {questionsList && (
      <div>
           <QuestionListContainer questionsList={questionsList}/>
      </div>
    )}
<div className="flex justify-end mt-10">
    <Button onClick={onFinish} disabled={saveLoading || loading || !questionsList?.length}>
      {saveLoading &&  <Loader2 className='animate-spin '/>}
      Create interview link and Finish</Button>
</div>

  </div>
);

}

export default QuestionList;