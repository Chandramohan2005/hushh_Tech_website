import { Link } from "react-router-dom";
import { useCommunityListLogic } from "./logic";
import HushhTechHeader from "../../components/hushh-tech-header/HushhTechHeader";
import HushhTechFooter, {
  HushhFooterTab,
} from "../../components/hushh-tech-footer/HushhTechFooter";
import NDARequestModal from "../../components/NDARequestModal";
import NDADocumentModal from "../../components/NDADocumentModal";

/* ── Playfair heading style ── */
const playfair = { fontFamily: "'Playfair Display', serif" };

export default function CommunityPage() {
  const {
    filteredContent,
    dropdownOptions,
    apiLoading,
    selectedCategory,
    searchQuery,
    setSearchQuery,
    ndaApproved,
    showNdaModal,
    setShowNdaModal,
    showNdaDocModal,
    setShowNdaDocModal,
    ndaMetadata,
    session,
    onCategoryChange,
    handleBackClick,
    setNdaApproved,
    getPostDescription,
    formatDisplayDate,
    getPostUrl,
    toTitleCase,
    NDA_OPTION,
  } = useCommunityListLogic();

  return (
    <div className="bg-white text-gray-900 min-h-screen antialiased flex flex-col selection:bg-hushh-blue selection:text-white">
      {/* ═══ Header ═══ */}
      <HushhTechHeader />

      {/* ═══ Main ═══ */}
      <main className="px-6 md:px-12 lg:px-20 flex-grow max-w-5xl lg:max-w-6xl mx-auto w-full pb-32">
        
        {/* ── Hero & Filters (Grid layout on Desktop) ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-8 md:pt-16 pb-10 border-b border-gray-100 mb-8">
          
          {/* Left: Hero area */}
          <section className="lg:max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-hushh-blue/20 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-hushh-blue rounded-full" />
              <span className="text-[10px] md:text-[11px] tracking-[0.15em] uppercase font-semibold text-hushh-blue">
                Community
              </span>
            </div>

            <h1
              className="text-[2.75rem] md:text-[4.5rem] leading-[1.05] font-normal text-black tracking-tight font-serif"
              style={playfair}
            >
              Latest <br className="hidden md:block" />
              <span className="text-gray-400 italic font-light">Updates.</span>
            </h1>
            <p className="text-[13px] md:text-[16px] text-gray-500 font-light mt-4 md:mt-6 leading-relaxed">
              Insights, news, and privacy technology updates from Hushh Technologies.
            </p>
          </section>

          {/* Right: Actions/Filters */}
          <section className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:w-[340px] shrink-0">
            {/* Search */}
            <div className="relative w-full">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 !text-[1.15rem]">
                search
              </span>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 md:h-14 pl-12 pr-4 rounded-2xl border border-gray-200 bg-white text-[13px] md:text-[14px] text-black placeholder:text-gray-400 font-light focus:outline-none focus:border-hushh-blue transition-colors shadow-sm"
              />
            </div>
            {/* Category Dropdown */}
            <div className="relative w-full">
              <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-full h-12 md:h-14 px-4 rounded-2xl border border-gray-200 bg-white text-[13px] md:text-[14px] text-black font-light appearance-none focus:outline-none focus:border-hushh-blue transition-colors cursor-pointer shadow-sm"
              >
                {dropdownOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === "All" ? "Category: All" : toTitleCase(opt)}
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 !text-[1.15rem] pointer-events-none">
                expand_more
              </span>
            </div>
          </section>
        </div>

        {/* ── Post List (Grid on larger screens) ── */}
        {apiLoading ? (
          <div className="flex justify-center py-16 md:py-24">
            <div className="w-10 h-10 border-2 border-gray-200 border-t-hushh-blue rounded-full animate-spin" />
          </div>
        ) : filteredContent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredContent.map((post, index) => (
              <Link
                key={post.id}
                to={getPostUrl(post)}
                className="block group h-full"
              >
                <article
                  className="flex flex-col h-full py-6 px-6 md:px-8 border border-gray-100 rounded-3xl bg-white hover:bg-gray-50/50 hover:border-gray-200 hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1"
                >
                  {/* date pill */}
                  <div className="flex items-center gap-2 mb-4 md:mb-5">
                    <span className="text-[10px] md:text-[11px] tracking-[0.15em] uppercase font-semibold text-gray-400">
                      {formatDisplayDate(post.date)}
                    </span>
                    <div className="h-px w-6 bg-gray-200" />
                    {post.category && (
                      <span className="text-[10px] md:text-[11px] tracking-[0.1em] uppercase text-hushh-blue/70 font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                        {post.category}
                      </span>
                    )}
                  </div>

                  {/* title */}
                  <h3 className="text-[16px] md:text-[20px] font-semibold text-black leading-snug mb-3 md:mb-4 group-hover:text-hushh-blue transition-colors line-clamp-3 md:line-clamp-2"
                      style={playfair}>
                    {post.title}
                  </h3>

                  {/* description */}
                  <p className="text-[13px] md:text-[14px] text-gray-500 font-light leading-relaxed line-clamp-3 mb-6 md:mb-8 flex-grow">
                    {getPostDescription(post)}
                  </p>

                  {/* read more */}
                  <div className="flex items-center gap-1 text-hushh-blue mt-auto pt-4 border-t border-gray-100/60">
                    <span className="text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.1em]">
                      Read Article
                    </span>
                    <span className="material-symbols-outlined !text-[1rem] group-hover:translate-x-1 transition-transform ml-1">
                      arrow_forward
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-6 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full border border-gray-100 bg-gray-50 flex items-center justify-center mx-auto mb-6 shadow-sm">
              <span className="material-symbols-outlined text-gray-400 !text-[1.75rem]">
                {searchQuery ? "search_off" : "article"}
              </span>
            </div>
            <p className="text-[15px] md:text-[18px] text-gray-600 font-medium mb-2">
              {searchQuery
                ? `No results for "${searchQuery}"`
                : selectedCategory === NDA_OPTION && !ndaApproved
                  ? "Authentication Required"
                  : "No content available."}
            </p>
            <p className="text-[13px] md:text-[14px] text-gray-400 font-light leading-relaxed">
              {searchQuery 
                ? "Try adjusting your search terms or browse by setting the category filter to 'All'."
                : selectedCategory === NDA_OPTION && !ndaApproved
                  ? "Please complete NDA approval to view sensitive or restricted documents."
                  : "Check back later for new updates."}
            </p>
          </div>
        )}
      </main>

      {/* ═══ Footer Nav ═══ */}
      <HushhTechFooter activeTab={HushhFooterTab.COMMUNITY} />

      {/* ═══ NDA Modals ═══ */}
      <NDARequestModal
        isOpen={showNdaModal}
        onClose={() => setShowNdaModal(false)}
        session={session}
        onSubmit={() => {}}
      />
      <NDADocumentModal
        isOpen={showNdaDocModal}
        onClose={() => setShowNdaDocModal(false)}
        session={session}
        ndaMetadata={ndaMetadata}
        onAccept={() => {
          setNdaApproved(true);
          setShowNdaDocModal(false);
        }}
      />
    </div>
  );
}
