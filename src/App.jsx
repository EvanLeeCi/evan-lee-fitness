import React, { useEffect, useMemo, useState } from "react";

const images = {
  homeHero: "/images/hero-main.jpg",
  aboutMain: "/images/about-main.jpg",
  aboutMindset: "/images/about-mindset.jpg",
  trainingOverview: "/images/training-overview.jpg",
  trainingLegs: "/images/training-legs.jpg",
  trainingUpper: "/images/training-upper.jpg",
  trainingArms: "/images/training-arms.jpg",
  nutritionMain: "/images/nutrition-main.jpg",
  nutritionFoods: "/images/nutrition-foods.jpg",
  meal1: "/images/meal-1.jpg",
  meal2: "/images/meal-2.jpg",
  meal3: "/images/meal-3.jpg",
  progress2020: "/images/progress-2020.jpg",
  progress2021: "/images/progress-2021.jpg",
  progress2022: "/images/progress-2022.jpg",
  progress2023: "/images/progress-2023.jpg",
  progress2024: "/images/progress-2024.jpg",
  progress2025: "/images/progress-2025.jpg",
  progress2026: "/images/progress-2026.jpg",
  mindsetMain: "/images/mindset-main.jpg",
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [hideHeader, setHideHeader] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Direction-aware header visibility (desktop header only - it renders
  // null on mobile regardless). Always visible near the top; hides on a
  // real downward scroll, reappears on a real upward scroll. A small delta
  // threshold ignores tiny scroll jitter so it doesn't flicker.
  const lastScrollYRef = React.useRef(
    typeof window !== "undefined" ? window.scrollY : 0
  );
  React.useEffect(() => {
    const SHOW_NEAR_TOP = 80;
    const SCROLL_DELTA_THRESHOLD = 8;

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY <= SHOW_NEAR_TOP) {
        setHideHeader(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) <= SCROLL_DELTA_THRESHOLD) {
        // Small movement (e.g. a Mac trackpad's sub-8px events) - leave
        // lastScrollYRef alone so these accumulate toward the threshold
        // instead of each one resetting the baseline.
        return;
      }

      setHideHeader(delta > 0);
      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Shared top-level page-navigation helper: clears a stale Progress
  // "#year-YYYY" hash left over in the URL when leaving the Progress page
  // for any other top-level page (does not touch the year selector's own
  // hash behavior while the visitor stays on Progress), and resets scroll
  // to the top for every top-level page change so a new page never opens
  // mid-scroll at whatever position the previous page was left at.
  const navigateToPage = React.useCallback(
    (page) => {
      if (
        currentPage === "progress" &&
        page !== "progress" &&
        typeof window !== "undefined" &&
        /^#year-\d{4}$/.test(window.location.hash)
      ) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      setCurrentPage(page);
      if (typeof window !== "undefined") {
        window.scrollTo(0, 0);
      }
    },
    [currentPage]
  );

  const pageContent = useMemo(() => {
    switch (currentPage) {
      case "about":
        return <AboutPage />;
      case "training":
        return <TrainingPage />;
      case "nutrition":
        return <NutritionPage />;
      case "progress":
        return <ProgressPage />;
      case "mindset":
        return <MindsetPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={navigateToPage} />;
    }
  }, [currentPage, navigateToPage]);

  return (
    <div style={styles.app}>
      <Header
        currentPage={currentPage}
        setCurrentPage={navigateToPage}
        hideHeader={hideHeader}
        isMobile={isMobile}
      />

      <MobileBottomNav
        currentPage={currentPage}
        setCurrentPage={navigateToPage}
        isMobile={isMobile}
      />

      <TopButton isMobile={isMobile} currentPage={currentPage} />
      {pageContent}
      <Footer />
    </div>
  );
}

function Header({ currentPage, setCurrentPage, hideHeader, isMobile }) {
  if (isMobile) return null;
  const navItems = [
    ["home", "Home"],
    ["about", "About"],
    ["training", "Training"],
    ["nutrition", "Nutrition"],
    ["progress", "Progress"],
    ["mindset", "Mindset"],
    ["contact", "Contact"],
  ];

  return (
    <header
      style={{
        ...styles.headerWrap,
        transform: hideHeader ? "translateY(-100%)" : "translateY(0)",
      }}
    >
      <div style={styles.headerInner}>
        <div>
          <p style={styles.brandTop}>EVAN LEE FITNESS</p>
          <h1 style={styles.brandTitle}>Discipline. Balance. Self-Improvement.</h1>
        </div>

        <nav style={styles.nav} className="headerNav">
          {navItems.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setCurrentPage(key)}
              aria-current={currentPage === key ? "page" : undefined}
              style={{
                ...styles.navButton,
                ...(currentPage === key ? styles.navButtonActive : {}),
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function HomePage({ setCurrentPage }) {
  return (
    <main>
      <section
        style={{
          ...styles.heroSection,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.4)), url(${images.homeHero})`,
        }}
      >
        <div style={styles.heroOverlay}>
          <div style={styles.heroTextSimple}>
            <p style={styles.kickerWhite}>EVAN LEE FITNESS</p>

            <h2 style={styles.heroTitleWhite}>Evan Lee</h2>

            <p style={styles.heroTaglineWhite}>
              Discipline. Balance. Self-Improvement.
            </p>

            <div style={styles.heroButtonsRow}>
              <button
                style={styles.primaryButtonWhite}
                className="ctaButtonWhite"
                onClick={() => setCurrentPage("training")}
              >
                View Training
              </button>

              <button
                style={styles.secondaryButtonWhite}
                className="ctaButtonGhost"
                onClick={() => setCurrentPage("nutrition")}
              >
                View Nutrition
              </button>
            </div>
          </div>
        </div>
      </section>

    <section style={styles.homeTransformSection}>
      <div style={styles.homeTransformContent}>
        <div style={styles.homeTransformImages}>
          <div
            style={{
              ...styles.homeTransformImage,
              backgroundImage: `url(${images.progress2020})`,
            }}
          />

          <div
            style={{
              ...styles.homeTransformImage,
              backgroundImage: `url(${images.progress2026})`,
            }}
          />
        </div>

        <div style={styles.homeTransformText}>
          <p style={styles.sectionEyebrow}>Transformation</p>

          <h3 style={styles.sectionTitle}>2020 → 2026</h3>

          <p style={styles.sectionTextStrong}>180 lbs → 165 lbs in these photos</p>

          <p style={styles.sectionText}>
            6 years of learning, mistakes, discipline, and progress.
          </p>

          <button
            style={styles.primaryButton}
            className="ctaButtonDark"
            onClick={() => setCurrentPage("progress")}
          >
            View Full Progress
          </button>
        </div>
      </div>
    </section>

      <section style={styles.section}>
        <div style={styles.sectionHeadingWrap}>
          <p style={styles.sectionEyebrow}>Explore</p>
          <h3 style={styles.sectionTitle}>Everything is connected.</h3>
          <p style={styles.sectionText}>
            Training, nutrition, progress, and mindset all matter. Use these to move around
            the site.
          </p>
        </div>

        <div style={styles.fourCardGrid}>
          <ActionCard
            title="About Me"
            text="My story, what I learned, and why I made this site."
            buttonLabel="Go to About"
            onClick={() => setCurrentPage("about")}
          />
          <ActionCard
            title="Workout Plans & Training"
            text="How I train, what split I run, and what actually works for me."
            buttonLabel="Go to Training"
            onClick={() => setCurrentPage("training")}
          />
          <ActionCard
            title="Nutrition & Diet"
            text="Simple, realistic nutrition built around performance and staying consistent."
            buttonLabel="Go to Nutrition"
            onClick={() => setCurrentPage("nutrition")}
          />
          <ActionCard
            title="My Progress"
            text="Where I started, what I went through, and how I got here."
            buttonLabel="Go to Progress"
            onClick={() => setCurrentPage("progress")}
          />
          <ActionCard
            title="Mindset"
            text="The discipline, perspective, and lessons that helped me grow inside and outside the gym."
            buttonLabel="Go to Mindset"
            onClick={() => setCurrentPage("mindset")}
          />
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main style={styles.pageMain}>
      <PageIntro
        eyebrow="About"
        title="My story"
        text="I’m Evan Lee, a normal person just like you, trying to show how easy it is to live your life while staying disciplined."
      />

      <section style={styles.pageSection}>
        <div style={styles.aboutFlow}>
          <div style={styles.aboutTopRow}>
            <ImageCard src={images.aboutMain} label="about-main.jpg" minHeight="var(--about-main-image-height)" />

            <div style={styles.aboutLongTextWrap}>
              <h3 style={styles.sectionTitle}>How it started</h3>
              <p style={styles.sectionText}>
                I started when I was 17, still in high school. At the time, I didn’t really
                know what I was doing — I just knew I wanted to change.
              </p>
              <p style={styles.sectionText}>
                I grew up overweight and didn’t feel confident in myself. I didn’t like how I
                looked, and I felt pretty alone. I went through a period where I was dealing
                with a lot mentally, including depression, and I was trying to figure out who
                I was and where I was going.
              </p>
              <p style={styles.sectionText}>That’s what pushed me into the gym.</p>
              <p style={styles.sectionText}>
                At first, I went to the extreme. I thought the fastest way to change was to
                lose as much weight as possible, so I ended up starving myself and dropped
                around 40 pounds in a month. Looking back, it wasn’t healthy, but it taught me
                a lot about what not to do.
              </p>
            </div>
          </div>

          <div style={styles.aboutLongTextWrap}>
            <p style={styles.sectionText}>
              After that, I kept going back and forth — overeating, under-eating, trying
              different diets, and just learning everything the hard way.
            </p>
            <p style={styles.sectionText}>
              Over time, I started to understand that fitness isn’t just about how you look.
              It’s about your relationship with yourself. It’s about learning how to balance
              discipline with self-respect, and pushing yourself without destroying yourself.
            </p>
            <p style={styles.sectionText}>
              The gym became more than just a place to work out — it became something that
              helped me get through a lot in my life. Whether it was dealing with tough
              situations, breakups, or just feeling lost, it gave me structure and something to
              build on.
            </p>
            <p style={styles.sectionText}>
              It shaped me into a more disciplined person, not just physically, but in how I
              carry myself every day.
            </p>
            <p style={styles.sectionText}>
              Now I’ve just turned 21, and I’m in a place where I’m genuinely happy with where
              I’m at — but not content. I still want more. I want to keep improving, but in a
              healthy and sustainable way. I’m striving to become the best version of myself
              while also helping others do the same.
            </p>
            <p style={styles.sectionText}>
              I’m still learning every day, and that’s the point. This journey doesn’t really
              end — it just evolves.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.pageSectionAlt}>
        <div style={styles.aboutStoryBox}>
          <p style={styles.sectionEyebrow}>Why I made this site</p>
          <div style={styles.aboutLongTextWrap}>
            <p style={styles.sectionText}>
              I made this site to put my passion out there and give back what I’ve learned.
            </p>
            <p style={styles.sectionText}>
              I didn’t have much guidance when I started — not just in the gym, but in life in
              general. A lot of what I learned came from going through things on my own and
              figuring it out the hard way.
            </p>
            <p style={styles.sectionText}>
              This isn’t just about workouts or diet plans. It’s about learning how to handle
              life — whether that’s dealing with depression, going through a breakup, facing
              loss, or just trying to stay on track when things get hard.
            </p>
            <p style={styles.sectionText}>
              I want to show that you can balance self-improvement with real life. You don’t
              have to be perfect, and you don’t have to isolate yourself to get better.
            </p>
            <p style={styles.sectionText}>
              If I can share what worked for me and help even one person stay consistent, think
              better, or feel less alone in what they’re going through, then that’s enough.
            </p>
            <p style={styles.sectionText}>
              Everything I put on here comes from real experience — things I’ve actually gone
              through and learned from.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.pageSection}>
        <div style={styles.twoColumn}>
          <div>
            <p style={styles.sectionEyebrow}>Mindset</p>
            <h3 style={styles.sectionTitle}>Perseverance matters.</h3>
            <p style={styles.sectionText}>
              The gym taught me a lot, but one of the biggest things it taught me is that real
              growth comes from staying with something even when it gets uncomfortable.
            </p>
            <p style={styles.sectionText}>
              That applies outside the gym too. Being mentally strong, staying disciplined, and
              being willing to step away from the regular path matters to me just as much as
              training does.
            </p>
          </div>
          <ImageCard src={images.aboutMindset} label="about-mindset.jpg" minHeight="var(--about-mindset-image-height)" />
        </div>
      </section>
    </main>
  );
}

function TrainingToggle({ open, onClick, openLabel, closedLabel, variant }) {
  return (
    <button
      type="button"
      className={`trainingToggle${variant === "card" ? " trainingToggle--card" : ""}`}
      aria-expanded={open}
      onClick={onClick}
    >
      <span>{open ? openLabel : closedLabel}</span>
      <span className={`trainingChevron${open ? " isOpen" : ""}`} aria-hidden="true">
        ⌄
      </span>
    </button>
  );
}

/* Mobile-only workout card: eyebrow + title full-width above a compact  */
/* floated portrait image with the intro text wrapping beside it, then   */
/* continuing full width if longer than the image (float + flow-root).  */
/* Desktop keeps the existing two-column grid untouched — see the       */
/* trainingDesktopLayout / trainingMobileLayout className toggle.       */
function TrainingMobileCard({
  eyebrow,
  title,
  image,
  label,
  caption,
  sectionKey,
  intro,
  expanded,
  open,
  onToggle,
  openLabel,
  closedLabel,
}) {
  return (
    <div className="trainingMobileLayout" style={styles.trainingMobileCard}>
      <p style={styles.sectionEyebrow}>{eyebrow}</p>
      <h3 style={styles.sectionTitle}>{title}</h3>
      <div style={styles.trainingMobileImageWrap}>
        <ImageCard
          src={image}
          label={label}
          caption={caption}
          minHeight={`var(--training-image-height-${sectionKey})`}
          position={`var(--training-image-pos-${sectionKey})`}
          aspect={`var(--training-image-aspect-${sectionKey})`}
          maxHeight={`var(--training-image-max-${sectionKey})`}
          style={styles.trainingMobileImage}
        />
        {intro}
      </div>
      <div className={`trainingCollapsible${open ? " isOpen" : ""}`}>{expanded}</div>
      <TrainingToggle
        open={open}
        onClick={onToggle}
        openLabel={openLabel}
        closedLabel={closedLabel}
        variant="card"
      />
    </div>
  );
}

function TrainingPage() {
  const sections = [
    ["how-i-train", "How I Train"],
    ["philosophy", "Philosophy"],
    ["split", "Current Split"],
    ["legs", "Leg Day"],
    ["upper", "Upper Body"],
    ["arms", "Arms + Cardio"],
    ["splits", "Split Ratings"],
  ];

  const [open, setOpen] = useState({
    howITrain: false,
    philosophy: false,
    splitWhy: false,
    legs: false,
    upper: false,
    arms: false,
  });

  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <main style={styles.pageMain}>
      <PageIntro
        eyebrow="Training"
        title="Workout Plans & Training"
        text="What I run, how I train, and what actually works for me."
      />

      <section style={styles.quickNavWrap}>
        <div style={styles.quickNav} className="trainingQuickNav">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} style={styles.quickNavButton}>
              {label}
            </a>
          ))}
        </div>
      </section>

      <section id="how-i-train" style={styles.pageSection}>
        <div className="trainingDesktopLayout">
          <div style={styles.trainingWorkoutGrid}>
            <div>
              <p style={styles.sectionEyebrow}>Overview</p>
              <h3 style={styles.sectionTitle}>How I train</h3>
              <div style={styles.longTextWrap}>
                <p style={styles.sectionText}>
                  One thing I stand by is this: You’re not going to grow if you’re not pushing
                  yourself.
                </p>
                <p style={styles.sectionText}>
                  You need to train hard. You need to push close to failure. That’s where growth
                  actually happens.
                </p>
                <div className={`trainingCollapsible${open.howITrain ? " isOpen" : ""}`}>
                  <p style={styles.sectionText}>
                    I focus on progressive overload — getting stronger over time, whether that’s
                    more weight, more reps, or better control.
                  </p>
                  <p style={styles.sectionText}>
                    Form is important, but I’m not saying you need perfect form on every single
                    rep. On those last reps, it’s okay to struggle a little, maybe even use a bit
                    of body English — that’s part of pushing intensity.
                  </p>
                  <p style={styles.sectionText}>
                    But at the same time, don’t lose the point. You still need to focus on the
                    contraction, the stretch, and actually feeling the muscle work.
                  </p>
                  <p style={styles.sectionText}>
                    I like staying in the 6–8 rep range for most of my sets because it lets me
                    train with high intensity. But honestly, reps don’t matter as much as people
                    think. What matters is being intentional and giving maximum effort.
                  </p>
                </div>
              </div>
              <TrainingToggle
                open={open.howITrain}
                onClick={() => toggle("howITrain")}
                openLabel="Show less"
                closedLabel="Read more"
              />
            </div>
            <ImageCard
              src={images.trainingOverview}
              label="training-overview.jpg"
              minHeight="var(--training-image-height-overview)"
              position="var(--training-image-pos-overview)"
              aspect="var(--training-image-aspect-overview)"
              maxHeight="var(--training-image-max-overview)"
            />
          </div>
        </div>
        <TrainingMobileCard
          eyebrow="Overview"
          title="How I train"
          image={images.trainingOverview}
          label="training-overview.jpg"
          sectionKey="overview"
          intro={
            <>
              <p style={styles.sectionText}>
                One thing I stand by is this: You’re not going to grow if you’re not pushing
                yourself.
              </p>
              <p style={styles.sectionText}>
                You need to train hard. You need to push close to failure. That’s where growth
                actually happens.
              </p>
            </>
          }
          expanded={
            <>
              <p style={styles.sectionText}>
                I focus on progressive overload — getting stronger over time, whether that’s
                more weight, more reps, or better control.
              </p>
              <p style={styles.sectionText}>
                Form is important, but I’m not saying you need perfect form on every single
                rep. On those last reps, it’s okay to struggle a little, maybe even use a bit
                of body English — that’s part of pushing intensity.
              </p>
              <p style={styles.sectionText}>
                But at the same time, don’t lose the point. You still need to focus on the
                contraction, the stretch, and actually feeling the muscle work.
              </p>
              <p style={styles.sectionText}>
                I like staying in the 6–8 rep range for most of my sets because it lets me
                train with high intensity. But honestly, reps don’t matter as much as people
                think. What matters is being intentional and giving maximum effort.
              </p>
            </>
          }
          open={open.howITrain}
          onToggle={() => toggle("howITrain")}
          openLabel="Show less"
          closedLabel="Read more"
        />
      </section>

      <section id="philosophy" style={styles.pageSectionAlt}>
        <div style={styles.storyBox}>
          <p style={styles.sectionEyebrow}>Philosophy</p>
          <h3 style={styles.sectionTitle}>My training philosophy</h3>
          <p style={styles.sectionText}>
            I usually aim for 3 sets of 6–10 reps, starting my first set closer to 10, then
            pushing heavier into the 6–8 range.
          </p>
          <div className={`trainingCollapsible${open.philosophy ? " isOpen" : ""}`}>
            <p style={styles.sectionText}>
              My goal is to train hard and push close to failure. I don’t just move weight — I
              try to actually feel the muscle working.
            </p>
            <p style={styles.sectionText}>
              I also don’t overcomplicate things. Good form, intensity, and consistency matter
              way more than doing a bunch of random exercises.
            </p>
            <p style={styles.sectionText}>
              And one thing I always stand by: Don’t skip your cardio. Even on a bulk, 10
              minutes is enough — just do something. I like running outside when I can, but if
              I’m short on time I’ll just hit a quick mile on the treadmill.
            </p>
          </div>
          <TrainingToggle
            open={open.philosophy}
            onClick={() => toggle("philosophy")}
            openLabel="Show less"
            closedLabel="Read more"
          />
        </div>
      </section>

      <section id="split" style={styles.pageSection}>
        <div style={styles.infoPanel}>
          <p style={styles.sectionEyebrow}>Current split</p>
          <h3 style={styles.sectionTitle}>Lower → Upper → Arms/Cardio</h3>
          <p style={styles.sectionText}>
            I run a Lower → Upper → Arms/Cardio split, then repeat, with Sunday as a full rest
            day.
          </p>
          <div className={`trainingCollapsible${open.splitWhy ? " isOpen" : ""}`}>
            <p style={styles.sectionText}>
              There’s a reason I put legs first. By placing legs between upper and arms, I avoid
              arm fatigue carrying into my upper body day. That way I can go into upper days as
              fresh as possible and perform better.
            </p>
          </div>
          <TrainingToggle
            open={open.splitWhy}
            onClick={() => toggle("splitWhy")}
            openLabel="Hide"
            closedLabel="Why this order?"
          />
          <div style={styles.weekGrid}>
            <SmallInfoCard title="Monday" text="Legs" />
            <SmallInfoCard title="Tuesday" text="Upper" />
            <SmallInfoCard title="Wednesday" text="Arms + Cardio + Abs" />
            <SmallInfoCard title="Then repeat" text="Keep the cycle moving" />
            <SmallInfoCard title="Sunday" text="Full rest day" />
          </div>
          <p style={styles.sectionText}>
            I also stay active outside the gym. I play sports like volleyball or basketball,
            and I run a lot too.
          </p>
        </div>
      </section>

      <section id="legs" style={styles.pageSectionAlt}>
        <div className="trainingDesktopLayout">
          <div style={styles.trainingWorkoutGrid}>
            <div>
              <p style={styles.sectionEyebrow}>Leg day</p>
              <h3 style={styles.sectionTitle}>Base leg day</h3>
              <p style={styles.sectionText}>
                I usually start with a warm-up on the treadmill to get blood flowing, stretch a
                bit, and get ready. Then I go straight into a pressing movement.
              </p>
              <div className={`trainingCollapsible${open.legs ? " isOpen" : ""}`}>
                <p style={styles.sectionText}>
                  I’m a big believer that squats are one of the best exercises, but I understand
                  not everyone’s body is built for them. If squats don’t work for you, a hack
                  squat or leg press is still a solid option.
                </p>
                <BulletList
                  items={[
                    "Squats or hack squat / leg press",
                    "Leg extensions — 3 sets of 6–10",
                    "Leg curls — 3 sets of 6–10",
                    "Roman chair extensions for lower back and glutes",
                    "Adductors when I feel like adding extra work",
                  ]}
                />
                <p style={styles.sectionText}>
                  Since I’m also somewhat athletic, I may add plyometrics too, but that’s more
                  optional. I’ll throw in things like RDLs or Bulgarian split squats here and
                  there, but this is what built my legs.
                </p>
              </div>
              <TrainingToggle
                open={open.legs}
                onClick={() => toggle("legs")}
                openLabel="Hide Workout"
                closedLabel="View Workout"
              />
            </div>
            <ImageCard
              src={images.trainingLegs}
              label="training-legs.jpg"
              minHeight="var(--training-image-height-legs)"
              position="var(--training-image-pos-legs)"
              aspect="var(--training-image-aspect-legs)"
              maxHeight="var(--training-image-max-legs)"
              caption="Leg Day"
            />
          </div>
        </div>
        <TrainingMobileCard
          eyebrow="Leg day"
          title="Base leg day"
          image={images.trainingLegs}
          label="training-legs.jpg"
          caption="Leg Day"
          sectionKey="legs"
          intro={
            <p style={styles.sectionText}>
              I usually start with a warm-up on the treadmill to get blood flowing, stretch a
              bit, and get ready. Then I go straight into a pressing movement.
            </p>
          }
          expanded={
            <>
              <p style={styles.sectionText}>
                I’m a big believer that squats are one of the best exercises, but I understand
                not everyone’s body is built for them. If squats don’t work for you, a hack
                squat or leg press is still a solid option.
              </p>
              <BulletList
                items={[
                  "Squats or hack squat / leg press",
                  "Leg extensions — 3 sets of 6–10",
                  "Leg curls — 3 sets of 6–10",
                  "Roman chair extensions for lower back and glutes",
                  "Adductors when I feel like adding extra work",
                ]}
              />
              <p style={styles.sectionText}>
                Since I’m also somewhat athletic, I may add plyometrics too, but that’s more
                optional. I’ll throw in things like RDLs or Bulgarian split squats here and
                there, but this is what built my legs.
              </p>
            </>
          }
          open={open.legs}
          onToggle={() => toggle("legs")}
          openLabel="Hide Workout"
          closedLabel="View Workout"
        />
      </section>

      <section id="upper" style={styles.pageSection}>
        <div className="trainingDesktopLayout">
          <div style={styles.twoColumnReverse}>
            <ImageCard
              src={images.trainingUpper}
              label="training-upper.jpg"
              minHeight="var(--training-image-height-upper)"
              position="var(--training-image-pos-upper)"
              aspect="var(--training-image-aspect-upper)"
              maxHeight="var(--training-image-max-upper)"
              caption="Upper Body"
              style={{ order: "var(--training-upper-image-order)" }}
            />
            <div>
              <p style={styles.sectionEyebrow}>Upper body</p>
              <h3 style={styles.sectionTitle}>Chest, back, and extras</h3>
              <p style={styles.sectionText}>
                For upper body, I like to do 3 chest movements and 3 back movements, and I
                rotate which one I start with.
              </p>
              <div className={`trainingCollapsible${open.upper ? " isOpen" : ""}`}>
                <p style={styles.sectionText}>
                  For example: Tuesday I might start with chest. Friday I might start with back.
                </p>
                <div style={styles.dualListGrid}>
                  <div>
                    <h4 style={styles.miniHeading}>Chest</h4>
                    <BulletList
                      items={[
                        "Cable fly or pec deck — 3 sets",
                        "Low to high cable fly — 2 sets",
                        "Incline press, usually Smith machine, or dips with a forward lean",
                      ]}
                    />
                  </div>
                  <div>
                    <h4 style={styles.miniHeading}>Back</h4>
                    <BulletList
                      items={[
                        "T-bar rows — 3 sets",
                        "Single-arm low to high row — 3 sets",
                        "Lat pulldown — 3 sets",
                      ]}
                    />
                  </div>
                </div>
                <h4 style={styles.miniHeading}>Shoulders and extras</h4>
                <BulletList
                  items={[
                    "Cable lateral raises",
                    "Rear delt cable flys",
                    "Shrugs for traps",
                  ]}
                />
                <p style={styles.sectionText}>
                  I know it sounds like a lot, but I stay efficient. Depending on the day, I’m
                  usually in the gym for about 40 minutes to 1 hour 20 minutes.
                </p>
              </div>
              <TrainingToggle
                open={open.upper}
                onClick={() => toggle("upper")}
                openLabel="Hide Workout"
                closedLabel="View Workout"
              />
            </div>
          </div>
        </div>
        <TrainingMobileCard
          eyebrow="Upper body"
          title="Chest, back, and extras"
          image={images.trainingUpper}
          label="training-upper.jpg"
          caption="Upper Body"
          sectionKey="upper"
          intro={
            <p style={styles.sectionText}>
              For upper body, I like to do 3 chest movements and 3 back movements, and I
              rotate which one I start with.
            </p>
          }
          expanded={
            <>
              <p style={styles.sectionText}>
                For example: Tuesday I might start with chest. Friday I might start with back.
              </p>
              <div style={styles.dualListGrid}>
                <div>
                  <h4 style={styles.miniHeading}>Chest</h4>
                  <BulletList
                    items={[
                      "Cable fly or pec deck — 3 sets",
                      "Low to high cable fly — 2 sets",
                      "Incline press, usually Smith machine, or dips with a forward lean",
                    ]}
                  />
                </div>
                <div>
                  <h4 style={styles.miniHeading}>Back</h4>
                  <BulletList
                    items={[
                      "T-bar rows — 3 sets",
                      "Single-arm low to high row — 3 sets",
                      "Lat pulldown — 3 sets",
                    ]}
                  />
                </div>
              </div>
              <h4 style={styles.miniHeading}>Shoulders and extras</h4>
              <BulletList
                items={[
                  "Cable lateral raises",
                  "Rear delt cable flys",
                  "Shrugs for traps",
                ]}
              />
              <p style={styles.sectionText}>
                I know it sounds like a lot, but I stay efficient. Depending on the day, I’m
                usually in the gym for about 40 minutes to 1 hour 20 minutes.
              </p>
            </>
          }
          open={open.upper}
          onToggle={() => toggle("upper")}
          openLabel="Hide Workout"
          closedLabel="View Workout"
        />
      </section>

      <section id="arms" style={styles.pageSectionAlt}>
        <div className="trainingDesktopLayout">
          <div style={styles.trainingWorkoutGrid}>
            <div>
              <p style={styles.sectionEyebrow}>Arms + cardio</p>
              <h3 style={styles.sectionTitle}>My fake rest day</h3>
              <p style={styles.sectionText}>
                This is my “fake rest day,” but I’m still getting work in. I start with abs
                because I like to do cable crunches, and if your arms are already cooked it’s
                harder to do them well.
              </p>
              <div className={`trainingCollapsible${open.arms ? " isOpen" : ""}`}>
                <div style={styles.dualListGrid}>
                  <div>
                    <h4 style={styles.miniHeading}>Abs + biceps</h4>
                    <BulletList
                      items={[
                        "Cable crunches — 3 hard sets",
                        "Cable curls — 3 sets",
                        "Machine preacher curls — 2 sets",
                        "Reverse curls",
                      ]}
                    />
                  </div>
                  <div>
                    <h4 style={styles.miniHeading}>Triceps + shoulders</h4>
                    <BulletList
                      items={[
                        "V-bar pushdowns — 3 sets",
                        "Single-arm cable extensions — 3 sets",
                        "Lateral raises — 2 hard sets",
                        "Forearms on cables optional",
                      ]}
                    />
                  </div>
                </div>
                <p style={styles.sectionText}>
                  Then I finish with cardio. And one thing I believe: abs aren’t just made in the
                  kitchen — you still have to train them.
                </p>
              </div>
              <TrainingToggle
                open={open.arms}
                onClick={() => toggle("arms")}
                openLabel="Hide Workout"
                closedLabel="View Workout"
              />
            </div>
            <ImageCard
              src={images.trainingArms}
              label="training-arms.jpg"
              minHeight="var(--training-image-height-arms)"
              position="var(--training-image-pos-arms)"
              aspect="var(--training-image-aspect-arms)"
              maxHeight="var(--training-image-max-arms)"
              caption="Arms + Cardio"
            />
          </div>
        </div>
        <TrainingMobileCard
          eyebrow="Arms + cardio"
          title="My fake rest day"
          image={images.trainingArms}
          label="training-arms.jpg"
          caption="Arms + Cardio"
          sectionKey="arms"
          intro={
            <p style={styles.sectionText}>
              This is my “fake rest day,” but I’m still getting work in. I start with abs
              because I like to do cable crunches, and if your arms are already cooked it’s
              harder to do them well.
            </p>
          }
          expanded={
            <>
              <div style={styles.dualListGrid}>
                <div>
                  <h4 style={styles.miniHeading}>Abs + biceps</h4>
                  <BulletList
                    items={[
                      "Cable crunches — 3 hard sets",
                      "Cable curls — 3 sets",
                      "Machine preacher curls — 2 sets",
                      "Reverse curls",
                    ]}
                  />
                </div>
                <div>
                  <h4 style={styles.miniHeading}>Triceps + shoulders</h4>
                  <BulletList
                    items={[
                      "V-bar pushdowns — 3 sets",
                      "Single-arm cable extensions — 3 sets",
                      "Lateral raises — 2 hard sets",
                      "Forearms on cables optional",
                    ]}
                  />
                </div>
              </div>
              <p style={styles.sectionText}>
                Then I finish with cardio. And one thing I believe: abs aren’t just made in the
                kitchen — you still have to train them.
              </p>
            </>
          }
          open={open.arms}
          onToggle={() => toggle("arms")}
          openLabel="Hide Workout"
          closedLabel="View Workout"
        />
      </section>

      <section id="splits" style={styles.pageSection}>
        <div style={styles.sectionHeadingWrap}>
          <p style={styles.sectionEyebrow}>My take</p>
          <h3 style={styles.sectionTitle}>Different splits</h3>
        </div>
        <div style={styles.fourCardGrid}>
          <RatingCard
            title="Push / Pull / Legs"
            rating="7/10"
            text="Good for volume and structure, especially if you train a lot. The only downside in my opinion is frequency if you’re not running it often enough."
          />
          <RatingCard
            title="Upper / Lower"
            rating="10/10"
            text="This is what I run now, and honestly I think it’s one of the best splits for most people."
            highlight
          />
          <RatingCard
            title="Full Body"
            rating="8/10"
            text="Good for busy schedules and general fitness. It definitely has its place."
          />
          <RatingCard
            title="Bro Split"
            rating="5/10"
            text="It works, but I don’t think it’s the most optimal for most people."
          />
        </div>
        <div style={styles.storyBoxCompact}>
          <p style={styles.sectionText}>
            Final training reminder: You need to push yourself. You can’t grow if you’re not
            going hard. Progressive overload matters. Effort matters. I’m not saying every rep
            has to be perfect — sometimes those messy last reps are where growth happens. But
            don’t lose the focus on the contraction and the stretch.
          </p>
          <p style={styles.sectionTextStrong}>At the end of the day: Consistency over motivation.</p>
        </div>
      </section>
    </main>
  );
}

function NutritionToggle({ open, onClick, openLabel, closedLabel, variant }) {
  return (
    <button
      type="button"
      className={`nutritionToggle${variant === "onImage" ? " nutritionToggle--onImage" : ""}${
        variant === "phaseCard" ? " nutritionToggle--phaseCard" : ""
      }`}
      aria-expanded={open}
      onClick={onClick}
    >
      <span>{open ? openLabel : closedLabel}</span>
      {variant === "phaseCard" ? (
        <span aria-hidden="true">→</span>
      ) : (
        <span className={`nutritionChevron${open ? " isOpen" : ""}`} aria-hidden="true">
          ⌄
        </span>
      )}
    </button>
  );
}

function NutritionHero({ open, onToggle }) {
  return (
    <div
      style={{
        ...styles.nutritionHero,
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.58) 100%), url(${images.nutritionMain})`,
      }}
    >
      <div style={styles.nutritionHeroContent}>
        <p style={styles.nutritionHeroEyebrow}>Approach</p>
        <h3 style={styles.nutritionHeroTitle}>Simple and realistic</h3>
        <div style={styles.nutritionHeroTextWrap}>
          <p style={styles.nutritionHeroText}>
            I keep my nutrition pretty simple: higher carbs, higher protein, and lower
            fats.
          </p>
          <p style={styles.nutritionHeroText}>
            Carbs are not the enemy — they’re actually one of the biggest things that fuel
            your body, your workouts, and your energy throughout the day.
          </p>
          <div className={`nutritionCollapsible${open ? " isOpen" : ""}`}>
            <p style={styles.nutritionHeroText}>
              I aim for about 1g of protein per pound of body weight, and honestly I usually
              overshoot that, which isn’t a bad thing.
            </p>
            <p style={styles.nutritionHeroText}>
              I don’t always track my carbs unless I’m really dialed in, but I naturally
              keep them high because I know how much they help my performance.
            </p>
            <p style={styles.nutritionHeroText}>
              For fats, I usually keep them around 30–50g, especially when I’m trying to
              stay lean. I’ve noticed that when I eat higher fats, I start to feel sluggish
              and just not as good overall. That being said, fats will naturally go up more
              when I’m bulking.
            </p>
          </div>
        </div>
        <div style={styles.nutritionHeroChipRow}>
          <span style={styles.nutritionHeroChip}>High carb</span>
          <span style={styles.nutritionHeroChip}>~1g protein / lb</span>
          <span style={styles.nutritionHeroChip}>30–50g fats</span>
        </div>
        <NutritionToggle
          open={open}
          onClick={onToggle}
          openLabel="Show less"
          closedLabel="Read more"
          variant="onImage"
        />
      </div>
    </div>
  );
}

function NutritionCalorieIcon() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C9 6 6 8.5 6 13a6 6 0 0 0 12 0c0-2.2-1-4-2.3-5.7.4 2.3-.7 3.8-2.1 2.7.8-2.6-.3-5.3-1.6-8z"
      />
    </svg>
  );
}

function NutritionProteinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <g fill="currentColor">
        <rect x="1" y="9" width="3" height="6" rx="1" />
        <rect x="20" y="9" width="3" height="6" rx="1" />
        <rect x="5" y="7" width="2.4" height="10" rx="1" />
        <rect x="16.6" y="7" width="2.4" height="10" rx="1" />
        <rect x="8" y="10.8" width="8" height="2.4" rx="1" />
      </g>
    </svg>
  );
}

function NutritionCarbsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <g fill="currentColor">
        <rect x="11.3" y="3" width="1.4" height="18" rx="0.7" />
        <ellipse cx="8.7" cy="6.5" rx="2.1" ry="1.3" transform="rotate(-35 8.7 6.5)" />
        <ellipse cx="15.3" cy="6.5" rx="2.1" ry="1.3" transform="rotate(35 15.3 6.5)" />
        <ellipse cx="8.7" cy="10.5" rx="2.1" ry="1.3" transform="rotate(-35 8.7 10.5)" />
        <ellipse cx="15.3" cy="10.5" rx="2.1" ry="1.3" transform="rotate(35 15.3 10.5)" />
        <ellipse cx="8.7" cy="14.5" rx="2.1" ry="1.3" transform="rotate(-35 8.7 14.5)" />
        <ellipse cx="15.3" cy="14.5" rx="2.1" ry="1.3" transform="rotate(35 15.3 14.5)" />
      </g>
    </svg>
  );
}

function NutritionFatsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <path fill="currentColor" d="M12 2.5c4 5.2 7 9.3 7 13a7 7 0 0 1-14 0c0-3.7 3-7.8 7-13z" />
    </svg>
  );
}

const NUTRITION_MACRO_ICONS = {
  Calories: NutritionCalorieIcon,
  Protein: NutritionProteinIcon,
  Carbs: NutritionCarbsIcon,
  Fats: NutritionFatsIcon,
};

