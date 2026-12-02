import { LiveMockupVariant } from '../data/portfolioData';

interface LiveMockupCardProps {
  variant: LiveMockupVariant;
}

export function LiveMockupCard({ variant }: LiveMockupCardProps) {
  if (variant === 'assistant-agent') {
    return (
      <div className="w-full h-full bg-[#FAF9F7] text-[#14161A] p-4 flex flex-col justify-between select-none overflow-hidden">
        <div className="flex items-center justify-between border-b border-black/8 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#2B548A]" />
            <span className="font-editorial text-[11px] font-semibold tracking-tight">
              Personal AI Assistant
            </span>
          </div>
          <span className="text-[7px] uppercase tracking-[0.12em] text-black/50">
            Voice · Text · APIs
          </span>
        </div>

        <div className="my-auto space-y-2 py-1.5">
          <div className="rounded-lg bg-[#F0F2F6] px-2.5 py-2 text-[7.5px] text-black/75">
            “Schedule deep-learning pipeline review for 10:30 AM and fetch CT dataset metrics.”
          </div>
          <div className="rounded-lg bg-[#111318] text-white px-2.5 py-2 text-[7.5px] flex items-center justify-between gap-2">
            <span>Reminder set · External API synced · Context saved locally</span>
            <span className="text-[6.5px] text-[#9DB7CD] shrink-0">Transformer NLP</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1.5 border-t border-black/8 text-[7px] text-black/50">
          <span>Python · TensorFlow / PyTorch</span>
          <span className="font-medium text-black/80">Privacy-First Agent</span>
        </div>
      </div>
    );
  }

  if (variant === 'medical-chatbot') {
    return (
      <div className="w-full h-full bg-[#F5F7FA] text-[#111318] p-4 flex flex-col justify-between select-none overflow-hidden">
        <div className="flex items-center justify-between border-b border-black/8 pb-2">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-[#2B548A] text-white text-[6.5px] font-semibold uppercase tracking-wider">
              GenAI
            </span>
            <span className="text-[9.5px] font-semibold tracking-tight">Medical Chatbot Agent</span>
          </div>
          <span className="text-[7px] text-black/45">Multi-Turn LLM</span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 flex-1 py-2">
          <div className="col-span-5 rounded-lg bg-white border border-black/6 p-2 flex flex-col justify-between">
            <div className="text-[6.5px] uppercase tracking-[0.12em] text-black/45">
              Symptom Context
            </div>
            <div className="space-y-1">
              {['Domain Prompting', 'Multi-turn Memory', 'Preliminary Guidance'].map((item) => (
                <div key={item} className="px-1.5 py-1 rounded bg-[#F3F5F8] text-[7px] font-medium">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-7 rounded-lg bg-white border border-black/6 p-2.5 flex flex-col justify-between">
            <div className="font-editorial text-[11px] leading-snug text-[#111318]">
              Structured Clinical Triage Dialogue
            </div>
            <p className="text-[7px] leading-relaxed text-black/55">
              OpenAI GPT &amp; Hugging Face Transformers tuned with domain-specific prompts for
              accurate symptom reasoning.
            </p>
            <div className="flex items-center justify-between text-[6.5px] text-[#2B548A] font-medium pt-1 border-t border-black/6">
              <span>GPT · HF Transformers</span>
              <span>Interactive UI</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'face-attendance') {
    return (
      <div className="w-full h-full bg-[#0E1117] text-[#F5F6F8] p-4 flex flex-col justify-between select-none overflow-hidden">
        <div className="flex items-center justify-between text-[7px] uppercase tracking-[0.14em] text-white/50 border-b border-white/10 pb-2">
          <span>Face Attendance System</span>
          <span className="text-emerald-400">● Live CNN Stream</span>
        </div>

        <div className="grid grid-cols-12 gap-3 my-auto py-1.5 items-center">
          <div className="col-span-5 aspect-square rounded-lg border border-white/15 bg-white/[0.04] flex items-center justify-center relative">
            <div className="w-11 h-11 rounded-md border border-dashed border-[#6BA4E8]" />
            <span className="absolute bottom-1.5 text-[6px] font-mono text-[#9DB7CD]">
              FaceNet · OpenCV
            </span>
          </div>
          <div className="col-span-7 space-y-1.5">
            <div className="font-editorial text-[13px] leading-tight text-white">
              Real-Time Identity Verification
            </div>
            <p className="text-[7px] leading-relaxed text-white/60">
              CNN + Haar Cascades detection pipeline with automated MySQL / SQLite logging and
              minimal false positives.
            </p>
            <div className="flex gap-1.5 pt-0.5">
              {['CNN', 'OpenCV', 'SQLite'].map((tag) => (
                <span
                  key={tag}
                  className="px-1.5 py-0.5 rounded bg-white/10 text-[6.5px] text-white/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-1.5 text-[6.8px] text-white/50">
          <span>Automated Attendance DB</span>
          <span className="text-white/85">Python Vision Pipeline</span>
        </div>
      </div>
    );
  }

  if (variant === 'vit-lung-ct') {
    return (
      <div className="w-full h-full bg-[#10141C] text-[#F5F6F8] p-4 flex flex-col justify-between select-none overflow-hidden">
        <div className="flex items-center justify-between text-[7px] uppercase tracking-[0.14em] text-white/45 border-b border-white/10 pb-2">
          <span>Published · IJERT.ORG</span>
          <span>CT Imaging Research</span>
        </div>

        <div className="my-auto py-1">
          <div className="font-editorial text-[16px] leading-[1.15] tracking-[-0.015em] text-white">
            Multi-Scale Vision Transformer for{' '}
            <span className="italic text-[#9DB7CD]">Lung Malignancy Assessment</span>
          </div>
          <p className="mt-2 text-[7.5px] leading-relaxed text-white/60">
            Hierarchical multi-scale self-attention over thoracic CT slices for automated nodule
            feature representation.
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[7px] text-white/55">
          <span>Vision Transformer · PyTorch</span>
          <span className="text-white/90 font-medium">Peer-Reviewed Paper ↗</span>
        </div>
      </div>
    );
  }

  if (variant === 'plant-vit-cnn') {
    return (
      <div className="w-full h-full bg-[#FAF9F7] text-[#111318] p-4 flex flex-col justify-between select-none overflow-hidden">
        <div className="flex items-center justify-between border-b border-black/8 pb-2 text-[7px] uppercase tracking-[0.14em] text-black/50">
          <span>CISES-2025 Conference</span>
          <span>Explainable AI</span>
        </div>

        <div className="my-auto py-1">
          <div className="font-editorial text-[16px] leading-[1.15] text-[#111318]">
            Explainable ViT-CNN for{' '}
            <span className="italic text-[#2B548A]">Plant Disease Classification</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[
              { label: 'Backbone', val: 'ViT + CNN' },
              { label: 'Focus', val: 'Explainability' },
              { label: 'Venue', val: 'CISES-2025' },
            ].map((stat) => (
              <div key={stat.label} className="rounded bg-[#EFF2F6] px-2 py-1.5">
                <div className="text-[6px] uppercase tracking-wider text-black/45">
                  {stat.label}
                </div>
                <div className="text-[8px] font-semibold mt-0.5 text-[#111318]">{stat.val}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-black/8 pt-1.5 text-[7px] text-black/50">
          <span>International Conference on Smart Grids</span>
          <span className="font-medium text-black/80">Research Paper ↗</span>
        </div>
      </div>
    );
  }

  if (variant === 'apple-cnn') {
    return (
      <div className="w-full h-full bg-[#FFFFFF] text-[#111318] p-4 flex flex-col justify-between select-none overflow-hidden">
        <div className="flex items-center justify-between border-b border-black/8 pb-2">
          <span className="font-editorial text-[11px] font-semibold">CISES-2025</span>
          <span className="text-[7px] uppercase tracking-[0.14em] text-[#2B548A] font-medium">
            CNN Vision Model
          </span>
        </div>

        <div className="my-auto py-1.5 space-y-2">
          <div className="font-editorial text-[15px] leading-tight">
            Deep Learning Detection of Apple Leaf Diseases
          </div>
          <p className="text-[7.5px] leading-relaxed text-black/55">
            Convolutional Neural Network pipelines trained for multi-class foliar pathology
            classification and automated agricultural screening.
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-black/8 pt-1.5 text-[7px] text-black/50">
          <span>CNN · TensorFlow · OpenCV</span>
          <span className="font-medium text-[#111318]">Published 2025</span>
        </div>
      </div>
    );
  }

  if (variant === 'nizwa-ml-lab') {
    return (
      <div className="w-full h-full bg-[#EFF3F8] text-[#111318] p-4 flex flex-col justify-between select-none overflow-hidden">
        <div className="flex items-center justify-between border-b border-black/8 pb-2">
          <span className="text-[9px] font-semibold">University of Nizwa, Oman</span>
          <span className="text-[7px] font-medium text-[#2B548A]">AI Engineer · 2025–Present</span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-auto py-2">
          {[
            { title: 'Image Classification', sub: 'CNN & ViT' },
            { title: 'NLP Pipelines', sub: 'Transformers' },
            { title: 'Recommendations', sub: 'ML Deployment' },
          ].map((item) => (
            <div key={item.title} className="rounded-lg bg-white p-2 border border-black/6">
              <div className="text-[8px] font-semibold leading-tight text-[#111318]">
                {item.title}
              </div>
              <div className="text-[6.5px] text-black/50 mt-1">{item.sub}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-black/8 pt-1.5 text-[7px] text-black/55">
          <span>6-Member Cross-Functional AI Team</span>
          <span className="font-medium text-[#111318]">TensorFlow · PyTorch</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0E1014] text-[#F5F6F8] p-4 flex flex-col justify-between select-none overflow-hidden">
      <div className="flex items-center justify-between text-[7px] uppercase tracking-[0.16em] text-white/45 border-b border-white/10 pb-2">
        <span>GenAI &amp; Agentic Stack</span>
        <span>RAG · Orchestration</span>
      </div>

      <div className="my-auto py-1.5">
        <div className="font-editorial text-[17px] leading-[1.1] tracking-[-0.015em] text-white">
          Agentic RAG &amp;{' '}
          <span className="italic font-normal text-[#9DB7CD]">Workflow Automation</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5 text-[6.8px] text-white/75">
          {['LangChain', 'LangGraph', 'LlamaIndex', 'FAISS', 'ChromaDB', 'n8n', 'Docker'].map(
            (tech) => (
              <span key={tech} className="px-1.5 py-0.5 rounded bg-white/10">
                {tech}
              </span>
            )
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[7px] text-white/50">
        <span>OpenAI API · Hugging Face · Fine-tuning</span>
        <span className="text-white/85 font-medium">Production AI ↗</span>
      </div>
    </div>
  );
}
