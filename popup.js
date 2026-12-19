//chowanie scrolla przy popupie
function toggleBodyScrollOff() {
    updateProjectOverlayState();
}

//przywracanie scrolla przy zamknięciu popupu
function toggleBodyScrollOn() {
    updateProjectOverlayState();
}

function updateProjectOverlayState() {
    var isOpen = Boolean(
        document.querySelector(".popup.active, .wm-artwork-dialog[open]")
    );
    document.body.style.overflow = isOpen ? "hidden" : "";
    document.documentElement.classList.toggle("project-overlay-open", isOpen);
    document.body.classList.toggle("project-overlay-open", isOpen);
    document.dispatchEvent(new CustomEvent("project-overlay-change", {
        detail: { isOpen: isOpen }
    }));
}




//=============================== \/ \/ \/  POPUPY \/ \/ \/ ===============================

//wojny meneli
function togglePopup8(){
    document.getElementById("popup-8").classList.toggle("active");
    toggleBodyScrollOff();
}

//miasto gliwice
function togglePopup9(){
    document.getElementById("popup-9").classList.toggle("active");
    toggleBodyScrollOff();
}
//ukraine vs russia
function togglePopup10(){
    document.getElementById("popup-10").classList.toggle("active");
    toggleBodyScrollOff();
}
//ogrodowy wyścig
function togglePopup11(){
    document.getElementById("popup-11").classList.toggle("active");
    toggleBodyScrollOff();
}
//eleven vs wttg2
function togglePopup12(){
    document.getElementById("popup-12").classList.toggle("active");
    toggleBodyScrollOff();
}

//Bogdan Boner Egzorcysta
function togglePopup13(){
    document.getElementById("popup-13").classList.toggle("active");
    toggleBodyScrollOff();
}



//=============================== /\ /\ /\  POPUPY /\ /\ /\ ===============================




//Blok Ekipa
function togglePopup14(){
    document.getElementById("popup-14").classList.toggle("active");
    toggleBodyScrollOff();
}

//Bogdan Boner Wilkanoc 
function togglePopup15(){
    document.getElementById("popup-15").classList.toggle("active");
    toggleBodyScrollOff();
}

//Bogdan Boner Święto zmarłych 
function togglePopup16(){
    document.getElementById("popup-16").classList.toggle("active");
    toggleBodyScrollOff();
}

//Elektroglina
function togglePopup17(){
    document.getElementById("popup-17").classList.toggle("active");
    toggleBodyScrollOff();
}

//Bogdan Boner Sylwester
function togglePopup18(){
    document.getElementById("popup-18").classList.toggle("active");
    toggleBodyScrollOff();
}

//Rycerze Doliny Rozdupy
function togglePopup19(){
    document.getElementById("popup-19").classList.toggle("active");
    toggleBodyScrollOff();
}

function togglePopup20(){
    document.getElementById("popup-20").classList.toggle("active");
    toggleBodyScrollOff();
}

function closePopupGallery(){
    document.getElementById("popup-gallery").classList.remove("active");
    toggleBodyScrollOn();
}

