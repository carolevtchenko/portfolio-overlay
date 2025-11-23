// Invisible component that opens a full-page overlay when it enters the viewport
import { useEffect, useRef, useState, startTransition } from "react"
import {
    addPropertyControls,
    ControlType,
    useInView,
    RenderTarget,
} from "framer"

interface ViewportOverlayTriggerProps {
    // Group 1
    show1: boolean
    title1: string
    subtitle1: string
    text1: string
    showMedia1: boolean
    mediaType1: "image" | "video" | "draggableImage" | "embed"
    image1: { src: string; alt?: string }
    videoFile1: string
    videoAlt1: string
    draggableImage1: { src: string; alt?: string }
    embedCode1: string
    layout1: "horizontal" | "vertical"

    // Group 2
    show2: boolean
    title2: string
    subtitle2: string
    text2: string
    showMedia2: boolean
    mediaType2: "image" | "video" | "draggableImage" | "embed"
    image2: { src: string; alt?: string }
    videoFile2: string
    videoAlt2: string
    draggableImage2: { src: string; alt?: string }
    embedCode2: string
    layout2: "horizontal" | "vertical"

    // Group 3
    show3: boolean
    title3: string
    subtitle3: string
    text3: string
    showMedia3: boolean
    mediaType3: "image" | "video" | "draggableImage" | "embed"
    image3: { src: string; alt?: string }
    videoFile3: string
    videoAlt3: string
    draggableImage3: { src: string; alt?: string }
    embedCode3: string
    layout3: "horizontal" | "vertical"

    // Group 4
    show4: boolean
    title4: string
    subtitle4: string
    text4: string
    showMedia4: boolean
    mediaType4: "image" | "video" | "draggableImage" | "embed"
    image4: { src: string; alt?: string }
    videoFile4: string
    videoAlt4: string
    draggableImage4: { src: string; alt?: string }
    embedCode4: string
    layout4: "horizontal" | "vertical"

    // Group 5
    show5: boolean
    title5: string
    subtitle5: string
    text5: string
    showMedia5: boolean
    mediaType5: "image" | "video" | "draggableImage" | "embed"
    image5: { src: string; alt?: string }
    videoFile5: string
    videoAlt5: string
    draggableImage5: { src: string; alt?: string }
    embedCode5: string
    layout5: "horizontal" | "vertical"

    // Group 6
    show6: boolean
    title6: string
    subtitle6: string
    text6: string
    showMedia6: boolean
    mediaType6: "image" | "video" | "draggableImage" | "embed"
    image6: { src: string; alt?: string }
    videoFile6: string
    videoAlt6: string
    draggableImage6: { src: string; alt?: string }
    embedCode6: string
    layout6: "horizontal" | "vertical"

    // Group 7
    show7: boolean
    title7: string
    subtitle7: string
    text7: string
    showMedia7: boolean
    mediaType7: "image" | "video" | "draggableImage" | "embed"
    image7: { src: string; alt?: string }
    videoFile7: string
    videoAlt7: string
    draggableImage7: { src: string; alt?: string }
    embedCode7: string
    layout7: "horizontal" | "vertical"

    // Group 8
    show8: boolean
    title8: string
    subtitle8: string
    text8: string
    showMedia8: boolean
    mediaType8: "image" | "video" | "draggableImage" | "embed"
    image8: { src: string; alt?: string }
    videoFile8: string
    videoAlt8: string
    draggableImage8: { src: string; alt?: string }
    embedCode8: string
    layout8: "horizontal" | "vertical"

    // Group 9
    show9: boolean
    title9: string
    subtitle9: string
    text9: string
    showMedia9: boolean
    mediaType9: "image" | "video" | "draggableImage" | "embed"
    image9: { src: string; alt?: string }
    videoFile9: string
    videoAlt9: string
    draggableImage9: { src: string; alt?: string }
    embedCode9: string
    layout9: "horizontal" | "vertical"

    // Arrow styling
    showArrows: boolean
    arrowColor: string
    arrowSize: number

    // ScrollToTopButton controls
    useScrollButtons: boolean
    scrollUpButtonBg: string
    scrollUpButtonIcon: string
    scrollUpButtonSize: number
    scrollUpIcon:
        | "arrowUp"
        | "chevronUp"
        | "caretUp"
        | "home"
        | "rocket"
        | "chevronDoubleDown"
        | "arrowDown"
    scrollDownButtonBg: string
    scrollDownButtonIcon: string
    scrollDownButtonSize: number
    scrollDownIcon:
        | "arrowUp"
        | "chevronUp"
        | "caretUp"
        | "home"
        | "rocket"
        | "chevronDoubleDown"
        | "arrowDown"
    scrollToCloseMessageSize: number
    scrollToCloseMessageColor: string

    // Animation controls
    enterAnimation: "fade" | "slide" | "scale" | "none"
    exitAnimation: "fade" | "slide" | "slide-up" | "scale" | "none"
    animationDuration: number

    // Overlay styling
    overlayBackground: string
    backgroundBlur: number
    overlayPadding: number
    contentMaxWidth: number

