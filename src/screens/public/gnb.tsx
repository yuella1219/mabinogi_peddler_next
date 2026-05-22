import React from 'react';
import {useLoading, useNpcName} from 'core';
import Link from 'next/link';

export const Gnb = () => {
  const {setLoading} = useLoading();
  const {npcName} = useNpcName();
  return (
    <nav>
      {npcName.length > 0 ? (<Link className="nav-btn" href="/shop" onClick={()=>{setLoading(false)}}>샵으로 돌아가기</Link>): null}
      <Link className="nav-btn" href="/" onClick={()=>{setLoading(false)}}>지도 보기</Link>
      <Link className="nav-btn" href="/test">계산하러 가즈아</Link>
      {/* <Link className="nav-btn" href="/road-page" onClick={()=>{setLoading(false)}}>road</Link> */}
    </nav>
  );
};
