import { ArrowRightIcon } from "@heroicons/react/24/solid";

export default function Home() {
  return (
    <div>
      <div className="text-xl text-blue-500">Hello world!</div>
      <button className="btn">
        Go!
        <ArrowRightIcon className="size-4" />
      </button>
    </div>
  );
}
