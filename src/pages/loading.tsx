import { CircularProgress } from "@nextui-org/progress";

function Loading() {
  return (
    <div className={"flex justify-center items-center h-screen"}>
      <CircularProgress />
    </div>
  );
}

export default Loading;
