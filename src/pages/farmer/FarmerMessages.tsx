import { farmerAdvisories } from '@/data/mockData';
import { MessageSquare, CheckCircle2 } from 'lucide-react';

const FarmerMessages = () => {
  const sentAdvisories = farmerAdvisories.filter(a => a.status === 'sent');

  return (
    <div className="max-w-[1000px] mx-auto space-y-6">
      <div className="glass-card p-5 flex items-center gap-3">
        <MessageSquare className="w-6 h-6 text-primary" />
        <div>
          <h3 className="font-display font-semibold">Advisory Messages (సలహా సందేశాలు)</h3>
          <p className="text-xs text-muted-foreground">Personalized recommendations from Agriculture Department</p>
        </div>
      </div>

      <div className="space-y-4">
        {sentAdvisories.map(a => (
          <div key={a.id} className="glass-card p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-primary" /> Received on {a.sentDate}
                </p>
                <h4 className="font-semibold text-sm mt-1">{a.titleEn}</h4>
                <p className="text-xs text-primary/80">{a.titleTe}</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">{a.crop}</span>
            </div>
            <div className="p-3 rounded-lg bg-secondary/30 mb-2">
              <p className="text-sm">{a.messageEn}</p>
            </div>
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
              <p className="text-sm">{a.messageTe}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FarmerMessages;
