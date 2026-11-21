type Props = { children: any };

function BlockSection({ children }: Props) {
  return (
    <div className="px-4 md:px-0">
      <div className="w-full md:max-w-6xl mx-auto border-x border-border py-2 md:py-4 px-2 md:px-4">
        <div className="w-auto border-y border-border md:my-10 my-4 md:px-10 px-4">
          <div className="w-auto h-[calc(100%+5rem)] border-x border-border md:-mt-10 -mt-4 md:-mb-10 -mb-4 md:py-10 py-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlockSection;