document.addEventListener("DOMContentLoaded", function () {
    var isEnglishPage = window.location.pathname.indexOf("/eng/") !== -1;
    var detailsTitle = isEnglishPage ? "" : "";
    var profileRoutes = {
        "popup-8": "prod/wm",
        "popup-20": "kom/wm-komiks",
        "popup-9": "prod/mg",
        "popup-10": "prod/uvr",
        "popup-11": "prod/ow",
        "popup-12": "prod/evwttg2",
        "popup-13": "koprod/egz",
        "popup-14": "koprod/be",
        "popup-15": "koprod/wielk-egz",
        "popup-16": "koprod/swzmarl-egz",
        "popup-17": "koprod/egln",
        "popup-18": "koprod/sylw-egz",
        "popup-19": "koprod/rydolroz"
    };

    document.querySelectorAll(".popup .modal").forEach(function (modal) {
        if (!modal.querySelector(".modal-prod-title")) {
            return;
        }

        var popup = modal.closest(".popup");
        var route = popup && profileRoutes[popup.id];
        var section = modal.querySelector(".project-details");

        if (!section) {
            section = document.createElement("section");
            section.className = "project-details";
            var title = document.createElement("h2");
            var details = document.createElement("div");

            title.className = "project-details-title";
            title.textContent = detailsTitle;
            details.className = "szczegoly";
            section.appendChild(title);
            section.appendChild(details);
            modal.appendChild(section);
        }

        if (popup && popup.id) {
            section.id = popup.id + "-details";
        }

        if (route) {
            var anchorId = route + "/szczegoly";
            var anchor = document.getElementById(anchorId);
            if (!anchor) {
                anchor = document.createElement("a");
                anchor.id = anchorId;
                anchor.className = "project-details-anchor";
                section.insertBefore(anchor, section.firstChild);
            }

            modal.querySelectorAll(".modal-content-second .sub-title").forEach(function (value) {
                var link = value.closest("a");
                if (!link || !modal.querySelector(".modal-content-second").contains(link)) {
                    link = document.createElement("a");
                    value.parentNode.insertBefore(link, value);
                    link.appendChild(value);
                }
                link.href = "#" + anchorId;
                link.classList.add("project-details-link");
            });
        }
    });

    var artworkThumbnailsStorageKey = "entangledArtistsArtworkThumbnails";
    function readArtworkThumbnailsPreference() {
        try {
            return window.localStorage.getItem(artworkThumbnailsStorageKey) === "true";
        } catch (error) {
            console.error("Could not read the artwork thumbnails preference.", error);
            return false;
        }
    }

    function saveArtworkThumbnailsPreference(isEnabled) {
        try {
            window.localStorage.setItem(artworkThumbnailsStorageKey, String(isEnabled));
        } catch (error) {
            console.error("Could not save the artwork thumbnails preference.", error);
        }
    }

    var artworkThumbnailsPreference = readArtworkThumbnailsPreference();
    var mediaSections = Array.from(document.querySelectorAll(".wm-project-media[data-gallery-route], #popup-8 .wm-project-media, #popup-20 .wm-project-media"));
    var projectMediaRouteHandlers = {};
    mediaSections.forEach(function (mediaSection) {
        var tabs = Array.from(mediaSection.querySelectorAll('[role="tab"]'));
        var panels = Array.from(mediaSection.querySelectorAll('[role="tabpanel"]'));
        var artworkButtons = Array.from(mediaSection.querySelectorAll(".wm-artwork-button"));
        var artworkDialog = mediaSection.querySelector(".wm-artwork-dialog");
        var artworkDialogImage = artworkDialog && artworkDialog.querySelector(".wm-lightbox-image");
        var closeArtworkButton = mediaSection.querySelector(".wm-artwork-close");
        var previousArtworkButton = mediaSection.querySelector(".wm-lightbox-previous");
        var nextArtworkButton = mediaSection.querySelector(".wm-lightbox-next");
        var artworkPost = mediaSection.querySelector(".wm-lightbox-post");
        var artworkTitle = mediaSection.querySelector(".wm-lightbox-title");
        var artworkArtist = mediaSection.querySelector(".wm-lightbox-artist");
        var artworkArtistName = mediaSection.querySelector(".wm-lightbox-artist-name");
        var artworkArtistHandle = mediaSection.querySelector(".wm-lightbox-artist-handle");
        var artworkDescription = mediaSection.querySelector(".wm-lightbox-description");
        var artworkDetails = mediaSection.querySelector(".wm-lightbox-details");
        var artworkArea = mediaSection.querySelector(".wm-lightbox-artwork");
        var artworkCounter = mediaSection.querySelector(".wm-lightbox-counter");
        var artworkMeta = null;
        var artworkToolbar = mediaSection.querySelector(".wm-lightbox-toolbar");
        var artworkMenu = mediaSection.querySelector(".wm-lightbox-menu");
        var artworkMenuToggle = mediaSection.querySelector(".wm-lightbox-menu-toggle");
        var artworkFullscreenToggle = mediaSection.querySelector(".wm-lightbox-fullscreen-toggle");
        var artworkDownloadLink = mediaSection.querySelector(".wm-lightbox-download");
        var artworkSocialLinks = Array.from(mediaSection.querySelectorAll(".wm-lightbox-social-link"));
        var artworkMenuItems = [];
        var artworkThumbnailStrip = document.createElement("div");
        var artworkThumbnailsToggle = document.createElement("button");
        var projectPopup = mediaSection.closest(".popup");
        var activeArtworkButton = null;
        var artworkPosts = [];
        var allArtworkPosts = [];
        var artworkTypeFilter = mediaSection.querySelector(".artwork-type-filter");
        var artworkEmptyState = mediaSection.querySelector(".gallery-empty-state");
        var artworkFullscreenTarget = document.documentElement;
        var activeArtworkIndex = 0;
        var artworkThumbnailsEnabled = artworkThumbnailsPreference;
        var artworkIsClosing = false;
        var artworkSwipeStart = null;
        var artworkDismissDrag = null;
        var artworkDismissAnimation = null;
        var artworkPointers = new Map();
        var artworkPinchStart = null;
        var artworkPanStart = null;
        var artworkZoomScale = 1;
        var artworkPanX = 0;
        var artworkPanY = 0;
        var artworkGestureHandled = false;
        var suppressArtworkClick = false;
        var artworkTapTimer = null;
        var lastArtworkTap = null;
        var lastArtworkTouchTime = 0;
        var artworkMenuDrag = null;
        var artworkMenuCloseTimer = null;
        var artworkControlPositions = null;
        var isProjectPopup = Boolean(projectPopup && profileRoutes[projectPopup.id]);
        var parentPopupWasActive = false;
        var galleryRoute = isProjectPopup
            ? profileRoutes[projectPopup.id]
            : mediaSection.dataset.galleryRoute;

        artworkButtons.forEach(function (button) {
            var thumbnail = button.querySelector("img");
            if (!thumbnail) {
                return;
            }

            artworkPosts.push({
                source: thumbnail.src,
                alt: thumbnail.alt,
                slug: button.dataset.artworkSlug || thumbnail.src.split("/").pop().replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]+/g, "_"),
                title: button.dataset.artworkTitle || thumbnail.alt,
                artistName: button.dataset.artworkArtistName || "",
                artistHandle: button.dataset.artworkArtistHandle || "",
                artistUrl: button.dataset.artworkArtistUrl || "",
                description: button.dataset.artworkDescription || thumbnail.alt,
                type: button.dataset.artworkType || button.dataset.artworkLinkType || "",
                button: button,
                socialLinks: {
                    instagram: button.dataset.artworkLinkInstagram || "",
                    twitter: button.dataset.artworkLinkTwitter || "",
                    tiktok: button.dataset.artworkLinkTiktok || "",
                    threads: button.dataset.artworkLinkThreads || ""
                }
            });
        });
        allArtworkPosts = artworkPosts.slice();
        artworkThumbnailStrip.className = "wm-lightbox-thumbnail-strip";
        artworkThumbnailStrip.hidden = true;
        artworkThumbnailStrip.setAttribute("role", "group");
        artworkThumbnailStrip.setAttribute(
            "aria-label",
            isEnglishPage ? "Artwork thumbnails" : "Miniatury prac"
        );
        artworkPost.appendChild(artworkThumbnailStrip);

        artworkThumbnailsToggle.type = "button";
        artworkThumbnailsToggle.className = "wm-lightbox-menu-item wm-lightbox-thumbnails-toggle";
        artworkThumbnailsToggle.setAttribute("role", "menuitemcheckbox");
        artworkThumbnailsToggle.setAttribute("aria-checked", "false");
        var artworkThumbnailsIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        artworkThumbnailsIcon.setAttribute("viewBox", "0 0 24 24");
        artworkThumbnailsIcon.setAttribute("aria-hidden", "true");
        var artworkThumbnailsIconBack = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        artworkThumbnailsIconBack.setAttribute("x", "3");
        artworkThumbnailsIconBack.setAttribute("y", "2.5");
        artworkThumbnailsIconBack.setAttribute("width", "14");
        artworkThumbnailsIconBack.setAttribute("height", "15");
        artworkThumbnailsIconBack.setAttribute("rx", "2");
        var artworkThumbnailsIconFront = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        artworkThumbnailsIconFront.setAttribute("x", "7");
        artworkThumbnailsIconFront.setAttribute("y", "6.5");
        artworkThumbnailsIconFront.setAttribute("width", "14");
        artworkThumbnailsIconFront.setAttribute("height", "15");
        artworkThumbnailsIconFront.setAttribute("rx", "2");
        artworkThumbnailsIcon.appendChild(artworkThumbnailsIconBack);
        artworkThumbnailsIcon.appendChild(artworkThumbnailsIconFront);
        artworkThumbnailsToggle.appendChild(artworkThumbnailsIcon);
        var artworkThumbnailsLabel = document.createElement("span");
        artworkThumbnailsLabel.className = "wm-lightbox-thumbnails-label";
        artworkThumbnailsLabel.textContent = isEnglishPage ? "Artwork thumbnails" : "Miniatury prac";
        artworkThumbnailsToggle.appendChild(artworkThumbnailsLabel);
        var artworkThumbnailsSwitch = document.createElement("span");
        artworkThumbnailsSwitch.className = "wm-lightbox-thumbnails-switch";
        artworkThumbnailsSwitch.setAttribute("aria-hidden", "true");
        artworkThumbnailsToggle.appendChild(artworkThumbnailsSwitch);
        artworkMenu.querySelector(".wm-lightbox-menu-sheet").insertBefore(
            artworkThumbnailsToggle,
            artworkDownloadLink
        );
        artworkMenuItems = Array.from(artworkMenu.querySelectorAll('[role="menuitem"], [role="menuitemcheckbox"]'));

        if (artworkDialog) {
            document.body.appendChild(artworkDialog);
        }

        function setProjectMediaHash(suffix, replace) {
            var hash = "#" + galleryRoute + suffix;
            if (replace) {
                window.history.replaceState(null, "", hash);
            } else if (window.location.hash !== encodeURI(hash)) {
                window.history.pushState(null, "", hash);
                window.dispatchEvent(new PopStateEvent("popstate"));
            }
        }

        function getMediaTabRoute(tab) {
            return tab.dataset.mediaRoute ||
                (tab.id === "wm-extras-tab" ? "dodatki" : "filmy");
        }

        function getArtworkMediaRoute(button) {
            var panel = button && button.closest('[role="tabpanel"]');
            var tab = panel && tabs.find(function (item) {
                return item.getAttribute("aria-controls") === panel.id;
            });
            return tab ? getMediaTabRoute(tab) : "";
        }

        function selectMediaTab(selectedTab, updateUrl) {
            if (!selectedTab) {
                return;
            }

            tabs.forEach(function (tab) {
                var isSelected = tab === selectedTab;
                tab.setAttribute("aria-selected", String(isSelected));
                tab.tabIndex = isSelected ? 0 : -1;
            });

            panels.forEach(function (panel) {
                panel.hidden = panel.id !== selectedTab.getAttribute("aria-controls");
            });

            if (updateUrl && projectPopup) {
                setProjectMediaHash("/" + getMediaTabRoute(selectedTab), false);
            }
        }

        function updateArtworkThumbnailPosition() {
            if (artworkThumbnailsEnabled && !artworkThumbnailStrip.hidden && isDesktopArtworkFullscreen()) {
                artworkMeta.insertBefore(artworkThumbnailStrip, artworkCounter);
            } else {
                artworkPost.appendChild(artworkThumbnailStrip);
            }
        }

        function fitArtworkPreview() {
            if (!artworkDialogImage.naturalWidth || !artworkDialogImage.naturalHeight) {
                return;
            }

            var isMobile = window.matchMedia("(max-width: 1024px)").matches;
            if (isMobile) {
                artworkDialog.classList.remove("is-wide-artwork", "is-upright-artwork");
                artworkDialogImage.style.width = "";
                artworkDialogImage.style.height = "";
                artworkPost.style.width = "";
                applyArtworkZoom();
                return;
            }

            if (artworkDialog.classList.contains("is-fullscreen-preview")) {
                artworkDialogImage.style.width = "";
                artworkDialogImage.style.height = "";
                artworkPost.style.width = "";
                artworkDialog.classList.remove("is-wide-artwork", "is-upright-artwork");
                applyArtworkZoom();
                updateArtworkThumbnailPosition();
                return;
            }

            resetArtworkZoom();
            artworkDialog.classList.remove("is-wide-artwork", "is-upright-artwork", "is-interface-hidden");
            var maxWidth = Math.min(1920, window.innerWidth - 204);
            var thumbnailSpace = artworkThumbnailsEnabled ? 80 : 0;
            var maxHeight = Math.min(1080, window.innerHeight - 240 - thumbnailSpace);
            var scale = Math.min(
                1,
                maxWidth / artworkDialogImage.naturalWidth,
                maxHeight / artworkDialogImage.naturalHeight
            );
            var width = Math.max(1, Math.round(artworkDialogImage.naturalWidth * scale));
            var height = Math.max(1, Math.round(artworkDialogImage.naturalHeight * scale));

            artworkDialogImage.style.width = width + "px";
            artworkDialogImage.style.height = height + "px";
            artworkPost.style.width = width + "px";
        }

        function constrainArtworkPan() {
            var areaRect = artworkArea.getBoundingClientRect();
            var maxX = Math.max(0, (artworkDialogImage.offsetWidth * artworkZoomScale - areaRect.width) / 2);
            var maxY = Math.max(0, (artworkDialogImage.offsetHeight * artworkZoomScale - areaRect.height) / 2);
            artworkPanX = Math.max(-maxX, Math.min(maxX, artworkPanX));
            artworkPanY = Math.max(-maxY, Math.min(maxY, artworkPanY));
        }

        function applyArtworkZoom() {
            constrainArtworkPan();
            artworkDialogImage.style.transform = artworkZoomScale > 1
                ? "translate3d(" + artworkPanX + "px, " + artworkPanY + "px, 0) scale(" + artworkZoomScale + ")"
                : "";
            artworkDialogImage.classList.toggle("is-zoomed", artworkZoomScale > 1);
        }

        function resetArtworkZoom() {
            window.clearTimeout(artworkTapTimer);
            artworkTapTimer = null;
            lastArtworkTap = null;
            clearArtworkDismissVisual();
            artworkDismissDrag = null;
            artworkZoomScale = 1;
            artworkPanX = 0;
            artworkPanY = 0;
            artworkPointers.clear();
            artworkPinchStart = null;
            artworkPanStart = null;
            artworkGestureHandled = false;
            artworkSwipeStart = null;
            artworkDialogImage.style.removeProperty("transform");
            artworkDialogImage.classList.remove("is-zoomed");
        }

        function getArtworkDismissOpacity(deltaY) {
            return Math.max(0, 1 - deltaY / Math.max(1, window.innerHeight));
        }

        function clearArtworkDismissVisual() {
            if (artworkDismissAnimation) {
                artworkDismissAnimation.cancel();
                artworkDismissAnimation = null;
            }
            artworkPost.style.removeProperty("transform");
            artworkPost.style.removeProperty("opacity");
        }

        function animateArtworkPostBack(deltaY) {
            clearArtworkDismissVisual();
            var startY = Math.max(0, deltaY);
            if (!startY) {
                return;
            }

            var animation = artworkPost.animate(
                [
                    {
                        transform: "translate3d(0, " + startY + "px, 0)",
                        opacity: getArtworkDismissOpacity(startY)
                    },
                    { transform: "translate3d(0, 0, 0)", opacity: 1 }
                ],
                {
                    duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180,
                    easing: "ease-out"
                }
            );
            artworkDismissAnimation = animation;
            animation.onfinish = function () {
                if (artworkDismissAnimation !== animation) {
                    return;
                }
                clearArtworkDismissVisual();
            };
        }

        function startArtworkDismissDrag(event) {
            if (!window.matchMedia("(max-width: 1024px)").matches ||
                artworkZoomScale !== 1 || !artworkMenu.hidden) {
                return;
            }

            clearArtworkDismissVisual();
            artworkDismissDrag = {
                pointerId: event.pointerId,
                x: event.clientX,
                y: event.clientY,
                deltaY: 0,
                isDragging: false
            };
        }

        function moveArtworkDismissDrag(event) {
            if (!artworkDismissDrag ||
                artworkDismissDrag.pointerId !== event.pointerId ||
                !window.matchMedia("(max-width: 1024px)").matches ||
                artworkZoomScale !== 1) {
                return false;
            }

            var deltaX = event.clientX - artworkDismissDrag.x;
            var deltaY = event.clientY - artworkDismissDrag.y;
            if (!artworkDismissDrag.isDragging) {
                if (Math.abs(deltaX) >= 12 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
                    artworkDismissDrag = null;
                    return false;
                }
                if (deltaY < 8 || deltaY < Math.abs(deltaX) * 1.15) {
                    return false;
                }
                artworkDismissDrag.isDragging = true;
            }

            artworkDismissDrag.deltaY = Math.max(0, deltaY);
            artworkGestureHandled = true;
            artworkPost.style.transform =
                "translate3d(0, " + artworkDismissDrag.deltaY + "px, 0)";
            artworkPost.style.opacity = String(getArtworkDismissOpacity(artworkDismissDrag.deltaY));
            event.preventDefault();
            return true;
        }

        function finishArtworkDismissDrag(event, drag) {
            if (!drag || !drag.isDragging) {
                return false;
            }

            artworkDismissDrag = null;
            artworkSwipeStart = null;
            artworkPanStart = null;
            artworkGestureHandled = false;
            suppressArtworkClick = true;
            window.setTimeout(function () {
                suppressArtworkClick = false;
            }, 0);

            var dismissThreshold = Math.max(100, window.innerHeight * 0.18);
            if (event.type === "pointerup" &&
                window.matchMedia("(max-width: 1024px)").matches &&
                artworkZoomScale === 1 &&
                drag.deltaY >= dismissThreshold) {
                closeArtworkPreview(drag.deltaY);
            } else {
                animateArtworkPostBack(drag.deltaY);
            }
            return true;
        }

        function setArtworkZoom(scale, anchorX, anchorY) {
            var previousScale = artworkZoomScale;
            artworkZoomScale = Math.max(1, Math.min(5, scale));
            if (anchorX !== undefined && anchorY !== undefined && previousScale > 0) {
                var areaRect = artworkArea.getBoundingClientRect();
                var pointX = anchorX - areaRect.left - areaRect.width / 2;
                var pointY = anchorY - areaRect.top - areaRect.height / 2;
                var ratio = artworkZoomScale / previousScale;
                artworkPanX = pointX + (artworkPanX - pointX) * ratio;
                artworkPanY = pointY + (artworkPanY - pointY) * ratio;
            }
            if (artworkZoomScale === 1) {
                artworkPanX = 0;
                artworkPanY = 0;
            }
            applyArtworkZoom();
        }

        function toggleArtworkZoomAt(x, y) {
            if (artworkZoomScale > 1) {
                resetArtworkZoom();
                return;
            }
            setArtworkZoom(2.5, x, y);
        }

        function handleArtworkTouchTap(event) {
            var now = Date.now();
            if (lastArtworkTap &&
                now - lastArtworkTap.time < 500 &&
                Math.hypot(event.clientX - lastArtworkTap.x, event.clientY - lastArtworkTap.y) < 48) {
                window.clearTimeout(artworkTapTimer);
                artworkTapTimer = null;
                lastArtworkTap = null;
                suppressArtworkClick = true;
                toggleArtworkZoomAt(event.clientX, event.clientY);
                return;
            }

            lastArtworkTap = { time: now, x: event.clientX, y: event.clientY };
            suppressArtworkClick = true;
            artworkTapTimer = window.setTimeout(function () {
                artworkTapTimer = null;
                lastArtworkTap = null;
                suppressArtworkClick = false;
                toggleArtworkInterface();
            }, 500);
        }

        function positionArtworkCounter() {
            if (!artworkMeta) {
                artworkMeta = document.createElement("div");
                artworkMeta.className = "wm-lightbox-meta";
                artworkDetails.insertBefore(artworkMeta, artworkDetails.firstChild);
                if (artworkArtist) {
                    artworkMeta.appendChild(artworkArtist);
                }
            }

            artworkMeta.appendChild(artworkCounter);
        }

        function updateArtworkDescriptionMode() {
            var isExpanded = artworkDetails.classList.contains("is-description-expanded");
            artworkDescription.setAttribute("role", "button");
            artworkDescription.tabIndex = 0;
            artworkDescription.setAttribute("aria-expanded", String(isExpanded));
        }

        function updateArtworkThumbnailStrip() {
            artworkThumbnailsToggle.setAttribute("aria-checked", String(artworkThumbnailsEnabled));
            artworkThumbnailStrip.hidden = !artworkThumbnailsEnabled;
            artworkPost.classList.toggle("has-thumbnail-strip", artworkThumbnailsEnabled);
            updateArtworkThumbnailPosition();
            while (artworkThumbnailStrip.firstChild) {
                artworkThumbnailStrip.removeChild(artworkThumbnailStrip.firstChild);
            }
            if (!artworkThumbnailsEnabled) {
                return;
            }

            var firstIndex = Math.max(0, activeArtworkIndex - 2);
            var lastIndex = Math.min(artworkPosts.length - 1, activeArtworkIndex + 2);
            for (var index = firstIndex; index <= lastIndex; index += 1) {
                var post = artworkPosts[index];
                var thumbnailButton = document.createElement("button");
                thumbnailButton.type = "button";
                thumbnailButton.className = "wm-lightbox-thumbnail";
                thumbnailButton.dataset.artworkIndex = String(index);
                thumbnailButton.style.gridColumnStart = String(3 + index - activeArtworkIndex);
                thumbnailButton.setAttribute("aria-pressed", String(index === activeArtworkIndex));
                var counterLabel = artworkDialog.getAttribute(
                    "data-counter-label-" + (isEnglishPage ? "en" : "pl")
                ) || (isEnglishPage ? "Artwork" : "Praca");
                var thumbnailLabel = isEnglishPage
                    ? (counterLabel === "Page" ? "page" : "artwork")
                    : (counterLabel === "Strona" ? "stronę" : "pracę");
                thumbnailButton.setAttribute(
                    "aria-label",
                    (isEnglishPage ? "Show " : "Pokaż ") + thumbnailLabel + " " +
                    (index + 1) + ": " + post.title
                );
                if (index === activeArtworkIndex) {
                    thumbnailButton.classList.add("is-current");
                }

                var thumbnailImage = document.createElement("img");
                thumbnailImage.alt = "";
                (function (button, image, source) {
                    function updateOrientation() {
                        if (!image.naturalWidth || !image.naturalHeight) {
                            return;
                        }

                        button.dataset.orientation = image.naturalWidth > image.naturalHeight
                            ? "landscape"
                            : image.naturalHeight > image.naturalWidth
                                ? "portrait"
                                : "square";
                    }

                    image.addEventListener("load", updateOrientation);
                    image.src = source;
                    if (image.complete) {
                        updateOrientation();
                    }
                })(thumbnailButton, thumbnailImage, post.source);
                thumbnailButton.appendChild(thumbnailImage);
                artworkThumbnailStrip.appendChild(thumbnailButton);
            }
        }

        function freezeDesktopArtworkControls() {
            if (window.matchMedia("(max-width: 1024px)").matches) {
                return null;
            }

            var positions = new Map();
            [artworkToolbar, previousArtworkButton, nextArtworkButton].forEach(function (element) {
                var rect = element.getBoundingClientRect();
                positions.set(element, { top: rect.top, left: rect.left });
            });

            var toolbarRect = artworkToolbar.getBoundingClientRect();
            var toolbarPosition = positions.get(artworkToolbar);
            artworkToolbar.style.position = "fixed";
            artworkToolbar.style.top = toolbarPosition.top + "px";
            artworkToolbar.style.left = toolbarPosition.left + "px";
            artworkToolbar.style.right = "auto";
            artworkToolbar.style.bottom = "auto";
            artworkToolbar.style.width = toolbarRect.width + "px";
            artworkToolbar.style.height = toolbarRect.height + "px";

            [previousArtworkButton, nextArtworkButton].forEach(function (button) {
                var buttonPosition = positions.get(button);
                button.style.position = "fixed";
                button.style.top = buttonPosition.top + "px";
                button.style.left = buttonPosition.left + "px";
                button.style.right = "auto";
                button.style.bottom = "auto";
            });

            return positions;
        }

        function alignDesktopArtworkControls(positions) {
            if (!positions || !artworkDetails.classList.contains("is-description-expanded")) {
                return;
            }

            if (isDesktopArtworkFullscreen()) {
                artworkPost.classList.remove("has-toolbar-overlap");
                artworkArea.style.removeProperty("--artwork-mask-start");
                artworkArea.style.removeProperty("--artwork-mask-end");
                return;
            }

            var artworkTop = artworkArea.getBoundingClientRect().top;
            var toolbarBottom = artworkToolbar.getBoundingClientRect().bottom;
            var artworkHeight = artworkArea.getBoundingClientRect().height;
            var maskEnd = artworkHeight > 0
                ? Math.min(100, Math.max(0, ((toolbarBottom + 25 - artworkTop) / artworkHeight) * 100))
                : 0;
            var maskStart = artworkHeight > 0
                ? Math.min(maskEnd, Math.max(0, ((toolbarBottom - artworkTop) / artworkHeight) * 100))
                : 0;
            var overlapsToolbar = artworkTop < toolbarBottom + 25;

            artworkPost.classList.toggle("has-toolbar-overlap", overlapsToolbar);
            if (overlapsToolbar) {
                artworkArea.style.setProperty("--artwork-mask-start", maskStart + "%");
                artworkArea.style.setProperty("--artwork-mask-end", maskEnd + "%");
            } else {
                artworkArea.style.removeProperty("--artwork-mask-start");
                artworkArea.style.removeProperty("--artwork-mask-end");
            }
        }

        function unfreezeDesktopArtworkControls() {
            [artworkToolbar, previousArtworkButton, nextArtworkButton].forEach(function (element) {
                ["position", "top", "left", "right", "bottom", "width", "height", "transform"].forEach(function (property) {
                    element.style.removeProperty(property);
                });
            });
        }

        function toggleArtworkDescription() {
            var isCurrentlyExpanded = artworkDetails.classList.contains("is-description-expanded");

            if (!isCurrentlyExpanded) {
                artworkControlPositions = freezeDesktopArtworkControls();
                artworkDetails.classList.add("is-description-expanded");
                artworkPost.classList.add("is-description-expanded");
                updateArtworkDescriptionMode();
                if (artworkControlPositions) {
                    alignDesktopArtworkControls(artworkControlPositions);
                }
                updateArtworkThumbnailPosition();
                return;
            }

            artworkDetails.classList.remove("is-description-expanded");
            artworkPost.classList.remove("is-description-expanded");
            updateArtworkDescriptionMode();
            artworkPost.classList.remove("has-toolbar-overlap");
            artworkArea.style.removeProperty("--artwork-mask-start");
            artworkArea.style.removeProperty("--artwork-mask-end");
            unfreezeDesktopArtworkControls();
            artworkControlPositions = null;
            updateArtworkThumbnailPosition();
        }

        function handleArtworkMenuDragStart(event) {
            if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) {
                return;
            }

            artworkMenuDrag = {
                pointerId: event.pointerId,
                startY: event.clientY,
                deltaY: 0
            };
            event.currentTarget.setPointerCapture(event.pointerId);
            event.preventDefault();
        }

        function handleArtworkMenuDragMove(event) {
            if (!artworkMenuDrag || artworkMenuDrag.pointerId !== event.pointerId) {
                return;
            }

            var deltaY = Math.max(0, event.clientY - artworkMenuDrag.startY);
            artworkMenuDrag.deltaY = deltaY;
            artworkMenu.querySelector(".wm-lightbox-menu-sheet").style.transform =
                "translateY(" + deltaY + "px)";
            artworkMenu.querySelector(".wm-lightbox-menu-backdrop").style.opacity =
                String(Math.max(0, 1 - deltaY / window.innerHeight));
        }

        function handleArtworkMenuDragEnd(event) {
            if (!artworkMenuDrag || artworkMenuDrag.pointerId !== event.pointerId) {
                return;
            }

            var shouldClose = event.type === "pointerup" && artworkMenuDrag.deltaY > 72;
            artworkMenuDrag = null;

            if (shouldClose) {
                setArtworkMenuOpen(false);
                return;
            }

            if (event.type === "pointerup") {
                artworkMenu.querySelector(".wm-lightbox-menu-sheet").style.transform =
                    "translateY(0)";
                artworkMenu.querySelector(".wm-lightbox-menu-backdrop").style.opacity = "1";
            } else {
                setArtworkMenuOpen(false);
            }
        }

        function handleArtworkSwipeStart(event) {
            if (event.pointerType === "touch") {
                artworkPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
                if (artworkPointers.size === 1) {
                    artworkSwipeStart = {
                        pointerId: event.pointerId,
                        x: event.clientX,
                        y: event.clientY
                    };
                    startArtworkDismissDrag(event);
                    artworkPanStart = artworkZoomScale > 1
                        ? { pointerId: event.pointerId, x: event.clientX, y: event.clientY, panX: artworkPanX, panY: artworkPanY }
                        : null;
                    artworkGestureHandled = false;
                } else {
                    if (artworkDismissDrag && artworkDismissDrag.isDragging) {
                        animateArtworkPostBack(artworkDismissDrag.deltaY);
                    }
                    artworkDismissDrag = null;
                    artworkSwipeStart = null;
                    artworkPanStart = null;
                    artworkGestureHandled = true;
                    var touchPoints = Array.from(artworkPointers.values());
                    artworkPinchStart = {
                        distance: Math.hypot(
                            touchPoints[1].x - touchPoints[0].x,
                            touchPoints[1].y - touchPoints[0].y
                        ),
                        scale: artworkZoomScale,
                        panX: artworkPanX,
                        panY: artworkPanY,
                        centerX: (touchPoints[0].x + touchPoints[1].x) / 2,
                        centerY: (touchPoints[0].y + touchPoints[1].y) / 2
                    };
                }
                artworkArea.setPointerCapture(event.pointerId);
                event.preventDefault();
                return;
            }

            if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) {
                return;
            }

            if (event.pointerType === "mouse" && artworkZoomScale > 1) {
                artworkPanStart = {
                    pointerId: event.pointerId,
                    x: event.clientX,
                    y: event.clientY,
                    panX: artworkPanX,
                    panY: artworkPanY
                };
                artworkArea.setPointerCapture(event.pointerId);
                event.preventDefault();
                return;
            }

            artworkSwipeStart = {
                pointerId: event.pointerId,
                x: event.clientX,
                y: event.clientY
            };
            startArtworkDismissDrag(event);

            artworkArea.setPointerCapture(event.pointerId);
        }

        function handleArtworkPointerMove(event) {
            var isTouchPointer = artworkPointers.has(event.pointerId);
            if (isTouchPointer) {
                artworkPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
            }

            if (isTouchPointer && artworkPointers.size >= 2 && artworkPinchStart) {
                var touchPoints = Array.from(artworkPointers.values());
                var distance = Math.hypot(
                    touchPoints[1].x - touchPoints[0].x,
                    touchPoints[1].y - touchPoints[0].y
                );
                var centerX = (touchPoints[0].x + touchPoints[1].x) / 2;
                var centerY = (touchPoints[0].y + touchPoints[1].y) / 2;
                var areaRect = artworkArea.getBoundingClientRect();
                var pointX = artworkPinchStart.centerX - areaRect.left - areaRect.width / 2;
                var pointY = artworkPinchStart.centerY - areaRect.top - areaRect.height / 2;
                artworkZoomScale = Math.max(1, Math.min(5,
                    artworkPinchStart.scale * distance / Math.max(1, artworkPinchStart.distance)
                ));
                var scaleRatio = artworkZoomScale / artworkPinchStart.scale;
                artworkPanX = artworkPinchStart.panX + pointX * (1 - scaleRatio) + centerX - artworkPinchStart.centerX;
                artworkPanY = artworkPinchStart.panY + pointY * (1 - scaleRatio) + centerY - artworkPinchStart.centerY;
                applyArtworkZoom();
                artworkGestureHandled = true;
                event.preventDefault();
                return;
            }

            if (artworkPanStart && artworkPanStart.pointerId === event.pointerId) {
                var deltaX = event.clientX - artworkPanStart.x;
                var deltaY = event.clientY - artworkPanStart.y;
                if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
                    artworkPanX = artworkPanStart.panX + deltaX;
                    artworkPanY = artworkPanStart.panY + deltaY;
                    applyArtworkZoom();
                    artworkGestureHandled = true;
                    event.preventDefault();
                }
                return;
            }

            moveArtworkDismissDrag(event);

            if (!isTouchPointer) {
                return;
            }
        }

        function handleArtworkSwipeEnd(event) {
            if (artworkPointers.has(event.pointerId)) {
                if (event.type === "pointerup") {
                    lastArtworkTouchTime = Date.now();
                }

                var touchDismissDrag = artworkDismissDrag &&
                    artworkDismissDrag.pointerId === event.pointerId
                    ? artworkDismissDrag
                    : null;
                artworkPointers.delete(event.pointerId);
                if (artworkPointers.size < 2) {
                    artworkPinchStart = null;
                }
                if (artworkPointers.size === 0) {
                    var touchSwipe = artworkSwipeStart;
                    var touchGestureHandled = artworkGestureHandled;
                    artworkSwipeStart = null;
                    artworkPanStart = null;
                    artworkGestureHandled = false;
                    artworkDismissDrag = null;

                    if (finishArtworkDismissDrag(event, touchDismissDrag)) {
                        return;
                    }

                    if (event.type === "pointerup" &&
                        !touchGestureHandled && touchSwipe &&
                        touchSwipe.pointerId === event.pointerId) {
                        var touchDeltaX = event.clientX - touchSwipe.x;
                        var touchDeltaY = event.clientY - touchSwipe.y;
                        if (artworkZoomScale === 1 && Math.abs(touchDeltaX) >= 48 &&
                            Math.abs(touchDeltaX) >= Math.abs(touchDeltaY) * 1.25) {
                            suppressArtworkClick = true;
                            showArtworkPost(activeArtworkIndex + (touchDeltaX < 0 ? 1 : -1), true);
                        } else if (Math.hypot(touchDeltaX, touchDeltaY) < 24) {
                            handleArtworkTouchTap(event);
                        } else {
                            suppressArtworkClick = true;
                        }
                    } else {
                        suppressArtworkClick = true;
                    }
                } else {
                    suppressArtworkClick = true;
                }
                return;
            }

            if (artworkDismissDrag && artworkDismissDrag.pointerId === event.pointerId) {
                var mouseDismissDrag = artworkDismissDrag;
                artworkDismissDrag = null;
                if (finishArtworkDismissDrag(event, mouseDismissDrag)) {
                    return;
                }
            }

            if (artworkPanStart && artworkPanStart.pointerId === event.pointerId) {
                artworkPanStart = null;
                artworkSwipeStart = null;
                artworkGestureHandled = false;
                suppressArtworkClick = true;
                return;
            }

            if (!artworkSwipeStart || event.pointerId !== artworkSwipeStart.pointerId) {
                return;
            }

            if (event.type === "pointercancel") {
                artworkSwipeStart = null;
                return;
            }

            var deltaX = event.clientX - artworkSwipeStart.x;
            var deltaY = event.clientY - artworkSwipeStart.y;
            artworkSwipeStart = null;

            if (artworkZoomScale !== 1 ||
                Math.abs(deltaX) < 48 ||
                Math.abs(deltaX) < Math.abs(deltaY) * 1.25) {
                return;
            }

            suppressArtworkClick = true;
            window.requestAnimationFrame(function () {
                suppressArtworkClick = false;
            });
            showArtworkPost(activeArtworkIndex + (deltaX < 0 ? 1 : -1), true);
        }

        function handleArtworkWheel(event) {
            if (!window.matchMedia("(max-width: 1024px)").matches || !artworkDialog.open) {
                return;
            }

            event.preventDefault();
            var scaleStep = event.deltaY < 0 ? 1.18 : 1 / 1.18;
            setArtworkZoom(artworkZoomScale * scaleStep, event.clientX, event.clientY);
        }

        function handleArtworkDoubleClick(event) {
            if (!artworkDialog.open || Date.now() - lastArtworkTouchTime < 650) {
                return;
            }

            event.preventDefault();
            toggleArtworkZoomAt(event.clientX, event.clientY);
        }

        function toggleArtworkInterface() {
            var isMobile = window.matchMedia("(max-width: 1024px)").matches;
            var isFullscreen = artworkDialog.classList.contains("is-fullscreen-preview");
            var isDesktopFullscreen = !isMobile && isFullscreen;
            if ((!isMobile && !isDesktopFullscreen) ||
                (!isFullscreen && artworkDetails.classList.contains("is-description-expanded")) ||
                !artworkDialog.open ||
                !artworkMenu.hidden) {
                return;
            }

            if (isDesktopFullscreen) {
                if (artworkDialog.classList.contains("is-interface-hidden")) {
                    showArtworkInterface();
                } else {
                    artworkDialog.classList.add("is-interface-hidden");
                }
                return;
            }

            artworkDialog.classList.toggle("is-interface-hidden");
        }

        function isDesktopArtworkFullscreen() {
            return artworkDialog.classList.contains("is-fullscreen-preview") &&
                !window.matchMedia("(max-width: 1024px)").matches;
        }

        function showArtworkInterface() {
            if (!isDesktopArtworkFullscreen()) {
                return;
            }

            artworkDialog.classList.remove("is-interface-hidden");
        }

        function setArtworkMenuOpen(isOpen) {
            if (isOpen &&
                isDesktopArtworkFullscreen() &&
                artworkDialog.classList.contains("is-interface-hidden")) {
                return;
            }

            artworkMenuToggle.setAttribute("aria-expanded", String(isOpen));
            window.clearTimeout(artworkMenuCloseTimer);
            if (isDesktopArtworkFullscreen()) {
                if (isOpen) {
                    artworkDialog.classList.remove("is-interface-hidden");
                }
            }

            if (isOpen) {
                artworkMenu.hidden = false;
                if (window.matchMedia("(max-width: 1024px)").matches) {
                    var menuBackdrop = artworkMenu.querySelector(".wm-lightbox-menu-backdrop");
                    var menuSheet = artworkMenu.querySelector(".wm-lightbox-menu-sheet");
                    artworkMenu.offsetHeight;
                    artworkMenu.classList.add("is-open");
                    menuBackdrop.style.opacity = "0";
                    menuSheet.style.transform = "translateY(100%)";
                    menuSheet.offsetHeight;
                    menuBackdrop.style.opacity = "1";
                    menuSheet.style.transform = "translateY(0)";
                }
                return;
            }

            if (window.matchMedia("(max-width: 1024px)").matches && !artworkMenu.hidden) {
                artworkMenu.classList.remove("is-open");
                var closingMenuBackdrop = artworkMenu.querySelector(".wm-lightbox-menu-backdrop");
                var closingMenuSheet = artworkMenu.querySelector(".wm-lightbox-menu-sheet");
                closingMenuBackdrop.style.opacity = "0";
                closingMenuSheet.style.transform = "translateY(100%)";
                var closeDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280;
                artworkMenuCloseTimer = window.setTimeout(function () {
                    artworkMenu.hidden = true;
                    closingMenuBackdrop.style.removeProperty("opacity");
                    closingMenuSheet.style.removeProperty("transform");
                }, closeDuration);
                return;
            }

            artworkMenu.hidden = true;
            artworkMenu.classList.remove("is-open");
            artworkMenu.querySelector(".wm-lightbox-menu-backdrop").style.removeProperty("opacity");
            artworkMenu.querySelector(".wm-lightbox-menu-sheet").style.removeProperty("transform");
        }

        function getArtworkFullscreenElement() {
            return document.fullscreenElement || document.webkitFullscreenElement || null;
        }

        function setArtworkFullscreenState(isFullscreen) {
            var wasFullscreen = artworkDialog.classList.contains("is-fullscreen-preview");
            var preserveHiddenInterface = isFullscreen &&
                wasFullscreen &&
                artworkDialog.classList.contains("is-interface-hidden");
            artworkDialog.classList.toggle("is-fullscreen-preview", isFullscreen);
            positionArtworkCounter();
            if (!preserveHiddenInterface) {
                artworkDialog.classList.remove("is-interface-hidden");
            }
            updateArtworkDescriptionMode();
            artworkFullscreenToggle.setAttribute("aria-pressed", String(isFullscreen));
            var label = isFullscreen
                ? artworkFullscreenToggle.dataset.labelExit
                : artworkFullscreenToggle.dataset.labelEnter;
            artworkFullscreenToggle.setAttribute("aria-label", label);
            artworkFullscreenToggle.title = label;
            if (artworkDialogImage.naturalWidth) {
                fitArtworkPreview();
            }
            if (isFullscreen && !preserveHiddenInterface) {
                showArtworkInterface();
            }
            updateArtworkThumbnailPosition();
        }

        function enterArtworkFullscreen() {
            setArtworkFullscreenState(true);
            var requestFullscreen = artworkFullscreenTarget.requestFullscreen || artworkFullscreenTarget.webkitRequestFullscreen;
            if (!requestFullscreen) {
                console.warn("Fullscreen API is unavailable; using the expanded artwork preview.");
                return;
            }

            try {
                var request = requestFullscreen.call(artworkFullscreenTarget);
                if (request && typeof request.catch === "function") {
                    request.catch(function (error) {
                        console.warn("Could not enter browser fullscreen; keeping the artwork preview expanded.", error);
                    });
                }
            } catch (error) {
                console.warn("Could not enter browser fullscreen; keeping the artwork preview expanded.", error);
            }
        }

        function exitArtworkFullscreen() {
            setArtworkFullscreenState(false);
            if (getArtworkFullscreenElement() !== artworkFullscreenTarget) {
                return;
            }

            var exitFullscreen = document.exitFullscreen || document.webkitExitFullscreen;
            if (!exitFullscreen) {
                console.warn("Fullscreen API is unavailable; the expanded artwork preview was closed.");
                return;
            }

            try {
                var exit = exitFullscreen.call(document);
                if (exit && typeof exit.catch === "function") {
                    exit.catch(function (error) {
                        console.error("Could not exit browser fullscreen.", error);
                    });
                }
            } catch (error) {
                console.error("Could not exit browser fullscreen.", error);
            }
        }

        tabs.forEach(function (tab, index) {
            tab.addEventListener("click", function () {
                selectMediaTab(tab, true);
            });

            tab.addEventListener("keydown", function (event) {
                var nextIndex = index;
                if (event.key === "ArrowRight") {
                    nextIndex = (index + 1) % tabs.length;
                } else if (event.key === "ArrowLeft") {
                    nextIndex = (index - 1 + tabs.length) % tabs.length;
                } else if (event.key === "Home") {
                    nextIndex = 0;
                } else if (event.key === "End") {
                    nextIndex = tabs.length - 1;
                } else {
                    return;
                }

                event.preventDefault();
                tabs[nextIndex].focus();
                selectMediaTab(tabs[nextIndex], true);
            });
        });

        function showArtworkPost(index, animate) {
            activeArtworkIndex = (index + artworkPosts.length) % artworkPosts.length;
            var post = artworkPosts[activeArtworkIndex];
            activeArtworkButton = post.button;

            unfreezeDesktopArtworkControls();
            artworkControlPositions = null;
            artworkPost.classList.remove("is-changing");
            resetArtworkZoom();
            artworkDialogImage.src = post.source;
            artworkDialogImage.alt = post.alt;
            positionArtworkCounter();
            fitArtworkPreview();
            artworkTitle.textContent = post.title;
            if (artworkArtist && artworkArtistName && artworkArtistHandle) {
                var artistHandle = post.artistHandle.trim();
                if (artistHandle && artistHandle.charAt(0) !== "@") {
                    artistHandle = "@" + artistHandle;
                }
                artworkArtistName.textContent = post.artistName;
                artworkArtistName.hidden = !post.artistName;
                artworkArtistHandle.textContent = artistHandle;
                artworkArtistHandle.hidden = !artistHandle;
                artworkArtistHandle.removeAttribute("href");
                artworkArtistHandle.removeAttribute("target");
                artworkArtistHandle.removeAttribute("rel");
                if (post.artistUrl.trim()) {
                    try {
                        var artistUrl = new URL(post.artistUrl);
                        if (artistUrl.protocol !== "http:" && artistUrl.protocol !== "https:") {
                            throw new Error("Artist profile URLs must use HTTP or HTTPS.");
                        }
                        artworkArtistHandle.href = artistUrl.href;
                        artworkArtistHandle.target = "_blank";
                        artworkArtistHandle.rel = "noopener noreferrer";
                    } catch (error) {
                        console.error("Could not use the artist profile URL:", post.artistUrl, error);
                    }
                }
                artworkArtist.hidden = !post.artistName && !post.artistHandle;
            }
            artworkDescription.textContent = post.description;
            artworkDetails.classList.remove("is-description-expanded");
            artworkPost.classList.remove("is-description-expanded");
            if (!isDesktopArtworkFullscreen()) {
                artworkDialog.classList.remove("is-interface-hidden");
            }
            artworkPost.classList.remove("has-toolbar-overlap");
            artworkArea.style.removeProperty("--artwork-mask-start");
            artworkArea.style.removeProperty("--artwork-mask-end");
            updateArtworkDescriptionMode();
            var artworkCounterLabel = artworkDialog.getAttribute(
                "data-counter-label-" + (isEnglishPage ? "en" : "pl")
            ) || (isEnglishPage ? "Artwork" : "Praca");
            artworkCounter.textContent = isEnglishPage
                ? artworkCounterLabel + " " + (activeArtworkIndex + 1) + " of " + artworkPosts.length
                : artworkCounterLabel + " " + (activeArtworkIndex + 1) + " z " + artworkPosts.length;
            updateArtworkThumbnailStrip();
            artworkDownloadLink.href = post.source;
            artworkDownloadLink.download = post.source.split("/").pop().split("?")[0];
            artworkSocialLinks.forEach(function (link) {
                var href = post.socialLinks[link.dataset.social];
                if (href) {
                    link.href = href;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    link.removeAttribute("aria-disabled");
                    link.removeAttribute("tabindex");
                    link.title = "";
                } else {
                    link.removeAttribute("href");
                    link.removeAttribute("target");
                    link.removeAttribute("rel");
                    link.setAttribute("aria-disabled", "true");
                    link.tabIndex = -1;
                    link.title = isEnglishPage
                        ? "A link to this post will be added later"
                        : "Link do tego posta zostanie dodany później";
                }
            });
            setArtworkMenuOpen(false);

            if (artworkDialog.open) {
                var mediaRoute = getArtworkMediaRoute(post.button) || "dodatki";
                setProjectMediaHash(isProjectPopup ? "/" + mediaRoute + "/" + post.slug : "/" + post.slug, true);
            }

            if (animate) {
                window.requestAnimationFrame(function () {
                    artworkPost.classList.add("is-changing");
                });
            }
        }

        function closeArtworkPreview(dismissY) {
            if (!artworkDialog.open || artworkIsClosing) {
                return;
            }

            artworkIsClosing = true;
            var dismissOffset = Number.isFinite(dismissY) ? Math.max(0, dismissY) : 0;
            exitArtworkFullscreen();
            resetArtworkZoom();
            artworkDetails.classList.remove("is-description-expanded");
            artworkPost.classList.remove("is-description-expanded", "has-toolbar-overlap");
            artworkArea.style.removeProperty("--artwork-mask-start");
            artworkArea.style.removeProperty("--artwork-mask-end");
            unfreezeDesktopArtworkControls();
            artworkControlPositions = null;
            updateArtworkDescriptionMode();
            var duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220;
            var animation = dismissOffset
                ? artworkPost.animate(
                    [
                        {
                            transform: "translate3d(0, " + dismissOffset + "px, 0)",
                            opacity: getArtworkDismissOpacity(dismissOffset)
                        },
                        {
                            transform: "translate3d(0, " + Math.max(window.innerHeight, dismissOffset + 80) + "px, 0)",
                            opacity: 0
                        }
                    ],
                    { duration: duration, easing: "ease", fill: "forwards" }
                )
                : artworkDialog.animate(
                    [
                        { opacity: 1 },
                        { opacity: 0 }
                    ],
                    { duration: duration, easing: "ease", fill: "forwards" }
                );

            animation.onfinish = function () {
                animation.cancel();
                clearArtworkDismissVisual();
                artworkIsClosing = false;
                artworkDialog.close();
            };
        }

        function openArtworkRoute(suffix) {
            var route = suffix.replace(/^\/+/, "");
            var routeParts = route.split("/");
            var selectedTab = null;
            if (isProjectPopup) {
                selectedTab = tabs.find(function (item) {
                    return getMediaTabRoute(item) === routeParts[0];
                }) || tabs[0];
                selectMediaTab(selectedTab, false);
            }

            var selectedPanel = selectedTab && panels.find(function (panel) {
                return panel.id === selectedTab.getAttribute("aria-controls");
            });
            var hasArtworkRoute = isProjectPopup
                ? Boolean(routeParts[1] && selectedPanel && selectedPanel.querySelector(".wm-artwork-button"))
                : Boolean(routeParts[0]);

            if (hasArtworkRoute) {
                var slug;
                try {
                    slug = decodeURIComponent(isProjectPopup ? routeParts.slice(1).join("/") : routeParts.join("/"));
                } catch (error) {
                    console.error("Invalid artwork route in URL.", error);
                    return;
                }
                var artworkIndex = artworkPosts.findIndex(function (post) {
                    return post.slug === slug;
                });
                if (artworkIndex === -1 && artworkTypeFilter && allArtworkPosts.some(function (post) {
                    return post.slug === slug;
                })) {
                    artworkTypeFilter.value = "all";
                    artworkTypeFilter.dispatchEvent(new Event("change", { bubbles: true }));
                    artworkIndex = artworkPosts.findIndex(function (post) {
                        return post.slug === slug;
                    });
                }
                if (artworkIndex === -1) {
                    return;
                }

                if (!artworkDialog.open) {
                    openArtworkPreview(artworkIndex);
                } else {
                    if (projectPopup) {
                        projectPopup.classList.remove("active");
                    }
                    toggleBodyScrollOff();
                    if (activeArtworkIndex !== artworkIndex) {
                        showArtworkPost(artworkIndex, false);
                    }
                }
                return;
            }

            if (artworkDialog.open) {
                closeArtworkPreview();
            }
        }

        function openArtworkPreview(artworkIndex) {
            parentPopupWasActive = Boolean(projectPopup && projectPopup.classList.contains("active"));
            if (projectPopup) {
                projectPopup.classList.remove("active");
            }
            artworkThumbnailsEnabled = artworkThumbnailsPreference;
            artworkDialog.classList.remove("is-interface-hidden");
            showArtworkPost(artworkIndex, false);
            if (!artworkDialog.open) {
                artworkDialog.showModal();
            }
            updateArtworkThumbnailPosition();
            toggleBodyScrollOff();
            if (window.matchMedia("(max-width: 1024px)").matches) {
                enterArtworkFullscreen();
            } else {
                setArtworkFullscreenState(false);
            }
            var mediaRoute = getArtworkMediaRoute(artworkPosts[artworkIndex].button) || "dodatki";
            setProjectMediaHash(isProjectPopup
                ? "/" + mediaRoute + "/" + artworkPosts[artworkIndex].slug
                : "/" + artworkPosts[artworkIndex].slug, false);
        }

        function applyArtworkTypeFilter() {
            var selectedType = artworkTypeFilter.value;
            artworkPosts = allArtworkPosts.filter(function (post) {
                return selectedType === "all" || post.type === selectedType;
            });
            allArtworkPosts.forEach(function (post) {
                post.button.hidden = selectedType !== "all" && post.type !== selectedType;
            });
            if (artworkEmptyState) {
                artworkEmptyState.hidden = artworkPosts.length > 0;
            }
        }

        if (artworkTypeFilter) {
            artworkTypeFilter.addEventListener("change", applyArtworkTypeFilter);
            applyArtworkTypeFilter();
        }

        if (artworkPosts.length && artworkDialog && artworkDialogImage && closeArtworkButton) {
            artworkDialogImage.draggable = false;
            positionArtworkCounter();
            updateArtworkDescriptionMode();
            artworkDialogImage.addEventListener("load", fitArtworkPreview);
            window.addEventListener("resize", function () {
                positionArtworkCounter();
                updateArtworkDescriptionMode();
                if (artworkDialog.open) {
                    fitArtworkPreview();
                }
            });

            artworkArea.addEventListener("pointerdown", handleArtworkSwipeStart);
            document.addEventListener("pointermove", handleArtworkPointerMove, { passive: false });
            document.addEventListener("pointerup", handleArtworkSwipeEnd);
            document.addEventListener("pointercancel", handleArtworkSwipeEnd);
            artworkArea.addEventListener("wheel", handleArtworkWheel, { passive: false });
            artworkArea.addEventListener("dblclick", handleArtworkDoubleClick);
            artworkArea.addEventListener("click", function (event) {
                if (suppressArtworkClick) {
                    suppressArtworkClick = false;
                    return;
                }
                if (event.target === artworkDialogImage || event.target === artworkArea) {
                    toggleArtworkInterface();
                }
            });
            artworkButtons.forEach(function (button) {
                button.addEventListener("click", function () {
                    var artworkIndex = artworkPosts.findIndex(function (post) {
                        return post.button === button;
                    });
                    if (artworkIndex !== -1) {
                        openArtworkPreview(artworkIndex);
                    }
                });
            });

            previousArtworkButton.addEventListener("click", function () {
                showArtworkPost(activeArtworkIndex - 1, true);
            });

            nextArtworkButton.addEventListener("click", function () {
                showArtworkPost(activeArtworkIndex + 1, true);
            });

            artworkThumbnailsToggle.addEventListener("click", function () {
                artworkThumbnailsEnabled = !artworkThumbnailsEnabled;
                artworkThumbnailsPreference = artworkThumbnailsEnabled;
                saveArtworkThumbnailsPreference(artworkThumbnailsEnabled);
                updateArtworkThumbnailStrip();
                fitArtworkPreview();
            });

            artworkThumbnailStrip.addEventListener("click", function (event) {
                var thumbnailButton = event.target.closest(".wm-lightbox-thumbnail");
                if (!thumbnailButton || !artworkThumbnailStrip.contains(thumbnailButton)) {
                    return;
                }
                showArtworkPost(Number(thumbnailButton.dataset.artworkIndex), true);
            });

            artworkMenuToggle.addEventListener("click", function () {
                setArtworkMenuOpen(artworkMenuToggle.getAttribute("aria-expanded") !== "true");
            });

            artworkFullscreenToggle.addEventListener("click", function () {
                if (artworkDialog.classList.contains("is-fullscreen-preview")) {
                    exitArtworkFullscreen();
                } else {
                    enterArtworkFullscreen();
                }
            });

            function synchronizeArtworkFullscreenState() {
                if (artworkDialog.open) {
                    setArtworkFullscreenState(getArtworkFullscreenElement() === artworkFullscreenTarget);
                }
            }

            document.addEventListener("fullscreenchange", synchronizeArtworkFullscreenState);
            document.addEventListener("webkitfullscreenchange", synchronizeArtworkFullscreenState);

            artworkMenu.querySelector(".wm-lightbox-menu-backdrop").addEventListener("click", function () {
                setArtworkMenuOpen(false);
            });

            var artworkMenuHandle = artworkMenu.querySelector(".wm-lightbox-menu-handle");
            artworkMenuHandle.addEventListener("pointerdown", handleArtworkMenuDragStart);
            document.addEventListener("pointermove", handleArtworkMenuDragMove);
            document.addEventListener("pointerup", handleArtworkMenuDragEnd);
            document.addEventListener("pointercancel", handleArtworkMenuDragEnd);

            artworkDescription.addEventListener("click", toggleArtworkDescription);
            artworkDescription.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleArtworkDescription();
                }
            });

            artworkMenu.addEventListener("click", function (event) {
                var clickedItem = event.target.closest('[role="menuitem"], [role="menuitemcheckbox"]');
                if (clickedItem && clickedItem.getAttribute("aria-disabled") !== "true") {
                    setArtworkMenuOpen(false);
                }
            });

            artworkMenu.addEventListener("keydown", function (event) {
                var currentIndex = artworkMenuItems.indexOf(document.activeElement);
                var nextIndex = currentIndex;
                if (event.key === "ArrowDown") {
                    nextIndex = (currentIndex + 1) % artworkMenuItems.length;
                } else if (event.key === "ArrowUp") {
                    nextIndex = (currentIndex - 1 + artworkMenuItems.length) % artworkMenuItems.length;
                } else if (event.key === "Home") {
                    nextIndex = 0;
                } else if (event.key === "End") {
                    nextIndex = artworkMenuItems.length - 1;
                } else {
                    return;
                }

                event.preventDefault();
                artworkMenuItems[nextIndex].focus();
            });

            document.addEventListener("click", function (event) {
                if (!artworkMenu.hidden && !artworkMenu.contains(event.target) && event.target !== artworkMenuToggle) {
                    setArtworkMenuOpen(false);
                }
            });

            closeArtworkButton.addEventListener("click", function () {
                closeArtworkPreview();
            });

            artworkDialog.addEventListener("click", function (event) {
                if (event.target === artworkDialog) {
                    closeArtworkPreview();
                }
            });

            artworkDialog.addEventListener("cancel", function (event) {
                event.preventDefault();
                closeArtworkPreview();
            });

            artworkDialog.addEventListener("close", function () {
                if (parentPopupWasActive && projectPopup) {
                    projectPopup.classList.add("active");
                }
                var mediaRoute = getArtworkMediaRoute(activeArtworkButton) || "dodatki";
                var artworkHashPrefix = isProjectPopup
                    ? "#" + galleryRoute + "/" + mediaRoute + "/"
                    : "#" + galleryRoute + "/";
                if (window.location.hash.indexOf(artworkHashPrefix) === 0) {
                    setProjectMediaHash(isProjectPopup ? "/" + mediaRoute : "", true);
                }
                toggleBodyScrollOn();
                if (activeArtworkButton) {
                    activeArtworkButton.focus();
                }
            });

            document.addEventListener("keydown", function (event) {
                if (!artworkDialog.open) {
                    return;
                }

                if (event.key === "Escape") {
                    event.preventDefault();
                    if (!artworkMenu.hidden) {
                        setArtworkMenuOpen(false);
                        artworkMenuToggle.focus();
                        return;
                    }
                    if (artworkDialog.classList.contains("is-fullscreen-preview")) {
                        exitArtworkFullscreen();
                        return;
                    }
                    closeArtworkPreview();
                } else if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    showArtworkPost(activeArtworkIndex - 1, true);
                } else if (event.key === "ArrowRight") {
                    event.preventDefault();
                    showArtworkPost(activeArtworkIndex + 1, true);
                }
            });

            if (isProjectPopup) {
                projectMediaRouteHandlers[projectPopup.id] = openArtworkRoute;
            } else {
                window.openGalleryMediaRoute = openArtworkRoute;
            }
        }
    });

    window.openProjectMediaRoute = function (suffix, popupId) {
        var routeHandler = projectMediaRouteHandlers[popupId];
        if (routeHandler) {
            routeHandler(suffix);
        }
    };
});