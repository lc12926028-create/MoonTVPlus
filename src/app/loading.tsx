'use client';

import { useEffect, useState } from 'react';

const TIPS = [
  '正在搬片源，稍等片刻…',
  '海报墙正在排队入场…',
  '爆米花还没爆好，马上…',
  '片源们在开晨会，马上散会…',
  '好片不怕晚，再等几秒…',
];

export default function Loading() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % TIPS.length),
      1800
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className='flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-gray-600 dark:text-gray-300'>
      <div className='animate-bounce text-4xl'>🎬</div>
      <p className='text-sm'>{TIPS[index]}</p>
      <div className='h-1.5 w-56 max-w-[70vw] overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700'>
        <div className='h-full w-1/3 animate-[mtv-slide_1.1s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-amber-500 to-red-500' />
      </div>
      <style>{`@keyframes mtv-slide{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  );
}
