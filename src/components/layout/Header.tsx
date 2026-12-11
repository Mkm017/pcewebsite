import Image from "next/image";
import { Suspense } from "react";
import { Button, Container, Logo, SearchBox } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/content/navigation";
import { popularSearches, searchIndex } from "@/content/search";
import { images } from "@/lib/images";
import { ActiveDesktopNav, ActiveMobileNav } from "./ActiveNav";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { MobileSearch } from "./MobileSearch";
import { ReportHeight } from "./ReportHeight";
import { TopBar } from "./TopBar";

/**
 * Site header. Only one part sticks, so it never eats the screen:
 * on phones the logo row (with the Menu button), on desktop the navigation bar.
 */
export function Header() {
  return (
    <>
      <TopBar />

      {/* lg:z-[55]: the body is a flex column, so this row is its own stacking layer; it must sit above
          the sticky nav (z-50) for the search results to drop over it. */}
      <header data-sticky-header className="sticky top-0 z-50 border-b border-line bg-white lg:static lg:z-[55] lg:border-0">
        <Container className="flex h-18 items-center justify-between gap-4 lg:h-24">
          <div className="flex items-center gap-5">
            <Logo priority />
            <Image
              src={images.brand.naac}
              alt="NAAC accredited with grade A+"
              width={110}
              height={52}
              className="hidden h-12 w-auto border-l border-line pl-5 xl:block"
            />
          </div>

          <div className="hidden flex-1 items-center justify-end gap-3 lg:flex">
            <SearchBox
              entries={searchIndex}
              suggestions={popularSearches}
              placeholder="Search programmes, admissions…"
              shortcut
              className="w-full max-w-64 xl:max-w-72"
            />
            {/* Gives way to search below xl; the number is also in the top bar and the side tab. */}
            <Button href={`tel:${siteConfig.contact.phone}`} variant="outline" icon="phone" className="hidden xl:inline-flex">
              Call admissions
            </Button>
            <Button href="/admissions" icon="graduation">
              Apply for 2027–28
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <MobileSearch entries={searchIndex} suggestions={popularSearches} />
            <Suspense fallback={<MobileNav items={mainNav} />}>
              <ActiveMobileNav items={mainNav} />
            </Suspense>
          </div>
        </Container>
      </header>

      <div data-sticky-header className="sticky top-0 z-50 hidden bg-nav shadow-[0_6px_16px_-10px_rgb(23_24_74/0.6)] lg:block">
        <Container>
          <Suspense fallback={<DesktopNav items={mainNav} />}>
            <ActiveDesktopNav items={mainNav} />
          </Suspense>
        </Container>
      </div>

      <ReportHeight selector="[data-sticky-header]" variable="--header-h" />
    </>
  );
}
