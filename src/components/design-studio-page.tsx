
'use client';
import { ArrowLeft, Type, Image as ImageIcon, Grid } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';

const graphicLibraryImages = [
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGfBscZhK3CBpCXdKpe0jirCJiI7fVCI2qqXLcJEr8AKiOKhctOd9P0DArqin_Sxyn8R-teIWG20ehh9XgB2qM5PczPyb1lf9vw_P-GO4lPO7agj9f2SFt_QNFKkRxawMs4dQtnoDbTJfDoolrMP9qBMx54I0yDhpcoEbAb9d0adWJmny1qlPt2Si6R-_x6Y8rwoyTQuaaGsNV627jtciEq0MSDcuf2viqmH0OTCqMbAhftpgH9E-q6DSCYZ62eQxz01MaerC0qEM", alt: "Graphic 1" },
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCInVskuApZhYbg7r74-L2mvWPCs2gKttQu3g5ZjGe_ZElAbyqRDi5-9hhcGabjNm-XSeQW5yUGGlc2ggahgaQJWcqeKR-zCGmOOo9GzCGVgJa8oCPefShQUFcEw6m8AcIiv6lBWSu4bxVaeEWG3rZZYLf2w8EtE3wS2xR0rSMjE_m_pcATzGksnvcHzQMuaYHZP1k-1K2gkURZEMesmKjv0x4408UMNzxXvvbDbSXwUYHAFb2dt16XhJLNA7FmSPdzqlXe_Ym7Dlc", alt: "Graphic 2" },
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwixRXSi57c8Mfd0_jyh4uAMEwp4yRjD3rUChe6l7yGICITyl07G2D35rwUhGuJcz6Wj7H-QMX2IZhgV-WGexxCUMrhat7sVewu_YF3ShEh4Ke66AGYzi7Kwx4EtYX6jPHoS27LRypXOs-mQVQS9AYXgja6WZ6gb5iixhUcd-DSl6sxgbaMLF4rVU-1icpA9p4zd8XTCJ_taaOF0GY_uYzM7vqXdKmy3w7k6G0cBuYfKCRLdtrucgCDGIOiuLP65ihsQqgS96LRO0", alt: "Graphic 3" },
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1UnXQnFMsgRjJcMmpQPXXDksQ28Zhy8PEGEc-SL3qd595c-IYHlpOHtMscUZzMi5yFWI2Pn0pEyr1tilAMb2trAcIZXATABtl4wCHh9zepeHKbhJmUHlVbOLhDk43QBZ7ccm5WolVMb5VXUyRLYwjPE2NmQa_3pJG8A8ol65atLHxrmTem6HOTgQ8Q5r_otRt7dZDZ8AHqQWLAQq_U0qiaFoQ89LeZNSIM0I4aC1KNJy0g9MSHT9_k_3rh9UvzkFkc6B3cuRF08k", alt: "Graphic 4" },
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAA_Ddnf4Ttgfg0YaQzJhEIVEp8dsJ2w05GBS2a_Fgkqtl4PCiQT4AInuoLwbk3qD4HHEel1XBFGNIRpGB0qxA0iroHpGEc_mI0rlF0Cm4QWUGX_7B4MM9vAkVqxDAixnlNn61lFVteIi9Eykm0yMKaZGw3D_Q8KDR28HciqZQAx2LMnggyb0fkOgn6yo5O79inmtWNsKTrkDHnrl_JOeeE6jbMxzvsG0Wo_EmaIp8wfiABz1VBPqZjDQ2V6T2QSUFhMsV7EiKjjbM", alt: "Graphic 5" },
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuATnoREO_Fff4M70MggsCM6HxwrQwNoSimT5WpgtR1x84H5tuygRS7qTBf0PABMznXgAXsXczNdjOKKCfGwMmuMnNLOuRAGYNgeGtwr5CoYyclUk_dLPuz0xZX_Os5oZVbHznaOdUJ5rEgYR-bxsNRTYb__36fEXip0h9lDD_Vz1Dn1EEc69zRRDt0tv3Oy7FClvDXnrQNXsJTI20tjrU1VQbgvgYiwHAXp63Gb2k0qi0jvdRf5-KS0NwgZSa7DoMX4V1slwAs1dVo", alt: "Graphic 6" },
];