function NutritionPhaseCard({
  image,
  label,
  phase,
  details,
  meals,
  open,
  onToggle,
  imagePosition = "var(--nutrition-phase-image-pos)",
}) {
  return (
    <div style={styles.nutritionPhaseCard}>
      <ImageCard
        src={image}
        label={label}
        minHeight="var(--nutrition-phase-image-height)"
        aspect="var(--nutrition-phase-image-aspect)"
        maxHeight="var(--nutrition-phase-image-max)"
        position={imagePosition}
        style={{
          margin: "var(--nutrition-phase-image-margin)",
          width: "var(--nutrition-phase-image-width)",
          borderRadius: "var(--nutrition-phase-image-radius)",
        }}
      />
      <p style={styles.nutritionPhaseEyebrow}>Phase</p>
      <h4 style={styles.nutritionPhaseTitle}>{phase}</h4>
      <div style={styles.nutritionMacroGrid}>
        {details.map((d) => {
          const [rawLabel, value] = d.split(/:\s*/);
          const Icon = NUTRITION_MACRO_ICONS[rawLabel];
          return (
            <div key={d} style={styles.nutritionMacroBox}>
              <span style={styles.nutritionMacroIcon} aria-hidden="true">
                {Icon ? <Icon /> : "•"}
              </span>
              <span style={styles.nutritionMacroLabel}>{rawLabel}</span>
              <span style={styles.nutritionMacroValue}>{value}</span>
            </div>
          );
        })}
      </div>
      <div className={`nutritionCollapsible${open ? " isOpen" : ""}`}>
        <BulletList items={meals} />
      </div>
      <NutritionToggle
        open={open}
        onClick={onToggle}
        openLabel="Hide Full Day"
        closedLabel="See Full Day"
        variant="phaseCard"
      />
    </div>
  );
}

