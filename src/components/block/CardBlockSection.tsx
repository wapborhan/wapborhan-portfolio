type Props = { children: any };

function CardBlockSection({ children }: Props) {
  return (
    <div className="px-2 md:px-0 group/card h-full">
      <div className="w-full md:max-w-6xl mx-auto py-1 md:py-2 px-1 md:px-2 h-full">
        <div className="w-auto border-y border-border my-10 px-10 transition-colors duration-300 group-hover/card:!border-primary">
          <div className="w-auto h-[calc(100%+5rem)] border-x border-border -mt-10 -mb-10 py-10 transition-colors duration-300 group-hover/card:!border-primary group-hover/card:border/20">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardBlockSection;
