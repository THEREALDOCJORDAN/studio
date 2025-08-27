
'use client';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Play } from 'lucide-react';
import React, { useState } from 'react';

const collections = ['ALKAMI', "CALI DIVA'S CLUB", 'SKID ROW JOE'];
const animationPresets = ['Subtle Pulse', 'Color Shift', 'Gentle Sway'];

export function FinalizeProductPage() {
  const router = useRouter();
  const [isAnimationPanelOpen, setIsAnimationPanelOpen] = useState(false);

  const handleAddToCollection = () => {
    // Logic to add to collection
    router.push('/product-design'); // Or a confirmation page
  };

  const handleCreateAnimatedVersion = () => {
    setIsAnimationPanelOpen(true);
  };
  
  const handleCloseAnimationPanel = () => {
    setIsAnimationPanelOpen(false);
  }

  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-[#111418] dark justify-between group/design-root overflow-x-hidden"
      style={{'--select-button-svg': `url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724px%27 height=%2724px%27 fill=%27rgb(156,171,186)%27 viewBox=%270 0 256 256%27%3e%3cpath d=%27M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z%27%3e%3c/path%3e%3c/svg%3e')`}}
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
              onClick={handleCreateAnimatedVersion}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#283039] text-white text-base font-bold leading-normal tracking-[0.015em] w-full"
            >
              <span className="truncate">Create Animated Version</span>
            </button>
          </div>
        </div>

        {isAnimationPanelOpen && (
          <div className="flex absolute top-0 left-0 h-full w-full flex-col justify-end items-stretch bg-[#141414]/40">
            <div className="flex flex-col items-stretch bg-[#111418]">
              <button onClick={handleCloseAnimationPanel} className="flex h-5 w-full items-center justify-center">
                <div className="h-1 w-9 rounded-full bg-[#3b4754]"></div>
              </button>
              <div className="flex-1">
                <h1 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 text-left pb-3 pt-5">Animation Options</h1>
                <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Presets</h3>
                <div className="flex flex-wrap gap-3 p-4">
                  {animationPresets.map((preset) => (
                     <label
                        key={preset}
                        className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#3b4754] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0d80f2] relative cursor-pointer"
                      >
                        {preset}
                        <input type="radio" className="invisible absolute" name="animation-preset" />
                      </label>
                  ))}
                </div>
                <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Customization</h3>
                <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-white text-base font-medium leading-normal pb-2">Element to Animate</p>
                    <select
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-14 bg-[image:var(--select-button-svg)] placeholder:text-[#9cabba] p-4 text-base font-normal leading-normal appearance-none bg-right-4 bg-no-repeat"
                    >
                      <option value=""></option>
                      <option value="all">All Elements</option>
                      <option value="text">Text Only</option>
                      <option value="images">Images Only</option>
                    </select>
                  </label>
                </div>
                <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-white text-base font-medium leading-normal pb-2">Animation Speed</p>
                    <select
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-14 bg-[image:var(--select-button-svg)] placeholder:text-[#9cabba] p-4 text-base font-normal leading-normal appearance-none bg-right-4 bg-no-repeat"
                    >
                      <option value=""></option>
                      <option value="slow">Slow</option>
                      <option value="medium">Medium</option>
                      <option value="fast">Fast</option>
                    </select>
                  </label>
                </div>
                <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-white text-base font-medium leading-normal pb-2">Animation Effect</p>
                    <select
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-14 bg-[image:var(--select-button-svg)] placeholder:text-[#9cabba] p-4 text-base font-normal leading-normal appearance-none bg-right-4 bg-no-repeat"
                    >
                      <option value=""></option>
                      <option value="fade">Fade</option>
                      <option value="slide">Slide</option>
                      <option value="zoom">Zoom</option>
                    </select>
                  </label>
                </div>
                <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Animation Preview</h3>
                <div className="p-4">
                  <div
                    className="relative flex items-center justify-center bg-white bg-cover bg-center aspect-video rounded-lg p-4"
                    style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBxOHFI2CcV9ZBUa0Ox9SKvlRZjtpiWGZ4KlftyRYYBYMh8tcToj_NYTnfvwPz7n5KMSu4xksbIJ-e_yAFYJP9IvGTvQKVaO3QEa2NDs6ZSKIwwwz9EfjRNo2_rZc9GXMAr1oroy_QFp5X64bKobg6ZOLLwi1d7K3GdG1kd4pwxJWT8kYoVaaw3riGbPNyfrh_KHkUJuprLuxcm-pceF174-8KnNNSTOUMhi-Mo06SpqmwklWTJmyv4kFKSK98vM9qLOAuTuSPIFm8")'}}
                  >
                    <button className="flex shrink-0 items-center justify-center rounded-full size-16 bg-black/40 text-white">
                        <Play className="fill-current" />
                    </button>
                  </div>
                </div>
                <div className="flex px-4 py-3">
                  <button
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 flex-1 bg-[#283039] text-white text-sm font-bold leading-normal tracking-[0.015em]"
                  >
                    <span className="truncate">Regenerate Preview</span>
                  </button>
                </div>
                <div className="flex px-4 py-3">
                  <button
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 flex-1 bg-[#0d80f2] text-white text-base font-bold leading-normal tracking-[0.015em]"
                  >
                    <span className="truncate">Apply Animation</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="h-5 bg-[#111418]"></div>
      </div>
    </div>
  );
}