function NutritionPage() {
  const [open, setOpen] = useState({
    approach: false,
    cutting: false,
    maintenance: false,
    bulking: false,
  });

  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <main style={styles.pageMain}>
      <PageIntro
        eyebrow="Nutrition"
        title="Nutrition & Diet"
        text="Simple, realistic, and built around performance."
      />

      <section style={styles.pageSection}>
        <NutritionHero open={open.approach} onToggle={() => toggle("approach")} />
      </section>

      <section style={styles.pageSectionAlt}>
        <div style={styles.statsHero}>
          <div>
            <p style={styles.sectionEyebrow}>Stats & phases</p>
            <h3 style={styles.sectionTitle}>Current stats</h3>
            <div style={styles.nutritionStatGrid}>
              <div style={styles.nutritionStatItem}>
                <p style={styles.nutritionStatLabel}>Height</p>
                <p style={styles.nutritionStatValue}>5’8</p>
              </div>
              <div style={styles.nutritionStatItem}>
                <p style={styles.nutritionStatLabel}>Current weight</p>
                <p style={styles.nutritionStatValue}>155–160 lbs</p>
              </div>
              <div style={styles.nutritionStatItem}>
                <p style={styles.nutritionStatLabel}>Current phase</p>
                <p style={styles.nutritionStatValue}>Lean / rebuilding strength</p>
              </div>
              <div style={styles.nutritionStatItem}>
                <p style={styles.nutritionStatLabel}>Next goal</p>
                <p style={styles.nutritionStatValue}>160 lbs lean</p>
              </div>
            </div>
            <p style={styles.sectionText}>
              My weight fluctuates depending on what phase I’m in, but I’ve learned how to
              control it based on my goals.
            </p>
          </div>
          <ImageCard
            src={images.nutritionFoods}
            label="nutrition-foods.jpg"
            minHeight="var(--nutrition-foods-image-height)"
            aspect="var(--nutrition-foods-image-aspect)"
            maxHeight="var(--nutrition-foods-image-max)"
            position="var(--nutrition-foods-image-pos)"
          />
        </div>
      </section>

      <section style={styles.pageSection}>
        <div style={styles.threeCardGrid}>
          <InfoCard
            variant="nutrition"
            title="Calories & Maintenance"
            text="Finding your maintenance calories isn’t an exact science. It takes trial and error, and you have to figure out what works for your body."
          />
          <InfoCard
            variant="nutrition"
            title="Food Choices"
            text="I try to stick mostly to whole foods, but I’m not overly strict. It’s all about balance — not restriction, but not losing control either."
          />
          <InfoCard
            variant="nutrition"
            title="Main Foods"
            chips={[
              "Rice",
              "Chicken",
              "Eggs",
              "Potatoes",
              "Oatmeal",
              "Fruit",
              "Ground turkey",
              "Cottage cheese",
            ]}
          />
        </div>
        <div style={styles.nutritionCallout}>
          <p style={styles.sectionText}>
            When I’m cutting hard, I’ll switch from rice to potatoes more often. They help me
            feel more full while staying lower in calories, which makes it easier to stay
            consistent during a cut.
          </p>
        </div>
      </section>

      <section style={{ ...styles.pageSectionAlt, paddingBottom: "var(--nutrition-meal-section-bottom-pad)" }}>
        <div style={styles.sectionHeadingWrap}>
          <p style={styles.sectionEyebrow}>Real examples</p>
          <h3 style={styles.sectionTitle}>Days of eating by phase</h3>
        </div>
        <div style={styles.mealGrid}>
          <NutritionPhaseCard
            image={images.meal1}
            label="meal-1.jpg"
            phase="Cutting Phase"
            details={[
              "Calories: 1500–1900",
              "Protein: 170g+",
              "Carbs: Moderate–low",
              "Fats: Lower",
            ]}
            meals={[
              "Meal 1: Chicken breast 120g, oatmeal 50g, whey protein 1 scoop, banana 100g",
              "Meal 2: Russet potatoes 250g, egg whites 200g",
              "Meal 3: Chicken breast 150g, potatoes 200g, whole eggs 2 large",
            ]}
            open={open.cutting}
            onToggle={() => toggle("cutting")}
          />
          <NutritionPhaseCard
            image={images.meal2}
            label="meal-2.jpg"
            imagePosition="var(--nutrition-phase-image-pos-maintenance)"
            phase="Maintenance Phase"
            details={[
              "Calories: ~2200",
              "Protein: ~175g",
              "Carbs: ~220g",
              "Fats: ~70g",
            ]}
            meals={[
              "Meal 1: Eggs 3 large, bacon 2 slices, tilapia 120g, mozzarella 30g",
              "Meal 2: Tilapia 150g, eggs 2 large, egg whites 150g",
              "Meal 3: Cottage cheese 200g, chicken gizzard 120g",
            ]}
            open={open.maintenance}
            onToggle={() => toggle("maintenance")}
          />
          <NutritionPhaseCard
            image={images.meal3}
            label="meal-3.jpg"
            phase="Bulking Phase"
            details={[
              "Calories: ~3,100",
              "Protein: ~165g",
              "Carbs: ~330g",
              "Fats: ~115g",
            ]}
            meals={[
              "Meal 1: Eggs 2 large, white rice 100g, protein shake 1 scoop",
              "Meal 2: Ground turkey 75g, white rice 100g, brown rice 75g",
              "Meal 3: Protein bar 1 bar, tortilla 1 large",
              "Meal 4: Ground turkey 75g, brown rice 75g, chicken nuggets 150g",
              "Meal 5: Eggs 1 large",
            ]}
            open={open.bulking}
            onToggle={() => toggle("bulking")}
          />
        </div>
      </section>
    </main>
  );
}

