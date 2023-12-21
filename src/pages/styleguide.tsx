import { useRouter } from 'next/router';
import Styleguide from "../Components/Layouts/Styleguide";

export default function Styleguidelanding() {
    const router = useRouter();
  return (
    <>
      <div>
        <Styleguide />
      </div>
    </>
  );
}