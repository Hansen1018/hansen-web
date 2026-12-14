import BackgroundLayer from '@/components/BackgroundLayer'
import NavController from '@/components/NavController'
import ThemeToggle from '@/components/ThemeToggle'
import PageContent from '@/components/PageContent'

export default function HomePage() {
  return (
    <>
      <BackgroundLayer />
      <NavController />
      <ThemeToggle />
      <main className="relative z-[1] mx-auto max-w-[1180px] px-[clamp(20px,4vw,56px)]">
        <PageContent />
      </main>
    </>
  )
}