    // Close button styling
    closeButtonColor: string
    closeButtonHoverColor: string
    closeButtonSize: number

    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function ViewportOverlayTrigger(
    props: ViewportOverlayTriggerProps
) {
    const {
        // Group 1
        show1,
        title1,
        subtitle1,
        text1,
        showMedia1,
        mediaType1,
        image1 = {
            src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
            alt: "Gradient 1 - Blue",
        },
        videoFile1 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt1 = "Video 1",
        draggableImage1 = {
            src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
            alt: "Gradient 1 - Blue",
        },
        embedCode1 = "",
        layout1 = "horizontal",

        // Group 2
        show2,
        title2,
        subtitle2,
        text2,
        showMedia2,
        mediaType2,
        image2 = {
            src: "https://framerusercontent.com/images/aNsAT3jCvt4zglbWCUoFe33Q.jpg",
            alt: "Gradient 2 - Purple",
        },
        videoFile2 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt2 = "Video 2",
        draggableImage2 = {
            src: "https://framerusercontent.com/images/aNsAT3jCvt4zglbWCUoFe33Q.jpg",
            alt: "Gradient 2 - Purple",
        },
        embedCode2 = "",
        layout2 = "horizontal",

        // Group 3
        show3,
        title3,
        subtitle3,
        text3,
        showMedia3,
        mediaType3,
        image3 = {
            src: "https://framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
            alt: "Gradient 3 - Orange",
        },
        videoFile3 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt3 = "Video 3",
        draggableImage3 = {
            src: "https://framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
            alt: "Gradient 3 - Orange",
        },
        embedCode3 = "",
        layout3 = "horizontal",

        // Group 4
        show4,
        title4,
        subtitle4,
        text4,
        showMedia4,
        mediaType4,
        image4 = {
            src: "https://framerusercontent.com/images/2uTNEj5aTl2K3NJaEFWMbnrA.jpg",
            alt: "Gradient 4 - Yellow",
        },
        videoFile4 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt4 = "Video 4",
        draggableImage4 = {
            src: "https://framerusercontent.com/images/2uTNEj5aTl2K3NJaEFWMbnrA.jpg",
            alt: "Gradient 4 - Yellow",
        },
        embedCode4 = "",
        layout4 = "horizontal",

        // Group 5
        show5,
        title5,
        subtitle5,
        text5,
        showMedia5,
        mediaType5,
        image5 = {
            src: "https://framerusercontent.com/images/f9RiWoNpmlCMqVRIHz8l8wYfeI.jpg",
            alt: "Gradient 5 - Green",
        },
        videoFile5 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt5 = "Video 5",
        draggableImage5 = {
            src: "https://framerusercontent.com/images/f9RiWoNpmlCMqVRIHz8l8wYfeI.jpg",
            alt: "Gradient 5 - Green",
        },
        embedCode5 = "",
        layout5 = "horizontal",

        // Group 6
        show6,
        title6,
        subtitle6,
        text6,
        showMedia6,
        mediaType6,
        image6 = {
            src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
            alt: "Gradient 1 - Blue",
        },
        videoFile6 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt6 = "Video 6",
        draggableImage6 = {
            src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
            alt: "Gradient 1 - Blue",
        },
        embedCode6 = "",
        layout6 = "horizontal",

        // Group 7
        show7,
        title7,
        subtitle7,
        text7,
        showMedia7,
        mediaType7,
        image7 = {
            src: "https://framerusercontent.com/images/aNsAT3jCvt4zglbWCUoFe33Q.jpg",
            alt: "Gradient 2 - Purple",
        },
        videoFile7 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt7 = "Video 7",
        draggableImage7 = {
            src: "https://framerusercontent.com/images/aNsAT3jCvt4zglbWCUoFe33Q.jpg",
            alt: "Gradient 2 - Purple",
        },
        embedCode7 = "",
        layout7 = "horizontal",

        // Group 8
        show8,
        title8,
        subtitle8,
        text8,
        showMedia8,
        mediaType8,
        image8 = {
            src: "https://framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
            alt: "Gradient 3 - Orange",
        },
        videoFile8 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt8 = "Video 8",
        draggableImage8 = {
            src: "https://framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
            alt: "Gradient 3 - Orange",
        },
        embedCode8 = "",
        layout8 = "horizontal",

        // Group 9
        show9,
        title9,
        subtitle9,
        text9,
        showMedia9,
        mediaType9,
        image9 = {
            src: "https://framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
            alt: "Gradient 3 - Orange",
        },
        videoFile9 = "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
        videoAlt9 = "Video 9",
        draggableImage9 = {
            src: "https://framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
            alt: "Gradient 3 - Orange",
        },
        embedCode9 = "",
        layout9 = "horizontal",

        // Arrow styling
        showArrows,
        arrowColor,
        arrowSize,

        // ScrollToTopButton controls
        useScrollButtons,
        scrollUpButtonBg,
        scrollUpButtonIcon,
        scrollUpButtonSize,
        scrollUpIcon,
        scrollDownButtonBg,
        scrollDownButtonIcon,
        scrollDownButtonSize,
        scrollDownIcon,
        scrollToCloseMessageSize,
        scrollToCloseMessageColor,

        // Animation controls
        enterAnimation,
        exitAnimation,
        animationDuration,

        // Overlay styling
        overlayBackground,
        backgroundBlur,
        overlayPadding,
        contentMaxWidth,

        // Close button styling
        closeButtonColor,
        closeButtonHoverColor,
        closeButtonSize,
    } = props

    const ref = useRef<HTMLDivElement>(null)
    const overlayRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(ref, { amount: 0.5 })
    const [isOverlayOpen, setIsOverlayOpen] = useState(false)
    const [isContentReady, setIsContentReady] = useState(false)
    const [loadingStates, setLoadingStates] = useState<Record<number, boolean>>(
        {}
    )
    const [currentGroupIndex, setCurrentGroupIndex] = useState(0)
    const scrollStartY = useRef(0)
    const overlayContainerRef = useRef<HTMLDivElement | null>(null)
    const closeHandlerRef = useRef<(() => void) | null>(null)
    const hasTriggeredRef = useRef(false)
    const isTransitioningRef = useRef(false)
    const hasBeenClosedRef = useRef(false)
    const lastScrollDirection = useRef<"up" | "down" | null>(null)
    const scrollPastLastCount = useRef(0)
    const hasReachedLastGroup = useRef(false)
    const hasReachedFirstGroup = useRef(false)
    const scrollPastFirstCount = useRef(0)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const scrollDebounceTimer = useRef<number | null>(null)
    const lastScrollTime = useRef<number>(0)
    const isNavigating = useRef<boolean>(false)
    const scrollAccumulator = useRef<number>(0)
    const isInFullscreen = useRef<boolean>(false)
    const fullscreenLock = useRef<boolean>(false)
    const fullscreenElement = useRef<HTMLElement | null>(null)

    // Build groups array from individual props
    const allGroups = [
        {
            enabled: !!show1,
            title: title1,
            subtitle: subtitle1,
            text: text1,
            mediaType: mediaType1,
            image: image1,
            videoFile: videoFile1,
            videoAlt: videoAlt1,
            draggableImage: draggableImage1,
            embedCode: embedCode1,
            layout: layout1,
        },
        {
            enabled: !!show2,
            title: title2,
            subtitle: subtitle2,
            text: text2,
            mediaType: mediaType2,
            image: image2,
            videoFile: videoFile2,
            videoAlt: videoAlt2,
            draggableImage: draggableImage2,
            embedCode: embedCode2,
            layout: layout2,
        },
        {
            enabled: !!show3,
            title: title3,
            subtitle: subtitle3,
            text: text3,
            mediaType: mediaType3,
            image: image3,
            videoFile: videoFile3,
            videoAlt: videoAlt3,
            draggableImage: draggableImage3,
            embedCode: embedCode3,
            layout: layout3,
        },
        {
            enabled: !!show4,
            title: title4,
            subtitle: subtitle4,
            text: text4,
            mediaType: mediaType4,
            image: image4,
            videoFile: videoFile4,
            videoAlt: videoAlt4,
            draggableImage: draggableImage4,
            embedCode: embedCode4,
            layout: layout4,
        },
        {
            enabled: !!show5,
            title: title5,
            subtitle: subtitle5,
            text: text5,
            mediaType: mediaType5,
            image: image5,
            videoFile: videoFile5,
            videoAlt: videoAlt5,
            draggableImage: draggableImage5,
            embedCode: embedCode5,
            layout: layout5,
        },
        {
            enabled: !!show6,
            title: title6,
            subtitle: subtitle6,
            text: text6,
            mediaType: mediaType6,
            image: image6,
            videoFile: videoFile6,
            videoAlt: videoAlt6,
            draggableImage: draggableImage6,
            embedCode: embedCode6,
            layout: layout6,
        },
        {
            enabled: !!show7,
            title: title7,
            subtitle: subtitle7,
            text: text7,
            mediaType: mediaType7,
            image: image7,
            videoFile: videoFile7,
            videoAlt: videoAlt7,
            draggableImage: draggableImage7,
            embedCode: embedCode7,
            layout: layout7,
        },
        {
            enabled: !!show8,
            title: title8,
            subtitle: subtitle8,
            text: text8,
            mediaType: mediaType8,
            image: image8,
            videoFile: videoFile8,
            videoAlt: videoAlt8,
            draggableImage: draggableImage8,
            embedCode: embedCode8,
            layout: layout8,
        },
        {
            enabled: !!show9,
            title: title9,
            subtitle: subtitle9,
            text: text9,
            mediaType: mediaType9,
            image: image9,
            videoFile: videoFile9,
            videoAlt: videoAlt9,
            draggableImage: draggableImage9,
            embedCode: embedCode9,
            layout: layout9,
        },
    ]

    // Filter enabled groups
    const enabledGroups = allGroups.filter((group) => group.enabled === true)

    const currentGroup = enabledGroups[currentGroupIndex]
    const hasNext = currentGroupIndex < enabledGroups.length - 1
    const hasPrev = currentGroupIndex > 0

    const handleClose = () => {
        startTransition(() => {
            setIsOverlayOpen(false)
            setCurrentGroupIndex(0)
        })
        // Mark that overlay was manually closed
        hasBeenClosedRef.current = true
        hasReachedLastGroup.current = false
        hasReachedFirstGroup.current = false
        scrollPastLastCount.current = 0
        scrollPastFirstCount.current = 0
        lastScrollDirection.current = null
    }

    const handleNext = () => {
        if (hasNext) {
            startTransition(() => setCurrentGroupIndex((prev) => prev + 1))
        }
    }

    const handlePrev = () => {
        if (hasPrev) {
            startTransition(() => setCurrentGroupIndex((prev) => prev - 1))
        }
    }

    // Store handleClose in ref
    useEffect(() => {
        closeHandlerRef.current = handleClose
    }, [])

    // Open overlay when component enters viewport - only on scroll down
    useEffect(() => {
        if (
            isInView &&
            !isOverlayOpen &&
            !isCanvas &&
            !hasTriggeredRef.current
        ) {
            // Only open if we're scrolling down (never on scroll up)
            if (lastScrollDirection.current === "down") {
                hasTriggeredRef.current = true
                startTransition(() => setIsOverlayOpen(true))
            }
        }

        // Reset hasTriggeredRef when component leaves viewport
        if (!isInView && hasTriggeredRef.current) {
            hasTriggeredRef.current = false
            hasBeenClosedRef.current = false
        }
    }, [isInView, isCanvas])

    // Track scroll direction on the page
    useEffect(() => {
        if (typeof window === "undefined" || isCanvas) return

        let lastScrollY = window.scrollY

        const handlePageScroll = () => {
            const currentScrollY = window.scrollY
            if (currentScrollY > lastScrollY) {
                lastScrollDirection.current = "down"
            } else if (currentScrollY < lastScrollY) {
                lastScrollDirection.current = "up"
            }
            lastScrollY = currentScrollY
        }

        window.addEventListener("scroll", handlePageScroll, { passive: true })
        return () => window.removeEventListener("scroll", handlePageScroll)
    }, [isCanvas])

    // Render overlay to document.body
    useEffect(() => {
        if (typeof document === "undefined" || isCanvas) return

        if (isOverlayOpen && enabledGroups.length > 0) {
            // Only create overlay if it doesn't exist
            if (!overlayContainerRef.current) {
                // Reset current group index when creating new overlay
                startTransition(() => setCurrentGroupIndex(0))
                hasReachedLastGroup.current = false
                hasReachedFirstGroup.current = false
                scrollPastLastCount.current = 0
                scrollPastFirstCount.current = 0
                isNavigating.current = false
                lastScrollTime.current = 0
                scrollAccumulator.current = 0

                // Get animation styles
                const getEnterAnimationStyle = () => {
                    switch (enterAnimation) {
                        case "fade":
                            return "opacity: 0;"
                        case "slide":
                            return "transform: translateY(100%);"
                        case "scale":
                            return "transform: scale(0.8); opacity: 0;"
                        default:
                            return ""
                    }
                }

                // Create overlay container immediately (lightweight)
                const overlayDiv = document.createElement("div")
                overlayDiv.style.cssText = `
					position: fixed;
					top: 0;
					left: 0;
					width: 100vw;
					height: 100vh;
					background-color: ${overlayBackground};
					backdrop-filter: blur(${backgroundBlur}px);
					-webkit-backdrop-filter: blur(${backgroundBlur}px);
					z-index: 9999;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					padding: ${overlayPadding}px;
					overflow: hidden;
					transition: all ${animationDuration}ms cubic-bezier(0.4, 0, 0.2, 1);
					${getEnterAnimationStyle()}
				`

                // Add to DOM immediately
                document.body.appendChild(overlayDiv)
                overlayContainerRef.current = overlayDiv
                document.body.style.overflow = "hidden"

                // Trigger enter animation immediately
                requestAnimationFrame(() => {
                    overlayDiv.style.opacity = "1"
                    overlayDiv.style.transform = "translateY(0) scale(1)"
                })

                // Create close button immediately
                const closeButton = document.createElement("button")
                closeButton.style.cssText = `
					position: absolute;
					top: 20px;
					right: 20px;
					width: ${closeButtonSize}px;
					height: ${closeButtonSize}px;
					border: none;
					background: transparent;
					cursor: pointer;
					padding: 0;
					display: flex;
					align-items: center;
					justify-content: center;
					z-index: 10000;
					transition: transform 0.2s ease;
					pointer-events: auto;
				`
                closeButton.innerHTML = `
					<svg width="${closeButtonSize}" height="${closeButtonSize}" viewBox="0 0 24 24" fill="none" stroke="${closeButtonColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="transition: stroke 0.2s ease;">
						<line x1="18" y1="6" x2="6" y2="18" />
						<line x1="6" y1="6" x2="18" y2="18" />
					</svg>
				`
                closeButton.onmouseenter = () => {
                    closeButton.style.transform = "scale(1.1)"
                    const svg = closeButton.querySelector("svg")
                    if (svg) svg.setAttribute("stroke", closeButtonHoverColor)
                }
                closeButton.onmouseleave = () => {
                    closeButton.style.transform = "scale(1)"
                    const svg = closeButton.querySelector("svg")
                    if (svg) svg.setAttribute("stroke", closeButtonColor)
                }
                closeButton.onclick = (e) => {
                    e.preventDefault()
                    e.stopPropagation()

                    // Reset fullscreen flag immediately to allow closing
                    isInFullscreen.current = false

                    if (overlayContainerRef.current) {
                        // Restore overlay interactivity immediately
                        overlayDiv.style.overflow = ""
                        overlayDiv.style.pointerEvents = ""

                        // Apply exit animation
                        if (exitAnimation !== "none") {
                            overlayDiv.style.transition = `all ${animationDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`
                            switch (exitAnimation) {
                                case "fade":
                                    overlayDiv.style.opacity = "0"
                                    break
                                case "slide":
                                    overlayDiv.style.transform =
                                        "translateY(100%)"
                                    break
                                case "slide-up":
                                    overlayDiv.style.transform =
                                        "translateY(-100%)"
                                    break
                                case "scale":
                                    overlayDiv.style.transform = "scale(0.8)"
                                    overlayDiv.style.opacity = "0"
                                    break
                            }
                        }

                        // Clean up overlay container reference immediately
                        const containerToRemove = overlayContainerRef.current
                        overlayContainerRef.current = null

                        // Remove overlay after animation
                        setTimeout(
                            () => {
                                if (
                                    containerToRemove &&
                                    containerToRemove.parentNode
                                ) {
                                    document.body.removeChild(containerToRemove)
                                }
                                // Restore body scroll AFTER overlay is removed
                                document.body.style.overflow = ""
                                document.body.style.position = ""
                                document.body.style.width = ""
                            },
                            exitAnimation !== "none" ? animationDuration : 0
                        )
                    }

                    // Reset all flags and state
                    hasBeenClosedRef.current = true
                    hasReachedLastGroup.current = false
                    hasReachedFirstGroup.current = false
                    scrollPastLastCount.current = 0
                    scrollPastFirstCount.current = 0
                    isNavigating.current = false
                    lastScrollTime.current = 0
                    scrollAccumulator.current = 0

                    startTransition(() => {
                        setIsOverlayOpen(false)
                        setCurrentGroupIndex(0)
                        setIsContentReady(false)
                        setLoadingStates({})
                    })
                }
                closeButton.setAttribute("aria-label", "Close overlay")
                overlayDiv.appendChild(closeButton)

                // Create content wrapper (fixed container that shows one group at a time)
                const contentWrapper = document.createElement("div")
                contentWrapper.style.cssText = `
					max-width: 90vw;
					width: 100%;
					max-height: 90vh;
					overflow: hidden;
					position: relative;
					margin: 0 auto;
				`

                // Create carousel track (sliding container with all groups)
                const carouselTrack = document.createElement("div")
                carouselTrack.setAttribute("data-carousel-track", "true")
                carouselTrack.setAttribute("data-current-index", "0")
                carouselTrack.style.cssText = `
					display: flex;
					flex-direction: column;
					width: 100%;
					transform: translateY(0%);
					transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
					will-change: transform;
				`

                // Function to create slide structure without media (lightweight)
                const createSlideStructure = (group, index) => {
                    const slideDiv = document.createElement("div")
                    slideDiv.setAttribute("data-carousel-slide", "true")
                    slideDiv.setAttribute("data-slide-index", index.toString())

                    // Add extra bottom padding for first slide when there are multiple groups
                    const isFirstSlide = index === 0
                    const hasMultipleGroups = enabledGroups.length > 1
                    const extraBottomPadding =
                        isFirstSlide && hasMultipleGroups ? 80 : 0

                    slideDiv.style.cssText = `
						width: 100%;
						height: 90vh;
						min-height: 90vh;
						flex-shrink: 0;
						display: flex;
						flex-direction: ${group.layout === "vertical" ? "column" : "row"};
						gap: 40px;
						align-items: ${group.layout === "vertical" ? "center" : "center"};
						justify-content: center;
						overflow-y: auto;
						padding: 40px 20px;
						padding-bottom: ${40 + extraBottomPadding}px;
						margin-bottom: 48px;
					`

                    // For vertical layout, create a wrapper for all content
                    if (group.layout === "vertical") {
                        const verticalWrapper = document.createElement("div")
                        verticalWrapper.style.cssText = `
							display: flex;
							flex-direction: column;
							gap: 20px;
							align-items: center;
							justify-content: center;
							width: 100%;
							max-width: 800px;
						`

                        // Add group title only if not empty
                        if (group.title && group.title.trim() !== "") {
                            const groupTitleElement =
                                document.createElement("h2")
                            groupTitleElement.textContent = group.title
                            groupTitleElement.style.cssText = `
								font-size: 40px;
								font-weight: 700;
								font-family: 'Manrope', sans-serif;
								color: ${closeButtonColor};
								margin: 0;
								text-align: center;
								white-space: pre-wrap;
								width: 100%;
							`
                            verticalWrapper.appendChild(groupTitleElement)
                        }

                        // Add group subtitle only if not empty
                        if (group.subtitle && group.subtitle.trim() !== "") {
                            const groupSubtitleElement =
                                document.createElement("h3")
                            groupSubtitleElement.innerHTML = group.subtitle
                            groupSubtitleElement.style.cssText = `
								font-size: 24px;
								font-weight: 600;
								font-family: 'Manrope', sans-serif;
								color: ${closeButtonColor};
								margin: 0;
								text-align: center;
								white-space: pre-wrap;
								width: 100%;
							`
                            verticalWrapper.appendChild(groupSubtitleElement)
                        }

                        // Create media container placeholder
                        const mediaContainer = document.createElement("div")
                        mediaContainer.setAttribute(
                            "data-media-container",
                            "true"
                        )
                        mediaContainer.setAttribute(
                            "data-media-loaded",
                            "false"
                        )
                        mediaContainer.style.cssText = `
							width: 100%;
							min-height: 200px;
							display: flex;
							align-items: center;
							justify-content: center;
							position: relative;
						`
                        verticalWrapper.appendChild(mediaContainer)

                        // Add group text only if not empty
                        if (group.text && group.text.trim() !== "") {
                            const groupTextElement = document.createElement("p")
                            groupTextElement.innerHTML = group.text
                            groupTextElement.style.cssText = `
								font-size: 16px;
								font-weight: 500;
								font-family: 'Manrope', sans-serif;
								color: ${closeButtonColor};
								margin: 0;
								text-align: justify;
								white-space: pre-wrap;
								line-height: 1.6;
								width: 100%;
							`
                            verticalWrapper.appendChild(groupTextElement)
                        }

                        // Add alt text placeholder for video (will be populated during media load)
                        if (
                            group.mediaType === "video" &&
                            group.videoAlt &&
                            group.videoAlt.trim() !== ""
                        ) {
                            const altTextElement = document.createElement("p")
                            altTextElement.setAttribute(
                                "data-video-alt",
                                "true"
                            )
                            altTextElement.textContent = group.videoAlt
                            altTextElement.setAttribute("role", "text")
                            altTextElement.setAttribute("aria-live", "polite")
                            altTextElement.style.cssText = `
								font-size: 14px;
								font-weight: 500;
								font-family: 'Manrope', sans-serif;
								color: ${closeButtonColor};
								margin: 0;
								text-align: center;
								line-height: 1.4;
								opacity: 0.8;
								width: 100%;
							`
                            verticalWrapper.appendChild(altTextElement)
                        }

                        slideDiv.appendChild(verticalWrapper)
                    } else {
                        // Horizontal layout (existing code)
                        // Create media container placeholder
                        const mediaContainer = document.createElement("div")
                        mediaContainer.setAttribute(
                            "data-media-container",
                            "true"
                        )
                        mediaContainer.setAttribute(
                            "data-media-loaded",
                            "false"
                        )
                        mediaContainer.style.cssText = `
							flex: 1;
							width: 50%;
							max-width: 50%;
							min-height: 200px;
							display: flex;
							align-items: center;
							justify-content: center;
							position: relative;
						`

                        slideDiv.appendChild(mediaContainer)

                        // Create text content container
                        const textContainer = document.createElement("div")
                        textContainer.style.cssText = `
							flex: 1;
							width: 50%;
							max-width: 50%;
							display: flex;
							flex-direction: column;
							gap: 20px;
							align-items: flex-start;
							justify-content: flex-start;
						`

                        // Add group title only if not empty
                        if (group.title && group.title.trim() !== "") {
                            const groupTitleElement =
                                document.createElement("h2")
                            groupTitleElement.textContent = group.title
                            groupTitleElement.style.cssText = `
								font-size: 40px;
								font-weight: 700;
								font-family: 'Manrope', sans-serif;
								color: ${closeButtonColor};
								margin: 0;
								text-align: left;
								white-space: pre-wrap;
							`
                            textContainer.appendChild(groupTitleElement)
                        }

                        // Add group subtitle only if not empty
                        if (group.subtitle && group.subtitle.trim() !== "") {
                            const groupSubtitleElement =
                                document.createElement("h3")
                            groupSubtitleElement.innerHTML = group.subtitle
                            groupSubtitleElement.style.cssText = `
								font-size: 24px;
								font-weight: 600;
								font-family: 'Manrope', sans-serif;
								color: ${closeButtonColor};
								margin: 0;
								text-align: left;
								white-space: pre-wrap;
							`
                            textContainer.appendChild(groupSubtitleElement)
                        }

                        // Add group text only if not empty
                        if (group.text && group.text.trim() !== "") {
                            const groupTextElement = document.createElement("p")
                            groupTextElement.innerHTML = group.text
                            groupTextElement.style.cssText = `
								font-size: 16px;
								font-weight: 500;
								font-family: 'Manrope', sans-serif;
								color: ${closeButtonColor};
								margin: 0;
								text-align: justify;
								white-space: pre-wrap;
								line-height: 1.6;
							`
                            textContainer.appendChild(groupTextElement)
                        }

                        // Add alt text placeholder for video (will be populated during media load)
                        if (
                            group.mediaType === "video" &&
                            group.videoAlt &&
                            group.videoAlt.trim() !== ""
                        ) {
                            const altTextElement = document.createElement("p")
                            altTextElement.setAttribute(
                                "data-video-alt",
                                "true"
                            )
                            altTextElement.textContent = group.videoAlt
                            altTextElement.setAttribute("role", "text")
                            altTextElement.setAttribute("aria-live", "polite")
                            altTextElement.style.cssText = `
								font-size: 14px;
								font-weight: 500;
								font-family: 'Manrope', sans-serif;
								color: ${closeButtonColor};
								margin: 0;
								text-align: left;
								line-height: 1.4;
								opacity: 0.8;
							`
                            textContainer.appendChild(altTextElement)
                        }

                        slideDiv.appendChild(textContainer)
                    }

                    return slideDiv
                }

                // Function to load media into a slide
                const loadSlideMedia = (slideDiv, group, index) => {
                    const mediaContainer = slideDiv.querySelector(
                        "[data-media-container]"
                    ) as HTMLElement
                    if (
                        !mediaContainer ||
                        mediaContainer.getAttribute("data-media-loaded") ===
                            "true"
                    )
                        return

                    mediaContainer.setAttribute("data-media-loaded", "true")

                    // Create loading spinner
                    const loadingSpinner = document.createElement("div")
                    loadingSpinner.setAttribute("data-loading-spinner", "true")
                    loadingSpinner.style.cssText = `
						width: 48px;
						height: 48px;
						border: 4px solid rgba(0,0,0,0.1);
						border-top-color: ${closeButtonColor};
						border-radius: 50%;
						position: absolute;
						animation: spin 1s linear infinite;
						z-index: 1;
					`

                    // Add keyframes for spinner
                    if (!document.getElementById("spinner-keyframes")) {
                        const style = document.createElement("style")
                        style.id = "spinner-keyframes"
                        style.textContent =
                            "@keyframes spin { to { transform: rotate(360deg); } }"
                        document.head.appendChild(style)
                    }

                    mediaContainer.appendChild(loadingSpinner)

                    // Render media based on type
                    if (group.mediaType === "image") {
                        const imageWrapper = document.createElement("div")
                        imageWrapper.style.cssText = `
							position: relative;
							width: 100%;
							max-height: 70vh;
							display: flex;
							align-items: center;
							justify-content: center;
						`

                        const imageElement = document.createElement("img")
                        imageElement.src =
                            group.image?.src ||
                            "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg"
                        imageElement.alt = group.image?.alt || "Image"
                        imageElement.loading = "eager"
                        imageElement.tabIndex = 0
                        imageElement.setAttribute("role", "img")
                        imageElement.style.cssText = `
							width: 100%;
							height: auto;
							max-height: 70vh;
							object-fit: contain;
							border-radius: 12px;
							opacity: 0;
							transition: opacity 0.3s ease;
						`

                        imageElement.onload = () => {
                            loadingSpinner.style.display = "none"
                            imageElement.style.opacity = "1"
                            startTransition(() => {
                                setLoadingStates((prev) => ({
                                    ...prev,
                                    [index]: true,
                                }))
                            })
                        }

                        imageElement.onerror = () => {
                            loadingSpinner.style.display = "none"
                            imageElement.style.opacity = "1"
                        }

                        // Create fullscreen button for image
                        const fullscreenBtn = document.createElement("button")
                        fullscreenBtn.type = "button"
                        fullscreenBtn.setAttribute(
                            "aria-label",
                            "Toggle fullscreen"
                        )
                        fullscreenBtn.style.cssText = `
							position: absolute;
							top: 16px;
							right: 16px;
							width: 40px;
							height: 40px;
							border-radius: 8px;
							border: 1px solid rgba(255,255,255,0.6);
							background: rgba(0,0,0,0.6);
							color: #fff;
							display: flex;
							align-items: center;
							justify-content: center;
							backdrop-filter: blur(4px);
							-webkit-backdrop-filter: blur(4px);
							cursor: pointer;
							z-index: 10;
							transition: opacity 0.2s ease;
							opacity: 1;
						`

                        fullscreenBtn.innerHTML = `
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
								<polyline points="15 3 21 3 21 9"></polyline>
								<polyline points="9 21 3 21 3 15"></polyline>
								<line x1="21" y1="3" x2="14" y2="10"></line>
								<line x1="3" y1="21" x2="10" y2="14"></line>
							</svg>
						`

                        const toggleFullscreen = async () => {
                            try {
                                if (!document.fullscreenElement) {
                                    await imageWrapper.requestFullscreen()
                                    fullscreenBtn.innerHTML = `
										<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
											<polyline points="4 14 10 14 10 20"></polyline>
											<polyline points="20 10 14 10 14 4"></polyline>
											<line x1="21" y1="3" x2="14" y2="10"></line>
											<line x1="3" y1="21" x2="10" y2="14"></line>
										</svg>
									`
                                    fullscreenBtn.setAttribute(
                                        "aria-label",
                                        "Exit fullscreen"
                                    )
                                } else {
                                    await document.exitFullscreen()
                                }
                            } catch (err) {
                                console.error("Fullscreen error:", err)
                            }
                        }

                        fullscreenBtn.onclick = (e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            toggleFullscreen()
                        }

                        // Update button icon when fullscreen changes
                        const handleImageFullscreenChange = () => {
                            if (document.fullscreenElement === imageWrapper) {
                                // Entering fullscreen
                                const currentSlide = imageWrapper.closest(
                                    "[data-carousel-slide]"
                                ) as HTMLElement
                                if (currentSlide) {
                                    const savedPos = {
                                        top: currentSlide.scrollTop,
                                        left: currentSlide.scrollLeft,
                                    }
                                    imageWrapper.setAttribute(
                                        "data-saved-scroll",
                                        JSON.stringify(savedPos)
                                    )
                                }

                                // Store current group index
                                const currentGroupIndex = parseInt(
                                    carouselTrack.getAttribute(
                                        "data-current-index"
                                    ) || "0",
                                    10
                                )
                                imageWrapper.setAttribute(
                                    "data-fullscreen-group-index",
                                    currentGroupIndex.toString()
                                )

                                // SET LOCKS IMMEDIATELY
                                isInFullscreen.current = true
                                fullscreenLock.current = true
                                fullscreenElement.current = imageWrapper
                                overlayDiv.style.overflow = "hidden"

                                fullscreenBtn.innerHTML = `
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="4 14 10 14 10 20"></polyline>
                                        <polyline points="20 10 14 10 14 4"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                `
                                fullscreenBtn.setAttribute(
                                    "aria-label",
                                    "Exit fullscreen"
                                )

                                imageWrapper.style.maxWidth = "none"
                                imageWrapper.style.width = "100vw"
                                imageWrapper.style.maxHeight = "100vh"
                                imageElement.style.maxWidth = "100vw"
                                imageElement.style.maxHeight = "100vh"
                                imageElement.style.width = "100vw"
                                imageElement.style.height = "100vh"
                                imageElement.style.objectFit = "contain"
                            } else {
                                // Exiting fullscreen - RELEASE LOCKS IMMEDIATELY

                                // Clean up attributes immediately
                                imageWrapper.removeAttribute(
                                    "data-saved-scroll"
                                )
                                imageWrapper.removeAttribute(
                                    "data-fullscreen-group-index"
                                )

                                // RELEASE LOCKS IMMEDIATELY
                                isInFullscreen.current = false
                                fullscreenLock.current = false
                                fullscreenElement.current = null

                                // Restore overlay scroll
                                if (overlayContainerRef.current) {
                                    overlayDiv.style.overflow = ""
                                }

                                // Reset UI
                                fullscreenBtn.innerHTML = `
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="15 3 21 3 21 9"></polyline>
                                        <polyline points="9 21 3 21 3 15"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                `
                                fullscreenBtn.setAttribute(
                                    "aria-label",
                                    "Toggle fullscreen"
                                )

                                imageWrapper.style.maxWidth = ""
                                imageWrapper.style.width = "100%"
                                imageWrapper.style.maxHeight = "70vh"
                                imageElement.style.maxWidth = "100%"
                                imageElement.style.maxHeight = "70vh"
                            }
                        }

                        imageWrapper.addEventListener(
                            "fullscreenchange",
                            handleImageFullscreenChange
                        )

                        imageWrapper.appendChild(imageElement)
                        imageWrapper.appendChild(fullscreenBtn)
                        mediaContainer.appendChild(imageWrapper)
                    } else if (group.mediaType === "video") {
                        const videoWrapper = document.createElement("div")
                        videoWrapper.style.cssText = `
							position: relative;
							width: 100%;
							max-height: 70vh;
							display: flex;
							align-items: center;
							justify-content: center;
						`

                        const videoElement = document.createElement("video")
                        videoElement.src =
                            group.videoFile ||
                            "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4"
                        videoElement.controls = true
                        videoElement.preload = "metadata"
                        videoElement.playsInline = true
                        videoElement.setAttribute(
                            "aria-label",
                            group.videoAlt || "Video player"
                        )
                        videoElement.style.cssText = `
							width: 100%;
							height: auto;
							max-height: 70vh;
							border-radius: 12px;
							display: block;
							background: transparent;
							object-fit: contain;
						`

                        const handleVideoLoad = () => {
                            loadingSpinner.style.display = "none"
                            startTransition(() => {
                                setLoadingStates((prev) => ({
                                    ...prev,
                                    [index]: true,
                                }))
                            })
                        }

                        videoElement.addEventListener(
                            "loadedmetadata",
                            handleVideoLoad
                        )
                        videoElement.addEventListener(
                            "canplay",
                            handleVideoLoad
                        )

                        videoElement.onerror = () => {
                            loadingSpinner.style.display = "none"
                        }

                        // Prevent video from being hidden by browser
                        videoElement.addEventListener("pause", () => {
                            videoElement.style.display = "block"
                            videoElement.style.opacity = "1"
                            videoElement.style.visibility = "visible"
                        })

                        videoElement.addEventListener("play", () => {
                            videoElement.style.display = "block"
                            videoElement.style.opacity = "1"
                            videoElement.style.visibility = "visible"
                        })

                        // Force load
                        videoElement.load()

                        // Create fullscreen button
                        const fullscreenBtn = document.createElement("button")
                        fullscreenBtn.type = "button"
                        fullscreenBtn.setAttribute(
                            "aria-label",
                            "Toggle fullscreen"
                        )
                        fullscreenBtn.style.cssText = `
							position: absolute;
							top: 16px;
							right: 16px;
							width: 40px;
							height: 40px;
							border-radius: 8px;
							border: 1px solid rgba(255,255,255,0.6);
							background: rgba(0,0,0,0.6);
							color: #fff;
							display: flex;
							align-items: center;
							justify-content: center;
							backdrop-filter: blur(4px);
							-webkit-backdrop-filter: blur(4px);
							cursor: pointer;
							z-index: 10;
							transition: opacity 0.2s ease;
						`

                        fullscreenBtn.innerHTML = `
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
								<polyline points="15 3 21 3 21 9"></polyline>
								<polyline points="9 21 3 21 3 15"></polyline>
								<line x1="21" y1="3" x2="14" y2="10"></line>
								<line x1="3" y1="21" x2="10" y2="14"></line>
							</svg>
						`

                        const toggleFullscreen = async () => {
                            try {
                                if (!document.fullscreenElement) {
                                    await videoWrapper.requestFullscreen()
                                    fullscreenBtn.innerHTML = `
										<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
											<polyline points="4 14 10 14 10 20"></polyline>
											<polyline points="20 10 14 10 14 4"></polyline>
											<line x1="21" y1="3" x2="14" y2="10"></line>
											<line x1="3" y1="21" x2="10" y2="14"></line>
										</svg>
									`
                                    fullscreenBtn.setAttribute(
                                        "aria-label",
                                        "Exit fullscreen"
                                    )
                                } else {
                                    await document.exitFullscreen()
                                }
                            } catch (err) {
                                console.error("Fullscreen error:", err)
                            }
                        }

                        fullscreenBtn.onclick = (e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            toggleFullscreen()
                        }

                        // Update button icon when fullscreen changes
                        const handleVideoFullscreenChange = () => {
                            if (document.fullscreenElement === videoWrapper) {
                                // Entering fullscreen
                                const currentSlide = videoWrapper.closest(
                                    "[data-carousel-slide]"
                                ) as HTMLElement
                                if (currentSlide) {
                                    const savedPos = {
                                        top: currentSlide.scrollTop,
                                        left: currentSlide.scrollLeft,
                                    }
                                    videoWrapper.setAttribute(
                                        "data-saved-scroll",
                                        JSON.stringify(savedPos)
                                    )
                                }

                                // Store current group index
                                const currentGroupIndex = parseInt(
                                    carouselTrack.getAttribute(
                                        "data-current-index"
                                    ) || "0",
                                    10
                                )
                                videoWrapper.setAttribute(
                                    "data-fullscreen-group-index",
                                    currentGroupIndex.toString()
                                )

                                // SET LOCKS IMMEDIATELY
                                isInFullscreen.current = true
                                fullscreenLock.current = true
                                fullscreenElement.current = videoWrapper
                                overlayDiv.style.overflow = "hidden"

                                fullscreenBtn.innerHTML = `
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="4 14 10 14 10 20"></polyline>
                                        <polyline points="20 10 14 10 14 4"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                `
                                fullscreenBtn.setAttribute(
                                    "aria-label",
                                    "Exit fullscreen"
                                )

                                videoWrapper.style.maxWidth = "none"
                                videoWrapper.style.width = "100vw"
                                videoWrapper.style.maxHeight = "100vh"
                                videoElement.style.maxWidth = "100vw"
                                videoElement.style.maxHeight = "100vh"
                                videoElement.style.width = "100vw"
                                videoElement.style.height = "100vh"
                                videoElement.style.objectFit = "contain"
                            } else {
                                // Exiting fullscreen - RELEASE LOCKS IMMEDIATELY

                                // Clean up attributes immediately
                                videoWrapper.removeAttribute(
                                    "data-saved-scroll"
                                )
                                videoWrapper.removeAttribute(
                                    "data-fullscreen-group-index"
                                )

                                // RELEASE LOCKS IMMEDIATELY
                                isInFullscreen.current = false
                                fullscreenLock.current = false
                                fullscreenElement.current = null

                                // Restore overlay scroll
                                if (overlayContainerRef.current) {
                                    overlayDiv.style.overflow = ""
                                }

                                // Reset UI
                                fullscreenBtn.innerHTML = `
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="15 3 21 3 21 9"></polyline>
                                        <polyline points="9 21 3 21 3 15"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                `
                                fullscreenBtn.setAttribute(
                                    "aria-label",
                                    "Toggle fullscreen"
                                )

                                videoWrapper.style.maxWidth = ""
                                videoWrapper.style.width = "100%"
                                videoWrapper.style.maxHeight = "70vh"
                                videoElement.style.maxWidth = "100%"
                                videoElement.style.maxHeight = "70vh"
                            }
                        }

                        videoWrapper.addEventListener(
                            "fullscreenchange",
                            handleVideoFullscreenChange
                        )

                        videoWrapper.appendChild(videoElement)
                        videoWrapper.appendChild(fullscreenBtn)
                        mediaContainer.appendChild(videoWrapper)
                    } else if (
                        group.mediaType === "draggableImage" &&
                        group.draggableImage
                    ) {
                        const draggableContainer = document.createElement("div")
                        draggableContainer.setAttribute("role", "img")
                        draggableContainer.setAttribute(
                            "aria-label",
                            "Zoomable image - Click to zoom in/out, or use zoom buttons"
                        )
                        draggableContainer.tabIndex = 0
                        draggableContainer.style.cssText = `
							width: 100%;
							max-width: 90vw;
							height: 58.5vh;
							position: relative;
							overflow: hidden;
							border-radius: 12px;
							user-select: none;
							opacity: 0;
							transition: opacity 0.3s ease;
							cursor: zoom-in;
						`

                        const viewport = document.createElement("div")
                        viewport.style.cssText = `
							width: 100%;
							height: 100%;
							overflow: scroll;
							position: relative;
							scrollbar-width: none;
							-ms-overflow-style: none;
							cursor: grab;
							-webkit-overflow-scrolling: touch;
							touch-action: pan-x pan-y;
						`
                        viewport.className = "draggable-viewport"

                        if (!document.getElementById("hide-scrollbar-style")) {
                            const style = document.createElement("style")
                            style.id = "hide-scrollbar-style"
                            style.textContent = `.draggable-viewport::-webkit-scrollbar { display: none; }`
                            document.head.appendChild(style)
                        }

                        const draggableImage = document.createElement("img")
                        draggableImage.src =
                            typeof group.draggableImage === "string"
                                ? group.draggableImage
                                : group.draggableImage?.src ||
                                  "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg"
                        draggableImage.alt =
                            typeof group.draggableImage === "string"
                                ? "Zoomable image"
                                : group.draggableImage?.alt || "Zoomable image"
                        draggableImage.loading = "eager"
                        draggableImage.draggable = false
                        draggableImage.style.cssText = `
							display: block;
							max-width: none;
							user-select: none;
							-webkit-user-drag: none;
						`

                        let scale = 1
                        const minZoom = 1
                        const maxZoom = 4

                        const updateImageSize = () => {
                            const naturalWidth =
                                draggableImage.naturalWidth || 1
                            const naturalHeight =
                                draggableImage.naturalHeight || 1
                            const viewportWidth = viewport.clientWidth || 1
                            const viewportHeight = viewport.clientHeight || 1

                            const imageAspect = naturalWidth / naturalHeight
                            const viewportAspect =
                                viewportWidth / viewportHeight

                            let baseWidth, baseHeight
                            // Use cover logic to fill viewport completely
                            if (imageAspect > viewportAspect) {
                                baseHeight = viewportHeight
                                baseWidth = viewportHeight * imageAspect
                            } else {
                                baseWidth = viewportWidth
                                baseHeight = viewportWidth / imageAspect
                            }

                            const scaledWidth = baseWidth * scale
                            const scaledHeight = baseHeight * scale

                            draggableImage.style.width = `${scaledWidth}px`
                            draggableImage.style.height = `${scaledHeight}px`

                            if (scaledWidth < viewportWidth) {
                                draggableImage.style.marginLeft = `${(viewportWidth - scaledWidth) / 2}px`
                                draggableImage.style.marginRight = `${(viewportWidth - scaledWidth) / 2}px`
                            } else {
                                draggableImage.style.marginLeft = "0"
                                draggableImage.style.marginRight = "0"
                            }

                            if (scaledHeight < viewportHeight) {
                                draggableImage.style.marginTop = `${(viewportHeight - scaledHeight) / 2}px`
                                draggableImage.style.marginBottom = `${(viewportHeight - scaledHeight) / 2}px`
                            } else {
                                draggableImage.style.marginTop = "0"
                                draggableImage.style.marginBottom = "0"
                            }

                            // Update cursor and aria-label
                            if (scale > 1) {
                                draggableContainer.style.cursor = "zoom-out"
                                viewport.style.cursor = "grab"
                                draggableContainer.setAttribute(
                                    "aria-label",
                                    "Zoomed image - Click to zoom out, drag to pan, or use zoom buttons"
                                )
                            } else {
                                draggableContainer.style.cursor = "zoom-in"
                                viewport.style.cursor = "default"
                                draggableContainer.setAttribute(
                                    "aria-label",
                                    "Zoomable image - Click to zoom in, or use zoom buttons"
                                )
                            }
                        }

                        const setInitialSize = () => {
                            const viewportWidth = viewport.clientWidth || 1
                            const viewportHeight = viewport.clientHeight || 1

                            // If image is loaded, calculate proper scale to fill viewport
                            if (
                                draggableImage.naturalWidth &&
                                draggableImage.naturalHeight
                            ) {
                                const imageAspect =
                                    draggableImage.naturalWidth /
                                    draggableImage.naturalHeight
                                const viewportAspect =
                                    viewportWidth / viewportHeight

                                // Calculate scale needed to cover viewport (use cover logic)
                                if (imageAspect > viewportAspect) {
                                    // Image is wider - scale to viewport height
                                    scale =
                                        viewportHeight /
                                        draggableImage.naturalHeight
                                } else {
                                    // Image is taller - scale to viewport width
                                    scale =
                                        viewportWidth /
                                        draggableImage.naturalWidth
                                }

                                // Ensure minimum scale of 1
                                scale = Math.max(1, scale)
                            } else {
                                // Fallback for before image loads
                                scale = 1
                            }
                        }

                        setInitialSize()

                        draggableImage.onload = () => {
                            // Recalculate with actual image dimensions to fill viewport
                            const viewportWidth = viewport.clientWidth || 1
                            const viewportHeight = viewport.clientHeight || 1
                            const imageAspect =
                                draggableImage.naturalWidth /
                                draggableImage.naturalHeight
                            const viewportAspect =
                                viewportWidth / viewportHeight

                            // Use cover logic to fill viewport completely
                            if (imageAspect > viewportAspect) {
                                // Image is wider - scale to viewport height
                                scale =
                                    viewportHeight /
                                    draggableImage.naturalHeight
                            } else {
                                // Image is taller - scale to viewport width
                                scale =
                                    viewportWidth / draggableImage.naturalWidth
                            }

                            // Ensure minimum scale of 1
                            scale = Math.max(1, scale)

                            updateImageSize()

                            // Center the image after loading
                            requestAnimationFrame(() => {
                                const scrollWidth = draggableImage.offsetWidth
                                const scrollHeight = draggableImage.offsetHeight
                                const viewportWidth = viewport.clientWidth
                                const viewportHeight = viewport.clientHeight

                                viewport.scrollLeft =
                                    (scrollWidth - viewportWidth) / 2
                                viewport.scrollTop =
                                    (scrollHeight - viewportHeight) / 2
                            })

                            if (loadingSpinner && loadingSpinner.parentNode) {
                                loadingSpinner.style.display = "none"
                            }
                            draggableContainer.style.opacity = "1"
                            startTransition(() => {
                                setLoadingStates((prev) => ({
                                    ...prev,
                                    [index]: true,
                                }))
                            })
                        }

                        draggableImage.onerror = () => {
                            if (loadingSpinner && loadingSpinner.parentNode) {
                                loadingSpinner.parentNode.removeChild(
                                    loadingSpinner
                                )
                            }
                            draggableContainer.style.opacity = "1"
                        }

                        const applyZoom = (
                            newScale: number,
                            centerX?: number,
                            centerY?: number
                        ) => {
                            const clampedScale = Math.max(
                                minZoom,
                                Math.min(maxZoom, newScale)
                            )
                            if (clampedScale === scale) return

                            const scrollLeft = viewport.scrollLeft
                            const scrollTop = viewport.scrollTop
                            const viewportWidth = viewport.clientWidth
                            const viewportHeight = viewport.clientHeight

                            const focusX =
                                centerX !== undefined
                                    ? centerX -
                                      viewport.getBoundingClientRect().left
                                    : viewportWidth / 2
                            const focusY =
                                centerY !== undefined
                                    ? centerY -
                                      viewport.getBoundingClientRect().top
                                    : viewportHeight / 2

                            const imageX =
                                (scrollLeft + focusX) /
                                (draggableImage.offsetWidth || 1)
                            const imageY =
                                (scrollTop + focusY) /
                                (draggableImage.offsetHeight || 1)

                            const oldScale = scale
                            scale = clampedScale

                            updateImageSize()

                            requestAnimationFrame(() => {
                                const newImageWidth = draggableImage.offsetWidth
                                const newImageHeight =
                                    draggableImage.offsetHeight

                                viewport.scrollLeft =
                                    imageX * newImageWidth - focusX
                                viewport.scrollTop =
                                    imageY * newImageHeight - focusY
                            })

                            zoomInBtn.style.opacity =
                                scale >= maxZoom ? "0.4" : "1"
                            zoomOutBtn.style.opacity =
                                scale <= minZoom ? "0.4" : "1"
                            zoomInBtn.disabled = scale >= maxZoom
                            zoomOutBtn.disabled = scale <= minZoom
                        }

                        // Click to zoom toggle
                        const handleZoomToggle = (e: MouseEvent) => {
                            // Don't toggle if clicking on zoom controls
                            if (
                                (e.target as HTMLElement).closest(
                                    "[data-zoom-controls]"
                                )
                            ) {
                                return
                            }

                            if (scale === 1) {
                                // Zoom in to 2x at click position
                                applyZoom(2, e.clientX, e.clientY)
                            } else {
                                // Zoom out to 1x
                                applyZoom(1)
                            }
                        }

                        draggableContainer.addEventListener(
                            "click",
                            handleZoomToggle
                        )

                        // Keyboard support for zoom toggle
                        draggableContainer.addEventListener(
                            "keydown",
                            (e: KeyboardEvent) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault()
                                    if (scale === 1) {
                                        applyZoom(2)
                                    } else {
                                        applyZoom(1)
                                    }
                                }
                            }
                        )

                        viewport.addEventListener(
                            "wheel",
                            (e: WheelEvent) => {
                                if (e.ctrlKey || e.metaKey) {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    const factor =
                                        1 + 0.12 * (e.deltaY < 0 ? 1 : -1)
                                    applyZoom(
                                        scale * factor,
                                        e.clientX,
                                        e.clientY
                                    )
                                } else {
                                    // Allow normal scrolling when not zooming
                                    e.stopPropagation()
                                }
                            },
                            { passive: false }
                        )

                        let pinchData: {
                            dist: number
                            scale0: number
                            cx: number
                            cy: number
                        } | null = null
                        const dist = (a: Touch, b: Touch) =>
                            Math.hypot(
                                a.clientX - b.clientX,
                                a.clientY - b.clientY
                            )

                        viewport.addEventListener(
                            "touchstart",
                            (e: TouchEvent) => {
                                if (e.touches.length === 2) {
                                    const [t1, t2] = [
                                        e.touches[0],
                                        e.touches[1],
                                    ]
                                    pinchData = {
                                        dist: dist(t1, t2),
                                        scale0: scale,
                                        cx: (t1.clientX + t2.clientX) / 2,
                                        cy: (t1.clientY + t2.clientY) / 2,
                                    }
                                    e.preventDefault()
                                    e.stopPropagation()
                                }
                            },
                            { passive: false }
                        )

                        viewport.addEventListener(
                            "touchmove",
                            (e: TouchEvent) => {
                                if (pinchData && e.touches.length === 2) {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    const [t1, t2] = [
                                        e.touches[0],
                                        e.touches[1],
                                    ]
                                    const factor =
                                        dist(t1, t2) / (pinchData.dist || 1)
                                    applyZoom(
                                        pinchData.scale0 * factor,
                                        pinchData.cx,
                                        pinchData.cy
                                    )
                                }
                            },
                            { passive: false }
                        )

                        viewport.addEventListener("touchend", () => {
                            pinchData = null
                        })

                        let containerPinchData: {
                            dist: number
                            scale0: number
                            cx: number
                            cy: number
                        } | null = null

                        draggableContainer.addEventListener(
                            "touchstart",
                            (e: TouchEvent) => {
                                if (e.touches.length === 2) {
                                    const [t1, t2] = [
                                        e.touches[0],
                                        e.touches[1],
                                    ]
                                    containerPinchData = {
                                        dist: dist(t1, t2),
                                        scale0: scale,
                                        cx: (t1.clientX + t2.clientX) / 2,
                                        cy: (t1.clientY + t2.clientY) / 2,
                                    }
                                    e.preventDefault()
                                    e.stopPropagation()
                                }
                            },
                            { passive: false }
                        )

                        draggableContainer.addEventListener(
                            "touchmove",
                            (e: TouchEvent) => {
                                if (
                                    containerPinchData &&
                                    e.touches.length === 2
                                ) {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    const [t1, t2] = [
                                        e.touches[0],
                                        e.touches[1],
                                    ]
                                    const factor =
                                        dist(t1, t2) /
                                        (containerPinchData.dist || 1)
                                    applyZoom(
                                        containerPinchData.scale0 * factor,
                                        containerPinchData.cx,
                                        containerPinchData.cy
                                    )
                                }
                            },
                            { passive: false }
                        )

                        draggableContainer.addEventListener("touchend", () => {
                            containerPinchData = null
                        })

                        viewport.addEventListener(
                            "wheel",
                            (e) => {
                                e.stopPropagation()
                            },
                            { passive: false }
                        )
                        viewport.addEventListener(
                            "touchstart",
                            (e) => {
                                // Allow touch events to propagate for scrolling
                                if (e.touches.length === 1) {
                                    // Single touch - allow scrolling
                                    return
                                }
                                e.stopPropagation()
                            },
                            { passive: false }
                        )
                        viewport.addEventListener(
                            "touchmove",
                            (e) => {
                                // Allow touch events to propagate for scrolling
                                if (e.touches.length === 1) {
                                    // Single touch - allow scrolling
                                    return
                                }
                                e.stopPropagation()
                            },
                            { passive: false }
                        )

                        viewport.appendChild(draggableImage)
                        draggableContainer.appendChild(viewport)

                        const zoomControls = document.createElement("div")
                        zoomControls.setAttribute("data-zoom-controls", "true")
                        zoomControls.style.cssText = `
							position: absolute;
							right: 12px;
							top: 60px;
							display: flex;
							flex-direction: column;
							gap: 8px;
							z-index: 10;
							pointer-events: auto;
						`

                        const zoomInBtn = document.createElement("button")
                        zoomInBtn.type = "button"
                        zoomInBtn.setAttribute("aria-label", "Zoom in")
                        zoomInBtn.style.cssText = `
							width: 36px;
							height: 36px;
							border-radius: 10px;
							border: 1px solid rgba(255,255,255,0.6);
							background: rgba(0,0,0,0.6);
							color: #fff;
							font-size: 20px;
							line-height: 20px;
							display: flex;
							align-items: center;
							justify-content: center;
							backdrop-filter: blur(4px);
							-webkit-backdrop-filter: blur(4px);
							user-select: none;
							cursor: pointer;
							opacity: 1;
						`
                        zoomInBtn.textContent = "+"
                        zoomInBtn.onclick = (e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            if (scale < maxZoom) {
                                applyZoom(scale * 1.18)
                            }
                        }

                        const zoomOutBtn = document.createElement("button")
                        zoomOutBtn.type = "button"
                        zoomOutBtn.setAttribute("aria-label", "Zoom out")
                        zoomOutBtn.style.cssText = `
							width: 36px;
							height: 36px;
							border-radius: 10px;
							border: 1px solid rgba(255,255,255,0.6);
							background: rgba(0,0,0,0.6);
							color: #fff;
							font-size: 20px;
							line-height: 20px;
							display: flex;
							align-items: center;
							justify-content: center;
							backdrop-filter: blur(4px);
							-webkit-backdrop-filter: blur(4px);
							user-select: none;
							cursor: pointer;
							opacity: 1;
						`
                        zoomOutBtn.textContent = "–"
                        zoomOutBtn.onclick = (e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            if (scale > minZoom) {
                                applyZoom(scale / 1.18)
                            }
                        }

                        zoomControls.appendChild(zoomInBtn)
                        zoomControls.appendChild(zoomOutBtn)
                        draggableContainer.appendChild(zoomControls)

                        // Create fullscreen button for draggable image
                        const draggableFullscreenBtn =
                            document.createElement("button")
                        draggableFullscreenBtn.type = "button"
                        draggableFullscreenBtn.setAttribute(
                            "aria-label",
                            "Toggle fullscreen"
                        )
                        draggableFullscreenBtn.style.cssText = `
							position: absolute;
							top: 12px;
							right: 12px;
							width: 36px;
							height: 36px;
							border-radius: 10px;
							border: 1px solid rgba(255,255,255,0.6);
							background: rgba(0,0,0,0.6);
							color: #fff;
							display: flex;
							align-items: center;
							justify-content: center;
							backdrop-filter: blur(4px);
							-webkit-backdrop-filter: blur(4px);
							cursor: pointer;
							z-index: 10;
							transition: opacity 0.2s ease;
							opacity: 1;
						`

                        draggableFullscreenBtn.innerHTML = `
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
								<polyline points="15 3 21 3 21 9"></polyline>
								<polyline points="9 21 3 21 3 15"></polyline>
								<line x1="21" y1="3" x2="14" y2="10"></line>
								<line x1="3" y1="21" x2="10" y2="14"></line>
							</svg>
						`

                        const toggleDraggableFullscreen = async () => {
                            try {
                                if (!document.fullscreenElement) {
                                    await draggableContainer.requestFullscreen()
                                } else {
                                    await document.exitFullscreen()
                                }
                            } catch (err) {
                                console.error("Fullscreen error:", err)
                            }
                        }

                        draggableFullscreenBtn.onclick = (e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            toggleDraggableFullscreen()
                        }

                        // Update button icon when fullscreen changes
                        let savedScrollPosition = { top: 0, left: 0 }

                        const handleDraggableFullscreenChange = () => {
                            if (
                                document.fullscreenElement ===
                                draggableContainer
                            ) {
                                // Entering fullscreen
                                const currentSlide = draggableContainer.closest(
                                    "[data-carousel-slide]"
                                ) as HTMLElement
                                if (currentSlide) {
                                    const savedPos = {
                                        top: currentSlide.scrollTop,
                                        left: currentSlide.scrollLeft,
                                    }
                                    draggableContainer.setAttribute(
                                        "data-saved-scroll",
                                        JSON.stringify(savedPos)
                                    )
                                }

                                // Store current group index
                                const currentGroupIndex = parseInt(
                                    carouselTrack.getAttribute(
                                        "data-current-index"
                                    ) || "0",
                                    10
                                )
                                draggableContainer.setAttribute(
                                    "data-fullscreen-group-index",
                                    currentGroupIndex.toString()
                                )

                                // SET LOCKS IMMEDIATELY
                                isInFullscreen.current = true
                                fullscreenLock.current = true
                                fullscreenElement.current = draggableContainer
                                overlayDiv.style.overflow = "hidden"

                                draggableFullscreenBtn.innerHTML = `
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="4 14 10 14 10 20"></polyline>
                                        <polyline points="20 10 14 10 14 4"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                `
                                draggableFullscreenBtn.setAttribute(
                                    "aria-label",
                                    "Exit fullscreen"
                                )

                                draggableContainer.style.maxWidth = "none"
                                draggableContainer.style.width = "100vw"
                                draggableContainer.style.maxHeight = "none"
                                draggableContainer.style.height = "100vh"
                                viewport.style.width = "100vw"
                                viewport.style.height = "100vh"

                                updateImageSize()
                            } else {
                                // Exiting fullscreen - ONLY restore scroll, NOTHING ELSE

                                // Restore scroll position ONLY if still on same group
                                const savedGroupIndex = parseInt(
                                    draggableContainer.getAttribute(
                                        "data-fullscreen-group-index"
                                    ) || "0",
                                    10
                                )
                                const currentIndex = parseInt(
                                    carouselTrack.getAttribute(
                                        "data-current-index"
                                    ) || "0",
                                    10
                                )

                                if (savedGroupIndex === currentIndex) {
                                    const savedScrollStr =
                                        draggableContainer.getAttribute(
                                            "data-saved-scroll"
                                        )
                                    if (savedScrollStr) {
                                        const savedPos =
                                            JSON.parse(savedScrollStr)
                                        const currentSlide =
                                            draggableContainer.closest(
                                                "[data-carousel-slide]"
                                            ) as HTMLElement
                                        if (currentSlide) {
                                            requestAnimationFrame(() => {
                                                currentSlide.scrollTop =
                                                    savedPos.top
                                                currentSlide.scrollLeft =
                                                    savedPos.left
                                            })
                                        }
                                    }
                                }

                                // Clean up attributes
                                draggableContainer.removeAttribute(
                                    "data-saved-scroll"
                                )
                                draggableContainer.removeAttribute(
                                    "data-fullscreen-group-index"
                                )

                                // Restore overlay scroll
                                if (overlayContainerRef.current) {
                                    overlayDiv.style.overflow = ""
                                }

                                // Reset UI
                                draggableFullscreenBtn.innerHTML = `
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="15 3 21 3 21 9"></polyline>
                                        <polyline points="9 21 3 21 3 15"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                `
                                draggableFullscreenBtn.setAttribute(
                                    "aria-label",
                                    "Toggle fullscreen"
                                )

                                draggableContainer.style.maxWidth = ""
                                draggableContainer.style.width = "100%"
                                draggableContainer.style.maxHeight = ""
                                draggableContainer.style.height = "58.5vh"
                                viewport.style.width = "100%"
                                viewport.style.height = "100%"

                                updateImageSize()

                                // RELEASE LOCKS AFTER A DELAY to prevent any interference
                                setTimeout(() => {
                                    isInFullscreen.current = false
                                    fullscreenLock.current = false
                                    fullscreenElement.current = null
                                }, 500)
                            }
                        }

                        draggableContainer.addEventListener(
                            "fullscreenchange",
                            handleDraggableFullscreenChange
                        )

                        draggableContainer.appendChild(draggableFullscreenBtn)

                        mediaContainer.appendChild(draggableContainer)
                    } else if (group.mediaType === "embed" && group.embedCode) {
                        const embedWrapper = document.createElement("div")
                        embedWrapper.style.cssText = `
							position: relative;
							width: 100%;
							max-height: 70vh;
							display: flex;
							align-items: center;
							justify-content: center;
							opacity: 0;
							transition: opacity 0.3s ease;
							overflow: auto;
						`

                        // Check if embedCode is a URL or HTML
                        const isUrl = group.embedCode.trim().startsWith("http")

                        if (isUrl) {
                            // Create iframe from URL
                            const iframe = document.createElement("iframe")
                            iframe.src = group.embedCode.trim()
                            iframe.style.cssText = `
								width: 100%;
								height: 70vh;
								border: none;
								border-radius: 12px;
								pointer-events: auto;
							`
                            iframe.setAttribute("allowfullscreen", "true")
                            iframe.setAttribute("loading", "lazy")

                            iframe.onload = () => {
                                loadingSpinner.style.display = "none"
                                embedWrapper.style.opacity = "1"
                                startTransition(() => {
                                    setLoadingStates((prev) => ({
                                        ...prev,
                                        [index]: true,
                                    }))
                                })
                            }

                            embedWrapper.appendChild(iframe)
                        } else {
                            // Parse HTML embed code
                            const tempDiv = document.createElement("div")
                            tempDiv.innerHTML = group.embedCode.trim()

                            // Find iframe in the embed code
                            const iframe = tempDiv.querySelector("iframe")

                            if (iframe) {
                                iframe.style.cssText = `
									width: 100%;
									height: 70vh;
									border: none;
									border-radius: 12px;
									pointer-events: auto;
								`
                                iframe.setAttribute("loading", "lazy")

                                iframe.onload = () => {
                                    loadingSpinner.style.display = "none"
                                    embedWrapper.style.opacity = "1"
                                    startTransition(() => {
                                        setLoadingStates((prev) => ({
                                            ...prev,
                                            [index]: true,
                                        }))
                                    })
                                }

                                embedWrapper.appendChild(iframe)
                            } else {
                                // If no iframe found, insert the HTML as-is
                                const embedContainer =
                                    document.createElement("div")
                                embedContainer.innerHTML =
                                    group.embedCode.trim()
                                embedContainer.style.cssText = `
									width: 100%;
									max-height: 70vh;
									overflow: auto;
								`

                                loadingSpinner.style.display = "none"
                                embedWrapper.style.opacity = "1"
                                startTransition(() => {
                                    setLoadingStates((prev) => ({
                                        ...prev,
                                        [index]: true,
                                    }))
                                })

                                embedWrapper.appendChild(embedContainer)
                            }
                        }

                        // Create fullscreen button for embeds
                        const embedFullscreenBtn =
                            document.createElement("button")
                        embedFullscreenBtn.type = "button"
                        embedFullscreenBtn.setAttribute(
                            "aria-label",
                            "Toggle fullscreen"
                        )
                        embedFullscreenBtn.style.cssText = `
							position: absolute;
							top: 16px;
							right: 16px;
							width: 40px;
							height: 40px;
							border-radius: 8px;
							border: 1px solid rgba(255,255,255,0.6);
							background: rgba(0,0,0,0.6);
							color: #fff;
							display: flex;
							align-items: center;
							justify-content: center;
							backdrop-filter: blur(4px);
							-webkit-backdrop-filter: blur(4px);
							cursor: pointer;
							z-index: 10;
							transition: opacity 0.2s ease;
							opacity: 1;
							pointer-events: auto;
						`

                        embedFullscreenBtn.innerHTML = `
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
								<polyline points="15 3 21 3 21 9"></polyline>
								<polyline points="9 21 3 21 3 15"></polyline>
								<line x1="21" y1="3" x2="14" y2="10"></line>
								<line x1="3" y1="21" x2="10" y2="14"></line>
							</svg>
						`

                        const toggleEmbedFullscreen = async () => {
                            try {
                                if (!document.fullscreenElement) {
                                    await embedWrapper.requestFullscreen()
                                } else {
                                    await document.exitFullscreen()
                                }
                            } catch (err) {
                                console.error("Fullscreen error:", err)
                            }
                        }

                        embedFullscreenBtn.onclick = (e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            toggleEmbedFullscreen()
                        }

                        const handleEmbedFullscreenChange = () => {
                            if (document.fullscreenElement === embedWrapper) {
                                // Entering fullscreen
                                const currentSlide = embedWrapper.closest(
                                    "[data-carousel-slide]"
                                ) as HTMLElement
                                if (currentSlide) {
                                    const savedPos = {
                                        top: currentSlide.scrollTop,
                                        left: currentSlide.scrollLeft,
                                    }
                                    embedWrapper.setAttribute(
                                        "data-saved-scroll",
                                        JSON.stringify(savedPos)
                                    )
                                }

                                // Store current group index
                                const currentGroupIndex = parseInt(
                                    carouselTrack.getAttribute(
                                        "data-current-index"
                                    ) || "0",
                                    10
                                )
                                embedWrapper.setAttribute(
                                    "data-fullscreen-group-index",
                                    currentGroupIndex.toString()
                                )

                                // SET LOCKS IMMEDIATELY
                                isInFullscreen.current = true
                                fullscreenLock.current = true
                                fullscreenElement.current = embedWrapper
                                overlayDiv.style.overflow = "hidden"

                                embedFullscreenBtn.innerHTML = `
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="4 14 10 14 10 20"></polyline>
                                        <polyline points="20 10 14 10 14 4"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                `
                                embedFullscreenBtn.setAttribute(
                                    "aria-label",
                                    "Exit fullscreen"
                                )

                                embedWrapper.style.maxWidth = "none"
                                embedWrapper.style.width = "100vw"
                                embedWrapper.style.maxHeight = "none"
                                embedWrapper.style.height = "100vh"
                                embedWrapper.style.overflow = "auto"

                                const iframe =
                                    embedWrapper.querySelector("iframe")
                                if (iframe) {
                                    iframe.style.width = "100vw"
                                    iframe.style.height = "100vh"
                                }
                            } else {
                                // Exiting fullscreen - RELEASE LOCKS IMMEDIATELY

                                // Clean up attributes immediately
                                embedWrapper.removeAttribute(
                                    "data-saved-scroll"
                                )
                                embedWrapper.removeAttribute(
                                    "data-fullscreen-group-index"
                                )

                                // RELEASE LOCKS IMMEDIATELY
                                isInFullscreen.current = false
                                fullscreenLock.current = false
                                fullscreenElement.current = null

                                // Restore overlay scroll
                                if (overlayContainerRef.current) {
                                    overlayDiv.style.overflow = ""
                                }

                                // Reset UI
                                embedFullscreenBtn.innerHTML = `
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="15 3 21 3 21 9"></polyline>
                                        <polyline points="9 21 3 21 3 15"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                `
                                embedFullscreenBtn.setAttribute(
                                    "aria-label",
                                    "Toggle fullscreen"
                                )

                                embedWrapper.style.maxWidth = ""
                                embedWrapper.style.width = "100%"
                                embedWrapper.style.maxHeight = "70vh"
                                embedWrapper.style.height = ""
                                embedWrapper.style.overflow = "auto"

                                const iframe =
                                    embedWrapper.querySelector("iframe")
                                if (iframe) {
                                    iframe.style.width = "100%"
                                    iframe.style.height = "70vh"
                                }
                            }
                        }

                        embedWrapper.addEventListener(
                            "fullscreenchange",
                            handleEmbedFullscreenChange
                        )

                        embedWrapper.appendChild(embedFullscreenBtn)
                        mediaContainer.appendChild(embedWrapper)
                    }
                }

                // Create all slide structures immediately (lightweight - no media)
                const slides = enabledGroups.map((group, index) =>
                    createSlideStructure(group, index)
                )
                slides.forEach((slide) => carouselTrack.appendChild(slide))

                contentWrapper.appendChild(carouselTrack)

                // Load media progressively
                setTimeout(() => {
                    loadSlideMedia(slides[0], enabledGroups[0], 0)
                    if (slides[1]) {
                        setTimeout(
                            () =>
                                loadSlideMedia(slides[1], enabledGroups[1], 1),
                            50
                        )
                    }
                    for (let i = 2; i < slides.length; i++) {
                        setTimeout(
                            () =>
                                loadSlideMedia(slides[i], enabledGroups[i], i),
                            100 + i * 50
                        )
                    }
                }, 0)

                // Add Google Fonts link for Manrope
                if (!document.getElementById("manrope-font")) {
                    const fontLink = document.createElement("link")
                    fontLink.id = "manrope-font"
                    fontLink.href =
                        "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap"
                    fontLink.rel = "stylesheet"
                    document.head.appendChild(fontLink)
                }

                // Create navigation arrows container
                const navContainer = document.createElement("div")
                navContainer.style.cssText = `
					position: absolute;
					top: 0;
					bottom: 0;
					left: 50%;
					transform: translateX(-50%);
					display: flex;
					flex-direction: column;
					justify-content: space-between;
					align-items: center;
					padding: 20px 0;
					pointer-events: none;
					z-index: 10001;
				`

                // Previous navigation container (up arrow)
                const prevNavContainer = document.createElement("div")
                prevNavContainer.style.cssText = `
					display: flex;
					flex-direction: column;
					align-items: center;
					gap: 10px;
					pointer-events: auto;
					transition: opacity 0.3s ease;
				`

                // Previous arrow (up)
                const prevButton = document.createElement("button")
                prevButton.setAttribute("data-nav-prev", "true")
                prevButton.style.cssText = `
					width: ${arrowSize}px;
					height: ${arrowSize}px;
					border: none;
					background: transparent;
					cursor: pointer;
					padding: 0;
					display: ${showArrows && enabledGroups.length > 1 ? "flex" : "none"};
					align-items: center;
					justify-content: center;
					opacity: 0;
					transition: opacity 0.3s ease;
				`
                prevButton.innerHTML = `
					<svg width="${arrowSize}" height="${arrowSize}" viewBox="0 0 24 24" fill="none" stroke="${arrowColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<polyline points="18 15 12 9 6 15"></polyline>
					</svg>
				`
                prevButton.onmouseover = () => {
                    const currentIndex = parseInt(
                        carouselTrack.getAttribute("data-current-index") || "0"
                    )
                    if (currentIndex > 0) prevButton.style.opacity = "0.7"
                }
                prevButton.onmouseout = () => {
                    const currentIndex = parseInt(
                        carouselTrack.getAttribute("data-current-index") || "0"
                    )
                    if (currentIndex > 0) prevButton.style.opacity = "0"
                }
                prevButton.onclick = (e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    const currentIndex = parseInt(
                        carouselTrack.getAttribute("data-current-index") || "0"
                    )
                    if (currentIndex > 0) {
                        isTransitioningRef.current = true
                        const newIndex = currentIndex - 1
                        const slideHeight =
                            window.innerHeight - overlayPadding * 2
                        carouselTrack.style.transform = `translateY(-${newIndex * (slideHeight + 48)}px)`
                        carouselTrack.setAttribute(
                            "data-current-index",
                            newIndex.toString()
                        )
                        startTransition(() => setCurrentGroupIndex(newIndex))
                        setTimeout(() => {
                            isTransitioningRef.current = false
                            isNavigating.current = false
                        }, 600)
                    }
                }
                prevButton.setAttribute("aria-label", "Previous")
                prevNavContainer.appendChild(prevButton)

                // Add scroll up button if enabled
                if (useScrollButtons && enabledGroups.length > 1) {
                    const scrollUpButton = document.createElement("button")
                    scrollUpButton.setAttribute("data-scroll-up", "true")
                    scrollUpButton.style.cssText = `
						position: relative;
						width: ${scrollUpButtonSize}px;
						height: ${scrollUpButtonSize}px;
						background: transparent;
						border: none;
						cursor: pointer;
						padding: 0;
						display: flex;
						align-items: center;
						justify-content: center;
						opacity: 0;
						transition: opacity 0.3s ease;
					`

                    const iconPaths = {
                        arrowUp:
                            '<line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline>',
                        arrowDown:
                            '<line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline>',
                        chevronUp:
                            '<polyline points="18 15 12 9 6 15"></polyline>',
                        caretUp:
                            '<polyline points="18 15 12 9 6 15"></polyline>',
                        home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2"></path>',
                        rocket: '<path d="M4.5 16.5c-1.5 1.5-1.5 4 0 5.5s4 1.5 5.5 0"></path><path d="M12 2s3 1 5 3 3 5 3 5-1.5 1.5-3 3-3 3-3 3-3-1.5-3-3-3 3-3 5-5 5-3 5-3z"></path><path d="M7.5 12.5l4 4"></path>',
                        chevronDoubleDown:
                            '<polyline points="6 9 12 15 18 9"></polyline><polyline points="6 15 12 21 18 15"></polyline>',
                    }

                    const defaultPath =
                        "M50,12 C65,10 75,15 82,25 C88,35 92,48 88,62 C84,76 75,85 60,88 C45,91 30,87 20,75 C10,63 6,48 10,33 C14,18 30,14 50,12 Z"
                    const hoverPath =
                        "M50,8 C70,8 85,12 92,28 C96,38 94,50 90,62 C86,74 78,88 58,92 C38,96 20,92 12,76 C6,64 4,48 8,32 C12,16 28,8 50,8 Z"

                    scrollUpButton.innerHTML = `
						<svg width="${scrollUpButtonSize}" height="${scrollUpButtonSize}" viewBox="0 0 100 100" style="position: absolute; top: 0; left: 0;">
							<path d="${defaultPath}" fill="${scrollUpButtonBg}" data-morph-path="true" />
						</svg>
						<svg width="${scrollUpButtonSize * 0.4}" height="${scrollUpButtonSize * 0.4}" viewBox="0 0 24 24" fill="none" stroke="${scrollUpButtonIcon}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none;">
							${iconPaths[scrollUpIcon]}
						</svg>
					`

                    const morphPath = scrollUpButton.querySelector(
                        "[data-morph-path]"
                    ) as SVGPathElement
                    let morphAnimationFrame: number | null = null
                    let currentMorphProgress = 0
                    let targetMorphProgress = 0

                    const parsePath = (pathString: string) => {
                        const commands =
                            pathString.match(/[MLCZ][^MLCZ]*/g) || []
                        return commands.map((cmd) => {
                            const type = cmd[0]
                            const coords = cmd
                                .slice(1)
                                .trim()
                                .split(/[\s,]+/)
                                .filter(Boolean)
                                .map(Number)
                            return { type, coords }
                        })
                    }

                    const interpolatePath = (
                        path1: any[],
                        path2: any[],
                        progress: number
                    ) => {
                        return path1.map((cmd, i) => {
                            const cmd2 = path2[i]
                            if (!cmd2 || cmd.type !== cmd2.type) return cmd

                            const interpolatedCoords = cmd.coords.map(
                                (coord: number, j: number) => {
                                    const coord2 = cmd2.coords[j]
                                    return coord + (coord2 - coord) * progress
                                }
                            )

                            return {
                                type: cmd.type,
                                coords: interpolatedCoords,
                            }
                        })
                    }

                    const pathToString = (parsedPath: any[]) => {
                        return parsedPath
                            .map((cmd) => {
                                return cmd.type + cmd.coords.join(",")
                            })
                            .join(" ")
                    }

                    const defaultParsed = parsePath(defaultPath)
                    const hoverParsed = parsePath(hoverPath)

                    const animateMorph = () => {
                        const speed = 0.15
                        currentMorphProgress +=
                            (targetMorphProgress - currentMorphProgress) * speed

                        if (
                            Math.abs(
                                targetMorphProgress - currentMorphProgress
                            ) > 0.001
                        ) {
                            const interpolated = interpolatePath(
                                defaultParsed,
                                hoverParsed,
                                currentMorphProgress
                            )
                            const newPath = pathToString(interpolated)
                            if (morphPath) {
                                morphPath.setAttribute("d", newPath)
                            }
                            morphAnimationFrame =
                                requestAnimationFrame(animateMorph)
                        } else {
                            currentMorphProgress = targetMorphProgress
                            const finalPath =
                                targetMorphProgress === 1
                                    ? hoverPath
                                    : defaultPath
                            if (morphPath) {
                                morphPath.setAttribute("d", finalPath)
                            }
                            morphAnimationFrame = null
                        }
                    }

                    scrollUpButton.onmouseenter = () => {
                        targetMorphProgress = 1
                        if (morphAnimationFrame === null) {
                            morphAnimationFrame =
                                requestAnimationFrame(animateMorph)
                        }
                        const currentIndex = parseInt(
                            carouselTrack.getAttribute("data-current-index") ||
                                "0"
                        )
                        if (currentIndex > 0) scrollUpButton.style.opacity = "1"
                    }
                    scrollUpButton.onmouseleave = () => {
                        targetMorphProgress = 0
                        if (morphAnimationFrame === null) {
                            morphAnimationFrame =
                                requestAnimationFrame(animateMorph)
                        }
                    }

                    scrollUpButton.onclick = (e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        const currentIndex = parseInt(
                            carouselTrack.getAttribute("data-current-index") ||
                                "0"
                        )
                        if (currentIndex > 0) {
                            isTransitioningRef.current = true
                            const newIndex = currentIndex - 1
                            const slideHeight =
                                window.innerHeight - overlayPadding * 2
                            carouselTrack.style.transform = `translateY(-${newIndex * (slideHeight + 48)}px)`
                            carouselTrack.setAttribute(
                                "data-current-index",
                                newIndex.toString()
                            )
                            startTransition(() =>
                                setCurrentGroupIndex(newIndex)
                            )
                            setTimeout(() => {
                                isTransitioningRef.current = false
                                isNavigating.current = false
                            }, 600)
                        }
                    }
                    scrollUpButton.setAttribute("aria-label", "Scroll up")
                    prevNavContainer.appendChild(scrollUpButton)
                }

                navContainer.appendChild(prevNavContainer)

                // Next navigation container (next arrow)
                const nextNavContainer = document.createElement("div")
                nextNavContainer.style.cssText = `
					display: flex;
					flex-direction: column;
					align-items: center;
					gap: 10px;
					pointer-events: auto;
					transition: opacity 0.3s ease;
				`

                // Add scroll down button if enabled
                if (useScrollButtons && enabledGroups.length > 1) {
                    const scrollDownButton = document.createElement("button")
                    scrollDownButton.setAttribute("data-scroll-down", "true")
                    scrollDownButton.style.cssText = `
						position: relative;
						width: ${scrollDownButtonSize}px;
						height: ${scrollDownButtonSize}px;
						background: transparent;
						border: none;
						cursor: pointer;
						padding: 0;
						display: flex;
						align-items: center;
						justify-content: center;
						opacity: 1;
						transition: opacity 0.3s ease;
					`

                    const iconPaths = {
                        arrowUp:
                            '<line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline>',
                        arrowDown:
                            '<line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline>',
                        chevronUp:
                            '<polyline points="18 15 12 9 6 15"></polyline>',
                        caretUp:
                            '<polyline points="18 15 12 9 6 15"></polyline>',
                        home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2"></path>',
                        rocket: '<path d="M4.5 16.5c-1.5 1.5-1.5 4 0 5.5s4 1.5 5.5 0"></path><path d="M12 2s3 1 5 3 3 5 3 5-1.5 1.5-3 3-3 3-3 3-3-1.5-3-3-3 3-3 5-5 5-3 5-3z"></path><path d="M7.5 12.5l4 4"></path>',
                        chevronDoubleDown:
                            '<polyline points="6 9 12 15 18 9"></polyline><polyline points="6 15 12 21 18 15"></polyline>',
                    }

                    const defaultPath =
                        "M50,12 C65,10 75,15 82,25 C88,35 92,48 88,62 C84,76 75,85 60,88 C45,91 30,87 20,75 C10,63 6,48 10,33 C14,18 30,14 50,12 Z"
                    const hoverPath =
                        "M50,8 C70,8 85,12 92,28 C96,38 94,50 90,62 C86,74 78,88 58,92 C38,96 20,92 12,76 C6,64 4,48 8,32 C12,16 28,8 50,8 Z"

                    scrollDownButton.innerHTML = `
						<svg width="${scrollDownButtonSize}" height="${scrollDownButtonSize}" viewBox="0 0 100 100" style="position: absolute; top: 0; left: 0;">
							<path d="${defaultPath}" fill="${scrollDownButtonBg}" data-morph-path="true" />
						</svg>
						<svg width="${scrollDownButtonSize * 0.4}" height="${scrollDownButtonSize * 0.4}" viewBox="0 0 24 24" fill="none" stroke="${scrollDownButtonIcon}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none;">
							${iconPaths[scrollDownIcon]}
						</svg>
					`

                    const morphPath = scrollDownButton.querySelector(
                        "[data-morph-path]"
                    ) as SVGPathElement
                    let morphAnimationFrame: number | null = null
                    let currentMorphProgress = 0
                    let targetMorphProgress = 0

                    const parsePath = (pathString: string) => {
                        const commands =
                            pathString.match(/[MLCZ][^MLCZ]*/g) || []
                        return commands.map((cmd) => {
                            const type = cmd[0]
                            const coords = cmd
                                .slice(1)
                                .trim()
                                .split(/[\s,]+/)
                                .filter(Boolean)
                                .map(Number)
                            return { type, coords }
                        })
                    }

                    const interpolatePath = (
                        path1: any[],
                        path2: any[],
                        progress: number
                    ) => {
                        return path1.map((cmd, i) => {
                            const cmd2 = path2[i]
                            if (!cmd2 || cmd.type !== cmd2.type) return cmd

                            const interpolatedCoords = cmd.coords.map(
                                (coord: number, j: number) => {
                                    const coord2 = cmd2.coords[j]
                                    return coord + (coord2 - coord) * progress
                                }
                            )

                            return {
                                type: cmd.type,
                                coords: interpolatedCoords,
                            }
                        })
                    }

                    const pathToString = (parsedPath: any[]) => {
                        return parsedPath
                            .map((cmd) => {
                                return cmd.type + cmd.coords.join(",")
                            })
                            .join(" ")
                    }

                    const defaultParsed = parsePath(defaultPath)
                    const hoverParsed = parsePath(hoverPath)

                    const animateMorph = () => {
                        const speed = 0.15
                        currentMorphProgress +=
                            (targetMorphProgress - currentMorphProgress) * speed

                        if (
                            Math.abs(
                                targetMorphProgress - currentMorphProgress
                            ) > 0.001
                        ) {
                            const interpolated = interpolatePath(
                                defaultParsed,
                                hoverParsed,
                                currentMorphProgress
                            )
                            const newPath = pathToString(interpolated)
                            if (morphPath) {
                                morphPath.setAttribute("d", newPath)
                            }
                            morphAnimationFrame =
                                requestAnimationFrame(animateMorph)
                        } else {
                            currentMorphProgress = targetMorphProgress
                            const finalPath =
                                targetMorphProgress === 1
                                    ? hoverPath
                                    : defaultPath
                            if (morphPath) {
                                morphPath.setAttribute("d", finalPath)
                            }
                            morphAnimationFrame = null
                        }
                    }

                    scrollDownButton.onmouseenter = () => {
                        targetMorphProgress = 1
                        if (morphAnimationFrame === null) {
                            morphAnimationFrame =
                                requestAnimationFrame(animateMorph)
                        }
                        const currentIndex = parseInt(
                            carouselTrack.getAttribute("data-current-index") ||
                                "0"
                        )
                        if (currentIndex < enabledGroups.length - 1)
                            scrollDownButton.style.opacity = "1"
                    }
                    scrollDownButton.onmouseleave = () => {
                        targetMorphProgress = 0
                        if (morphAnimationFrame === null) {
                            morphAnimationFrame =
                                requestAnimationFrame(animateMorph)
                        }
                    }

                    scrollDownButton.onclick = (e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        const currentIndex = parseInt(
                            carouselTrack.getAttribute("data-current-index") ||
                                "0"
                        )
                        if (currentIndex < enabledGroups.length - 1) {
                            isTransitioningRef.current = true
                            const newIndex = currentIndex + 1
                            const slideHeight =
                                window.innerHeight - overlayPadding * 2
                            carouselTrack.style.transform = `translateY(-${newIndex * (slideHeight + 48)}px)`
                            carouselTrack.setAttribute(
                                "data-current-index",
                                newIndex.toString()
                            )
                            startTransition(() =>
                                setCurrentGroupIndex(newIndex)
                            )
                            setTimeout(() => {
                                isTransitioningRef.current = false
                                isNavigating.current = false
                            }, 600)
                        }
                    }
                    scrollDownButton.setAttribute("aria-label", "Scroll down")
                    nextNavContainer.appendChild(scrollDownButton)

                    // Add "Scroll to close" message
                    const scrollToCloseMessage = document.createElement("div")
                    scrollToCloseMessage.setAttribute(
                        "data-scroll-to-close",
                        "true"
                    )
                    scrollToCloseMessage.textContent = "Scroll to close"
                    scrollToCloseMessage.style.cssText = `
						font-size: ${scrollToCloseMessageSize}px;
						font-family: 'Manrope', sans-serif;
						color: ${scrollToCloseMessageColor};
						opacity: ${enabledGroups.length === 1 ? 1 : 0};
						text-align: center;
						pointer-events: none;
						transition: opacity 0.5s ease;
						white-space: nowrap;
					`
                    nextNavContainer.appendChild(scrollToCloseMessage)
                }

                // Next arrow (down)
                const nextButton = document.createElement("button")
                nextButton.setAttribute("data-nav-next", "true")
                nextButton.style.cssText = `
					width: ${arrowSize}px;
					height: ${arrowSize}px;
					border: none;
					background: transparent;
					cursor: pointer;
					padding: 0;
					display: ${showArrows && enabledGroups.length > 1 ? "flex" : "none"};
					align-items: center;
					justify-content: center;
					opacity: 0.7;
					transition: opacity 0.3s ease;
				`
                nextButton.innerHTML = `
					<svg width="${arrowSize}" height="${arrowSize}" viewBox="0 0 24 24" fill="none" stroke="${arrowColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<polyline points="6 9 12 15 18 9" />
					</svg>
				`
                nextButton.onmouseover = () => {
                    const currentIndex = parseInt(
                        carouselTrack.getAttribute("data-current-index") || "0"
                    )
                    if (currentIndex < enabledGroups.length - 1)
                        nextButton.style.opacity = "1"
                }
                nextButton.onmouseout = () => {
                    const currentIndex = parseInt(
                        carouselTrack.getAttribute("data-current-index") || "0"
                    )
                    if (currentIndex < enabledGroups.length - 1)
                        nextButton.style.opacity = "0.7"
                }
                nextButton.onclick = (e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    const currentIndex = parseInt(
                        carouselTrack.getAttribute("data-current-index") || "0"
                    )
                    if (currentIndex < enabledGroups.length - 1) {
                        isTransitioningRef.current = true
                        const newIndex = currentIndex + 1
                        const slideHeight =
                            window.innerHeight - overlayPadding * 2
                        carouselTrack.style.transform = `translateY(-${newIndex * (slideHeight + 48)}px)`
                        carouselTrack.setAttribute(
                            "data-current-index",
                            newIndex.toString()
                        )
                        startTransition(() => setCurrentGroupIndex(newIndex))
                        setTimeout(() => {
                            isTransitioningRef.current = false
                            isNavigating.current = false
                        }, 600)
                    }
                }
                nextButton.setAttribute("aria-label", "Next")
                nextNavContainer.appendChild(nextButton)

                navContainer.appendChild(nextNavContainer)

                overlayDiv.appendChild(navContainer)
                overlayDiv.appendChild(contentWrapper)

                // Setup Intersection Observer for lazy loading media
                const mediaObserver = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            const slide = entry.target as HTMLElement
                            const slideIndex = parseInt(
                                slide.getAttribute("data-slide-index") || "0"
                            )
                            const currentIndex = parseInt(
                                carouselTrack.getAttribute(
                                    "data-current-index"
                                ) || "0"
                            )

                            // Render media when slide is about to become visible
                            if (
                                entry.isIntersecting ||
                                Math.abs(slideIndex - currentIndex) <= 1
                            ) {
                                if ((slide as any)._renderMedia) {
                                    requestIdleCallback(
                                        () => {
                                            if ((slide as any)._renderMedia) {
                                                ;(slide as any)._renderMedia()
                                                delete (slide as any)
                                                    ._renderMedia
                                            }
                                        },
                                        { timeout: 2000 }
                                    )
                                }

                                // Preload images
                                const images = slide.querySelectorAll(
                                    'img[loading="lazy"]'
                                )
                                images.forEach((img: HTMLImageElement) => {
                                    if (img.loading === "lazy") {
                                        img.loading = "eager"
                                    }
                                })

                                // Load videos when visible
                                const videos = slide.querySelectorAll(
                                    'video[preload="none"]'
                                )
                                videos.forEach((video: HTMLVideoElement) => {
                                    if (video.preload === "none") {
                                        video.preload = "metadata"
                                    }
                                })
                            }
                        })
                    },
                    {
                        root: contentWrapper,
                        rootMargin: "200% 0px",
                        threshold: 0,
                    }
                )

                // Observe all slides
                const allSlides = carouselTrack.querySelectorAll(
                    "[data-carousel-slide]"
                )
                allSlides.forEach((slide) => mediaObserver.observe(slide))

                // Store observer for cleanup
                overlayDiv.setAttribute("data-media-observer", "true")
                ;(overlayDiv as any)._mediaObserver = mediaObserver

                // Add scroll listeners directly to overlay
                const handleOverlayScroll = (e: WheelEvent) => {
                    // ABSOLUTE BLOCK: Prevent ANY scroll handling during fullscreen
                    if (isInFullscreen.current || fullscreenLock.current) {
                        e.preventDefault()
                        e.stopPropagation()
                        return
                    }

                    // Prevent any scroll events if in fullscreen
                    if (isInFullscreen.current) {
                        e.preventDefault()
                        e.stopPropagation()
                        return
                    }

                    // Prevent any action if currently navigating
                    if (isNavigating.current) {
                        e.preventDefault()
                        return
                    }

                    if (isTransitioningRef.current) return

                    // Check cooldown - must wait at least 800ms between navigations
                    const now = Date.now()
                    if (now - lastScrollTime.current < 800) {
                        return
                    }

                    // Ignore if this is a scrollbar interaction (no deltaY/deltaX from wheel)
                    if (e.deltaY === 0 && e.deltaX === 0) return

                    // Check if scroll is happening on content area
                    const target = e.target as HTMLElement
                    const isContentScroll = target.closest(
                        "[data-carousel-slide]"
                    )

                    if (isContentScroll) {
                        // Check if the content is scrollable
                        const slide = isContentScroll as HTMLElement
                        const isAtTop = slide.scrollTop === 0
                        const isAtBottom =
                            slide.scrollTop + slide.clientHeight >=
                            slide.scrollHeight - 1

                        // Only allow navigation if at top/bottom of content
                        if (
                            (e.deltaY < 0 && !isAtTop) ||
                            (e.deltaY > 0 && !isAtBottom)
                        ) {
                            return
                        }
                    }

                    // Accumulate scroll delta
                    scrollAccumulator.current += Math.abs(e.deltaY)

                    // Require minimum scroll threshold before triggering navigation
                    if (scrollAccumulator.current < 50) {
                        return
                    }

                    // Reset accumulator
                    scrollAccumulator.current = 0

                    // Set flags immediately to prevent double-triggering
                    isNavigating.current = true
                    lastScrollTime.current = now

                    // Get current index
                    const currentIndex = parseInt(
                        carouselTrack.getAttribute("data-current-index") || "0"
                    )
                    const isOnLastGroup =
                        currentIndex === enabledGroups.length - 1
                    const isOnFirstGroup = currentIndex === 0

                    // Scroll down (positive deltaY) - go to next group
                    if (e.deltaY > 0) {
                        if (currentIndex < enabledGroups.length - 1) {
                            // Navigate to next group
                            scrollPastLastCount.current = 0
                            scrollPastFirstCount.current = 0
                            hasReachedLastGroup.current = false
                            hasReachedFirstGroup.current = false
                            isTransitioningRef.current = true
                            const newIndex = currentIndex + 1
                            const slideHeight =
                                window.innerHeight - overlayPadding * 2
                            carouselTrack.style.transform = `translateY(-${newIndex * (slideHeight + 48)}px)`
                            carouselTrack.setAttribute(
                                "data-current-index",
                                newIndex.toString()
                            )
                            startTransition(() =>
                                setCurrentGroupIndex(newIndex)
                            )
                            setTimeout(() => {
                                isTransitioningRef.current = false
                                isNavigating.current = false
                            }, 800)
                        } else if (isOnLastGroup) {
                            // On last group - increment counter to close
                            scrollPastLastCount.current += 1

                            // Clear existing debounce timer
                            if (scrollDebounceTimer.current !== null) {
                                clearTimeout(scrollDebounceTimer.current)
                            }

                            // Reset counter after 1.5 seconds of no scrolling
                            scrollDebounceTimer.current = window.setTimeout(
                                () => {
                                    scrollPastLastCount.current = 0
                                    hasReachedLastGroup.current = false
                                },
                                1500
                            )

                            if (scrollPastLastCount.current >= 1) {
                                // Close overlay with exit animation
                                if (exitAnimation !== "none") {
                                    overlayDiv.style.transition = `all ${animationDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`
                                    switch (exitAnimation) {
                                        case "fade":
                                            overlayDiv.style.opacity = "0"
                                            break
                                        case "slide":
                                            overlayDiv.style.transform =
                                                "translateY(100%)"
                                            break
                                        case "slide-up":
                                            overlayDiv.style.transform =
                                                "translateY(-100%)"
                                            break
                                        case "scale":
                                            overlayDiv.style.transform =
                                                "scale(0.8)"
                                            overlayDiv.style.opacity = "0"
                                            break
                                    }
                                }

                                // Remove overlay after animation
                                setTimeout(
                                    () => {
                                        if (overlayContainerRef.current) {
                                            document.body.removeChild(
                                                overlayContainerRef.current
                                            )
                                            overlayContainerRef.current = null
                                            document.body.style.overflow = ""
                                            document.body.style.position = ""
                                            document.body.style.width = ""
                                        }
                                    },
                                    exitAnimation !== "none"
                                        ? animationDuration
                                        : 0
                                )

                                // Mark that overlay was manually closed
                                hasBeenClosedRef.current = true
                                isNavigating.current = false
                                lastScrollTime.current = 0
                                scrollAccumulator.current = 0
                                startTransition(() => {
                                    setIsOverlayOpen(false)
                                    setCurrentGroupIndex(0)
                                    setIsContentReady(false)
                                    setLoadingStates({})
                                })
                            }
                            // Mark that overlay was manually closed
                            hasBeenClosedRef.current = true
                            startTransition(() => {
                                setIsOverlayOpen(false)
                                setCurrentGroupIndex(0)
                                setIsContentReady(false)
                                setLoadingStates({})
                            })
                        } else {
                            isNavigating.current = false
                        }
                    }
                    // Scroll up (negative deltaY) - go to previous group
                    else if (e.deltaY < 0) {
                        if (currentIndex > 0) {
                            // Navigate to previous group
                            scrollPastLastCount.current = 0
                            scrollPastFirstCount.current = 0
                            hasReachedLastGroup.current = false
                            hasReachedFirstGroup.current = false
                            isTransitioningRef.current = true
                            const newIndex = currentIndex - 1
                            const slideHeight =
                                window.innerHeight - overlayPadding * 2
                            carouselTrack.style.transform = `translateY(-${newIndex * (slideHeight + 48)}px)`
                            carouselTrack.setAttribute(
                                "data-current-index",
                                newIndex.toString()
                            )
                            startTransition(() =>
                                setCurrentGroupIndex(newIndex)
                            )
                            setTimeout(() => {
                                isTransitioningRef.current = false
                                isNavigating.current = false
                            }, 800)
                        } else if (isOnFirstGroup) {
                            // On first group - increment counter to close
                            scrollPastFirstCount.current += 1

                            // Clear existing debounce timer
                            if (scrollDebounceTimer.current !== null) {
                                clearTimeout(scrollDebounceTimer.current)
                            }

                            // Reset counter after 1.5 seconds of no scrolling
                            scrollDebounceTimer.current = window.setTimeout(
                                () => {
                                    scrollPastFirstCount.current = 0
                                    hasReachedFirstGroup.current = false
                                },
                                1500
                            )

                            if (scrollPastFirstCount.current >= 2) {
                                // Close overlay with exit animation
                                if (exitAnimation !== "none") {
                                    overlayDiv.style.transition = `all ${animationDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`
                                    switch (exitAnimation) {
                                        case "fade":
                                            overlayDiv.style.opacity = "0"
                                            break
                                        case "slide":
                                            overlayDiv.style.transform =
                                                "translateY(100%)"
                                            break
                                        case "slide-up":
                                            overlayDiv.style.transform =
                                                "translateY(-100%)"
                                            break
                                        case "scale":
                                            overlayDiv.style.transform =
                                                "scale(0.8)"
                                            overlayDiv.style.opacity = "0"
                                            break
                                    }
                                }

                                // Remove overlay after animation
                                setTimeout(
                                    () => {
                                        if (overlayContainerRef.current) {
                                            document.body.removeChild(
                                                overlayContainerRef.current
                                            )
                                            overlayContainerRef.current = null
                                            document.body.style.overflow = ""
                                            document.body.style.position = ""
                                            document.body.style.width = ""
                                        }
                                    },
                                    exitAnimation !== "none"
                                        ? animationDuration
                                        : 0
                                )

                                scrollPastFirstCount.current = 0
                                hasReachedFirstGroup.current = false
                                // Mark that overlay was manually closed
                                hasBeenClosedRef.current = true
                                isNavigating.current = false
                                lastScrollTime.current = 0
                                scrollAccumulator.current = 0
                                startTransition(() => {
                                    setIsOverlayOpen(false)
                                    setCurrentGroupIndex(0)
                                    setIsContentReady(false)
                                    setLoadingStates({})
                                })
                            }
                            isNavigating.current = false
                        } else {
                            isNavigating.current = false
                        }
                    } else {
                        isNavigating.current = false
                    }
                }

                const handleOverlayTouchStart = (e: TouchEvent) => {
                    // ABSOLUTE BLOCK: Prevent touch events if in fullscreen
                    if (isInFullscreen.current || fullscreenLock.current) {
                        e.preventDefault()
                        return
                    }
                    // Prevent touch events if in fullscreen
                    if (isInFullscreen.current) {
                        e.preventDefault()
                        return
                    }
                    scrollStartY.current = e.touches[0].clientY
                }

                const handleOverlayTouchMove = (e: TouchEvent) => {
                    // ABSOLUTE BLOCK: Prevent touch events if in fullscreen
                    if (isInFullscreen.current || fullscreenLock.current) {
                        e.preventDefault()
                        e.stopPropagation()
                        return
                    }
                    // Prevent touch events if in fullscreen
                    if (isInFullscreen.current) {
                        e.preventDefault()
                        e.stopPropagation()
                        return
                    }

                    // Prevent any action if currently navigating
                    if (isNavigating.current) {
                        e.preventDefault()
                        return
                    }

                    if (isTransitioningRef.current) return

                    // Check cooldown - must wait at least 800ms between navigations
                    const now = Date.now()
                    if (now - lastScrollTime.current < 800) {
                        return
                    }

                    // Check if scroll is happening on content area
                    const target = e.target as HTMLElement
                    const isContentScroll = target.closest(
                        "[data-carousel-slide]"
                    )

                    if (isContentScroll) {
                        // Check if the content is scrollable
                        const slide = isContentScroll as HTMLElement
                        const isAtTop = slide.scrollTop === 0
                        const isAtBottom =
                            slide.scrollTop + slide.clientHeight >=
                            slide.scrollHeight - 1
                        const deltaY =
                            scrollStartY.current - e.touches[0].clientY

                        // Only allow navigation if at top/bottom of content
                        if (
                            (deltaY < 0 && !isAtTop) ||
                            (deltaY > 0 && !isAtBottom)
                        ) {
                            return
                        }
                    }

                    const deltaY = scrollStartY.current - e.touches[0].clientY

                    if (Math.abs(deltaY) > 50) {
                        // Set flags immediately to prevent double-triggering
                        isNavigating.current = true
                        lastScrollTime.current = now

                        const currentIndex = parseInt(
                            carouselTrack.getAttribute("data-current-index") ||
                                "0"
                        )
                        const isOnLastGroup =
                            currentIndex === enabledGroups.length - 1
                        const isOnFirstGroup = currentIndex === 0

                        // Swipe up (positive deltaY) - go to next group
                        if (deltaY > 0) {
                            if (currentIndex < enabledGroups.length - 1) {
                                // Navigate to next group
                                scrollPastLastCount.current = 0
                                scrollPastFirstCount.current = 0
                                hasReachedLastGroup.current = false
                                hasReachedFirstGroup.current = false
                                isTransitioningRef.current = true
                                const newIndex = currentIndex + 1
                                const slideHeight =
                                    window.innerHeight - overlayPadding * 2
                                carouselTrack.style.transform = `translateY(-${newIndex * (slideHeight + 48)}px)`
                                carouselTrack.setAttribute(
                                    "data-current-index",
                                    newIndex.toString()
                                )
                                startTransition(() =>
                                    setCurrentGroupIndex(newIndex)
                                )
                                setTimeout(() => {
                                    isTransitioningRef.current = false
                                    isNavigating.current = false
                                }, 800)
                            } else if (isOnLastGroup) {
                                // Mark that we've reached the last group
                                if (!hasReachedLastGroup.current) {
                                    hasReachedLastGroup.current = true
                                    scrollPastLastCount.current = 0
                                    isNavigating.current = false
                                } else {
                                    // Already on last group and swiping up - increment counter to close
                                    scrollPastLastCount.current += 1

                                    // Clear existing debounce timer
                                    if (scrollDebounceTimer.current !== null) {
                                        clearTimeout(
                                            scrollDebounceTimer.current
                                        )
                                    }

                                    // Reset counter after 1 second of no scrolling
                                    scrollDebounceTimer.current =
                                        window.setTimeout(() => {
                                            scrollPastLastCount.current = 0
                                        }, 1000)

                                    if (scrollPastLastCount.current >= 30) {
                                        // Close overlay with exit animation
                                        if (exitAnimation !== "none") {
                                            overlayDiv.style.transition = `all ${animationDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`
                                            switch (exitAnimation) {
                                                case "fade":
                                                    overlayDiv.style.opacity =
                                                        "0"
                                                    break
                                                case "slide":
                                                    overlayDiv.style.transform =
                                                        "translateY(100%)"
                                                    break
                                                case "slide-up":
                                                    overlayDiv.style.transform =
                                                        "translateY(-100%)"
                                                    break
                                                case "scale":
                                                    overlayDiv.style.transform =
                                                        "scale(0.8)"
                                                    overlayDiv.style.opacity =
                                                        "0"
                                                    break
                                            }
                                        }

                                        // Remove overlay after animation
                                        setTimeout(
                                            () => {
                                                if (
                                                    overlayContainerRef.current
                                                ) {
                                                    document.body.removeChild(
                                                        overlayContainerRef.current
                                                    )
                                                    overlayContainerRef.current =
                                                        null
                                                    document.body.style.overflow =
                                                        ""
                                                    document.body.style.position =
                                                        ""
                                                    document.body.style.width =
                                                        ""
                                                }
                                            },
                                            exitAnimation !== "none"
                                                ? animationDuration
                                                : 0
                                        )

                                        scrollPastLastCount.current = 0
                                        hasReachedLastGroup.current = false
                                        // Mark that overlay was manually closed
                                        hasBeenClosedRef.current = true
                                        isNavigating.current = false
                                        lastScrollTime.current = 0
                                        scrollAccumulator.current = 0
                                        startTransition(() => {
                                            setIsOverlayOpen(false)
                                            setCurrentGroupIndex(0)
                                            setIsContentReady(false)
                                            setLoadingStates({})
                                        })
                                    }
                                    isNavigating.current = false
                                }
                            } else {
                                isNavigating.current = false
                            }
                        }
                        // Swipe down (negative deltaY) - go to previous group
                        else if (deltaY < 0) {
                            if (currentIndex > 0) {
                                // Navigate to previous group
                                scrollPastLastCount.current = 0
                                scrollPastFirstCount.current = 0
                                hasReachedLastGroup.current = false
                                hasReachedFirstGroup.current = false
                                isTransitioningRef.current = true
                                const newIndex = currentIndex - 1
                                const slideHeight =
                                    window.innerHeight - overlayPadding * 2
                                carouselTrack.style.transform = `translateY(-${newIndex * (slideHeight + 48)}px)`
                                carouselTrack.setAttribute(
                                    "data-current-index",
                                    newIndex.toString()
                                )
                                startTransition(() =>
                                    setCurrentGroupIndex(newIndex)
                                )
                                setTimeout(() => {
                                    isTransitioningRef.current = false
                                    isNavigating.current = false
                                }, 800)
                            } else if (isOnFirstGroup) {
                                // Mark that we've reached the first group
                                if (!hasReachedFirstGroup.current) {
                                    hasReachedFirstGroup.current = true
                                    scrollPastFirstCount.current = 0
                                    isNavigating.current = false
                                } else {
                                    // Already on first group and swiping down - increment counter to close
                                    scrollPastFirstCount.current += 1

                                    // Clear existing debounce timer
                                    if (scrollDebounceTimer.current !== null) {
                                        clearTimeout(
                                            scrollDebounceTimer.current
                                        )
                                    }

                                    // Reset counter after 1 second of no scrolling
                                    scrollDebounceTimer.current =
                                        window.setTimeout(() => {
                                            scrollPastFirstCount.current = 0
                                        }, 1000)

                                    if (scrollPastFirstCount.current >= 30) {
                                        // Close overlay with exit animation
                                        if (exitAnimation !== "none") {
                                            overlayDiv.style.transition = `all ${animationDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`
                                            switch (exitAnimation) {
                                                case "fade":
                                                    overlayDiv.style.opacity =
                                                        "0"
                                                    break
                                                case "slide":
                                                    overlayDiv.style.transform =
                                                        "translateY(100%)"
                                                    break
                                                case "slide-up":
                                                    overlayDiv.style.transform =
                                                        "translateY(-100%)"
                                                    break
                                                case "scale":
                                                    overlayDiv.style.transform =
                                                        "scale(0.8)"
                                                    overlayDiv.style.opacity =
                                                        "0"
                                                    break
                                            }
                                        }

                                        // Remove overlay after animation
                                        setTimeout(
                                            () => {
                                                if (
                                                    overlayContainerRef.current
                                                ) {
                                                    document.body.removeChild(
                                                        overlayContainerRef.current
                                                    )
                                                    overlayContainerRef.current =
                                                        null
                                                    document.body.style.overflow =
                                                        ""
                                                    document.body.style.position =
                                                        ""
                                                    document.body.style.width =
                                                        ""
                                                }
                                            },
                                            exitAnimation !== "none"
                                                ? animationDuration
                                                : 0
                                        )

                                        scrollPastFirstCount.current = 0
                                        hasReachedFirstGroup.current = false
                                        // Mark that overlay was manually closed
                                        hasBeenClosedRef.current = true
                                        isNavigating.current = false
                                        lastScrollTime.current = 0
                                        scrollAccumulator.current = 0
                                        startTransition(() => {
                                            setIsOverlayOpen(false)
                                            setCurrentGroupIndex(0)
                                            setIsContentReady(false)
                                            setLoadingStates({})
                                        })
                                    }
                                    isNavigating.current = false
                                }
                            } else {
                                isNavigating.current = false
                            }
                        } else {
                            isNavigating.current = false
                        }

                        scrollStartY.current = e.touches[0].clientY
                    }
                }

                overlayDiv.addEventListener("wheel", handleOverlayScroll, {
                    passive: true,
                })
                overlayDiv.addEventListener(
                    "touchstart",
                    handleOverlayTouchStart
                )
                overlayDiv.addEventListener("touchmove", handleOverlayTouchMove)

                // Add keyboard listener for spacebar to pause/play video
                const handleKeyDown = (e: KeyboardEvent) => {
                    if (e.code === "Space" || e.key === " ") {
                        // Don't trigger if user is typing in an input
                        const target = e.target as HTMLElement
                        if (
                            target.tagName === "INPUT" ||
                            target.tagName === "TEXTAREA"
                        ) {
                            return
                        }

                        const currentIndex = parseInt(
                            carouselTrack.getAttribute("data-current-index") ||
                                "0"
                        )
                        const currentSlide = carouselTrack.querySelector(
                            `[data-slide-index="${currentIndex}"]`
                        )

                        if (currentSlide) {
                            const video = currentSlide.querySelector("video")
                            if (video) {
                                e.preventDefault()
                                e.stopPropagation()

                                if (video.paused) {
                                    video.play()
                                } else {
                                    video.pause()
                                }
                            }
                        }
                    }
                }

                overlayDiv.addEventListener("keydown", handleKeyDown)

                // Store cleanup function
                overlayDiv.setAttribute("data-cleanup", "true")
            } else {
                // Update existing overlay carousel position
                const carouselTrack = overlayContainerRef.current.querySelector(
                    "[data-carousel-track]"
                ) as HTMLElement
                if (carouselTrack) {
                    const slideHeight = window.innerHeight * 0.9
                    carouselTrack.style.transform = `translateY(-${currentGroupIndex * (slideHeight + 48)}px)`
                    carouselTrack.setAttribute(
                        "data-current-index",
                        currentGroupIndex.toString()
                    )
                }

                // Update arrow button states
                const prevButton = overlayContainerRef.current.querySelector(
                    "[data-nav-prev]"
                ) as HTMLElement
                const nextButton = overlayContainerRef.current.querySelector(
                    "[data-nav-next]"
                ) as HTMLElement
                const scrollUpButton =
                    overlayContainerRef.current.querySelector(
                        "[data-scroll-up]"
                    ) as HTMLElement
                const scrollDownButton =
                    overlayContainerRef.current.querySelector(
                        "[data-scroll-down]"
                    ) as HTMLElement
                const scrollToCloseMessage =
                    overlayContainerRef.current.querySelector(
                        "[data-scroll-to-close]"
                    ) as HTMLElement

                if (prevButton) {
                    prevButton.style.opacity =
                        currentGroupIndex > 0 ? "0.7" : "0"
                    prevButton.style.pointerEvents =
                        currentGroupIndex > 0 ? "auto" : "none"
                }

                if (nextButton) {
                    nextButton.style.opacity =
                        currentGroupIndex < enabledGroups.length - 1
                            ? "0.7"
                            : "0"
                    nextButton.style.pointerEvents =
                        currentGroupIndex < enabledGroups.length - 1
                            ? "auto"
                            : "none"
                }

                if (scrollUpButton) {
                    scrollUpButton.style.opacity =
                        currentGroupIndex > 0 ? "1" : "0"
                    scrollUpButton.style.pointerEvents =
                        currentGroupIndex > 0 ? "auto" : "none"
                }

                if (scrollDownButton) {
                    scrollDownButton.style.opacity =
                        currentGroupIndex < enabledGroups.length - 1 ? "1" : "0"
                    scrollDownButton.style.pointerEvents =
                        currentGroupIndex < enabledGroups.length - 1
                            ? "auto"
                            : "none"
                }

                if (scrollToCloseMessage) {
                    scrollToCloseMessage.style.opacity =
                        (enabledGroups.length === 1 &&
                            currentGroupIndex === 0) ||
                        (enabledGroups.length > 1 &&
                            currentGroupIndex === enabledGroups.length - 1)
                            ? "1"
                            : "0"
                }
            }
        }

        return () => {
            if (!isOverlayOpen && overlayContainerRef.current) {
                // Cleanup media observer
                const observer = (overlayContainerRef.current as any)
                    ._mediaObserver
                if (observer) {
                    observer.disconnect()
                }
                document.body.removeChild(overlayContainerRef.current)
                overlayContainerRef.current = null
                document.body.style.overflow = ""
                document.body.style.position = ""
                document.body.style.width = ""
            }

            // Always ensure body scroll is restored on cleanup
            if (!overlayContainerRef.current) {
                document.body.style.overflow = ""
                document.body.style.position = ""
                document.body.style.width = ""
            }
        }
    }, [
        isOverlayOpen,
        currentGroupIndex,
        enabledGroups,
        overlayBackground,
        backgroundBlur,
        overlayPadding,
        contentMaxWidth,
        closeButtonColor,
        closeButtonSize,
        arrowColor,
        arrowSize,
        showArrows,
        isCanvas,
        enabledGroups.length,
    ])

    return (
        <>
            {/* Invisible trigger */}
            <div
                ref={ref}
                style={{
                    ...props.style,
                    width: "100%",
                    height: "100%",
                    minWidth: 1,
                    minHeight: 1,
                    opacity: 0,
                    pointerEvents: "none",
                    position: "relative",
                }}
            />

            {/* Canvas preview */}
            {isCanvas && currentGroup && (
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: overlayBackground,
                        backdropFilter: `blur(${backgroundBlur}px)`,
                        WebkitBackdropFilter: `blur(${backgroundBlur}px)`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: `${overlayPadding}px`,
                        overflow: "auto",
                    }}
                >
                    {/* Close button preview */}
                    <div
                        style={{
                            position: "absolute",
                            top: 20,
                            right: 20,
                            width: `${closeButtonSize}px`,
                            height: `${closeButtonSize}px`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <svg
                            width={closeButtonSize}
                            height={closeButtonSize}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={closeButtonColor}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </div>

                    {/* Navigation arrows preview */}
                    {showArrows && (
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                bottom: 0,
                                left: "50%",
                                transform: "translateX(-50%)",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                alignItems: "center",
                                padding: "20px 0",
                                pointerEvents: "none",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 10,
                                }}
                            >
                                {hasPrev ? (
                                    <button
                                        onClick={handlePrev}
                                        style={{
                                            width: `${arrowSize}px`,
                                            height: `${arrowSize}px`,
                                            border: "none",
                                            background: "transparent",
                                            cursor: "pointer",
                                            padding: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            pointerEvents: "auto",
                                            opacity: 0.7,
                                        }}
                                        aria-label="Previous"
                                    >
                                        <svg
                                            width={arrowSize}
                                            height={arrowSize}
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke={arrowColor}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <polyline points="18 15 12 9 6 15" />
                                        </svg>
                                    </button>
                                ) : (
                                    <div />
                                )}
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 10,
                                }}
                            >
                                {hasNext ? (
                                    <button
                                        onClick={handleNext}
                                        style={{
                                            width: `${arrowSize}px`,
                                            height: `${arrowSize}px`,
                                            border: "none",
                                            background: "transparent",
                                            cursor: "pointer",
                                            padding: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            pointerEvents: "auto",
                                            opacity: 0.7,
                                        }}
                                        aria-label="Next"
                                    >
                                        <svg
                                            width={arrowSize}
                                            height={arrowSize}
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke={arrowColor}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    </button>
                                ) : (
                                    <div />
                                )}
                            </div>
                        </div>
                    )}

                    {/* Content preview */}
                    <div
                        style={{
                            maxWidth: `${contentMaxWidth}px`,
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: 20,
                            alignItems: "center",
                            overflowY: "auto",
                            maxHeight: "calc(100% - 80px)",
                        }}
                    >
                        {currentGroup.title &&
                            currentGroup.title.trim() !== "" && (
                                <h2
                                    style={{
                                        fontSize: "32px",
                                        fontWeight: "700",
                                        fontFamily: "'Manrope', sans-serif",
                                        color: closeButtonColor,
                                        margin: 0,
                                        textAlign: "left",
                                        whiteSpace: "pre-wrap",
                                    }}
                                >
                                    {currentGroup.title}
                                </h2>
                            )}

                        {currentGroup.subtitle &&
                            currentGroup.subtitle.trim() !== "" && (
                                <h3
                                    style={{
                                        fontSize: "22px",
                                        fontWeight: "600",
                                        fontFamily: "'Manrope', sans-serif",
                                        color: closeButtonColor,
                                        margin: 0,
                                        textAlign: "left",
                                        whiteSpace: "pre-wrap",
                                    }}
                                    dangerouslySetInnerHTML={{
                                        __html: currentGroup.subtitle,
                                    }}
                                />
                            )}

                        {currentGroup.mediaType === "image" && (
                            <img
                                src={
                                    currentGroup.image?.src ||
                                    "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg"
                                }
                                alt={currentGroup.image?.alt || ""}
                                style={{
                                    maxWidth: "100%",
                                    height: "auto",
                                    borderRadius: 8,
                                }}
                            />
                        )}

                        {currentGroup.mediaType === "video" && (
                            <video
                                src={
                                    currentGroup.videoFile ||
                                    "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4"
                                }
                                controls
                                aria-label={
                                    currentGroup.videoAlt || "Video player"
                                }
                                style={{
                                    maxWidth: "100%",
                                    height: "auto",
                                    borderRadius: 8,
                                }}
                            />
                        )}

                        {currentGroup.mediaType === "draggableImage" &&
                            currentGroup.draggableImage && (
                                <img
                                    src={
                                        typeof currentGroup.draggableImage ===
                                        "string"
                                            ? currentGroup.draggableImage
                                            : currentGroup.draggableImage.src ||
                                              "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg"
                                    }
                                    alt={
                                        typeof currentGroup.draggableImage ===
                                        "string"
                                            ? "Zoomable image"
                                            : currentGroup.draggableImage.alt ||
                                              "Zoomable image"
                                    }
                                    style={{
                                        maxWidth: "100%",
                                        height: "auto",
                                        borderRadius: 8,
                                    }}
                                />
                            )}

                        {currentGroup.mediaType === "embed" &&
                            currentGroup.embedCode && (
                                <div
                                    style={{
                                        width: "100%",
                                        maxHeight: "70vh",
                                        borderRadius: 8,
                                        overflow: "hidden",
                                    }}
                                >
                                    {currentGroup.embedCode
                                        .trim()
                                        .startsWith("http") ? (
                                        <iframe
                                            src={currentGroup.embedCode.trim()}
                                            style={{
                                                width: "100%",
                                                height: "70vh",
                                                border: "none",
                                            }}
                                            allowFullScreen
                                        />
                                    ) : (
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html: currentGroup.embedCode,
                                            }}
                                            style={{
                                                width: "100%",
                                                maxHeight: "70vh",
                                            }}
                                        />
                                    )}
                                </div>
                            )}

                        {currentGroup.text &&
                            currentGroup.text.trim() !== "" && (
                                <p
                                    style={{
                                        fontSize: "15px",
                                        fontWeight: "500",
                                        fontFamily: "'Manrope', sans-serif",
                                        color: closeButtonColor,
                                        margin: 0,
                                        textAlign: "justify",
                                        whiteSpace: "pre-wrap",
                                        lineHeight: "1.5",
                                    }}
                                    dangerouslySetInnerHTML={{
                                        __html: currentGroup.text,
                                    }}
                                />
                            )}
                    </div>

                    {/* Scroll hint */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: 20,
                            left: "50%",
                            transform: "translateX(-50%)",
                            fontSize: 12,
                            color: arrowColor,
                            opacity: 0.5,
                            textAlign: "center",
                        }}
                    >
                        Group {currentGroupIndex + 1} of {enabledGroups.length}
                    </div>
                </div>
            )}
        </>
    )
}