function ProgressPage() {
  const timelineItems = [
    {
      year: "2020",
      image: images.progress2020,
      label: "progress-2020.jpg",
      imagePosition: "center",
      summary: "Before I took training seriously",
      text: "This was before I even took the gym seriously. I was around 180 lbs, overweight, and not confident in how I looked. I didn’t feel like myself, and I knew something had to change. At this point, I didn’t really have a plan — just the realization that I didn’t want to stay like this.",    },
    {
      year: "2021",
      image: images.progress2021,
      label: "progress-2021.jpg",
      imagePosition: "center",
      summary: "Building consistency and better habits",
      text: "This is when I actually started taking the gym seriously. I was still learning a lot and didn’t have everything figured out, but I started building better habits. I began focusing more on lifting, getting stronger, and being consistent. This was the first time I really saw real progress.",    },
    {
      year: "2022",
      image: images.progress2022,
      label: "progress-2022.jpg",
      imagePosition: "center",
      summary: "Getting stronger and seeing real progress",
      text: "By 2022, I had built more consistency and started understanding training better. I was getting stronger, learning which exercises worked best for me, and seeing more visible progress in my physique. I still had a lot to learn, but this was when the gym started feeling like a real part of my life instead of something I was just trying out.",    },
    {
      year: "2023",
      image: images.progress2023,
      label: "progress-2023.jpg",
      imagePosition: "center",
      summary: "Getting lean, but losing balance",
      text: "This year was a mix of progress and mistakes. I got lean again and looked good physically, but I started realizing that chasing being shredded all the time isn’t sustainable. I also had moments where I overdid things and lost balance. This is where I started understanding that fitness is more than just how you look.",    },
    {
      year: "2024",
      image: images.progress2024,
      label: "progress-2024.jpg",
      imagePosition: "center",
      summary: "Disciplined while still enjoying life",
      text: "This was one of my better years overall. I leaned out for graduation and felt confident in my body. I was active, training consistently, and actually enjoying the process more. This year taught me that you can be disciplined while still living your life and not being overly strict.",    },
    {
      year: "2025",
      image: images.progress2025,
      label: "progress-2025.jpg",
      imagePosition: "center",
      summary: "Bigger and stronger, but pushed the bulk too far",
      text: "This year I pushed a bulk harder than before. I gained size and strength, but I also took it too far and ended up around 190 lbs. I felt bigger, but not as athletic or comfortable. This was a big lesson that more weight isn’t always better if you lose control of your habits.",    },
    {
      year: "2026",
      image: images.progress2026,
      label: "progress-2026.jpg",
      imagePosition: "center",
      summary: "Leaner, stronger, and more balanced",
      text: "This is where I’m at now. In the 2026 transformation photo, I was around 165 lbs. I currently fluctuate between about 155 and 160 lbs while rebuilding strength and staying lean. I’m not perfect, but I’ve learned how to avoid extremes and focus on steady progress, consistency, and balance.",    },
  ];

  const [selectedYear, setSelectedYear] = useState(() => {
    if (typeof window !== "undefined") {
      const match = window.location.hash.match(/^#year-(\d{4})$/);
      if (match && timelineItems.some((item) => item.year === match[1])) {
        return match[1];
      }
    }
    return timelineItems[0].year;
  });

  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#year-(\d{4})$/);
      if (match && timelineItems.some((item) => item.year === match[1])) {
        setSelectedYear(match[1]);
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <main style={styles.pageMain}>
      <PageIntro
        eyebrow="Progress"
        title="My Progress"
        text="Where I started, what I went through, and how I got here."
      />

      <section id="progress-top" style={styles.pageSection}>
        <div style={styles.progressHero}>
          <div style={styles.progressHeroImages}>
            <div style={{ ...styles.progressHeroImage, backgroundImage: `url(${images.progress2020})` }}>
              <div style={styles.imageOverlayLabel}>2020</div>
            </div>
            <div style={{ ...styles.progressHeroImage, backgroundImage: `url(${images.progress2026})` }}>
              <div style={styles.imageOverlayLabel}>2026</div>
            </div>
          </div>

          <div style={styles.progressHeroText}>
            <p style={styles.sectionEyebrow}>Transformation</p>
            <h3 style={styles.sectionTitle}>180 lbs → 165 lbs in these photos</h3>
            <p style={styles.sectionText}>
              This wasn’t a perfect journey. I went from being overweight, to cutting way too
              hard, to bulking too far, and then finally learning how to do things with more
              balance.
            </p>
            <p style={styles.sectionText}>
              The biggest change was not just my body — it was learning discipline, patience,
              and how to keep going even when I wasn’t motivated.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.progressButtonSection}>
        <div style={styles.progressYearButtons} className="progressSelectorRow">
          <a href="#progress-top" style={styles.progressYearButton}>Top</a>
          {timelineItems.map((item) => (
            <a
              key={item.year}
              href={`#year-${item.year}`}
              onClick={() => setSelectedYear(item.year)}
              aria-current={item.year === selectedYear ? "location" : undefined}
              style={{
                ...styles.progressYearButton,
                ...(item.year === selectedYear ? styles.progressYearButtonActive : null),
              }}
            >
              {item.year}
            </a>
          ))}
        </div>
      </section>

      <section style={{ ...styles.pageSection, display: "var(--progress-strip-section-display)" }}>
        <div style={styles.sectionHeadingWrap}>
          <p style={styles.sectionEyebrow}>Full transformation</p>
          <h3 style={styles.sectionTitle}>Year by year</h3>
        </div>

        <div style={styles.progressImageStrip}>
          {timelineItems.map((item) => (
            <a key={item.year} href={`#year-${item.year}`} style={styles.progressStripCard}>
              <div style={{ ...styles.progressStripImage, backgroundImage: `url(${item.image})` }}>
                <div style={styles.imageOverlayLabel}>{item.year}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section style={{ ...styles.pageSection, paddingBottom: "var(--progress-timeline-bottom-pad)" }}>
        <div style={styles.timelineWrap}>
          {timelineItems.map((item) => (
            <div
              id={`year-${item.year}`}
              key={item.year}
              className={`progressYearCard${item.year === selectedYear ? " isActive" : ""}`}
            >
              <div style={styles.timelineItem}>
                <div style={styles.timelineYear}>{item.year}</div>
                <div style={styles.timelineCard}>
                  {/* Desktop: original image-beside-full-paragraph layout, untouched. Hidden on mobile. */}
                  <div className="progressDesktopLayout">
                    <div style={styles.timelineInner}>
                      <div
                        style={{
                          ...styles.timelineImage,
                          backgroundImage: `url(${item.image})`,
                          backgroundPosition: item.imagePosition || "center",
                        }}
                      >
                        <div style={styles.imageOverlayLabel}>{item.label}</div>
                      </div>
                      <div>
                        <h4 style={styles.cardTitle}>{item.year}</h4>
                        <p style={styles.cardText}>{item.text}</p>
                      </div>
                    </div>
                  </div>

                  {/* Mobile: portrait photo floats left, year + full paragraph wrap   */}
                  {/* around it in normal text flow, then continue full-width once     */}
                  {/* the text passes the bottom of the photo. Hidden on desktop.       */}
                  <div className="progressMobileLayout">
                    <div style={styles.progressMobileStory}>
                      <div
                        style={{
                          ...styles.progressMobileImage,
                          backgroundImage: `url(${item.image})`,
                          backgroundPosition: item.imagePosition || "center",
                        }}
                      >
                        <div style={styles.imageOverlayLabel}>{item.label}</div>
                      </div>
                      <h4 style={styles.cardTitle}>{item.year}</h4>
                      <p style={styles.cardText}>{item.text}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...styles.pageSectionAlt, paddingBottom: "var(--progress-lessons-bottom-pad)" }}>
        <div style={styles.storyBox}>
          <p style={styles.sectionEyebrow}>What I learned</p>
          <BulletList
            items={[
              "Extremes don’t work long term",
              "Starving yourself is not the answer",
              "Dirty bulking only makes the cut harder",
              "Progress takes patience",
              "Consistency matters more than motivation",
              "Your mindset changes before your body fully does",
            ]}
          />
          <p style={styles.sectionText}>
            I’m still learning, but now I’m doing it in a healthier and more controlled way.
          </p>
        </div>
      </section>
    </main>
  );
}

function MindsetPage() {
  return (
    <main style={styles.pageMain}>
      <PageIntro
        eyebrow="Mindset"
        title="Discipline & Mindset"
        text="This is what actually gets results."
      />

      <section style={styles.pageSection}>
        <div style={styles.twoColumn}>
          <div>
            <p style={styles.sectionEyebrow}>What it takes</p>
            <div style={styles.mindsetLongTextWrap}>
              <p style={styles.sectionText}>
                Achieving any goal comes down to discipline. Before you get your dream
                physique, before you hit that PR you’ve been chasing, you have to be locked in
                mentally first.
              </p>
              <p style={styles.sectionText}>
                As someone who has struggled with depression, I know how hard that can be.
                Making that first step — that first real decision to change — is the hardest
                part. But once you take that step, everything starts to move forward.
              </p>
              <p style={styles.sectionText}>
                Life isn’t easy. The gym isn’t easy. Nothing worth having is easy. That’s
                exactly why you have to keep pushing.
              </p>
              <p style={styles.sectionText}>
                No one is going to do it for you. No one is going to stop their life to fix
                yours. At the end of the day, it’s on you. You have to bet on yourself and
                work for what you want.
              </p>
            </div>
          </div>
          <ImageCard src={images.mindsetMain} label="mindset-main.jpg" minHeight="var(--mindset-main-image-height)" />
        </div>
      </section>

      <section style={styles.pageSectionAlt}>
        <div style={styles.threeCardGrid}>
          <InfoCard
            variant="mindset"
            title="It’s bigger than the gym"
            text="The gym is just a stepping stone. It builds discipline, character, drive, and hunger to be better."
          />
          <InfoCard
            variant="mindset"
            title="Consistency over motivation"
            text="There have been countless days where I wasn’t motivated at all, but I still showed up. That’s what matters."
          />
          <InfoCard
            variant="mindset"
            title="When life hits"
            text="You don’t need to be perfect — you just need to keep going. And if you want it bad enough, you’ll find a way."
          />
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  return (
    <main style={styles.pageMain}>
      <PageIntro
        eyebrow="Contact"
        title="Contact Me"
        text="Whether you’re looking for advice, want to connect, or are interested in coaching, reach out."
      />

      <section style={styles.pageSection}>
        <div style={styles.contactLayout}>
          <div style={styles.contactCard}>
            <p style={styles.sectionText}>
              I built this site to share what I’ve learned and help other people avoid the
              mistakes I made. If you have questions about training, nutrition, mindset, or if
              you’re interested in working with me in the future for coaching or guidance,
              feel free to reach out.
            </p>
            <h4 style={styles.miniHeading}>Potential Services</h4>
            <BulletList
              items={[
                "1-on-1 coaching",
                "Training guidance",
                "Nutrition guidance",
                "Accountability / check-ins",
                "Custom workout plans",
                "General fitness advice",
              ]}
            />
          </div>

          <div style={styles.contactCard}>
            <div style={styles.contactRow}>
              <span style={styles.contactLabel}>Email</span>
              <a href="mailto:evanleefit@gmail.com" style={styles.contactValue} className="contactLink">
                evanleefit@gmail.com
              </a>
            </div>
            <div style={styles.contactRow}>
              <span style={styles.contactLabel}>Instagram</span>
              <a
                href="https://instagram.com/fissawce"
                target="_blank"
                rel="noreferrer"
                style={styles.contactValue}
                className="contactLink"
              >
                @fissawce
              </a>
            </div>
            <div style={styles.contactRow}>
              <span style={styles.contactLabel}>TikTok</span>
              <a
                href="https://tiktok.com/@fissawce"
                target="_blank"
                rel="noreferrer"
                style={styles.contactValue}
                className="contactLink"
              >
                @fissawce
              </a>
            </div>
            <div style={styles.contactRow}>
              <span style={styles.contactLabel}>YouTube</span>
              <span style={styles.contactValue}>TBA</span>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.pageSectionAlt}>
        <div style={styles.contactStoryBox}>
          <p style={styles.sectionEyebrow}>Work with me</p>
          <p style={styles.sectionText}>
            I’m building this platform not just to share my story, but to help others with
            their own.
          </p>
          <p style={styles.sectionText}>
            In the future, I want to expand into coaching, personal training, and helping
            people build discipline, improve their physique, and create a healthier
            relationship with fitness.
          </p>
          <p style={styles.sectionText}>
            If you’re interested in working with me or following that journey, stay tuned.
          </p>
          <p style={styles.sectionText}>
            I’m still growing, still learning, and still building — but if my experience can
            help you, I’d love to connect.
          </p>
        </div>
      </section>
    </main>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <section style={styles.pageIntro}>
      <p style={styles.sectionEyebrow}>{eyebrow}</p>
      <h2 style={styles.pageTitle}>{title}</h2>
      <p style={styles.pageIntroText}>{text}</p>
    </section>
  );
}

function ImageCard({
  src,
  label,
  minHeight = 320,
  position = "center",
  caption,
  aspect,
  maxHeight,
  style,
}) {
  return (
    <div
      style={{
        ...styles.imageCard,
        minHeight,
        backgroundPosition: position,
        ...(aspect ? { aspectRatio: aspect, maxHeight: maxHeight || "none" } : null),
        ...style,
        backgroundImage: `url(${src})`,
      }}
    >
      <div style={styles.imageOverlayLabel}>{label}</div>
      {caption && <div className="imageCaption">{caption}</div>}
    </div>
  );
}

function ActionCard({ title, text, buttonLabel, onClick }) {
  return (
    <div style={styles.actionCard}>
      <h4 style={styles.cardTitle}>{title}</h4>
      <p style={styles.cardText}>{text}</p>
      <button style={styles.cardButton} className="ctaButtonDark" onClick={onClick}>
        {buttonLabel}
      </button>
    </div>
  );
}

function InfoCard({ title, text, variant, chips }) {
  const cardStyle =
    variant === "mindset"
      ? styles.mindsetInfoCard
      : variant === "nutrition"
      ? styles.nutritionInfoCard
      : styles.infoCard;
  return (
    <div style={cardStyle}>
      <h4 style={styles.cardTitle}>{title}</h4>
      {chips ? (
        <div style={styles.nutritionFoodChips}>
          {chips.map((chip) => (
            <span key={chip} style={styles.nutritionFoodChip}>
              {chip}
            </span>
          ))}
        </div>
      ) : (
        <p style={styles.cardText}>{text}</p>
      )}
    </div>
  );
}

function SmallInfoCard({ title, text }) {
  return (
    <div style={styles.smallInfoCard}>
      <p style={styles.smallInfoTitle}>{title}</p>
      <p style={styles.smallInfoText}>{text}</p>
    </div>
  );
}

function RatingCard({ title, rating, text, highlight }) {
  return (
    <div
      style={highlight ? { ...styles.ratingCard, ...styles.ratingCardHighlight } : styles.ratingCard}
    >
      {highlight && <p style={styles.ratingEyebrow}>What I run</p>}
      <p style={styles.rating}>{rating}</p>
      <h4 style={styles.cardTitle}>{title}</h4>
      <p style={styles.cardText}>{text}</p>
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul style={styles.bulletList}>
      {items.map((item) => (
        <li key={item} style={styles.bulletItem}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function MealCard({ image, label, phase, details, meals }) {
  return (
    <div style={styles.mealCard}>
      <div style={{ ...styles.mealImage, backgroundImage: `url(${image})` }}>
        <div style={styles.imageOverlayLabel}>{label}</div>
      </div>
      <h4 style={styles.cardTitle}>{phase}</h4>
      <BulletList items={details} />
      <BulletList items={meals} />
    </div>
  );
}

function TimelineItem({ year, image, label, text }) {
  return (
    <div style={styles.timelineItem}>
      <div style={styles.timelineYear}>{year}</div>
      <div style={styles.timelineCard}>
        <div style={styles.timelineInner}>
          <div style={{ ...styles.timelineImage, backgroundImage: `url(${image})` }}>
            <div style={styles.imageOverlayLabel}>{label}</div>
          </div>
          <div>
            <h4 style={styles.cardTitle}>{year}</h4>
            <p style={styles.cardText}>{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileBottomNav({ currentPage, setCurrentPage, isMobile }) {
  if (!isMobile) return null;

  const navItems = [
    ["home", "Home", "⌂"],
    ["training", "Train", "◉"],
    ["nutrition", "Food", "◆"],
    ["progress", "Progress", "▣"],
    ["contact", "Contact", "✉"],
  ];

  return (
    <nav style={styles.mobileBottomNav}>
      {navItems.map(([key, label, icon]) => (
        <button
          key={key}
          onClick={() => setCurrentPage(key)}
          style={{
            ...styles.mobileBottomNavButton,
            ...(currentPage === key ? styles.mobileBottomNavButtonActive : {}),
          }}
        >
          <span style={styles.mobileBottomNavIcon}>{icon}</span>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function TopButton({ isMobile, currentPage }) {
  if (isMobile && (currentPage === "progress" || currentPage === "nutrition")) return null;

  return (
    <button
      style={isMobile ? styles.topButtonMobile : styles.topButton}
      className="ctaButtonDark"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑ Top
    </button>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.footerText}>Evan Lee Fitness</p>
      <p style={styles.footerSubtext}>Built with discipline and consistency.</p>
    </footer>
  );
}

const styles = {
  app: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f7f7f7",
    color: "#111111",
    minHeight: "100vh",
  },
  headerWrap: {
    position: "sticky",
    top: 0,
    zIndex: 20,
    backgroundColor: "rgba(255,255,255,0.98)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid #cfcfcf",
    transition: "transform 180ms ease",
  },
  headerInner: {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "20px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  brandTop: {
    margin: 0,
    fontSize: "12px",
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: "#111111",
  },
  brandTitle: {
    margin: "6px 0 0 0",
    fontSize: "24px",
    fontWeight: 700,
    color: "#111111",
  },
  nav: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  navButton: {
    padding: "10px 16px",
    borderRadius: "999px",
    border: "1px solid #dddddd",
    backgroundColor: "#ffffff",
    color: "#111111",
    cursor: "pointer",
    fontWeight: 600,
    transition: "transform 150ms ease, background-color 150ms ease, border-color 150ms ease",
  },
  navButtonActive: {
    backgroundColor: "#111111",
    color: "#ffffff",
    border: "1px solid #111111",
  },
  heroSection: {
    minHeight: "78vh",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
  },
  heroOverlay: {
    width: "100%",
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "40px 24px",
  },
  heroTextBox: {
    maxWidth: "650px",
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: "28px",
    padding: "34px",
    boxShadow: "0 14px 50px rgba(0,0,0,0.14)",
  },
  kicker: {
    margin: 0,
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "1.6px",
    textTransform: "uppercase",
    color: "#666666",
  },
  heroTitle: {
    margin: "10px 0 8px 0",
    fontSize: "48px",
    lineHeight: 1.05,
    color: "#111111",
  },
  heroTagline: {
    margin: "0 0 14px 0",
    fontSize: "18px",
    fontWeight: 700,
    color: "#222222",
  },
  heroText: {
    margin: 0,
    fontSize: "17px",
    lineHeight: 1.75,
    color: "#444444",
  },
  heroButtonsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "22px",
  },
  primaryButton: {
    padding: "12px 20px",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#111111",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: 700,
    transition: "transform 150ms ease, background-color 150ms ease, box-shadow 150ms ease",
  },
  secondaryButton: {
    padding: "12px 20px",
    borderRadius: "999px",
    border: "1px solid #d8d8d8",
    backgroundColor: "#ffffff",
    color: "#111111",
    cursor: "pointer",
    fontWeight: 700,
  },
  linkButton: {
    padding: "12px 20px",
    borderRadius: "999px",
    border: "1px solid #111111",
    backgroundColor: "#111111",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: 700,
  },
  section: {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "var(--home-explore-padding)",
  },
  pageMain: {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "0 24px 80px 24px",
  },
  pageIntro: {
  padding: "var(--page-intro-padding)",
  maxWidth: "760px",
},
  pageTitle: {
  margin: "12px 0",
  fontSize: "var(--page-title-size)",
  lineHeight: 1.1,
  color: "#111111",
  fontWeight: 800,
},
  pageIntroText: {
    margin: 0,
    fontSize: "17px",
    lineHeight: 1.8,
    color: "#4a4a4a",
  },
  pageSection: {
    padding: "24px 0 34px 0",
  },
  pageSectionAlt: {
    padding: "10px 0 34px 0",
  },
  sectionHeadingWrap: {
    maxWidth: "760px",
    marginBottom: "26px",
  },
  sectionEyebrow: {
    margin: 0,
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "1.8px",
    color: "#111111",
    fontWeight: 700,
  },
  sectionTitle: {
    margin: "12px 0 12px 0",
    fontSize: "30px",
    lineHeight: 1.2,
    color: "#111111",
    fontWeight: 700,
  },
  sectionText: {
    margin: 0,
    fontSize: "16px",
    lineHeight: 1.8,
    color: "#4c4c4c",
  },
  sectionTextStrong: {
    margin: "10px 0 0 0",
    fontSize: "18px",
    lineHeight: 1.7,
    color: "#111111",
    fontWeight: 700,
  },
  longTextWrap: {
    display: "grid",
    gap: "14px",
  },
  aboutLongTextWrap: {
    display: "grid",
    gap: "var(--about-long-text-gap)",
  },
  mindsetLongTextWrap: {
    display: "grid",
    gap: "var(--mindset-long-text-gap)",
  },
  aboutFlow: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  aboutTopRow: {
    display: "grid",
    gridTemplateColumns: "var(--about-top-row-columns)",
    gap: "28px",
    alignItems: "start",
},
  fourCardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "18px",
  },
  threeCardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "18px",
  },
  mealGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "18px",
  },
  actionCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "var(--action-card-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minHeight: "var(--action-card-min-height)",
  },
  infoCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "24px",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    minHeight: "190px",
  },
  ratingCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "var(--training-rating-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    minHeight: "var(--training-rating-min-height)",
  },
  ratingCardHighlight: {
    border: "1px solid #111111",
  },
  ratingEyebrow: {
    margin: "0 0 6px 0",
    fontSize: "11px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    color: "#111111",
  },
  mindsetInfoCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "var(--mindset-info-card-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    minHeight: "var(--mindset-info-card-minheight)",
  },
  nutritionInfoCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "var(--nutrition-info-card-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    minHeight: "var(--nutrition-info-card-minheight)",
  },
  smallInfoCard: {
    backgroundColor: "#fafafa",
    borderRadius: "18px",
    padding: "var(--training-small-info-padding)",
    border: "1px solid #ededed",
    minWidth: "var(--training-small-info-min-width)",
    flex: "var(--training-small-info-flex)",
  },
  smallInfoTitle: {
    margin: 0,
    fontWeight: 700,
    fontSize: "15px",
  },
  smallInfoText: {
    margin: "6px 0 0 0",
    color: "#555555",
  },
  cardTitle: {
    margin: 0,
    fontSize: "21px",
  },
  cardText: {
    marginTop: "10px",
    marginBottom: 0,
    fontSize: "15px",
    lineHeight: 1.7,
    color: "#505050",
  },
  cardButton: {
    marginTop: "18px",
    padding: "11px 16px",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#111111",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: 700,
    transition: "transform 150ms ease, background-color 150ms ease, box-shadow 150ms ease",
    alignSelf: "flex-start",
  },
  rating: {
    display: "inline-block",
    margin: "0 0 8px 0",
    fontSize: "13px",
    fontWeight: 700,
    color: "#555555",
    textTransform: "uppercase",
    letterSpacing: "0.6px",
    padding: "4px 10px",
    borderRadius: "999px",
    backgroundColor: "#f4f4f4",
  },
  twoColumn: {
    display: "grid",
    gridTemplateColumns: "var(--two-column-columns)",
    gap: "28px",
    alignItems: "start",
  },
  twoColumnReverse: {
    display: "grid",
    gridTemplateColumns: "var(--two-column-reverse-columns)",
    gap: "var(--training-workout-gap)",
    alignItems: "start",
  },
  trainingWorkoutGrid: {
    display: "grid",
    gridTemplateColumns: "var(--two-column-columns)",
    gap: "var(--training-workout-gap)",
    alignItems: "start",
  },
  trainingMobileCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "18px",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
  },
  trainingMobileImageWrap: {
    display: "flow-root",
  },
  trainingMobileImage: {
    float: "left",
    width: "140px",
    marginRight: "14px",
    marginBottom: "10px",
    borderRadius: "18px",
  },
  dualListGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginTop: "8px",
  },
  imageCard: {
  borderRadius: "28px",
  backgroundColor: "#ececec",
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  overflow: "hidden",
  border: "1px solid #e6e6e6",
  minHeight: "var(--image-card-min-height)",
},
  imageOverlayLabel: {
  display: "none",
},
  storyBox: {
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "28px",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    display: "grid",
    gap: "14px",
  },
  aboutStoryBox: {
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "var(--about-storybox-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    display: "grid",
    gap: "14px",
  },
  contactStoryBox: {
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "var(--contact-storybox-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    display: "grid",
    gap: "14px",
  },
  storyBoxCompact: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "24px",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    marginTop: "18px",
  },
  quickNavWrap: {
    position: "var(--training-quicknav-position)",
    top: "var(--training-quicknav-top)",
    zIndex: 5,
    marginBottom: "18px",
  },
  quickNav: {
    display: "flex",
    flexWrap: "var(--training-quicknav-wrap)",
    overflowX: "var(--training-quicknav-overflow)",
    gap: "var(--training-quicknav-gap)",
    backgroundColor: "rgba(247,247,247,0.96)",
    padding: "var(--training-quicknav-pad)",
  },
  quickNavButton: {
    padding: "var(--training-quicknav-btn-padding)",
    borderRadius: "999px",
    backgroundColor: "#ffffff",
    border: "1px solid #dddddd",
    color: "#111111",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "var(--training-quicknav-btn-font)",
    flexShrink: 0,
    transition: "transform 150ms ease, background-color 150ms ease, border-color 150ms ease",
  },
  infoPanel: {
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "var(--training-panel-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
  },
  weekGrid: {
    display: "var(--training-week-grid-display)",
    gridTemplateColumns: "var(--training-week-grid-columns)",
    flexWrap: "var(--training-week-grid-wrap)",
    overflowX: "var(--training-week-grid-overflow)",
    gap: "var(--training-week-grid-gap)",
    margin: "var(--training-week-grid-margin)",
  },
  miniHeading: {
    margin: "14px 0 8px 0",
    fontSize: "17px",
  },
  bulletList: {
    margin: "12px 0 0 18px",
    padding: 0,
    display: "grid",
    gap: "8px",
  },
  bulletItem: {
    color: "#4c4c4c",
    lineHeight: 1.7,
  },
  statsHero: {
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "28px",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
    alignItems: "center",
  },
  nutritionHero: {
    position: "relative",
    borderRadius: "var(--nutrition-hero-radius)",
    minHeight: "var(--nutrition-hero-min-height)",
    backgroundSize: "cover",
    backgroundPosition: "var(--nutrition-hero-pos)",
    display: "flex",
    alignItems: "flex-end",
    overflow: "hidden",
    border: "1px solid #e6e6e6",
  },
  nutritionHeroContent: {
    maxWidth: "640px",
    padding: "var(--nutrition-hero-padding)",
  },
  nutritionHeroEyebrow: {
    margin: 0,
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "1.8px",
    color: "rgba(255,255,255,0.85)",
    fontWeight: 700,
  },
  nutritionHeroTitle: {
    margin: "10px 0 12px 0",
    fontSize: "30px",
    lineHeight: 1.2,
    color: "#ffffff",
    fontWeight: 700,
  },
  nutritionHeroTextWrap: {
    display: "grid",
    gap: "12px",
  },
  nutritionHeroText: {
    margin: 0,
    fontSize: "16px",
    lineHeight: 1.7,
    color: "rgba(255,255,255,0.92)",
  },
  nutritionHeroChipRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "16px",
  },
  nutritionHeroChip: {
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: "999px",
    backgroundColor: "rgba(255,255,255,0.92)",
    fontSize: "13px",
    fontWeight: 600,
    color: "#222222",
  },
  nutritionMacroRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    margin: "16px 0 4px 0",
  },
  nutritionMacroChip: {
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: "999px",
    backgroundColor: "#f4f4f4",
    fontSize: "13px",
    fontWeight: 600,
    color: "#333333",
  },
  nutritionStatGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "10px",
    margin: "14px 0",
  },
  nutritionStatItem: {
    padding: "var(--nutrition-stat-padding)",
    borderRadius: "14px",
    backgroundColor: "#fafafa",
    border: "1px solid #ededed",
  },
  nutritionStatLabel: {
    margin: 0,
    fontSize: "12px",
    color: "#777777",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    fontWeight: 700,
  },
  nutritionStatValue: {
    margin: "4px 0 0 0",
    fontSize: "16px",
    fontWeight: 700,
    color: "#111111",
  },
  nutritionFoodChips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "10px",
  },
  nutritionFoodChip: {
    display: "inline-block",
    padding: "7px 13px",
    borderRadius: "999px",
    backgroundColor: "#f4f4f4",
    fontSize: "13px",
    fontWeight: 600,
    color: "#333333",
    border: "1px solid #ededed",
  },
  nutritionCallout: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "var(--nutrition-callout-padding)",
    border: "1px solid #e6e6e6",
    borderLeft: "4px solid #111111",
    marginTop: "18px",
  },
  nutritionPhaseCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "18px",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
  },
  nutritionPhaseEyebrow: {
    display: "var(--nutrition-phase-eyebrow-display)",
    margin: "14px 0 2px 0",
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "1px",
    textTransform: "uppercase",
    color: "#8a8a8a",
  },
  nutritionPhaseTitle: {
    margin: "var(--nutrition-phase-title-margin-top) 0 var(--nutrition-phase-title-margin-bottom) 0",
    fontSize: "26px",
    fontWeight: 800,
    color: "#111111",
  },
  nutritionMacroGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "var(--nutrition-macro-grid-gap)",
    margin: "0 0 4px 0",
  },
  nutritionMacroBox: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    padding: "var(--nutrition-macro-box-padding)",
    borderRadius: "14px",
    backgroundColor: "#fafafa",
    border: "1px solid #ededed",
  },
  nutritionMacroIcon: {
    display: "inline-flex",
    width: "var(--nutrition-macro-icon-size)",
    height: "var(--nutrition-macro-icon-size)",
    color: "var(--nutrition-macro-icon-color)",
    marginBottom: "var(--nutrition-macro-icon-margin)",
  },
  nutritionMacroLabel: {
    margin: 0,
    fontSize: "12px",
    color: "#777777",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    fontWeight: 700,
  },
  nutritionMacroValue: {
    margin: 0,
    fontSize: "15px",
    fontWeight: 700,
    color: "#111111",
  },
  nutritionPhaseMacros: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    margin: "10px 0",
  },
  mealCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "18px",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
  },
  mealImage: {
    height: "var(--meal-image-height)",
    borderRadius: "18px",
    backgroundColor: "#efefef",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    overflow: "hidden",
    marginBottom: "16px",

  },
  smallNote: {
    marginTop: "10px",
    marginBottom: 0,
    color: "#666666",
    fontSize: "14px",
  },
  timelineWrap: {
    display: "grid",
    gap: "22px",
  },
  timelineItem: {
    display: "grid",
  gridTemplateColumns: "var(--timeline-item-columns)",
  gap: "var(--timeline-item-gap)",
  alignItems: "start",

  },
  timelineYear: {
    fontWeight: 700,
    fontSize: "22px",
    paddingTop: "14px",
    display: "var(--progress-timeline-year-display)",
  },
  timelineCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "var(--progress-timeline-card-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
  },
  timelineInner: {
    display: "grid",
    gridTemplateColumns: "var(--timeline-inner-columns)",
    gap: "var(--progress-timeline-inner-gap)",
    alignItems: "start",

  },
  timelineImage: {
    height: "var(--progress-timeline-image-height)",
    borderRadius: "18px",
    backgroundColor: "#efefef",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    position: "relative",
    overflow: "hidden",
  },
  progressMobileStory: {
    display: "flow-root",
  },
  progressMobileImage: {
    float: "left",
    width: "var(--progress-mobile-image-width)",
    height: "var(--progress-mobile-image-height)",
    marginRight: "16px",
    marginBottom: "10px",
    borderRadius: "17px",
    backgroundColor: "#efefef",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    position: "relative",
    overflow: "hidden",
  },
  contactLayout: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "18px",
  },
  contactCard: {
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "var(--contact-card-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
  },
  contactRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    flexWrap: "wrap",
    padding: "16px 0",
    borderBottom: "1px solid #ededed",
  },
  contactLabel: {
    fontWeight: 700,
    color: "#333333",
  },
  contactValue: {
    color: "#111111",
    textDecoration: "none",
    transition: "color 150ms ease",
  },
  footer: {
    borderTop: "1px solid #e6e6e6",
    padding: "var(--footer-padding)",
    textAlign: "center",
    backgroundColor: "#ffffff",
  },
  footerText: {
    margin: 0,
    fontWeight: 700,
    fontSize: "16px",
  },
  progressHero: {
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "var(--progress-hero-padding)",
    border: "1px solid #e6e6e6",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
    display: "grid",
    gridTemplateColumns: "var(--progress-hero-columns)",
    gap: "var(--progress-hero-gap)",
    alignItems: "center",
},

