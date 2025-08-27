
'use client';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

const selectedProducts = [
    {
        name: 'Product 1',
        type: 'T-Shirt',
        price: '$25',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBi5SxY7-TlWffBy0lVFz9GTKDjnJ1QfUhgL1rJ0VJn7oGgjVmLz2z_INM69s6Vr_AwbREA7gMaJAlun5IOMdGiP1jpz8WL3fjcXSuDbzAGRahTPj6WCpjby6OLpZar-cafMRRGuBJ-aAwivnQZL_LUCTg1SUYo1bqLVCrbN8Fmr0G1KvG-z6wGhQvKGIXrKrTY0InwlMv6rXofKUaiQ0RqcWZxDnUCYVKuESZJ8Nsl8yI3lA2c3TVONjfdFBViTAcJFIW_y4-LqN0'
    },
    {
        name: 'Product 2',
        type: 'Hoodie',
        price: '$50',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIG-WSMPR3Q031veCtaPavBRd-QL_-EOXNkIP48nlTHWpdYJALf-VH8_zpdOu1Ntvn9rrbmGuwvgCQLq4cnZFQJrqhJFBQpg_CPgj_PBA7ZhIBnQ2XnyiTjqauzjPjZuXhPBaIKe1SPz-HIQQ6jZmUMmpte-fokn3qhs01dLsnnJ_ih86o-1tg3qJwIZZT2QnRnmaDx0fsc4xRRf7qKsM4eRe4uaNY2Kntv4P4MuftYyK2--Vc2tk9L1DgniplWvem3KlKZaqc0_E'
    },
    {
        name: 'Product 3',
        type: 'Sweatpants',
        price: '$40',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5yzSCD-xSodCnH2slD1Wfc-pwQecNoEAVSaH_xG1jv3BxGsBWACa8O-bsBKHvFv5Q-uuaO9vOJaMaBcwEv1qOhhQJpWvgaPU958P28k1b3aCtph8VXPK_XpBoKS38bWHcMgPTjYwGABRYJDFpRyC1Dd4K9lDUe7i8A5tpNahblZz_19uI5XNdHCRnaxUE4FRWCQvlmstVAgf7e_PtmwQPaX96u7XCeBphWvFqLOlH4uSAforOTygVoPia3wJxBE5we2N_7Ibicog'
    }
];

export function FinalizeCollectionDetailsPage() {
  const router = useRouter();

  const handleCreateCollection = () => {
    // Logic to create collection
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
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Finalize Collection Details</h2>
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Selected Products</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
            {selectedProducts.map((product, index) => (
                <div key={index} className="flex flex-col gap-3">
                    <div
                        className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                        style={{backgroundImage: `url("${product.img}")`}}
                        data-ai-hint="product image"
                    ></div>
                </div>
            ))}
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
            <label className="flex flex-col min-w-40 flex-1">
                <input
                placeholder="Collection Name"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-14 placeholder:text-[#9cabba] p-4 text-base font-normal leading-normal"
                />
            </label>
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Set Prices</h2>
        {selectedProducts.map((product, index) => (
            <div key={index} className="flex items-center gap-4 bg-[#111418] px-4 min-h-[72px] py-2 justify-between">
                <div className="flex flex-col justify-center">
                    <p className="text-white text-base font-medium leading-normal line-clamp-1">{product.name}</p>
                    <p className="text-[#9cabba] text-sm font-normal leading-normal line-clamp-2">{product.type}</p>
                </div>
                <div className="shrink-0"><p className="text-white text-base font-normal leading-normal">{product.price}</p></div>
            </div>
        ))}
        <div className="flex px-4 py-3 justify-end">
            <button
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#283039] text-white text-sm font-bold leading-normal tracking-[0.015em]"
            >
                <span className="truncate">Adjust Prices</span>
            </button>
        </div>
        <div className="flex px-4 py-3 justify-end">
          <button
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#283039] text-white text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Create Bundle</span>
          </button>
        </div>
      </div>

      <div>
        <div className="flex px-4 py-3">
          <button
            onClick={handleCreateCollection}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 flex-1 bg-[#0d80f2] text-white text-base font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Create Collection</span>
          </button>
        </div>
        <div className="h-5 bg-[#111418]"></div>
      </div>
    </div>
  );
}
