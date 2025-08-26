
'use client';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function DesignStudioPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Text');
    const [viewMode, setViewMode] = useState('2D');

    const handleCreate = () => {
        router.push('/finalize-product');
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'Text':
                return (
                    <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                        <label className="flex flex-col min-w-40 flex-1">
                            <input
                                placeholder="Enter text"
                                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal"
                            />
                        </label>
                    </div>
                );
            case 'Image':
                return <div className="px-4 py-3"><button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 w-full bg-[#283039] text-white text-base font-bold leading-normal tracking-[0.015em]">Upload Image</button></div>;
            case 'Patterns':
                return <div className="px-4 py-3 text-sm text-[#9cabba]">Pattern library coming soon.</div>;
            case 'Color':
                return <div className="px-4 py-3 text-sm text-[#9cabba]">Color tools coming soon.</div>;
            case 'Explore':
                return <div className="px-4 py-3 text-sm text-[#9cabba]">Explore designs coming soon.</div>;
            default:
                return null;
        }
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
                    <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Design Studio</h2>
                </div>
                <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Product View</h2>
                <div className="flex px-4 py-3">
                    <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-[#283039] p-1">
                        <label
                            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal ${viewMode === '2D' ? 'bg-[#111418] shadow-[0_0_4px_rgba(0,0,0,0.1)] text-white' : 'text-[#9cabba]'
                                }`}
                        >
                            <span className="truncate">2D</span>
                            <input type="radio" name="viewMode" className="invisible w-0" value="2D" checked={viewMode === '2D'} onChange={() => setViewMode('2D')} />
                        </label>
                        <label
                            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal ${viewMode === '3D' ? 'bg-[#111418] shadow-[0_0_4px_rgba(0,0,0,0.1)] text-white' : 'text-[#9cabba]'
                                }`}
                        >
                            <span className="truncate">3D</span>
                            <input type="radio" name="viewMode" className="invisible w-0" value="3D" checked={viewMode === '3D'} onChange={() => setViewMode('3D')} />
                        </label>
                    </div>
                </div>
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
                    <div className="flex border-b border-[#3b4754] px-4 gap-8 overflow-x-auto">
                        {['Text', 'Image', 'Patterns', 'Color', 'Explore'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 whitespace-nowrap ${activeTab === tab ? 'border-b-white text-white' : 'border-b-transparent text-[#9cabba]'}`}
                            >
                                <p className={`text-sm font-bold leading-normal tracking-[0.015em] ${activeTab === tab ? 'text-white' : 'text-[#9cabba]'}`}>{tab}</p>
                            </button>
                        ))}
                    </div>
                </div>
                {renderContent()}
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
    );
}
