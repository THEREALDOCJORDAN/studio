
'use client';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

const collections = ['ALKAMI', "CALI DIVA'S CLUB", 'SKID ROW JOE'];

export function FinalizeProductPage() {
  const router = useRouter();
  const [previewMode, setPreviewMode] = React.useState('Model');


  const handleAddToCollection = () => {
    // Logic to add to collection
    router.push('/product-design'); // Or a confirmation page
  };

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
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Preview</h3>
        <div className="flex px-4 py-3">
            <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-[#283039] p-1">
                {['Model', 'Lifestyle', '3D'].map(mode => (
                     <label
                        key={mode}
                        className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal ${previewMode === mode ? 'bg-[#111418] shadow-[0_0_4px_rgba(0,0,0,0.1)] text-white' : 'text-[#9cabba]'}`}
                    >
                        <span className="truncate">{mode}</span>
                        <input type="radio" name="previewMode" className="invisible w-0" value={mode} checked={previewMode === mode} onChange={() => setPreviewMode(mode)} />
                    </label>
                ))}
            </div>
        </div>
         <div className="flex w-full grow bg-[#111418] p-4">
          <div className="w-full gap-1 overflow-hidden bg-[#111418] aspect-[2/3] rounded-lg flex">
            <div
              className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none flex-1"
              style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuA8hpV5iwOT68o2oJKD41hpwYKRzDyvvoMBHGDJ4ZXflrWGXlKUm7vMJZsiiFB25vKizIVkVWS7FH7bFjkG6GNXDwBzFDJ8q6Iz7mqJc0sNawTsMJrd-kC_VmT56BQAlAvQIl2YVavBc7tpjjO1z8_7JKUTEDV6U3XsfTkO5hiBBfxTwVLErLy_1qmZEKH0kcQIgdDIOWCZIYvuZOZIkffxdzYwA1yRxtvFCH2Odxulzsla3K8uw5-KJUDIsLqsh_tf9jEgPNMwK-M")` }}
            ></div>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="flex flex-1 gap-3 max-w-[480px] flex-col items-stretch px-4 py-3">
            <button
                onClick={handleAddToCollection}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#0d80f2] text-white text-sm font-bold leading-normal tracking-[0.015em] w-full"
            >
              <span className="truncate">Add to Collection</span>
            </button>
            <button
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#283039] text-white text-sm font-bold leading-normal tracking-[0.015em] w-full"
            >
              <span className="truncate">Create Matching Product</span>
            </button>
          </div>
        </div>
      </div>
      <div><div className="h-5 bg-[#111418]"></div></div>
    </div>
  );
}
