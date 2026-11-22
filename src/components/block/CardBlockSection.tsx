type Props = { children: any; className?: string };

function CardBlockSection({ children, className = "" }: Props) {
  return (
    <div className="mt-4 md:mt-0 group/card h-full">
      <div className="w-full md:max-w-6xl mx-auto h-full">
        <div className="w-auto border-y border-border md:my-10 my-4 md:px-10 px-4 transition-colors duration-300 group-hover/card:!border-primary">
          <div className="w-auto h-[calc(100%+5rem)] border-x border-border md:-mt-10 -mt-4 md:-mb-10 -mb-4 md:py-10 py-4 transition-colors duration-300 group-hover/card:!border-primary group-hover/card:border/20">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardBlockSection;
