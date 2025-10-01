import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/1');
    // eslint-disable-next-line
  }, []);
  return null;
}