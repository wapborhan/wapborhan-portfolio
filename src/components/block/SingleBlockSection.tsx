type Props = { children: any };

function SingleBlockSection({ children }: Props) {
  return (
    <div className="px-4 md:px-0">
      <div className="w-full md:max-w-6xl mx-auto border-x border-border py-2 md:py-4 px-2 md:px-4">
        <div className="w-auto">
          <div className="w-auto h-[calc(100%+5rem)]">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default SingleBlockSection;