progressHeroImages: {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "14px",
},

progressHeroImage: {
  height: "var(--progress-hero-image-height)",
  borderRadius: "24px",
  backgroundColor: "#efefef",
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  overflow: "hidden",
},

progressHeroText: {
  display: "grid",
  gap: "14px",
},

progressButtonSection: {
  padding: "6px 0 var(--progress-selector-margin-bottom) 0",
},

progressYearButtons: {
  display: "flex",
  flexWrap: "var(--progress-selector-wrap)",
  overflowX: "var(--progress-selector-overflow)",
  gap: "10px",
  paddingRight: "var(--progress-selector-trailing-pad)",
},

progressYearButton: {
  padding: "9px 14px",
  borderRadius: "999px",
  backgroundColor: "#ffffff",
  border: "1px solid #dddddd",
  color: "#111111",
  textDecoration: "none",
  fontWeight: 700,
  fontSize: "14px",
  flexShrink: 0,
  transition: "transform 150ms ease, background-color 150ms ease, border-color 150ms ease",
},

progressYearButtonActive: {
  backgroundColor: "#111111",
  borderColor: "#111111",
  color: "#ffffff",
},

progressImageStrip: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
  gap: "12px",
},

progressStripCard: {
  textDecoration: "none",
},

progressStripImage: {
  height: "var(--progress-strip-image-height)",
  borderRadius: "20px",
  backgroundColor: "#efefef",
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  overflow: "hidden",
  border: "1px solid #e6e6e6",

},
heroTextSimple: {
  maxWidth: "760px",
  paddingLeft: "var(--hero-text-left-padding)",
},

