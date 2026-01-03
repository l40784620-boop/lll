import React, { useState, useCallback } from 'react';
import { 
  Boxes, Wand2, MonitorPlay, ChevronRight, PenTool, 
  Cpu, Rocket, Palette, Zap, Globe, Plus, Minus, AlignJustify,
  FileCode, Database, Image as ImageIcon, MessageSquare, Code, Play, Terminal, Layers
} from 'lucide-react';
import { PROJECT_TYPES_DATA, DESIGN_STYLES_DATA, ANIMATION_LEVELS_DATA, COLOR_PALETTES, SITE_LANGUAGES, COMMON_FEATURES, CODE_REQUIREMENT_OPTIONS } from './constants';
import { ProjectType, DesignStyle, PromptData, AnimationLevel } from './types';
import { enhanceDescriptionWithAI, generateProfessionalPrompt } from './services/geminiService';
import { FormStep } from './components/FormStep';
import { TechStackSelector } from './components/TechStackSelector';
import { MagicButton } from './components/MagicButton';
import { PromptPreview } from './components/PromptPreview';

const App: React.FC = () => {
  // State
  const [formData, setFormData] = useState<PromptData>({
    projectType: ProjectType.LANDING_PAGE,
    siteLanguage: 'ar',
    description: '',
    techStack: [],
    features: [],
    designStyle: DesignStyle.MINIMALIST,
    targetAudience: '',
    animationLevel: AnimationLevel.BALANCED,
    colorThemeId: 'executive-navy',
    maxCodeLines: 500,
    requirements: {
      imageSource: 'placeholders',
      dataSource: 'hardcoded',
      commentsStyle: 'explained',
      stateManagement: 'simple'
    }
  });

  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false); // Loading state for generation
  const [featureInput, setFeatureInput] = useState('');

  // Handlers
  const handleFeatureAdd = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && featureInput.trim()) {
      e.preventDefault();
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, featureInput.trim()]
      }));
      setFeatureInput('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const toggleSuggestedFeature = (feature: string) => {
    setFormData(prev => {
      if (prev.features.includes(feature)) {
        return { ...prev, features: prev.features.filter(f => f !== feature) };
      } else {
        return { ...prev, features: [...prev.features, feature] };
      }
    });
  };

  const handleMagicEnhance = useCallback(async () => {
    if (!formData.description) return;
    
    setIsEnhancing(true);
    try {
      const result = await enhanceDescriptionWithAI(
        formData.description, 
        formData.projectType,
        formData.siteLanguage
      );
      
      setFormData(prev => ({
        ...prev,
        description: result.detailedDesc || prev.description,
        features: [...new Set([...prev.features, ...result.features])],
        techStack: prev.techStack.length === 0 ? result.techStackSuggestion : prev.techStack
      }));
    } catch (error) {
      console.error("AI Enhance failed", error);
      alert("تعذر تحسين الوصف تلقائياً. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsEnhancing(false);
    }
  }, [formData.description, formData.projectType, formData.siteLanguage]);

  const handleGeneratePrompt = () => {
    setIsGenerating(true);
    setGeneratedPrompt(''); // Clear previous prompt to show loading state
    
    // Simulate a professional generation process delay
    setTimeout(() => {
      const prompt = generateProfessionalPrompt(formData);
      setGeneratedPrompt(prompt);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-200 font-sans selection:bg-primary-500/30 pb-20">
      
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Boxes className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                PromptArchitect <span className="text-primary-400">Pro</span>
              </h1>
              <p className="text-xs text-slate-500">منصة توليد أكواد المواقع الاحترافية</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-400">
             <span>الإصدار 3.0</span>
             <div className="h-4 w-px bg-slate-700" />
             <span className="flex items-center gap-1 text-primary-400"><Cpu className="w-4 h-4" /> مدعوم بـ Gemini AI</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Column: Form Builder */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Lang & Project Type */}
            <FormStep title="إعدادات المشروع الأساسية" icon={MonitorPlay}>
              <div className="mb-6 bg-slate-950/30 p-4 rounded-xl border border-slate-800/50">
                <label className="block text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary-400" /> لغة الموقع الناتج
                </label>
                <div className="flex gap-3">
                  {SITE_LANGUAGES.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => setFormData({ ...formData, siteLanguage: lang.code as 'ar'|'en' })}
                      className={`
                        flex-1 px-4 py-3 rounded-xl text-sm font-bold transition-all border
                        ${formData.siteLanguage === lang.code 
                          ? 'bg-primary-600/20 border-primary-500 text-primary-400' 
                          : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'}
                      `}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PROJECT_TYPES_DATA.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.value}
                      onClick={() => setFormData({ ...formData, projectType: type.value })}
                      className={`
                        p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition-all duration-200 text-center group relative overflow-hidden
                        ${formData.projectType === type.value 
                          ? 'bg-slate-800 border-primary-500 text-white shadow-lg shadow-primary-900/20' 
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800 hover:border-slate-500'}
                      `}
                    >
                      {formData.projectType === type.value && <div className="absolute inset-0 bg-primary-500/5" />}
                      <Icon className={`w-6 h-6 ${formData.projectType === type.value ? 'text-primary-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                      <span className="text-sm font-medium relative">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </FormStep>

            {/* Core Details & Magic AI */}
            <FormStep title="وصف وتفاصيل المشروع" icon={Wand2}>
              <div className="space-y-4">
                <div>
                  <div className="relative">
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder={formData.siteLanguage === 'ar' ? "صف فكرتك هنا... مثال: أريد صفحة هبوط لتطبيق توصيل طلبات بأسلوب عصري..." : "Describe your idea..."}
                      className="w-full h-32 bg-slate-950/50 border border-slate-700 rounded-xl p-4 text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none leading-relaxed"
                    />
                    <div className="absolute bottom-3 left-3">
                      <MagicButton 
                        label={isEnhancing ? "جاري التحليل..." : "تحسين احترافي بالذكاء الاصطناعي"} 
                        isLoading={isEnhancing} 
                        onClick={handleMagicEnhance}
                        disabled={!formData.description}
                      />
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">المميزات المطلوبة</label>
                  
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={featureInput}
                      onChange={(e) => setFeatureInput(e.target.value)}
                      onKeyDown={handleFeatureAdd}
                      placeholder="أضف ميزة واضغط Enter"
                      className="flex-1 bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-2.5 text-slate-200 focus:border-primary-500 outline-none"
                    />
                    <button 
                      onClick={() => {
                        if(featureInput.trim()) {
                           setFormData(prev => ({...prev, features: [...prev.features, featureInput.trim()]}));
                           setFeatureInput('');
                        }
                      }}
                      className="bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-xl transition-colors border border-slate-700"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.features.map((feat, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-sm text-slate-300 shadow-sm">
                        {feat}
                        <button onClick={() => removeFeature(idx)} className="hover:text-red-400 ml-2 p-0.5 rounded-md hover:bg-slate-700"><Minus className="w-3 h-3" /></button>
                      </span>
                    ))}
                  </div>

                  <div className="bg-slate-900/30 rounded-xl p-4 border border-slate-800">
                     <p className="text-xs text-slate-500 mb-3 font-medium uppercase tracking-wider">ميزات سريعة الإضافة</p>
                     <div className="flex flex-wrap gap-2">
                        {COMMON_FEATURES.slice(0, 8).map((feat) => {
                          const isActive = formData.features.includes(feat);
                          return (
                            <button
                              key={feat}
                              onClick={() => toggleSuggestedFeature(feat)}
                              className={`
                                text-xs px-3 py-1.5 rounded-full border transition-all flex items-center gap-1.5
                                ${isActive 
                                  ? 'bg-primary-500/20 border-primary-500/50 text-primary-300' 
                                  : 'bg-slate-950 border-slate-700/50 text-slate-400 hover:border-slate-500 hover:text-slate-300'}
                              `}
                            >
                              {isActive ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              {feat}
                            </button>
                          );
                        })}
                     </div>
                  </div>
                </div>
              </div>
            </FormStep>

            {/* Code Requirements Section */}
            <FormStep title="متطلبات الكود المتقدمة" icon={FileCode}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Image Source */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-purple-400" /> مصدر الصور
                  </label>
                  <div className="space-y-2">
                    {CODE_REQUIREMENT_OPTIONS.images.map((opt) => (
                      <label key={opt.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-950/30 border border-slate-800 cursor-pointer hover:border-slate-600 transition-colors">
                        <input 
                          type="radio" 
                          name="imageSource"
                          className="w-4 h-4 text-purple-500 bg-slate-900 border-slate-600 focus:ring-purple-500"
                          checked={formData.requirements.imageSource === opt.id}
                          onChange={() => setFormData({...formData, requirements: {...formData.requirements, imageSource: opt.id as any}})}
                        />
                        <span className="text-sm text-slate-400">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Data Source */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Database className="w-4 h-4 text-green-400" /> مصدر البيانات
                  </label>
                  <div className="space-y-2">
                    {CODE_REQUIREMENT_OPTIONS.data.map((opt) => (
                      <label key={opt.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-950/30 border border-slate-800 cursor-pointer hover:border-slate-600 transition-colors">
                        <input 
                          type="radio" 
                          name="dataSource"
                          className="w-4 h-4 text-green-500 bg-slate-900 border-slate-600 focus:ring-green-500"
                          checked={formData.requirements.dataSource === opt.id}
                          onChange={() => setFormData({...formData, requirements: {...formData.requirements, dataSource: opt.id as any}})}
                        />
                        <span className="text-sm text-slate-400">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Comments Style */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-blue-400" /> نمط التعليقات
                  </label>
                  <select 
                    value={formData.requirements.commentsStyle}
                    onChange={(e) => setFormData({...formData, requirements: {...formData.requirements, commentsStyle: e.target.value as any}})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm text-slate-300 focus:border-blue-500 outline-none"
                  >
                    {CODE_REQUIREMENT_OPTIONS.comments.map(opt => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                 {/* State Management */}
                 <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Code className="w-4 h-4 text-orange-400" /> إدارة الحالة (State)
                  </label>
                  <select 
                    value={formData.requirements.stateManagement}
                    onChange={(e) => setFormData({...formData, requirements: {...formData.requirements, stateManagement: e.target.value as any}})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm text-slate-300 focus:border-orange-500 outline-none"
                  >
                    <option value="simple">بسيط (useState & Props)</option>
                    <option value="context">سياق عام (React Context API)</option>
                    <option value="redux-pattern">نمط معقد (Reducer/Redux Pattern)</option>
                  </select>
                </div>

              </div>
            </FormStep>

            <FormStep title="التقنيات (Tech Stack)" icon={Rocket}>
              <TechStackSelector 
                selectedIds={formData.techStack} 
                onChange={(ids) => setFormData({ ...formData, techStack: ids })}
              />
              
               {/* Code Constraints (Max Lines) */}
               <div className="mt-6 pt-6 border-t border-slate-800">
                <label className="block text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
                   <AlignJustify className="w-4 h-4" />
                   الحد الأقصى للأسطر (للتحكم في طول الملف)
                </label>
                <div className="flex items-center gap-4 bg-slate-950/30 p-3 rounded-xl border border-slate-800">
                  <span className="text-xs font-mono text-slate-500">100</span>
                  <input 
                    type="range" 
                    min="100" 
                    max="2000" 
                    step="50"
                    value={formData.maxCodeLines}
                    onChange={(e) => setFormData({...formData, maxCodeLines: parseInt(e.target.value)})}
                    className="flex-1 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                  <span className="text-sm font-bold font-mono text-primary-400 bg-primary-950/50 px-3 py-1 rounded border border-primary-900/50 min-w-[100px] text-center">
                    {formData.maxCodeLines} سطر
                  </span>
                </div>
              </div>
            </FormStep>

            {/* Design & Animation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <FormStep title="الهوية البصرية" icon={PenTool}>
                 <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                   {DESIGN_STYLES_DATA.map((style) => (
                     <label key={style.value} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer transition-colors border border-transparent hover:border-slate-700">
                        <input 
                          type="radio" 
                          name="designStyle"
                          className="w-4 h-4 text-primary-500 bg-slate-900 border-slate-600 focus:ring-primary-500 focus:ring-offset-0"
                          checked={formData.designStyle === style.value}
                          onChange={() => setFormData({...formData, designStyle: style.value})}
                        />
                        <div className="flex items-center gap-2">
                          <style.icon className="w-4 h-4 text-slate-400" />
                          <span className="text-sm text-slate-200">{style.label}</span>
                        </div>
                     </label>
                   ))}
                 </div>
              </FormStep>

              <div className="space-y-6">
                <FormStep title="الألوان والحركة" icon={Palette}>
                  <div className="grid grid-cols-1 gap-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar mb-4">
                    {COLOR_PALETTES.map((palette) => (
                      <button
                        key={palette.id}
                        onClick={() => setFormData({ ...formData, colorThemeId: palette.id })}
                        className={`
                          p-2.5 rounded-xl border text-right transition-all group
                          ${formData.colorThemeId === palette.id ? 'border-primary-500 bg-slate-800' : 'border-slate-700 bg-slate-900/50 hover:bg-slate-800'}
                        `}
                      >
                         <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-slate-200">{palette.name}</span>
                            {formData.colorThemeId === palette.id && <div className="w-2 h-2 rounded-full bg-primary-500"></div>}
                         </div>
                         <div className="flex gap-0 rounded-lg overflow-hidden h-4 border border-slate-700/50">
                            <div style={{background: palette.colors.primary}} className="flex-1" />
                            <div style={{background: palette.colors.secondary}} className="flex-1" />
                            <div style={{background: palette.colors.accent}} className="flex-1" />
                         </div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm font-medium text-slate-300">مستوى الحركة والتفاعل</span>
                      </div>
                      <select 
                        value={formData.animationLevel}
                        onChange={(e) => setFormData({...formData, animationLevel: e.target.value as any})}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-300 focus:border-yellow-500 outline-none"
                      >
                        {ANIMATION_LEVELS_DATA.map(lvl => (
                          <option key={lvl.value} value={lvl.value}>{lvl.label}</option>
                        ))}
                      </select>
                  </div>
                </FormStep>
              </div>
            </div>

            {/* GENERATE BUTTON (Inline, Non-Sticky) */}
            <div className="mt-8 pt-6 border-t border-slate-800">
               <button 
                onClick={handleGeneratePrompt}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-500 hover:to-purple-500 text-white p-5 rounded-2xl shadow-2xl shadow-primary-900/40 flex items-center justify-center gap-3 font-bold text-lg transition-all transform hover:scale-[1.01] active:scale-[0.99] group border border-white/10 disabled:opacity-75 disabled:cursor-not-allowed"
               >
                 {isGenerating ? (
                    <>
                       <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                       جاري بناء البرومت...
                    </>
                 ) : (
                    <>
                     <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                      </span>
                      توليد البرومت النهائي
                      <Play className="w-6 h-6 fill-current group-hover:translate-x-1 transition-transform" />
                    </>
                 )}
               </button>
            </div>

          </div>

          {/* Right Column: Live Preview & Loading State */}
          <div className="lg:col-span-5 relative">
             <div className="sticky top-24 h-[calc(100vh-8rem)]">
                {isGenerating ? (
                    // LOADING STATE WITH BEAUTIFUL BAR
                    <div className="h-full flex flex-col items-center justify-center bg-slate-900/50 border border-slate-800/50 rounded-2xl p-8 backdrop-blur-sm shadow-2xl animate-in fade-in zoom-in duration-300">
                        {/* Visual Icon */}
                        <div className="relative w-20 h-20 mb-8">
                           <div className="absolute inset-0 bg-primary-500/20 rounded-full animate-ping"></div>
                           <div className="absolute inset-0 bg-purple-500/20 rounded-full animate-pulse delay-75"></div>
                           <div className="relative z-10 w-full h-full bg-slate-900 rounded-full flex items-center justify-center border border-slate-700">
                              <Cpu className="w-8 h-8 text-primary-400 animate-spin" style={{animationDuration: '3s'}} /> 
                           </div>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2">جاري هندسة الكود...</h3>
                        
                        {/* Progress Bar */}
                        <div className="w-full max-w-[200px] h-1.5 bg-slate-800 rounded-full overflow-hidden mb-3 relative">
                           <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-600 w-full animate-pulse"></div>
                        </div>
                        
                        <p className="text-slate-500 text-xs font-mono animate-pulse">يتم تحليل المتطلبات...</p>
                    </div>
                ) : generatedPrompt ? (
                    // RESULT STATE
                    <div className="h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                       <PromptPreview content={generatedPrompt} />
                    </div>
                ) : (
                    // EMPTY / INITIAL STATE (Placeholder)
                    <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-800/50 rounded-2xl text-slate-600 p-8 text-center opacity-40 hover:opacity-80 transition-opacity select-none">
                       <Layers className="w-16 h-16 mb-4 text-slate-700" />
                       <p className="text-lg font-medium text-slate-500">منطقة البرومت</p>
                       <p className="text-xs text-slate-600 mt-2 max-w-[200px]">املأ البيانات واضغط على زر التوليد لرؤية النتيجة هنا</p>
                    </div>
                )}
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;