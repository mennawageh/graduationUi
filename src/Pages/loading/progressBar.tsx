interface Props {
  progress: number;
}

const ProgressBar = ({ progress }: Props) => {
  return (
    <div className="w-full bg-text-secondary rounded-2xl h-2 overflow-hidden">
      <div
        className="h-full bg-baseic transition-all ease-in-out duration-500"
        style={{
          width: `${progress}%`,
        }}
      />
    </div>
  );
};

export default ProgressBar;