kickerWhite: {
  margin: 0,
  fontSize: "15px",
  fontWeight: 800,
  letterSpacing: "3px",
  textTransform: "uppercase",
  color: "#ffffff",
},

heroTitleWhite: {
  margin: "12px 0 8px 0",
  fontSize: "var(--hero-title-size)",
  lineHeight: 1,
  color: "#ffffff",
  fontWeight: 800,
},

heroTaglineWhite: {
  margin: "0 0 24px 0",
  fontSize: "var(--hero-tagline-size)",
  fontWeight: 700,
  color: "#ffffff",
},

primaryButtonWhite: {
  padding: "14px 22px",
  borderRadius: "999px",
  border: "none",
  backgroundColor: "#ffffff",
  color: "#111111",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: "15px",
  transition: "transform 150ms ease, background-color 150ms ease, box-shadow 150ms ease",
},

secondaryButtonWhite: {
  padding: "14px 22px",
  borderRadius: "999px",
  border: "1px solid rgba(255,255,255,0.4)",
  backgroundColor: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(8px)",
  color: "#ffffff",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: "15px",
  transition: "transform 150ms ease, background-color 150ms ease",
},
homeTransformSection: {
  maxWidth: "1180px",
  margin: "0 auto",
  padding: "var(--home-transform-section-padding)",
},

