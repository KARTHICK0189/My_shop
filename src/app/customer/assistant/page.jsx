"use client";
import ChatBox from "@/components/ChatBox";

export default function Assistant() {
  return (
    <>
      <h2>உதவியாளர் / Help Assistant</h2>
      <p className="muted">Ungal adagu, vatti, mudhirvu thethi pathi kelungal. Idhu AI, ungal data-vai mattum paarkkum. Mukkiyamaana vishayathukku kadaiyai thodarbu kollunga.</p>
      <ChatBox url="/me/ai/chat/"
        welcome="வணக்கம்! உங்கள் அடகு பற்றி என்ன தெரிந்துகொள்ள வேண்டும்?"
        hints={["என் அடகு எப்போ முடியும்?", "இப்போ திருப்ப எவ்வளவு கட்டணும்?", "இதுவரை எவ்வளவு வட்டி கட்டியிருக்கேன்?"]} />
    </>
  );
}
