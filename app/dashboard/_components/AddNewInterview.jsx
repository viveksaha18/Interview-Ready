"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { chatSession } from "@/utils/GeminiAIModel";
import { LoaderCircle } from "lucide-react";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { v4 as uuidv4 } from "uuid";
import { useUser } from "@clerk/nextjs";
import moment from "moment/moment";
import { useRouter } from "next/navigation";


function AddNewInterview() {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState();
  const [jobDesc, setJobDesc] = useState();
  const [jobExperience, setJobExperience] = useState();
  const [loading, setLoading] = useState(false);
  const [jsonResponse, setJsonResponse] = useState([]);
  const router = useRouter();
  const { user } = useUser();
  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("Form Data:", { jobPosition, jobDesc, jobExperience });
    const InputPrompt = `
      Job Position: ${jobPosition}, 
      Job Description: ${jobDesc}, 
      Years of Experience: ${jobExperience}.
      Generate ${process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT} interview questions 
      along with their answers in **pure JSON** format. 
      Do not include any markdown formatting, backticks, or extra text.
    `;

    try {
      const result = await chatSession.sendMessage(InputPrompt);
      let responseText = await result.response.text();

      //console.log("Raw Response:", responseText);

      // 🧹 Clean response
      let cleaned = responseText
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      let MockJsonResp = JSON.parse(cleaned);
      console.log("Parsed Data:", MockJsonResp);

      setJsonResponse(MockJsonResp);

       const resp=await db.insert(MockInterview)
        .values({
            mockId:uuidv4(),
            jsonMockResp:JSON.stringify(MockJsonResp),
            jobPosition:jobPosition,
            jobDesc:jobDesc,
            jobExperience:jobExperience,
            createdBy:user?.primaryEmailAddress?.emailAddress,
            createdAt:moment().format('DD-MM-yyyy')
        }).returning({mockId:MockInterview.mockId});

        console.log("Inserted ID:",resp)
        if(resp) {
          setOpenDialog(false);
          router.push('/dashboard/interview/'+resp[0].mockId);
        }
    } catch (err) {
      console.error("Error parsing AI response:", err.message);
    }

    setLoading(false);
  };

  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      {/* Trigger */}
      <DialogTrigger asChild>
        <div className="p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all flex flex-col justify-center items-center">
          <h2 className="font-bold text-lg text-center">+ Add New</h2>
        </div>
      </DialogTrigger>

      {/* Dialog Content */}
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            Tell us more about your job
          </DialogTitle>
          <DialogDescription>
            Please fill out the details about your job position, description,
            and years of experience.
          </DialogDescription>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={onSubmit}>
          <div>
            <label>Job Role/Job Position</label>
            <Input
              placeholder="e.g. Frontend Developer"
              className="mt-2 mb-4"
              required
              onChange={(e) => setJobPosition(e.target.value)}
            />
          </div>

          <div>
            <label>Job Description / Tech Stack (In Short)</label>
            <Textarea
              placeholder="e.g. React, Node.js, MongoDB, Tailwind CSS"
              className="mt-2 mb-4"
              required
              onChange={(e) => setJobDesc(e.target.value)}
            />
          </div>

          <div>
            <label>Years of Experience</label>
            <Input
              placeholder="e.g. 5"
              type="number"
              max="60"
              className="mt-2 mb-4"
              required
              onChange={(e) => setJobExperience(e.target.value)}
            />
          </div>

          <div className="flex gap-5 justify-end mt-4">
            <DialogClose asChild>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpenDialog(false)}
              >
                Cancel
              </Button>
            </DialogClose>
            <Button className="cursor-pointer" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin mr-2" />
                  Generating from AI...
                </>
              ) : (
                "Start Interview"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddNewInterview;