const textLibraryImages = [
    { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3VK7CdMLDvulEnfq2DlsXEx1Eiwf_QClXIboKCIyzuP7nYTVJY8-yU1HNO4j9Rx_pORsXH-Qsr4YTmgVejIy-gVxNsCsod1Q2ojtD4IC9VTSasfuv7_oTcfDD1icPBh_OQ7731bIFKMbEJwH--gaXQ0fJHXiRgJJJ1J7J9ZRQz-3oNGpieyyPbfnl4eQReVyR0eCMOC1btw_ac6sWn3wPVQvSQbLpLCRrY7771zeY66mDLcmYy7yzOTLmTANjn_BfI_3Ldpe9fVQ' },
    { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBgwicWSfr-qNUQv3Lr28DW1Sa2nCHroD-Dpg83o0aYDkGzTJIQ2moCmhGSzdUXjkRL2P_9kseAARtovzEOtiz73BK5Fd-2TZGc3JeWYQRLi08c003k2CPZKzAL6Jz_cLgh_3G7yq39ljJnZz1BcuxLGf_BVy8JasjDfyA4r5Hp9EF5XKRFj-7lxCDSVT-XnFzyuBBKa193BJjqNs7BZFmRGYKjCPc0iPtwGeXLaNmbKSMAU38APBC2c_gqRXGFr-AodOsMWX87-M' },
    { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnvtl6VefJYQQtGpyeQsskPgozG42moL0P9yYx1xz1q4WErQWIv6ZUPPHg2ABvgjcXrvYe0wHxh6_r9-rmA3tv9YEv_gQOrOw7_R5YpyYbh_hAVHm6CElKpgXJ1gGaVVQ_KZ5sJOpqD0kLHfWIDJVGvveug8ES-fL2NtxTMujdtrY9-kv6CK9B-IunJ2nnJJypeCm3NsI5a9nYZuVlPetdZ3LcMksPepELampCkT84rNvpAvYc9HTs0IjDn4UWhHxePUw2KlyYxTw' },
    { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBU0tTImYVWyD_J9q446am_CuTLWjkkcHk3DqCdl3YNfhY9LnUBmGj_hpZngEnjCS8ts_rsmIorMsQeszMdbmWJ9hVVJE3_eUiKj4n1G87jMA57co4hjllpFb3L_J07lknyQoeqcm3seyY7Ii0lKIXzmgQY2fPgNuSdF-fCr0cK8q9_HBUGp08k2AlEO2KZP-vrvebe5oez2tIe9LoB-lsicpCPIz4iz499n7xqEZkyGTKAFhwTHJlwIxDga-EZUl1VF2lTRfikYTA' },
    { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4BY_TFkMxtBiy11qCNjQTKO1ODTBaYAC5Aw-ok5uhZ6Dmq8j3CYf0sA5GdRg7asdzxlsbVF_9YogJ_eVxGYwWwSCVYn0om3dQyo9FsEszZFx4_iOJErx0R509gqimX7fX8RE1SJItnpSBktYxSSLh-_81nlQKjhM12yWz2s6BZ9_IX7w1Bht31RQcRB2UoV9hFTA7lbcwJcVRiRpUYNdaRdFKM5DpXXt55S6x-sZv83OuszX-0PXJAth8_wUNq4d9J2LeNlW7nuA' },
    { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjoJM75QBL3yU6cvRkwW56DfwiiEPQenTLZI-2VCnBpBdT0WPsOjnws6AKNsOzxwXQGniHchQIAsxyIkFd7YNRonDssVOvykozVMK3ankoUD6bCNM0xvBQ_NfvIbGgJ6Yx0l7Ze7pg17_hhKg6hrIpUV02iIekPgB_M97m0X2-DfQ88OFy1L4MI3NWzJliLjgX0hVaFMXb0lLdykv_2-M3Amk6WXj8F9UdfwrITRY7jm4SEkXQGselaiGRvDa6ufxWap7xYNzXzL4' },
];

const collections = ['ALKAMI', "CALI DIVA'S CLUB", 'SKID ROW JOE'];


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
                    <div style={{ '--select-button-svg': 'url(data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724px%27 height=%2724px%27 fill=%27rgb(156,171,186)%27 viewBox=%270 0 256 256%27%3e%3cpath d=%27M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z%27%3e%3c/path%3e%3c/svg%3e)' }}>
                        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 text-left pb-2 pt-4">Text Editing Tool</h2>
                        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
                            Add and customize text elements to your design. Choose from a variety of fonts, styles, colors, and sizes to match the brand aesthetic.
                        </p>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                            <label className="flex flex-col min-w-40 flex-1">
                                <p className="text-white text-base font-medium leading-normal pb-2">Font Style</p>
                                <select className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal appearance-none">
                                    <option value="one"></option>
                                    <option value="two">two</option>
                                    <option value="three">three</option>
                                </select>
                            </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                            <label className="flex flex-col min-w-40 flex-1">
                                <p className="text-white text-base font-medium leading-normal pb-2">Text Style</p>
                                <select className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal appearance-none">
                                    <option value="one"></option>
                                    <option value="two">two</option>
                                    <option value="three">three</option>
                                </select>
                            </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                            <label className="flex flex-col min-w-40 flex-1">
                                <p className="text-white text-base font-medium leading-normal pb-2">Text Color</p>
                                <select className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal appearance-none">
                                    <option value="one"></option>
                                    <option value="two">two</option>
                                    <option value="three">three</option>
                                </select>
                            </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                            <label className="flex flex-col min-w-40 flex-1">
                                <p className="text-white text-base font-medium leading-normal pb-2">Text Size</p>
                                <select className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal appearance-none">
                                    <option value="one"></option>
                                    <option value="two">two</option>
                                    <option value="three">three</option>
                                </select>
                            </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                            <label className="flex flex-col min-w-40 flex-1">
                                <p className="text-white text-base font-medium leading-normal pb-2">Alignment</p>
                                <select className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal appearance-none">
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
                            {collections.map(collection => (
                                <div key={collection} className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#283039] pl-4 pr-4">
                                    <p className="text-white text-sm font-medium leading-normal">{collection}</p>
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
                            {textLibraryImages.map((image, index) => (
                                <div key={index} className="flex flex-col gap-3">
                                    <div
                                        className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                                        style={{ backgroundImage: `url("${image.src}")` }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Image':
                return <div className="px-4 py-3 text-sm text-[#9cabba]">Image tools coming soon.</div>;
            case 'Upload':
                return <div className="px-4 py-3"><button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 w-full bg-[#283039] text-white text-base font-bold leading-normal tracking-[0.015em]">Upload Image</button></div>;
            case 'Patterns':
                return (
                    <div style={{ '--select-button-svg': 'url(data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724px%27 height=%2724px%27 fill=%27rgb(156,171,186)%27 viewBox=%270 0 256 256%27%3e%3cpath d=%27M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z%27%3e%3c/path%3e%3c/svg%3e)' }}>
                        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 text-left pb-2 pt-4">Pattern Creation Tool</h2>
                        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
                            Design your custom pattern by manipulating cells in the grid below. Choose colors, adjust pattern size, and apply mirroring or rotation effects.
                        </p>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                            <label className="flex flex-col min-w-40 flex-1">
                                <p className="text-white text-base font-medium leading-normal pb-2">Pattern Size</p>
                                <select className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal appearance-none">
                                    <option value="one"></option>
                                    <option value="two">two</option>
                                    <option value="three">three</option>
                                </select>
                            </label>
                        </div>
                        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                            <label className="flex flex-col min-w-40 flex-1">
                                <p className="text-white text-base font-medium leading-normal pb-2">Repeat Frequency</p>
                                <select className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#3b4754] bg-[#1b2127] focus:border-[#3b4754] h-14 bg-[image:--select-button-svg] placeholder:text-[#9cabba] p-[15px] text-base font-normal leading-normal appearance-none">
                                    <option value="one"></option>
                                    <option value="two">two</option>
                                    <option value="three">three</option>
                                </select>
                            </label>
                        </div>
                        <div className="flex flex-wrap gap-3 p-4">
                            <label className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#3b4754] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0d80f2] relative cursor-pointer">
                                Mirror
                                <input type="radio" className="invisible absolute" name="pattern-effect" />
                            </label>
                            <label className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#3b4754] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0d80f2] relative cursor-pointer">
                                Rotate
                                <input type="radio" className="invisible absolute" name="pattern-effect" />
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
                        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Graphic Library</h3>
                        <div className="flex gap-3 p-3 overflow-x-auto">
                            {collections.map(collection => (
                                <div key={collection} className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#283039] pl-4 pr-4">
                                    <p className="text-white text-sm font-medium leading-normal">{collection}</p>
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
                            {graphicLibraryImages.map((image, index) => (
                                <div key={index} className="flex flex-col gap-3">
                                    <div
                                        className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                                        style={{ backgroundImage: `url("${image.src}")` }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Color':
                return <div className="px-4 py-3 text-sm text-[#9cabba]">Color tools coming soon.</div>;
            case 'Explore':
                return <div className="px-4 py-3 text-sm text-[#9cabba]">Explore designs coming soon.</div>;
            case 'Library':
                return <div className="px-4 py-3 text-sm text-[#9cabba]">Library coming soon.</div>;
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
                        {['Text', 'Image', 'Upload', 'Patterns', 'Color', 'Explore', 'Library'].map(tab => (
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
                <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Layers</h2>
                <div className="flex items-center gap-4 bg-[#111418] px-4 min-h-[72px] py-2">
                    <div className="text-white flex items-center justify-center rounded-lg bg-[#283039] shrink-0 size-12">
                        <Type />
                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-white text-base font-medium leading-normal line-clamp-1">Layer 1</p>
                        <p className="text-[#9cabba] text-sm font-normal leading-normal line-clamp-2">Text</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-[#111418] px-4 min-h-[72px] py-2">
                    <div className="text-white flex items-center justify-center rounded-lg bg-[#283039] shrink-0 size-12">
                        <ImageIcon />
                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-white text-base font-medium leading-normal line-clamp-1">Layer 2</p>
                        <p className="text-[#9cabba] text-sm font-normal leading-normal line-clamp-2">Image</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-[#111418] px-4 min-h-[72px] py-2">
                    <div className="text-white flex items-center justify-center rounded-lg bg-[#283039] shrink-0 size-12">
                        <Grid />
                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-white text-base font-medium leading-normal line-clamp-1">Layer 3</p>
                        <p className="text-[#9cabba] text-sm font-normal leading-normal line-clamp-2">Pattern</p>
                    </div>
                </div>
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
