import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ProductViewer } from '../three/ProductViewer';
import { SceneWrapper } from '../ui/SceneWrapper';

interface Message {
  id: string;
  senderName: string;
  text: string;
  sentAt: string;
  configSnapshot?: any;
}

interface CollaborationSceneProps {
  shareId?: string;
  onNext: () => void;
  onPrev: () => void;
}

export function CollaborationScene({ shareId = 'default_collab', onNext, onPrev }: CollaborationSceneProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      senderName: 'CLIENT CO-CREATOR',
      text: 'Sharing The Meridian configuration. Let me know what you think of this layout!',
      sentAt: 'Today, 14:32',
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [activeFabricHex, setActiveFabricHex] = useState('#D9CFC0'); // Ivory Linen default
  const [activeWoodHex, setActiveWoodHex] = useState('#C4A882'); // Natural Oak default
  const [sessionDetail, setSessionDetail] = useState<any>(null);

  // Trigger Walnut transformation at 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      // Add partner feedback message
      const walnutMessage: Message = {
        id: 'm2',
        senderName: 'FATIMA MALIK (PARTNER)',
        text: 'How about Walnut instead? I feel it anchors the living room floor beautifully.',
        sentAt: 'Today, 14:38',
      };
      setMessages((prev) => [...prev, walnutMessage]);
      // Update wood finish color hex to American Walnut
      setActiveWoodHex('#7A5C3D');
    }, 4000);

    const timer2 = setTimeout(() => {
      const confirmationMessage: Message = {
        id: 'm3',
        senderName: 'FATIMA MALIK (PARTNER)',
        text: 'Looks perfect with this fabric!',
        sentAt: 'Today, 14:41',
      };
      setMessages((prev) => [...prev, confirmationMessage]);
    }, 8500);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, []);

  // Real API retrieval when shareId is present
  useEffect(() => {
    if (shareId && shareId !== 'default_collab') {
      fetch(`/api/collaborate/${shareId}`)
        .then((res) => res.json())
        .then((res) => {
          if (res.success) {
            setSessionDetail(res.data);
            if (res.data.configuration) {
              setActiveFabricHex(res.data.configuration.fabric.colorHex);
              setActiveWoodHex(res.data.configuration.woodFinish.colorHex);
            }
            if (res.data.messages && res.data.messages.length > 0) {
              // Convert stored timestamp to friendly text
              const loadedMessages = res.data.messages.map((m: any, idx: number) => ({
                id: m.id || `msg_${idx}`,
                senderName: m.senderName.toUpperCase(),
                text: m.text,
                sentAt: new Date(m.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              }));
              setMessages(loadedMessages);
            }
          }
        })
        .catch((err) => console.error('Failed to load active collaboration session:', err));
    }
  }, [shareId]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const myName = 'CLIENT CO-CREATOR';
    const newMessageText = inputMessage;
    setInputMessage('');

    // Append client-side instantly
    const localMsg: Message = {
      id: Math.random().toString(),
      senderName: myName,
      text: newMessageText,
      sentAt: 'Just now',
    };
    setMessages((prev) => [...prev, localMsg]);

    // Send to API if real session is running
    if (shareId && shareId !== 'default_collab') {
      try {
        await fetch(`/api/collaborate/${shareId}/message`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            senderName: myName,
            text: newMessageText,
          }),
        });
      } catch (err) {
        console.error('Failed to write message to API thread:', err);
      }
    }
  };

  return (
    <SceneWrapper theme="light" className="min-h-screen p-6 md:p-12 lg:p-16 flex flex-col justify-between">
      
      {/* Session Title Bar */}
      <div className="flex justify-between items-center border-b-2 border-[#1a1a1a] pb-6">
        <div>
          <span className="text-[10px] font-display tracking-[0.3em] text-[#ea580c] uppercase font-black">
            Interactive Collaboration
          </span>
          <h2 className="text-3xl font-display font-black text-[#1a1a1a] uppercase tracking-tighter mt-1">
            Session: Co-design Thread
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c] animate-pulse" />
          <span className="text-xs font-mono font-black text-[#1a1a1a] uppercase tracking-wider">2 Co-creators active</span>
        </div>
      </div>

      {/* Main Grid: Left 3D, Right Editorial Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 my-8 items-stretch">
        
        {/* Left Column: 3D Auto-Rotating Canvas */}
        <div className="flex flex-col justify-center">
          <div className="w-full h-[300px] md:h-[420px]">
            <ProductViewer
              fabricColorHex={activeFabricHex}
              woodColorHex={activeWoodHex}
            />
          </div>
          <div className="text-center mt-3">
            <span className="text-[11px] font-sans font-semibold text-[#787878] uppercase tracking-widest">
              Shared Canvas synchronized live
            </span>
          </div>
        </div>

        {/* Right Column: Luxury Editorial Messaging Thread */}
        <div className="flex flex-col justify-between border-2 border-[#1a1a1a] bg-[#fafaf9] p-6 md:p-8 rounded-[2px] shadow-sm max-h-[460px] lg:max-h-[500px]">
          
          {/* List of Messages */}
          <div className="overflow-y-auto space-y-6 flex-1 pr-2 scrollbar-thin">
            {messages.map((m, index) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="space-y-1.5 pb-4 border-b border-[#1a1a1a]"
              >
                <div className="flex justify-between items-center">
                  <span className="font-display font-black text-[11px] tracking-[0.2em] text-[#ea580c] uppercase">
                    {m.senderName}
                  </span>
                  <span className="font-mono text-[10px] text-[#787878] font-bold">
                    {m.sentAt}
                  </span>
                </div>
                <p className="font-sans text-sm font-semibold tracking-wide leading-relaxed text-[#1a1a1a]">
                  {m.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Message Input Box */}
          <form onSubmit={handleSendMessage} className="flex gap-2 pt-4 mt-4 border-t border-[#1a1a1a]">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Suggest material change or leave note..."
              className="flex-1 bg-white text-xs px-3 py-2.5 rounded-[2px] border border-[#1a1a1a] focus:outline-none focus:border-[#ea580c] font-sans font-bold text-[#1a1a1a] placeholder:text-neutral-400"
            />
            <button
              type="submit"
              className="bg-[#ea580c] hover:bg-[#c2410c] text-white text-[11px] font-display font-black uppercase tracking-wider px-6 rounded-[2px] transition-colors"
            >
              Send
            </button>
          </form>

        </div>

      </div>

      {/* Footer Navigation */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center border-t-2 border-[#1a1a1a] pt-6">
        <div>
          <span className="text-[10px] font-sans font-semibold text-[#787878] uppercase tracking-widest">
            Voiceover: "Share the experience. Decide together."
          </span>
        </div>
        
        <div className="flex gap-4">
          <button
            onClick={onPrev}
            className="text-xs uppercase tracking-[0.25em] font-black text-[#787878] hover:text-[#1a1a1a] transition-colors py-3 focus:outline-none"
          >
            ← Back to Editor
          </button>
          
          <button
            onClick={onNext}
            className="flex items-center gap-3 bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-[2px] transition-all duration-300 font-display font-black text-xs tracking-[0.2em] uppercase"
          >
            <span>Proceed to Showroom Screen</span>
            <span className="text-sm font-black">→</span>
          </button>
        </div>
      </div>

    </SceneWrapper>
  );
}
