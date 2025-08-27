
'use client';
import { ArrowLeft, Lock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function DesignStudioPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Text');

    const handleCreate = () => {
        router.push('/finalize-product');
    }

    const tabs = ['Text', 'Image', 'Patterns', 'Color', 'Gradient', 'Explore'];
    
    const textLibraryImages = [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB3VK7CdMLDvulEnfq2DlsXEx1Eiwf_QClXIboKCIyzuP7nYTVJY8-yU1HNO4j9Rx_pORsXH-Qsr4YTmgVejIy-gVxNsCsod1Q2ojtD4IC9VTSasfuv7_oTcfDD1icPBh_OQ7731bIFKMbEJwH--gaXQ0fJHXiRgJJJ1J7J9ZRQz-3oNGpieyyPbfnl4eQReVyR0eCMOC1btw_ac6sWn3wPVQvSQbLpLCRrY7771zeY66mDLcmYy7yzOTLmTANjn_BfI_3Ldpe9fVQ",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCBgwicWSfr-qNUQv3Lr28DW1Sa2nCHroD-Dpg83o0aYDkGzTJIQ2moCmhGSzdUXjkRL2P_9kseAARtovzEOtiz73BK5Fd-2TZGc3JeWYQRLi08c003k2CPZKzAL6Jz_cLgh_3G7yq39ljJnZz1BcuxLGf_BVy8JasjDfyA4r5Hp9EF5XKRFj-7lxCDSVT-XnFzyuBBKa193BJjqNs7BZFmRGYKjCPc0iPtwGeXLaNmbKSMAU38APBC2c_gqRXGFr-AodOsMWX87-M",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBnvtl6VefJYQQtGpyeQsskPgozG42moL0P9yYx1xz1q4WErQWIv6ZUPPHg2ABvgjcXrvYe0wHxh6_r9-rmA3tv9YEv_gQOrOw7_R5YpyYbh_hAVHm6CElKpgXJ1gGaVVQ_KZ5sJOpqD0kLHfWIDJVGvveug8ES-fL2NtxTMujdtrY9-kv6CK9B-IunJ2nnJJypeCm3NsI5a9nYZuVlPetdZ3LcMksPepELampCkT84rNvpAvYc9HTs0IjDn4UWhHxePUw2KlyYxTw",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBU0tTImYVWyD_J9q446am_CuTLWjkkcHk3DqCdl3YNfhY9LnUBmGj_hpZngEnjCS8ts_rsmIorMsQeszMdbmWJ9hVVJE3_eUiKj4n1G87jMA57co4hjllpFb3L_J07lknyQoeqcm3seyY7Ii0lKIXzmgQY2fPgNuSdF-fCr0cK8q9_HBUGp08k2AlEO2KZP-vrvebe5oez2tIe9LoB-lsicpCPIz4iz499n7xqEZkyGTKAFhwTHJlwIxDga-EZUl1VF2lTRfikYTA",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB4BY_TFkMxtBiy11qCNjQTKO1ODTBaYAC5Aw-ok5uhZ6Dmq8j3CYf0sA5GdRg7asdzxlsbVF_9YogJ_eVxGYwWwSCVYn0om3dQyo9FsEszZFx4_iOJErx0R509gqimX7fX8RE1SJItnpSBktYxSSLh-_81nlQKjhM12yWz2s6BZ9_IX7w1Bht31RQcRB2UoV9hFTA7lbcwJcVRiRpUYNdaRdFKM5DpXXt55S6x-sZv83OuszX-0PXJAth8_wUNq4d9J2LeNlW7nuA",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBjoJM75QBL3yU6cvRkwW56DfwiiEPQenTLZI-2VCnBpBdT0WPsOjnws6AKNsOzxwXQGniHchQIAsxyIkFd7YNRonDssVOvykozVMK3ankoUD6bCNM0xvBQ_NfvIbGgJ6Yx0l7Ze7pg17_hhKg6hrIpUV02iIekPgB_M97m0X2-DfQ88OFy1L4MI3NWzJliLjgX0hVaFMXb0lLdykv_2-M3Amk6WXj8F9UdfwrITRY7jm4SEkXQGselaiGRvDa6ufxWap7xYNzXzL4"
    ];

    const textLibraryCategories = ['ALKAMI', "CALI DIVA'S CLUB", 'SKID ROW JOE'];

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
                    <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Design Studio</h2>
                </div>
                <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Product View</h2>
                <div className="flex w-full grow bg-[#111418] p-4">
                    <div className="w-full gap-1 overflow-hidden bg-[#111418] aspect-[2/3] rounded-lg flex">
                        <div
                            className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none flex-1"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDrN1Kt64r3VHaIHcEEqqXJ--WTjpY6AfZCaDUIir2QkvzFq7OdzORzxPuuy7RvNLTAmeLdwqevFSD8DcRnqhARN0mbzQAwZCjt3PI8DhIyvY3DpadUMGJbeeUltLaHm55cBNbAvSy9Y6qcepHTVkoPD_Gdda1_3K7ro1lB_c76VOlxk_VlrYbHUdXu7vwULXohWNfCDht17Zs-x3LYfbIHJevEEauohoY_f34KzhQpr6m6-MIpdU8rBGq3bJEnECEKKy9lnMDbu9U")' }}
                            data-ai-hint="t-shirt product"
                        ></div>
                    </div>
                </div>
                <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Design Tools</h2>
                <div className="pb-3">
                    <div className="flex border-b border-[#3b4754] px-4 gap-8">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 whitespace-nowrap ${activeTab === tab ? 'border-b-white text-white' : 'border-b-transparent text-[#9cabba]'}`}
                            >
                                <p className={`text-sm font-bold leading-normal tracking-[0.015em]`}>{tab}</p>
                            </button>
                        ))}
                    </div>
                </div>
                {activeTab === 'Text' && (
                    <>
                        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 text-left pb-2 pt-4">Text Editing Tool</h2>
                        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
                        Add and customize text elements to your design. Choose from a variety of fonts, styles, colors, and sizes to match the brand aesthetic.
                        </p>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-white text-base font-medium leading-normal pb-2">Font Style</p>
                            <select
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal"
                            >
                            <option value="one"></option>
                            <option value="two">two</option>
                            <option value="three">three</option>
                            </select>
                        </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-white text-base font-medium leading-normal pb-2">Text Style</p>
                            <select
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal"
                            >
                            <option value="one"></option>
                            <option value="two">two</option>
                            <option value="three">three</option>
                            </select>
                        </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-white text-base font-medium leading-normal pb-2">Text Color</p>
                            <select
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal"
                            >
                            <option value="one"></option>
                            <option value="two">two</option>
                            <option value="three">three</option>
                            </select>
                        </label>
                        </div>
                        <div className="flex flex-wrap gap-5 p-4">
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(255, 0, 0)"}}
                        >
                            <input type="radio" className="invisible" name="color-swatch" defaultChecked />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(0, 255, 0)"}}
                        >
                            <input type="radio" className="invisible" name="color-swatch" />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(0, 0, 255)"}}
                        >
                            <input type="radio" className="invisible" name="color-swatch" />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(255, 255, 0)"}}
                        >
                            <input type="radio" className="invisible" name="color-swatch" />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(255, 0, 255)"}}
                        >
                            <input type="radio" className="invisible" name="color-swatch" />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(0, 255, 255)"}}
                        >
                            <input type="radio" className="invisible" name="color-swatch" />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(0, 0, 0)"}}
                        >
                            <input type="radio" className="invisible" name="color-swatch" />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(255, 255, 255)"}}
                        >
                            <input type="radio" className="invisible" name="color-swatch" />
                        </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-white text-base font-medium leading-normal pb-2">Text Size</p>
                            <select
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal"
                            >
                            <option value="one"></option>
                            <option value="two">two</option>
                            <option value="three">three</option>
                            </select>
                        </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-white text-base font-medium leading-normal pb-2">Alignment</p>
                            <select
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal"
                            >
                            <option value="one"></option>
                            <option value="two">two</option>
                            <option value="three">three</option>
                            </select>
                        </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                            <label className="flex flex-col min-w-40 flex-1">
                                <input
                                    placeholder="Enter text"
                                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal"
                                />
                            </label>
                        </div>
                        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Text Library</h3>
                        <div className="flex gap-3 p-3 overflow-x-auto">
                            {textLibraryCategories.map((category) => (
                                <div key={category} className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#283039] px-4">
                                    <p className="text-white text-sm font-medium leading-normal">{category}</p>
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
                            {textLibraryImages.map((img, index) => (
                                <div key={index} className="flex flex-col gap-3">
                                    <div
                                        className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                                        style={{backgroundImage: `url("${img}")`}}
                                        data-ai-hint="text library item"
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
                 {activeTab === 'Gradient' && (
                    <>
                        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Gradient Options</h3>
                        <div className="flex flex-wrap gap-3 p-4">
                        <label
                            className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#3b4754] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0d80f2] relative cursor-pointer"
                        >
                            Linear
                            <input type="radio" className="invisible absolute" name="gradient-options" />
                        </label>
                        <label
                            className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#3b4754] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0d80f2] relative cursor-pointer"
                        >
                            Radial
                            <input type="radio" className="invisible absolute" name="gradient-options" />
                        </label>
                        <label
                            className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#3b4754] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0d80f2] relative cursor-pointer"
                        >
                            Custom
                            <input type="radio" className="invisible absolute" name="gradient-options" />
                        </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                        <label className="flex flex-col min-w-40 flex-1">
                            <input
                            placeholder="Gradient Angle (degrees)"
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal"
                            />
                        </label>
                        </div>
                        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Color Stops</h3>
                        <div className="flex flex-wrap gap-5 p-4">
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(255, 0, 0)"}}
                        >
                            <input type="radio" className="invisible" name="color-stops" defaultChecked />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(0, 255, 0)"}}
                        >
                            <input type="radio" className="invisible" name="color-stops" />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(0, 0, 255)"}}
                        >
                            <input type="radio" className="invisible" name="color-stops" />
                        </label>
                        <label
                            className="size-10 rounded-full border border-[#3b4754] ring-[color-mix(in_srgb,#ffffff_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-[#111418] has-[:checked]:ring"
                            style={{backgroundColor: "rgb(255, 255, 0)"}}
                        >
                            <input type="radio" className="invisible" name="color-stops" />
                        </label>
                        </div>
                  </>
                )}
            </div>

            <div>
                <div className="flex px-4 py-3">
                  <button
                    onClick={handleCreate}
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 flex-1 bg-[#0d80f2] text-white text-base font-bold leading-normal tracking-[0.015em]"
                  >
                    <span className="truncate">Create Product</span>
                  </button>
                </div>
                <div className="h-5 bg-[#111418]"></div>
            </div>
        </div>
    )
}
