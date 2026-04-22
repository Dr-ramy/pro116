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
                <br />- Monitor Early Growth and Development: Precisely track key indicators like weight, length, and head circumference to assess if the child is growing appropriately for their age.
                <br />- Detect Nutritional Risks and Disorders Early: Identify undernutrition (wasting, stunting), overweight, or signs of developmental concerns before they escalate.
                <br />- Support Timely Health Interventions: Enable healthcare providers to recommend early dietary, medical, or social support based on accurate data.                {!isExpandedGoals && <span className="dot"> ...</span>}
                {isExpandedGoals && (
                  <span className="moreText">
              <br />- Ensure Consistency in Growth Assessments: Use standardized methods—especially important in this age group where small measurement errors can have big impacts.
              <br />- Facilitate Parental Guidance: Help caregivers understand their child’s development and empower them with actionable information for care and feeding practices.
              <br />- Build Reliable Public Health Data: Generate quality data for research and policy decisions on infant nutrition, growth standards, and program planning.                  
              <br />- Ensure Accurate Growth Monitoring: Standardized procedures make sure that weight, height, and other body measurements are taken consistently, allowing for reliable comparisons over time.
              <br />- Facilitate Early Detection of Growth Problems: By using precise techniques, even subtle deviations from normal growth patterns can be identified promptly.
              <br />- Support Diagnosis and Clinical Decision-Making: Proper procedures provide dependable data that healthcare professionals rely on to assess nutritional status and determine medical or dietary interventions.
              <br />- Promote Standardization Across Settings: Whether in clinics, schools, or community programs, using consistent anthropometric methods ensures data can be compared and interpreted meaningfully.
              <br />- Improve Data Quality for Research and Public Health: High-quality, standardized data helps inform studies and health policies aimed at improving child health and nutrition outcomes.
              <br />- Educate and Engage Families: When procedures are explained and done respectfully, they can empower parents and caregivers to better understand and support their child’s growth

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
