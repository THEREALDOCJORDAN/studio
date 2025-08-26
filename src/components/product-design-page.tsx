'use client';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Search } from 'lucide-react';
import React from 'react';

const collections = ['ALKAMI', "CALI DIVA'S CLUB", 'SKID ROW JOE'];
const productTypes = [
  { name: 'Men', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3KxXM8RF7N7jUlNLuyKp_nqxT5ptVCTmslNQ91f-0G0Ga7jPHJsC9SIfdzdrTXGGjIAkRHfdFy9TItdxRVl7w9uqRwUbWAIJvEuJh_Imj48Hwsr5ObsUOrwHjel87dzGf0LkUXIMpcHOTKO6uxfUVJaIfxNM266egtH0T2clpc8XxOQA9mbkcMWpAIwL-Ne3Hd1NGkEQv0hoMzt08LZah1eO6g8z6tvD1GeNO2cm_bEMNFIw_hQ6uYWGiI_Sy9mLO31PsWjlDTO0' },
  { name: 'Women/Young Adults', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0ptObzYpexYNlD_BAPnUQQX3XP6GB74-U-YV4yQi0zhqTAIhVxjYAydu7iLBwfbgvzezKqNE6n6Wkdr5u_y5JBbYcHfSmlR0uAoigv55n5lRzEVyFvANOq4iYxPjC_eAniilGtcQ_Wh1IZHxgouf-5kC1s0CRijPku8y-_IrsXMOrghhs93C4ZgSj_VMYKS9rjpXLY4GJiOEMG8NMTK1NyfhwX_cHWeOJ9BHNL3KV5s8tCnbCMs2Gvgh9mOX5b5qYqfFMcYNef10' },
  { name: 'Kids', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIMlCfZLuFNlPl1h77geRdNmXZt3couW7xZj1GLnHzI1MFN6NtPeNnFwQe3C6J623w_RPETrOCGmABhKbCKf1iEWdngO11drsBAIORT87JKdp6onhY1UqIJjygUsl4wsgQsIiDiSf_DOiYXUr9qg0u52KtvRGGL7VoBhaatQu7zSm1hNIRXI6l2cOrj73yjaR5V-9o4yRsC6z2456J951HPVxqwDs6Sk_zc04Q4yHwMU9hTd_zIuHI-t8s_2Y3wo0VfV_xckNPeTg' },
  { name: 'Home & Office', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJt1gZMJB97sqfiy8tum36PvZK9wISeOGw-4YKBMOyCEtwIrxT1VlM6DJnPFVoh5Zzv9OsboeXeOJrwIFueJqe9qd8EVV0vloUfmtQ50buG9M-kcQM7jMcW4kRlpYct5IJ1ZOWKkEHTTT45Y7Qsu0v_p3ozDUgmG41BWJ4ZsvEVhmQBEXfsCxlx1sbF_tsDoJYiNBC-lBDUCTbd8kAhqKXsHv-LYHcPDrKXRlNJrNJvU-KPvATrvjAYmmIza5bP3uVEjdmKMwp4a0' },
  { name: 'Other', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6BqpLSeljZMd4xNJ0qooJ_yhRs7boIZjOFdrLQoXyZX5gmsPBuFRR_j7obWQdgmOhNprwLidQFu-cFMOIxNzvhMG7fhqID7C1FjSN3fCzAsQMffGP2Fa1bJXgz62b2HKUkL42oeiAgj7CqdPPpezi6wn9SCcWWZNEbIj1HlzWBXx3JU_gOnIho1XAP-37v221Dmh6XbfSz0z-RXiR16oZenywexN2pOw8NUwfDNROP7oww92T4bnOSrt1WCLIyRw5p1MP7znCQDI' },
];


export function ProductDesignPage() {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = React.useState('');

    const handleNext = () => {
        router.push('/design-studio');
    }

    const filteredProductTypes = React.useMemo(() => {
        if (!searchTerm) {
            return productTypes;
        }
        return productTypes.filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [searchTerm]);

  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-[#111418] dark justify-between group/design-root overflow-x-hidden"
    >
      <div>
        <div className="flex items-center bg-[#111418] p-4 pb-2 justify-between">
            <Button variant="ghost" size="icon" className="text-white shrink-0">
                <ArrowLeft />
            </Button>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Product Selection</h2>
        </div>
        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div
                className="text-[#9cabba] flex border-none bg-[#283039] items-center justify-center pl-4 rounded-l-lg border-r-0"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                </svg>
              </div>
              <input
                placeholder="Search product types"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-full placeholder:text-[#9cabba] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </label>
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Select Collection</h2>
        <div className="flex flex-wrap gap-3 p-4">
          {collections.map(collection => (
              <label
                key={collection}
                className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#3b4754] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0d80f2] relative cursor-pointer"
              >
                {collection}
                <input type="radio" className="invisible absolute" name="collection" />
              </label>
          ))}
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Select Product Type</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
            {filteredProductTypes.map(type => (
                 <div key={type.name} className="flex flex-col gap-3 pb-3">
                    <div className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg" style={{backgroundImage: `url("${type.img}")`}}></div>
                    <p className="text-white text-base font-medium leading-normal">{type.name}</p>
                </div>
            ))}
        </div>
      </div>
      <div>
        <div className="flex px-4 py-3">
          <button
            onClick={handleNext}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 flex-1 bg-[#0d80f2] text-white text-base font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Next</span>
          </button>
        </div>
        <div className="h-5 bg-[#111418]"></div>
      </div>
    </div>
  );
}
