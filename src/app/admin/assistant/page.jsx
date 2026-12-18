"use client";
import ChatBox from "@/components/ChatBox";

export default function Assistant() {
  return (
    <div className="aipage">
      <div className="aihead">
        <div className="aiicon">✨</div>
        <div>
          <h2>AI உதவியாளர்</h2>
        </div>
      </div>
      <ChatBox url="/admin/ai/chat/" tall
        welcome={"வணக்கம்! 👋 நான் உங்கள் AI உதவியாளர்.\n* கடை பற்றி: due ஆன அடகு, வசூல், customer ID (7 digit) / ரசீது எண் (6 digit) சொன்னால் விவரம்\n* பொதுவாக: இன்றைய தங்க விலை, கணக்கு, கடிதம், செய்திகள்... எதுவும் கேளுங்கள்"}
        hints={["இன்றைய 22 கேரட் தங்க விலை என்ன?", "இன்னைக்கு due ஆன அடகு யாரு?", "இந்த மாத வசூல் எவ்வளவு?", "50000 ரூபாய்க்கு 2.5% வட்டி 6 மாதம் எவ்வளவு?", "Overdue ஆனவங்களுக்கு SMS எழுதிக் கொடு"]} />
    </div>
  );
}
