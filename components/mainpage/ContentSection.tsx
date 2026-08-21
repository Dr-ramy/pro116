'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ContentSection() {
  const [isExpandedIntro, setIsExpandedIntro] = useState(false);
  const [isExpandedGoals, setIsExpandedGoals] = useState(false);
  const [isExpandedContent, setIsExpandedContent] = useState(false);

  return (
    <div dir="ltr" className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 4: Authors */}
        <Card className="flex flex-col h-full p-0">
          <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
            <CardTitle className="text-base">Authors</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col flex-grow custom-font text-sm sm:text-base p-1">
            <div>
              <strong> Author</strong>
              <br />- Eman Abd El-Azeem Tawfeeq Ali -Master degree in infection prevention and control - Faculty of Nursing - Mansoura University.
              <br />
              <br /><strong> Supervisors</strong>
              <br />- Prof.Dr. Samia Mahmoud Abd El-Mouty - professor of Community health nursing - Faculty of Nursing - Mansoura University
              <br />
              <br />-  Dr. Eman Samy Mohamed Bauomy - Lecturer of Community Health Nursing - Faculty of Nursing - Mansoura University
            </div>
          </CardContent>
        </Card>

        {/* Card 1: Introduction */}
        <Card className="flex flex-col h-full p-0">
          <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
            <CardTitle className="text-base">Introduction</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col flex-grow custom-font text-sm sm:text-base p-1">
            <div>
              <p>
The quality of nursing education significantly impacts the competence of future healthcare professionals. Anthropometric measurements are essential skills for assessing patients’ nutritional and health status. Traditional laboratories have long been the standard for teaching these practical skills. However, technological advancements have introduced virtual laboratories as innovative learning tools. 
                {!isExpandedIntro && <span className="dot"> ...</span>}
                {isExpandedIntro && (
                  <span className="moreText">
Virtual laboratories allow students to practice procedures in a safe, interactive, and flexible environment. The comparison between virtual and traditional methods is crucial to identify the most effective training approach. Prior research suggests that simulation-based learning can enhance skill acquisition and confidence. Yet, evidence on virtual laboratories’ effectiveness in nursing anthropometry remains limited. Understanding the impact of different training methods can guide curriculum development. This study aims to evaluate the effect of training with virtual versus traditional laboratories on nursing students’ anthropometric measurement skills.                
  </span>
                )}
              </p>
            </div>
            <div className="mt-auto flex justify-end pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsExpandedIntro(!isExpandedIntro)}
              >
                {isExpandedIntro ? "Less" : "More"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Goals */}
        <Card className="flex flex-col h-full p-0">
          <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
            <CardTitle className="text-base"> General objectives</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col flex-grow custom-font text-sm sm:text-base p-1">
            <div>
              <p>
                <strong>Aim of the study:</strong>
                <br />- This study aims to evaluate the effectiveness of training with virtual versus traditional laboratories on nursing students&apos; skills in anthropometric measurements..
               <br />
                <strong>Objectives:</strong>
                <br />- To evaluate the effect of virtual versus traditional laboratory training on nursing students’ skills in anthropometric measurements.               
                {!isExpandedGoals && <span className="dot"> ...</span>}
                {isExpandedGoals && (
                  <span className="moreText">
                <br />- To compare nursing students’ skills in anthropometric measurements after receiving virtual and traditional laboratory training. 
                <br />- To assess the effectiveness of virtual and traditional laboratory training in improving nursing students’ skills in anthropometric measurements.
                <br />- To determine the most effective training method for improving nursing students’ skills in anthropometric measurements. 
              </span>
                )}
              </p>
            </div>
            <div className="mt-auto flex justify-end pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsExpandedGoals(!isExpandedGoals)}
              >
                {isExpandedGoals ? "Less" : "More"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Card 3: Content */}
        <Card className="flex flex-col h-full p-0">
          <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
            <CardTitle className="text-base">Content</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col flex-grow custom-font text-sm sm:text-base p-1">
            <div>
              <p>
                <strong> Anthropometry Procedures for children less than 2 years </strong>
                <br />- Weight.
                <br />- Head Circumference.
                <br />- Chest Circumference.
                <br />- Arm Circumference. 
                <br />- Length.            
                <br />
                {!isExpandedContent && <span className="dot"> ...</span>}
                {isExpandedContent && (
                  <span className="moreText">
                    <br />
                    <strong> Anthropometry Procedures for children more than 2 years</strong>
                    <br />- Weight.
                    <br />- Hight.
                  </span>
                )}
              </p>
            </div>

            <div className="mt-auto flex justify-end pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsExpandedContent(!isExpandedContent)}
              >
                {isExpandedContent ? "Less" : "More"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
