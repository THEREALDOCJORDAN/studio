
'use client';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

const collections = ['ALKAMI', "CALI DIVA'S CLUB", 'SKID ROW JOE'];

export function FinalizeProductPage() {
  const router = useRouter();

  const handleAddToCollection = () => {
    // Logic to add to collection
    router.push('/product-design'); // Or a confirmation page
  };
  
  const handleCreateNewCollection = () => {
    router.push('/finalize-collection-details');
  }

  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-[#111418] dark justify-between group/design-root overflow-x-hidden"
    >
      <div>
        <div className="flex items-center bg-[#111418] p-4 pb-2 justify-between">
            <button onClick={() => router.back()} className="text-white flex size-12 shrink-0 items-center">
                <ArrowLeft />
            </button>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Finalize Product</h2>
        </div>
        <div className="flex w-full grow bg-[#111418] p-4">
          <div className="w-full gap-1 overflow-hidden bg-[#111418] aspect-[2/3] rounded-lg flex">
            <div
              className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none flex-1"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBzWbWUCd9Cl00RiwbYXeKUr9T7-b1k0GKa37-G1hKXeMuCd3QoMr0Qm4QxBDJSSGkRFdGRo47XRZTnq5OpbTiCEsnimXpuqC4wfo2DdkrxNrgnpVyeQ_nAuNCMk4b8DffFho1Hd4-wJUUdEdlFy8CKcXREnHZPav-G1O8kQYuWx5a7Z5VGbssfcYQZkbyb_fp8JstyfvIqf0g8hPXXL1mfu2udvuvgwVo-X8OtL1RLpnK6Y4nCEdxlPEPmJwoE-1qiyVuwBOX4Tcw")' }}
                data-ai-hint="male model clothing"
            ></div>
          </div>
        </div>
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">SKU: 1234567890</h3>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Product Name</p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-14 placeholder:text-[#9cabba] p-4 text-base font-normal leading-normal"
            />
          </label>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Price</p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-14 placeholder:text-[#9cabba] p-4 text-base font-normal leading-normal"
            />
          </label>
        </div>
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Collection</h3>
        <div className="flex flex-wrap gap-3 p-4">
          {collections.map((collection) => (
            <label
              key={collection}
              className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#3b4754] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0d80f2] relative cursor-pointer"
            >
              {collection}
              <input type="radio" className="invisible absolute" name="collection" />
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="flex justify-center">
          <div className="flex flex-1 gap-3 max-w-[480px] flex-col items-stretch px-4 py-3">
            <button
                onClick={handleAddToCollection}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#0d80f2] text-white text-base font-bold leading-normal tracking-[0.015em] w-full"
            >
              <span className="truncate">Add to Collection</span>
            </button>
            <button
              onClick={handleCreateNewCollection}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#283039] text-white text-base font-bold leading-normal tracking-[0.015em] w-full"
            >
              <span className="truncate">Create Animated Version</span>
            </button>
          </div>
        </div>
        <div className="h-5 bg-[#111418]"></div>
      </div>
    </div>
  );
}