addPropertyControls(ViewportOverlayTrigger, {
    // Group 1
    show1: {
        type: ControlType.Boolean,
        title: "Show Group 1",
        defaultValue: true,
    },
    title1: {
        type: ControlType.String,
        title: "Title 1",
        defaultValue: "Group 1",
    },
    subtitle1: {
        type: ControlType.String,
        title: "Subtitle 1",
        defaultValue: "First Information",
        displayTextArea: true,
    },
    text1: {
        type: ControlType.String,
        title: "Text 1",
        defaultValue: "This is the first group of information.",
        displayTextArea: true,
    },
    mediaType1: {
        type: ControlType.Enum,
        title: "Media Type 1",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image1: {
        type: ControlType.ResponsiveImage,
        title: "Image 1",
        hidden: ({ mediaType1 }) => mediaType1 !== "image",
    },
    videoFile1: {
        type: ControlType.File,
        title: "Video 1",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType1 }) => mediaType1 !== "video",
    },
    videoAlt1: {
        type: ControlType.String,
        title: "Video Alt Text 1",
        defaultValue: "Video 1",
        hidden: ({ mediaType1 }) => mediaType1 !== "video",
    },
    draggableImage1: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 1",
        hidden: ({ mediaType1 }) => mediaType1 !== "draggableImage",
    },
    embedCode1: {
        type: ControlType.String,
        title: "Embed Code/URL 1",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType1 }) => mediaType1 !== "embed",
    },
    layout1: {
        type: ControlType.Enum,
        title: "Layout 1",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    // Group 2
    show2: {
        type: ControlType.Boolean,
        title: "Show Group 2",
        defaultValue: true,
    },
    title2: {
        type: ControlType.String,
        title: "Title 2",
        defaultValue: "Group 2",
    },
    subtitle2: {
        type: ControlType.String,
        title: "Subtitle 2",
        defaultValue: "Second Information",
        displayTextArea: true,
    },
    text2: {
        type: ControlType.String,
        title: "Text 2",
        defaultValue: "This is the second group of information.",
        displayTextArea: true,
    },
    mediaType2: {
        type: ControlType.Enum,
        title: "Media Type 2",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image2: {
        type: ControlType.ResponsiveImage,
        title: "Image 2",
        hidden: ({ mediaType2 }) => mediaType2 !== "image",
    },
    videoFile2: {
        type: ControlType.File,
        title: "Video 2",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType2 }) => mediaType2 !== "video",
    },
    videoAlt2: {
        type: ControlType.String,
        title: "Video Alt Text 2",
        defaultValue: "Video 2",
        hidden: ({ mediaType2 }) => mediaType2 !== "video",
    },
    draggableImage2: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 2",
        hidden: ({ mediaType2 }) => mediaType2 !== "draggableImage",
    },
    embedCode2: {
        type: ControlType.String,
        title: "Embed Code/URL 2",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType2 }) => mediaType2 !== "embed",
    },
    layout2: {
        type: ControlType.Enum,
        title: "Layout 2",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    // Group 3
    show3: {
        type: ControlType.Boolean,
        title: "Show Group 3",
        defaultValue: false,
    },
    title3: {
        type: ControlType.String,
        title: "Title 3",
        defaultValue: "Group 3",
    },
    subtitle3: {
        type: ControlType.String,
        title: "Subtitle 3",
        defaultValue: "Third Information",
        displayTextArea: true,
    },
    text3: {
        type: ControlType.String,
        title: "Text 3",
        defaultValue: "This is the third group of information.",
        displayTextArea: true,
    },
    mediaType3: {
        type: ControlType.Enum,
        title: "Media Type 3",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image3: {
        type: ControlType.ResponsiveImage,
        title: "Image 3",
        hidden: ({ mediaType3 }) => mediaType3 !== "image",
    },
    videoFile3: {
        type: ControlType.File,
        title: "Video 3",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType3 }) => mediaType3 !== "video",
    },
    videoAlt3: {
        type: ControlType.String,
        title: "Video Alt Text 3",
        defaultValue: "Video 3",
        hidden: ({ mediaType3 }) => mediaType3 !== "video",
    },
    draggableImage3: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 3",
        hidden: ({ mediaType3 }) => mediaType3 !== "draggableImage",
    },
    embedCode3: {
        type: ControlType.String,
        title: "Embed Code/URL 3",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType3 }) => mediaType3 !== "embed",
    },
    layout3: {
        type: ControlType.Enum,
        title: "Layout 3",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    // Group 4
    show4: {
        type: ControlType.Boolean,
        title: "Show Group 4",
        defaultValue: false,
    },
    title4: {
        type: ControlType.String,
        title: "Title 4",
        defaultValue: "Group 4",
    },
    subtitle4: {
        type: ControlType.String,
        title: "Subtitle 4",
        defaultValue: "Fourth Information",
        displayTextArea: true,
    },
    text4: {
        type: ControlType.String,
        title: "Text 4",
        defaultValue: "This is the fourth group of information.",
        displayTextArea: true,
    },
    mediaType4: {
        type: ControlType.Enum,
        title: "Media Type 4",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image4: {
        type: ControlType.ResponsiveImage,
        title: "Image 4",
        hidden: ({ mediaType4 }) => mediaType4 !== "image",
    },
    videoFile4: {
        type: ControlType.File,
        title: "Video 4",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType4 }) => mediaType4 !== "video",
    },
    videoAlt4: {
        type: ControlType.String,
        title: "Video Alt Text 4",
        defaultValue: "Video 4",
        hidden: ({ mediaType4 }) => mediaType4 !== "video",
    },
    draggableImage4: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 4",
        hidden: ({ mediaType4 }) => mediaType4 !== "draggableImage",
    },
    embedCode4: {
        type: ControlType.String,
        title: "Embed Code/URL 4",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType4 }) => mediaType4 !== "embed",
    },
    layout4: {
        type: ControlType.Enum,
        title: "Layout 4",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    // Group 5
    show5: {
        type: ControlType.Boolean,
        title: "Show Group 5",
        defaultValue: false,
    },
    title5: {
        type: ControlType.String,
        title: "Title 5",
        defaultValue: "Group 5",
    },
    subtitle5: {
        type: ControlType.String,
        title: "Subtitle 5",
        defaultValue: "Fifth Information",
        displayTextArea: true,
    },
    text5: {
        type: ControlType.String,
        title: "Text 5",
        defaultValue: "This is the fifth group of information.",
        displayTextArea: true,
    },
    mediaType5: {
        type: ControlType.Enum,
        title: "Media Type 5",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image5: {
        type: ControlType.ResponsiveImage,
        title: "Image 5",
        hidden: ({ mediaType5 }) => mediaType5 !== "image",
    },
    videoFile5: {
        type: ControlType.File,
        title: "Video 5",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType5 }) => mediaType5 !== "video",
    },
    videoAlt5: {
        type: ControlType.String,
        title: "Video Alt Text 5",
        defaultValue: "Video 5",
        hidden: ({ mediaType5 }) => mediaType5 !== "video",
    },
    draggableImage5: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 5",
        hidden: ({ mediaType5 }) => mediaType5 !== "draggableImage",
    },
    embedCode5: {
        type: ControlType.String,
        title: "Embed Code/URL 5",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType5 }) => mediaType5 !== "embed",
    },
    layout5: {
        type: ControlType.Enum,
        title: "Layout 5",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    // Group 6
    show6: {
        type: ControlType.Boolean,
        title: "Show Group 6",
        defaultValue: false,
    },
    title6: {
        type: ControlType.String,
        title: "Title 6",
        defaultValue: "Group 6",
    },
    subtitle6: {
        type: ControlType.String,
        title: "Subtitle 6",
        defaultValue: "Sixth Information",
        displayTextArea: true,
    },
    text6: {
        type: ControlType.String,
        title: "Text 6",
        defaultValue: "This is the sixth group of information.",
        displayTextArea: true,
    },
    mediaType6: {
        type: ControlType.Enum,
        title: "Media Type 6",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image6: {
        type: ControlType.ResponsiveImage,
        title: "Image 6",
        hidden: ({ mediaType6 }) => mediaType6 !== "image",
    },
    videoFile6: {
        type: ControlType.File,
        title: "Video 6",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType6 }) => mediaType6 !== "video",
    },
    videoAlt6: {
        type: ControlType.String,
        title: "Video Alt Text 6",
        defaultValue: "Video 6",
        hidden: ({ mediaType6 }) => mediaType6 !== "video",
    },
    draggableImage6: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 6",
        hidden: ({ mediaType6 }) => mediaType6 !== "draggableImage",
    },
    embedCode6: {
        type: ControlType.String,
        title: "Embed Code/URL 6",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType6 }) => mediaType6 !== "embed",
    },
    layout6: {
        type: ControlType.Enum,
        title: "Layout 6",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    // Group 7
    show7: {
        type: ControlType.Boolean,
        title: "Show Group 7",
        defaultValue: false,
    },
    title7: {
        type: ControlType.String,
        title: "Title 7",
        defaultValue: "Group 7",
    },
    subtitle7: {
        type: ControlType.String,
        title: "Subtitle 7",
        defaultValue: "Seventh Information",
        displayTextArea: true,
    },
    text7: {
        type: ControlType.String,
        title: "Text 7",
        defaultValue: "This is the seventh group of information.",
        displayTextArea: true,
    },
    mediaType7: {
        type: ControlType.Enum,
        title: "Media Type 7",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image7: {
        type: ControlType.ResponsiveImage,
        title: "Image 7",
        hidden: ({ mediaType7 }) => mediaType7 !== "image",
    },
    videoFile7: {
        type: ControlType.File,
        title: "Video 7",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType7 }) => mediaType7 !== "video",
    },
    videoAlt7: {
        type: ControlType.String,
        title: "Video Alt Text 7",
        defaultValue: "Video 7",
        hidden: ({ mediaType7 }) => mediaType7 !== "video",
    },
    draggableImage7: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 7",
        hidden: ({ mediaType7 }) => mediaType7 !== "draggableImage",
    },
    embedCode7: {
        type: ControlType.String,
        title: "Embed Code/URL 7",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType7 }) => mediaType7 !== "embed",
    },
    layout7: {
        type: ControlType.Enum,
        title: "Layout 7",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    // Group 8
    show8: {
        type: ControlType.Boolean,
        title: "Show Group 8",
        defaultValue: false,
    },
    title8: {
        type: ControlType.String,
        title: "Title 8",
        defaultValue: "Group 8",
    },
    subtitle8: {
        type: ControlType.String,
        title: "Subtitle 8",
        defaultValue: "Eighth Information",
        displayTextArea: true,
    },
    text8: {
        type: ControlType.String,
        title: "Text 8",
        defaultValue: "This is the eighth group of information.",
        displayTextArea: true,
    },
    mediaType8: {
        type: ControlType.Enum,
        title: "Media Type 8",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image8: {
        type: ControlType.ResponsiveImage,
        title: "Image 8",
        hidden: ({ mediaType8 }) => mediaType8 !== "image",
    },
    videoFile8: {
        type: ControlType.File,
        title: "Video 8",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType8 }) => mediaType8 !== "video",
    },
    videoAlt8: {
        type: ControlType.String,
        title: "Video Alt Text 8",
        defaultValue: "Video 8",
        hidden: ({ mediaType8 }) => mediaType8 !== "video",
    },
    draggableImage8: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 8",
        hidden: ({ mediaType8 }) => mediaType8 !== "draggableImage",
    },
    embedCode8: {
        type: ControlType.String,
        title: "Embed Code/URL 8",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType8 }) => mediaType8 !== "embed",
    },
    layout8: {
        type: ControlType.Enum,
        title: "Layout 8",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    // Group 9
    show9: {
        type: ControlType.Boolean,
        title: "Show Group 9",
        defaultValue: false,
    },
    title9: {
        type: ControlType.String,
        title: "Title 9",
        defaultValue: "Group 9",
    },
    subtitle9: {
        type: ControlType.String,
        title: "Subtitle 9",
        defaultValue: "Ninth Information",
        displayTextArea: true,
    },
    text9: {
        type: ControlType.String,
        title: "Text 9",
        defaultValue: "This is the ninth group of information.",
        displayTextArea: true,
    },
    mediaType9: {
        type: ControlType.Enum,
        title: "Media Type 9",
        options: ["image", "video", "draggableImage", "embed"],
        optionTitles: ["Image", "Video", "Component", "Embed"],
        defaultValue: "image",
        displaySegmentedControl: true,
    },
    image9: {
        type: ControlType.ResponsiveImage,
        title: "Image 9",
        hidden: ({ mediaType9 }) => mediaType9 !== "image",
    },
    videoFile9: {
        type: ControlType.File,
        title: "Video 9",
        allowedFileTypes: ["mp4", "webm", "mov"],
        hidden: ({ mediaType9 }) => mediaType9 !== "video",
    },
    videoAlt9: {
        type: ControlType.String,
        title: "Video Alt Text 9",
        defaultValue: "Video 9",
        hidden: ({ mediaType9 }) => mediaType9 !== "video",
    },
    draggableImage9: {
        type: ControlType.ResponsiveImage,
        title: "Draggable Image 9",
        hidden: ({ mediaType9 }) => mediaType9 !== "draggableImage",
    },
    embedCode9: {
        type: ControlType.String,
        title: "Embed Code/URL 9",
        defaultValue: "",
        displayTextArea: true,
        hidden: ({ mediaType9 }) => mediaType9 !== "embed",
    },
    layout9: {
        type: ControlType.Enum,
        title: "Layout 9",
        options: ["horizontal", "vertical"],
        optionTitles: ["Horizontal", "Vertical"],
        defaultValue: "horizontal",
        displaySegmentedControl: true,
    },

    showArrows: {
        type: ControlType.Boolean,
        title: "Show Arrows",
        defaultValue: true,
        enabledTitle: "Show",
        disabledTitle: "Hide",
    },
    arrowColor: {
        type: ControlType.Color,
        title: "Arrow Color",
        defaultValue: "#000000",
        hidden: ({ showArrows }) => !showArrows,
    },
    arrowSize: {
        type: ControlType.Number,
        title: "Arrow Size",
        defaultValue: 48,
        min: 24,
        max: 80,
        step: 4,
        unit: "px",
        hidden: ({ showArrows }) => !showArrows,
    },
    enterAnimation: {
        type: ControlType.Enum,
        title: "Enter Animation",
        options: ["fade", "slide", "scale", "none"],
        optionTitles: ["Fade", "Slide", "Scale", "None"],
        defaultValue: "fade",
    },
    exitAnimation: {
        type: ControlType.Enum,
        title: "Exit Animation",
        options: ["fade", "slide", "slide-up", "scale", "none"],
        optionTitles: ["Fade", "Slide Down", "Slide Up", "Scale", "None"],
        defaultValue: "fade",
    },
    animationDuration: {
        type: ControlType.Number,
        title: "Animation Duration",
        defaultValue: 500,
        min: 100,
        max: 2000,
        step: 100,
        unit: "ms",
    },
    overlayBackground: {
        type: ControlType.Color,
        title: "Background",
        defaultValue: "#FFFFFF",
    },
    backgroundBlur: {
        type: ControlType.Number,
        title: "Blur",
        defaultValue: 0,
        min: 0,
        max: 50,
        step: 1,
        unit: "px",
    },
    overlayPadding: {
        type: ControlType.Number,
        title: "Padding",
        defaultValue: 40,
        min: 0,
        max: 100,
        step: 5,
        unit: "px",
    },
    contentMaxWidth: {
        type: ControlType.Number,
        title: "Max Width",
        defaultValue: 800,
        min: 300,
        max: 1400,
        step: 50,
        unit: "px",
    },
    closeButtonColor: {
        type: ControlType.Color,
        title: "Close Button",
        defaultValue: "#000000",
    },
    closeButtonHoverColor: {
        type: ControlType.Color,
        title: "Close Button Hover",
        defaultValue: "#383838",
    },
    closeButtonSize: {
        type: ControlType.Number,
        title: "Close Size",
        defaultValue: 32,
        min: 20,
        max: 60,
        step: 2,
        unit: "px",
    },
    useScrollButtons: {
        type: ControlType.Boolean,
        title: "Use Scroll Buttons",
        defaultValue: true,
        enabledTitle: "Use",
        disabledTitle: "Hide",
    },
    scrollUpButtonBg: {
        type: ControlType.Color,
        title: "Scroll Up Button Background",
        defaultValue: "#000000",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollUpButtonIcon: {
        type: ControlType.Color,
        title: "Scroll Up Button Icon Color",
        defaultValue: "#FFFFFF",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollUpButtonSize: {
        type: ControlType.Number,
        title: "Scroll Up Button Size",
        defaultValue: 32,
        min: 20,
        max: 60,
        step: 2,
        unit: "px",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollUpIcon: {
        type: ControlType.Enum,
        title: "Scroll Up Icon",
        options: [
            "arrowUp",
            "chevronUp",
            "caretUp",
            "home",
            "rocket",
            "chevronDoubleDown",
            "arrowDown",
        ],
        optionTitles: [
            "Arrow Up",
            "Chevron Up",
            "Caret Up",
            "Home",
            "Rocket",
            "Chevron Double Down",
            "Arrow Down",
        ],
        defaultValue: "arrowUp",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollDownButtonBg: {
        type: ControlType.Color,
        title: "Scroll Down Button Background",
        defaultValue: "#000000",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollDownButtonIcon: {
        type: ControlType.Color,
        title: "Scroll Down Button Icon Color",
        defaultValue: "#FFFFFF",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollDownButtonSize: {
        type: ControlType.Number,
        title: "Scroll Down Button Size",
        defaultValue: 32,
        min: 20,
        max: 60,
        step: 2,
        unit: "px",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollDownIcon: {
        type: ControlType.Enum,
        title: "Scroll Down Icon",
        options: [
            "arrowUp",
            "chevronUp",
            "caretUp",
            "home",
            "rocket",
            "chevronDoubleDown",
            "arrowDown",
        ],
        optionTitles: [
            "Arrow Up",
            "Chevron Up",
            "Caret Up",
            "Home",
            "Rocket",
            "Chevron Double Down",
            "Arrow Down",
        ],
        defaultValue: "arrowUp",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollToCloseMessageSize: {
        type: ControlType.Number,
        title: "Scroll to Close Message Size",
        defaultValue: 14,
        min: 10,
        max: 24,
        step: 1,
        unit: "px",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
    scrollToCloseMessageColor: {
        type: ControlType.Color,
        title: "Scroll to Close Message Color",
        defaultValue: "#000000",
        hidden: ({ useScrollButtons }) => !useScrollButtons,
    },
})
