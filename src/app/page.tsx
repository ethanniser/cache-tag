import { unstable_cacheTag as cacheTag } from "next/cache";

const SERVER_SECRET = "sk_jfkdsfjsl";

const getSecret = () => SERVER_SECRET;

export default function Page() {
  const key = getSecret();
  return <Inner key={key} />;
}

async function Inner({ key }: { key: string }) {
  "use cache";

  await new Promise((resolve) => setTimeout(resolve, 100));

  return <div>Inner</div>;
}
