interface NeuralRevealProps {
  text: string;
  triggerOnView?: boolean;
  scrambleDuration?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export default function NeuralReveal({ text, className, as: Tag = 'span' }: NeuralRevealProps) {
  return <Tag className={className}>{text}</Tag>;
}