homeTransformContent: {
  backgroundColor: "#ffffff",
  borderRadius: "30px",
  padding: "var(--home-transform-padding)",
  border: "1px solid #e6e6e6",
  boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
  display: "grid",
  gridTemplateColumns: "var(--home-transform-columns)",
  gap: "var(--home-transform-gap)",
  alignItems: "center",
},

homeTransformImages: {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "14px",
},

homeTransformImage: {
  height: "var(--home-transform-image-height)",
  borderRadius: "24px",
  backgroundColor: "#efefef",
  backgroundSize: "cover",
  backgroundPosition: "center",
},

homeTransformText: {
  display: "grid",
  gap: "12px",
},
  footerSubtext: {
    marginTop: "8px",
    marginBottom: 0,
    color: "#6f6f6f",
  },
  topButton: {
  position: "fixed",
  right: "22px",
  bottom: "22px",
  zIndex: 30,
  padding: "11px 15px",
  borderRadius: "999px",
  border: "1px solid #d8d8d8",
  backgroundColor: "#111111",
  color: "#ffffff",
  fontWeight: 700,
  cursor: "pointer",
  boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
  transition: "transform 150ms ease, background-color 150ms ease, box-shadow 150ms ease",
},
mobileBottomNav: {
  position: "fixed",
  left: "12px",
  right: "12px",
  bottom: "max(14px, env(safe-area-inset-bottom))",
  zIndex: 50,
  backgroundColor: "rgba(255,255,255,0.96)",
  border: "1px solid #dedede",
  borderRadius: "24px",
  padding: "8px",
  boxShadow: "0 10px 35px rgba(0,0,0,0.18)",
  display: "flex",
  justifyContent: "space-between",
  gap: "4px",
},

mobileBottomNavButton: {
  border: "none",
  backgroundColor: "transparent",
  color: "#555555",
  borderRadius: "18px",
  padding: "8px 8px",
  minWidth: 0,
  flex: 1,
  display: "grid",
  justifyItems: "center",
  gap: "3px",
  fontSize: "11px",
  fontWeight: 800,
  cursor: "pointer",
},

mobileBottomNavButtonActive: {
  backgroundColor: "#111111",
  color: "#ffffff",
},

mobileBottomNavIcon: {
  fontSize: "15px",
  lineHeight: 1,
},

topButtonMobile: {
  position: "fixed",
  right: "18px",
  bottom: "calc(86px + env(safe-area-inset-bottom))",
  zIndex: 45,
  padding: "10px 13px",
  borderRadius: "999px",
  border: "1px solid #d8d8d8",
  backgroundColor: "#111111",
  color: "#ffffff",
  fontWeight: 700,
  cursor: "pointer",
  boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
  transition: "transform 150ms ease, background-color 150ms ease, box-shadow 150ms ease",
},
};