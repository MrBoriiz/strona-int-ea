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
        var artworkDescription = mediaSection.querySelector(".wm-lightbox-description");
        var artworkDetails = mediaSection.querySelector(".wm-lightbox-details");
        var artworkArea = mediaSection.querySelector(".wm-lightbox-artwork");
        var artworkCounter = mediaSection.querySelector(".wm-lightbox-counter");
        var artworkCounterControl = document.createElement("div");
        var artworkCounterMenu = document.createElement("div");
        var artworkCounterInput = document.createElement("input");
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

        var artworkAuthorsLabel = isEnglishPage ? "Authors" : "Autorzy";
        artworkArtist.setAttribute("aria-label", artworkAuthorsLabel);
        var artworkAuthorsToggle = document.createElement("button");
        var artworkAuthorsIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        var artworkAuthorsIconPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        var artworkAuthorsMenu = document.createElement("div");
        var artworkAuthorsMenuId = "wm-lightbox-authors-menu-" + mediaSections.indexOf(mediaSection);
        while (artworkArtist.firstChild) {
            artworkArtist.removeChild(artworkArtist.firstChild);
        }
        artworkAuthorsToggle.type = "button";
        artworkAuthorsToggle.className = "wm-lightbox-authors-toggle";
        artworkAuthorsToggle.setAttribute("aria-haspopup", "menu");
        artworkAuthorsToggle.setAttribute("aria-expanded", "false");
        artworkAuthorsToggle.setAttribute("aria-controls", artworkAuthorsMenuId);
        artworkAuthorsIcon.setAttribute("viewBox", "0 0 24 24");
        artworkAuthorsIcon.setAttribute("aria-hidden", "true");
        artworkAuthorsIconPath.setAttribute("d", "M12 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8ZM5 21a7 7 0 0 1 14 0H5Z");
        artworkAuthorsIcon.appendChild(artworkAuthorsIconPath);
        artworkAuthorsToggle.appendChild(artworkAuthorsIcon);
        var artworkAuthorsToggleLabel = document.createElement("span");
        artworkAuthorsToggleLabel.textContent = artworkAuthorsLabel;
        artworkAuthorsToggle.appendChild(artworkAuthorsToggleLabel);
        artworkAuthorsMenu.id = artworkAuthorsMenuId;
        artworkAuthorsMenu.className = "wm-lightbox-authors-menu";
        artworkAuthorsMenu.setAttribute("role", "menu");
        artworkAuthorsMenu.setAttribute("aria-label", isEnglishPage ? "Artwork authors" : "Autorzy pracy");
        artworkAuthorsMenu.hidden = true;
        artworkArtist.appendChild(artworkAuthorsToggle);
        artworkArtist.appendChild(artworkAuthorsMenu);

        var artworkCounterIndex = mediaSections.indexOf(mediaSection);
        var artworkCounterMenuId = "wm-lightbox-counter-menu-" + artworkCounterIndex;
        var artworkCounterTitleId = artworkCounterMenuId + "-title";
        var artworkCounterInputId = artworkCounterMenuId + "-input";
        var artworkCounterKind = artworkDialog.getAttribute(
            "data-counter-label-" + (isEnglishPage ? "en" : "pl")
        ) || (isEnglishPage ? "Artwork" : "Praca");
        var isPageCounter = artworkCounterKind === "Page" || artworkCounterKind === "Strona";
        var artworkCounterPlaceholder = artworkCounter;
        artworkCounter = document.createElement("button");
        artworkCounter.type = "button";
        artworkCounter.className = "wm-lightbox-counter";
        artworkCounter.setAttribute("aria-live", "polite");
        artworkCounter.setAttribute("aria-haspopup", "dialog");
        artworkCounter.setAttribute("aria-expanded", "false");
        artworkCounter.setAttribute("aria-controls", artworkCounterMenuId);

        artworkCounterControl.className = "wm-lightbox-counter-control";
        artworkCounterMenu.id = artworkCounterMenuId;
        artworkCounterMenu.className = "wm-lightbox-counter-menu";
        artworkCounterMenu.setAttribute("role", "dialog");
        artworkCounterMenu.setAttribute("aria-modal", "false");
        artworkCounterMenu.setAttribute("aria-labelledby", artworkCounterTitleId);
        artworkCounterMenu.hidden = true;

        var artworkCounterTitle = document.createElement("h3");
        artworkCounterTitle.id = artworkCounterTitleId;
        artworkCounterTitle.className = "wm-lightbox-authors-title wm-lightbox-counter-menu-title";
        artworkCounterTitle.textContent = isEnglishPage
            ? (isPageCounter ? "Go to page" : "Go to artwork")
            : (isPageCounter ? "Przejdź do strony" : "Przejdź do pracy");
        artworkCounterMenu.appendChild(artworkCounterTitle);

        var artworkCounterForm = document.createElement("form");
        artworkCounterForm.className = "wm-lightbox-counter-form";
        artworkCounterInput.id = artworkCounterInputId;
        artworkCounterInput.className = "wm-lightbox-counter-input";
        artworkCounterInput.type = "text";
        artworkCounterInput.min = "1";
        artworkCounterInput.max = "1";
        artworkCounterInput.step = "1";
        artworkCounterInput.pattern = "[0-9]*";
        artworkCounterInput.required = true;
        artworkCounterInput.inputMode = "numeric";
        artworkCounterInput.enterKeyHint = "go";
        artworkCounterInput.value = "1";
        artworkCounterInput.setAttribute("aria-label", isEnglishPage
            ? (isPageCounter ? "Page number" : "Artwork number")
            : (isPageCounter ? "Numer strony" : "Numer pracy"));
        var artworkCounterInputControl = document.createElement("div");
        artworkCounterInputControl.className = "wm-lightbox-counter-input-control";
        var artworkCounterStepButtons = [];
        [
            {
                step: 1,
                path: "M6 14l6-6 6 6",
                label: isEnglishPage
                    ? (isPageCounter ? "Increase page number" : "Increase artwork number")
                    : (isPageCounter ? "Zwiększ numer strony" : "Zwiększ numer pracy")
            },
            {
                step: -1,
                path: "M6 10l6 6 6-6",
                label: isEnglishPage
                    ? (isPageCounter ? "Decrease page number" : "Decrease artwork number")
                    : (isPageCounter ? "Zmniejsz numer strony" : "Zmniejsz numer pracy")
            }
        ].forEach(function (stepControl) {
            var stepButton = document.createElement("button");
            stepButton.type = "button";
            stepButton.className = "wm-lightbox-counter-step-button";
            stepButton.dataset.counterStep = String(stepControl.step);
            stepButton.setAttribute("aria-label", stepControl.label);
            var stepIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            stepIcon.setAttribute("viewBox", "0 0 24 24");
            stepIcon.setAttribute("aria-hidden", "true");
            stepIcon.setAttribute("focusable", "false");
            var stepPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
            stepPath.setAttribute("d", stepControl.path);
            stepPath.setAttribute("fill", "none");
            stepPath.setAttribute("stroke", "currentColor");
            stepPath.setAttribute("stroke-width", "2.5");
            stepPath.setAttribute("stroke-linecap", "round");
            stepPath.setAttribute("stroke-linejoin", "round");
            stepIcon.appendChild(stepPath);
            stepButton.appendChild(stepIcon);
            artworkCounterStepButtons.push(stepButton);
        });
        artworkCounterInputControl.appendChild(artworkCounterStepButtons[1]);
        artworkCounterInputControl.appendChild(artworkCounterInput);
        artworkCounterInputControl.appendChild(artworkCounterStepButtons[0]);
        var artworkCounterInputRow = document.createElement("div");
        artworkCounterInputRow.className = "wm-lightbox-counter-input-row";
        var artworkCounterSubmit = document.createElement("button");
        artworkCounterSubmit.type = "submit";
        artworkCounterSubmit.className = "wm-lightbox-counter-submit";
        artworkCounterSubmit.setAttribute("aria-label", isEnglishPage ? "Go" : "Przejdź");
        var artworkCounterSubmitIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        artworkCounterSubmitIcon.setAttribute("viewBox", "0 0 24 24");
        artworkCounterSubmitIcon.setAttribute("aria-hidden", "true");
        artworkCounterSubmitIcon.setAttribute("focusable", "false");
        var artworkCounterSubmitPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        artworkCounterSubmitPath.setAttribute("d", "M18 6v5H6m0 0 4-4m-4 4 4 4");
        artworkCounterSubmitPath.setAttribute("fill", "none");
        artworkCounterSubmitPath.setAttribute("stroke", "currentColor");
        artworkCounterSubmitPath.setAttribute("stroke-width", "2");
        artworkCounterSubmitPath.setAttribute("stroke-linecap", "round");
        artworkCounterSubmitPath.setAttribute("stroke-linejoin", "round");
        artworkCounterSubmitIcon.appendChild(artworkCounterSubmitPath);
        artworkCounterSubmit.appendChild(artworkCounterSubmitIcon);
        artworkCounterInputRow.appendChild(artworkCounterInputControl);
        artworkCounterInputRow.appendChild(artworkCounterSubmit);
        artworkCounterForm.appendChild(artworkCounterInputRow);
        artworkCounterMenu.appendChild(artworkCounterForm);

        artworkCounterControl.appendChild(artworkCounter);
        artworkCounterControl.appendChild(artworkCounterMenu);
        artworkCounterPlaceholder.parentNode.replaceChild(artworkCounterControl, artworkCounterPlaceholder);

        artworkButtons.forEach(function (button) {
            var thumbnail = button.querySelector("img");
            if (!thumbnail) {
                return;
            }

            var artists = [];
            if (Object.prototype.hasOwnProperty.call(button.dataset, "artworkArtists")) {
                try {
                    var parsedArtists = JSON.parse(button.dataset.artworkArtists);
                    if (!Array.isArray(parsedArtists)) {
                        throw new TypeError("Artwork authors must be a JSON array.");
                    }
                    artists = parsedArtists.filter(function (artist) {
                        return artist && typeof artist === "object" &&
                            (typeof artist.name === "string" || typeof artist.handle === "string");
                    }).map(function (artist) {
                        return {
                            name: typeof artist.name === "string" ? artist.name.trim() : "",
                            handle: typeof artist.handle === "string" ? artist.handle.trim() : "",
                            url: typeof artist.url === "string" ? artist.url.trim() : "",
                            avatar: typeof artist.avatar === "string" ? artist.avatar.trim() : "",
                            role: typeof artist.role === "string" ? artist.role.trim() : ""
                        };
                    }).filter(function (artist) {
                        return artist.name || artist.handle;
                    });
                } catch (error) {
                    console.error("Could not read the artwork authors for " + (button.dataset.artworkSlug || thumbnail.src) + ".", error);
                    if (button.dataset.artworkArtistName || button.dataset.artworkArtistHandle) {
                        artists.push({
                            name: button.dataset.artworkArtistName || "",
                            handle: button.dataset.artworkArtistHandle || "",
                            url: button.dataset.artworkArtistUrl || "",
                            avatar: button.dataset.artworkArtistAvatar || "",
                            role: ""
                        });
                    }
                }
            } else if (button.dataset.artworkArtistName || button.dataset.artworkArtistHandle) {
                artists.push({
                    name: button.dataset.artworkArtistName || "",
                    handle: button.dataset.artworkArtistHandle || "",
                    url: button.dataset.artworkArtistUrl || "",
                    avatar: button.dataset.artworkArtistAvatar || "",
                    role: ""
                });
            }

            artworkPosts.push({
                source: thumbnail.src,
                alt: thumbnail.alt,
                slug: button.dataset.artworkSlug || thumbnail.src.split("/").pop().replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]+/g, "_"),
                title: button.dataset.artworkTitle || thumbnail.alt,
                artists: artists,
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
        artworkThumbnailsIcon.setAttribute("viewBox", "0 0 100 72");
        artworkThumbnailsIcon.setAttribute("aria-hidden", "true");
        var artworkThumbnailsIconCenter = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        artworkThumbnailsIconCenter.setAttribute("x", "27.1");
        artworkThumbnailsIconCenter.setAttribute("y", "7.9");
        artworkThumbnailsIconCenter.setAttribute("width", "48.6");
        artworkThumbnailsIconCenter.setAttribute("height", "57.1");
        artworkThumbnailsIconCenter.setAttribute("rx", "3");
        artworkThumbnailsIconCenter.setAttribute("class", "wm-lightbox-icon-fill");
        var artworkThumbnailsIconLeft = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        artworkThumbnailsIconLeft.setAttribute("x", "6.8");
        artworkThumbnailsIconLeft.setAttribute("y", "14.5");
        artworkThumbnailsIconLeft.setAttribute("width", "16.2");
        artworkThumbnailsIconLeft.setAttribute("height", "44");
        artworkThumbnailsIconLeft.setAttribute("rx", "1.8");
        artworkThumbnailsIconLeft.setAttribute("class", "wm-lightbox-icon-fill");
        var artworkThumbnailsIconRight = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        artworkThumbnailsIconRight.setAttribute("x", "79.6");
        artworkThumbnailsIconRight.setAttribute("y", "14.5");
        artworkThumbnailsIconRight.setAttribute("width", "16.2");
        artworkThumbnailsIconRight.setAttribute("height", "44");
        artworkThumbnailsIconRight.setAttribute("rx", "1.8");
        artworkThumbnailsIconRight.setAttribute("class", "wm-lightbox-icon-fill");
        artworkThumbnailsIcon.appendChild(artworkThumbnailsIconCenter);
        artworkThumbnailsIcon.appendChild(artworkThumbnailsIconLeft);
        artworkThumbnailsIcon.appendChild(artworkThumbnailsIconRight);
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

        function setArtworkAuthorsMenuOpen(isOpen) {
            artworkAuthorsMenu.hidden = !isOpen;
            artworkAuthorsToggle.setAttribute("aria-expanded", String(isOpen));
            artworkDetails.classList.toggle("is-authors-menu-open", isOpen);
        }

        function positionArtworkCounterMenu() {
            if (!artworkDialog || artworkCounterMenu.hidden) {
                return;
            }

            var viewport = window.visualViewport;
            var viewportLeft = viewport ? viewport.offsetLeft : 0;
            var viewportTop = viewport ? viewport.offsetTop : 0;
            var viewportWidth = viewport ? viewport.width : window.innerWidth;
            var viewportHeight = viewport ? viewport.height : window.innerHeight;
            var counterRect = artworkCounter.getBoundingClientRect();
            var menuWidth = Math.min(200, Math.max(0, viewportWidth - 24));
            var isMobileLayout = window.matchMedia("(max-width: 1024px)").matches;
            var anchorTop = counterRect.top + viewportTop;
            var visibleBottom = viewportTop + viewportHeight;
            var availableAbove = Math.max(0, anchorTop - viewportTop - 8);
            var menuHeight = isMobileLayout
                ? Math.min(artworkCounterMenu.scrollHeight, 220, availableAbove)
                : artworkCounterMenu.scrollHeight;
            var left = Math.min(
                Math.max(viewportLeft + 12, counterRect.right + viewportLeft - menuWidth),
                viewportLeft + viewportWidth - menuWidth - 12
            );
            var top = Math.min(
                anchorTop - menuHeight - 8,
                visibleBottom - menuHeight - 8
            );
            top = Math.max(viewportTop + 8, top);

            artworkCounterMenu.style.setProperty("left", Math.round(left) + "px");
            artworkCounterMenu.style.setProperty("top", Math.round(top) + "px");
            artworkCounterMenu.style.setProperty("position", "fixed");
            artworkCounterMenu.style.setProperty("right", "auto");
            artworkCounterMenu.style.setProperty("bottom", "auto");
            artworkCounterMenu.style.setProperty("width", Math.round(menuWidth) + "px");
            artworkCounterMenu.style.setProperty("max-height", isMobileLayout ? Math.round(menuHeight) + "px" : "none");
            artworkCounterMenu.style.setProperty("overflow-y", isMobileLayout ? "auto" : "visible");
            artworkCounterMenu.style.setProperty("z-index", "30");
        }

        function setArtworkCounterMenuOpen(isOpen) {
            if (isOpen && artworkCounterMenu.parentNode !== artworkDialog) {
                artworkDialog.appendChild(artworkCounterMenu);
            }

            artworkCounterMenu.hidden = !isOpen;
            artworkCounter.setAttribute("aria-expanded", String(isOpen));
            artworkDetails.classList.toggle("is-counter-menu-open", isOpen);

            if (isOpen) {
                artworkCounterInput.max = String(artworkPosts.length);
                artworkCounterInput.value = String(activeArtworkIndex + 1);
                artworkCounterInput.setCustomValidity("");
                positionArtworkCounterMenu();
                artworkCounterInput.focus({ preventScroll: true });
            } else {
                artworkCounterMenu.style.removeProperty("left");
                artworkCounterMenu.style.removeProperty("top");
                artworkCounterMenu.style.removeProperty("position");
                artworkCounterMenu.style.removeProperty("right");
                artworkCounterMenu.style.removeProperty("bottom");
                artworkCounterMenu.style.removeProperty("width");
                artworkCounterMenu.style.removeProperty("max-height");
                artworkCounterMenu.style.removeProperty("overflow-y");
                artworkCounterMenu.style.removeProperty("z-index");
                if (artworkCounterMenu.parentNode === artworkDialog) {
                    artworkCounterControl.appendChild(artworkCounterMenu);
                }
            }
        }

        function navigateToArtworkCounterIndex(index) {
            setArtworkCounterMenuOpen(false);
            showArtworkPost(index, true);
            artworkCounter.focus();
        }

        function getArtistSocialPlatform(profileUrl) {
            if (!profileUrl) {
                return "";
            }

            try {
                var hostname = new URL(profileUrl).hostname.toLowerCase();
                var platforms = [
                    { name: "instagram", hosts: ["instagram.com"] },
                    { name: "threads", hosts: ["threads.net", "threads.com"] },
                    { name: "x", hosts: ["x.com", "twitter.com"] },
                    { name: "youtube", hosts: ["youtube.com", "youtu.be"] },
                    { name: "tiktok", hosts: ["tiktok.com"] }
                ];
                var platform = platforms.find(function (item) {
                    return item.hosts.some(function (host) {
                        return hostname === host || hostname.endsWith("." + host);
                    });
                });
                return platform ? platform.name : "";
            } catch (error) {
                return "";
            }
        }

        function createAuthorAvatar(artist) {
            var avatar = document.createElement("span");
            avatar.className = "wm-lightbox-author-avatar";
            avatar.setAttribute("aria-hidden", "true");

            var fallbackIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            fallbackIcon.setAttribute("viewBox", "0 0 24 24");
            fallbackIcon.setAttribute("focusable", "false");
            var fallbackPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
            fallbackPath.setAttribute("d", "M12 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8ZM5 21a7 7 0 0 1 14 0H5Z");
            fallbackIcon.appendChild(fallbackPath);
            avatar.appendChild(fallbackIcon);

            if (artist.avatar) {
                try {
                    var avatarUrl = new URL(artist.avatar, document.baseURI);
                    if (avatarUrl.protocol !== "http:" &&
                        avatarUrl.protocol !== "https:" &&
                        avatarUrl.protocol !== "file:") {
                        throw new Error("Artist avatar paths must use HTTP or HTTPS.");
                    }

                    var image = document.createElement("img");
                    image.className = "wm-lightbox-author-avatar-image";
                    image.alt = "";
                    image.hidden = true;
                    image.addEventListener("load", function () {
                        image.hidden = false;
                        fallbackIcon.style.display = "none";
                    });
                    image.addEventListener("error", function () {
                        console.error("Could not load the artist profile image:", avatarUrl.href);
                    });
                    image.src = avatarUrl.href;
                    avatar.appendChild(image);
                } catch (error) {
                    console.error("Could not use the artist profile image path:", artist.avatar, error);
                }
            }

            var platform = getArtistSocialPlatform(artist.url);
            if (platform) {
                var badge = document.createElement("span");
                badge.className = "wm-lightbox-author-platform is-" + platform;
                badge.setAttribute("aria-hidden", "true");

                var platformIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
                platformIcon.setAttribute("viewBox", "0 0 24 24");
                platformIcon.setAttribute("focusable", "false");

                if (platform === "instagram") {
                    var camera = document.createElementNS("http://www.w3.org/2000/svg", "rect");
                    camera.setAttribute("x", "3");
                    camera.setAttribute("y", "3");
                    camera.setAttribute("width", "18");
                    camera.setAttribute("height", "18");
                    camera.setAttribute("rx", "5");
                    camera.setAttribute("fill", "none");
                    camera.setAttribute("stroke", "currentColor");
                    camera.setAttribute("stroke-width", "2");
                    var lens = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                    lens.setAttribute("cx", "12");
                    lens.setAttribute("cy", "12");
                    lens.setAttribute("r", "4");
                    lens.setAttribute("fill", "none");
                    lens.setAttribute("stroke", "currentColor");
                    lens.setAttribute("stroke-width", "2");
                    var flash = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                    flash.setAttribute("cx", "18");
                    flash.setAttribute("cy", "6");
                    flash.setAttribute("r", "1.25");
                    flash.setAttribute("fill", "currentColor");
                    platformIcon.appendChild(camera);
                    platformIcon.appendChild(lens);
                    platformIcon.appendChild(flash);
                } else {
                    var platformPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
                    var platformPaths = {
                        threads: "M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z",
                        x: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.8 5.8 22H2.6l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z",
                        youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12s0-3.9-.5-5.8ZM9.5 15.6V8.4l6.3 3.6-6.3 3.6Z",
                        tiktok: "M14 3v11.2a4.2 4.2 0 1 1-3.4-4.1M14 3c.6 3.2 2.5 5.1 5.5 5.5"
                    };
                    platformPath.setAttribute("d", platformPaths[platform]);
                    if (platform === "youtube") {
                        platformPath.setAttribute("fill-rule", "evenodd");
                    } else if (platform === "x") {
                        platformPath.setAttribute("transform", "translate(-0.5 0)");
                    } else if (platform === "tiktok") {
                        platformPath.setAttribute("transform", "translate(-0.55 1.29)");
                    }
                    platformIcon.appendChild(platformPath);
                }

                badge.appendChild(platformIcon);
                avatar.appendChild(badge);
            }

            return avatar;
        }

        function renderArtworkAuthors(artists) {
            artworkAuthorsMenu.textContent = "";
            artworkArtist.hidden = artists.length === 0;
            artworkAuthorsToggle.setAttribute(
                "aria-label",
                artworkAuthorsLabel + (artists.length ? " (" + artists.length + ")" : "")
            );
            setArtworkAuthorsMenuOpen(false);

            var title = document.createElement("h3");
            title.className = "wm-lightbox-authors-title";
            title.setAttribute("role", "presentation");
            title.textContent = isEnglishPage ? "Artwork authors" : "Autorzy pracy";
            artworkAuthorsMenu.appendChild(title);

            artists.forEach(function (artist) {
                var artistItem = document.createElement(artist.url ? "a" : "div");
                artistItem.className = "wm-lightbox-author-item";
                artistItem.setAttribute("role", "menuitem");
                artistItem.tabIndex = 0;
                if (artist.url) {
                    try {
                        var artistUrl = new URL(artist.url);
                        if (artistUrl.protocol !== "http:" && artistUrl.protocol !== "https:") {
                            throw new Error("Artist profile URLs must use HTTP or HTTPS.");
                        }
                        artistItem.href = artistUrl.href;
                        artistItem.target = "_blank";
                        artistItem.rel = "noopener noreferrer";
                    } catch (error) {
                        console.error("Could not use the artist profile URL:", artist.url, error);
                        artistItem = document.createElement("div");
                        artistItem.className = "wm-lightbox-author-item";
                        artistItem.setAttribute("role", "menuitem");
                        artistItem.tabIndex = 0;
                    }
                }

                var authorInfo = document.createElement("span");
                authorInfo.className = "wm-lightbox-author-info";

                var name = document.createElement("span");
                name.className = "wm-lightbox-author-name";
                name.textContent = artist.name;
                authorInfo.appendChild(name);
                if (artist.handle) {
                    var handle = document.createElement("span");
                    handle.className = "wm-lightbox-author-handle";
                    handle.textContent = artist.handle.charAt(0) === "@" ? artist.handle : "@" + artist.handle;
                    authorInfo.appendChild(handle);
                }
                if (artist.role) {
                    var role = document.createElement("span");
                    role.className = "wm-lightbox-author-role";
                    role.textContent = artist.role;
                    authorInfo.appendChild(role);
                }
                artistItem.appendChild(createAuthorAvatar(artist));
                artistItem.appendChild(authorInfo);
                artworkAuthorsMenu.appendChild(artistItem);
            });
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
            var isDesktopStrip = artworkThumbnailsEnabled &&
                !artworkThumbnailStrip.hidden &&
                isDesktopArtworkFullscreen();
            if (isDesktopStrip) {
                artworkMeta.insertBefore(artworkThumbnailStrip, artworkCounterControl);
            } else {
                artworkPost.appendChild(artworkThumbnailStrip);
            }
            artworkMeta.classList.toggle("has-thumbnail-strip", isDesktopStrip);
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

            artworkMeta.appendChild(artworkCounterControl);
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
            if (artworkCounterControl.contains(event.target)) {
                return;
            }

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

            if (artworkCounterControl.contains(event.target)) {
                return;
            }

            event.preventDefault();
            var scaleStep = event.deltaY < 0 ? 1.18 : 1 / 1.18;
            setArtworkZoom(artworkZoomScale * scaleStep, event.clientX, event.clientY);
        }

        function handleArtworkDoubleClick(event) {
            if (!artworkDialog.open ||
                artworkCounterControl.contains(event.target) ||
                Date.now() - lastArtworkTouchTime < 650) {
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
            setArtworkCounterMenuOpen(false);
            activeArtworkIndex = (index + artworkPosts.length) % artworkPosts.length;
            artworkCounterInput.max = String(artworkPosts.length);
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
            renderArtworkAuthors(post.artists);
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

            setArtworkCounterMenuOpen(false);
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
            positionArtworkCounterMenu();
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
            var isDesktopArtworkViewport = !window.matchMedia("(max-width: 1024px)").matches;
            window.addEventListener("resize", function () {
                positionArtworkCounterMenu();
                var isDesktopViewport = !window.matchMedia("(max-width: 1024px)").matches;
                if (isDesktopViewport !== isDesktopArtworkViewport) {
                    isDesktopArtworkViewport = isDesktopViewport;
                    updateArtworkThumbnailPosition();
                }
                positionArtworkCounter();
                updateArtworkDescriptionMode();
            });
            window.addEventListener("orientationchange", function () {
                window.setTimeout(positionArtworkCounterMenu, 50);
                window.setTimeout(positionArtworkCounterMenu, 250);
                window.setTimeout(function () {
                    positionArtworkCounter();
                    updateArtworkThumbnailPosition();
                    if (artworkDialog.open) {
                        fitArtworkPreview();
                    }
                }, 50);
            });
            if (window.visualViewport) {
                window.visualViewport.addEventListener("resize", positionArtworkCounterMenu);
                window.visualViewport.addEventListener("scroll", positionArtworkCounterMenu);
            }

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

            artworkCounter.addEventListener("click", function () {
                var isOpen = artworkCounter.getAttribute("aria-expanded") !== "true";
                if (isOpen) {
                    setArtworkMenuOpen(false);
                    setArtworkAuthorsMenuOpen(false);
                }
                setArtworkCounterMenuOpen(isOpen);
            });

            artworkCounterInput.addEventListener("input", function () {
                artworkCounterInput.setCustomValidity("");
            });
            artworkCounterInput.addEventListener("focus", positionArtworkCounterMenu);
            artworkCounterInput.addEventListener("blur", function () {
                window.requestAnimationFrame(positionArtworkCounterMenu);
            });

            artworkCounterStepButtons.forEach(function (stepButton) {
                stepButton.addEventListener("click", function () {
                    var minimum = Number(artworkCounterInput.min);
                    var maximum = Number(artworkCounterInput.max);
                    var current = Number(artworkCounterInput.value);
                    if (!Number.isFinite(current)) {
                        current = minimum;
                    }

                    var step = Number(stepButton.dataset.counterStep);
                    var next = Math.max(minimum, Math.min(maximum, Math.trunc(current + step)));
                    artworkCounterInput.value = String(next);
                    artworkCounterInput.setCustomValidity("");
                });
            });

            artworkCounterForm.addEventListener("submit", function (event) {
                event.preventDefault();
                var requestedNumber = Number(artworkCounterInput.value);
                if (!Number.isInteger(requestedNumber) ||
                    requestedNumber < 1 ||
                    requestedNumber > artworkPosts.length) {
                    artworkCounterInput.setCustomValidity(isEnglishPage
                        ? "Enter a number from 1 to " + artworkPosts.length + "."
                        : "Wpisz numer od 1 do " + artworkPosts.length + ".");
                    artworkCounterInput.reportValidity();
                    return;
                }

                artworkCounterInput.setCustomValidity("");
                navigateToArtworkCounterIndex(requestedNumber - 1);
            });

            document.addEventListener("click", function (event) {
                if (!artworkCounterMenu.hidden &&
                    !artworkCounterControl.contains(event.target) &&
                    !artworkCounterMenu.contains(event.target)) {
                    setArtworkCounterMenuOpen(false);
                }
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

            artworkAuthorsToggle.addEventListener("click", function () {
                var isOpen = artworkAuthorsToggle.getAttribute("aria-expanded") !== "true";
                if (isOpen) {
                    setArtworkMenuOpen(false);
                    setArtworkCounterMenuOpen(false);
                }
                setArtworkAuthorsMenuOpen(isOpen);
                if (isOpen) {
                    var firstAuthorItem = artworkAuthorsMenu.querySelector('[role="menuitem"]');
                    if (firstAuthorItem) {
                        firstAuthorItem.focus();
                    }
                }
            });

            artworkAuthorsMenu.addEventListener("keydown", function (event) {
                var authorItems = Array.from(artworkAuthorsMenu.querySelectorAll('[role="menuitem"]'));
                var currentIndex = authorItems.indexOf(document.activeElement);
                var nextIndex = currentIndex;
                if (event.key === "ArrowDown") {
                    nextIndex = (currentIndex + 1) % authorItems.length;
                } else if (event.key === "ArrowUp") {
                    nextIndex = (currentIndex - 1 + authorItems.length) % authorItems.length;
                } else if (event.key === "Home") {
                    nextIndex = 0;
                } else if (event.key === "End") {
                    nextIndex = authorItems.length - 1;
                } else {
                    return;
                }

                if (authorItems.length) {
                    event.preventDefault();
                    authorItems[nextIndex].focus();
                }
            });

            document.addEventListener("click", function (event) {
                if (!artworkAuthorsMenu.hidden &&
                    !artworkAuthorsMenu.contains(event.target) &&
                    !artworkAuthorsToggle.contains(event.target)) {
                    setArtworkAuthorsMenuOpen(false);
                }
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
                    if (!artworkAuthorsMenu.hidden) {
                        setArtworkAuthorsMenuOpen(false);
                        artworkAuthorsToggle.focus();
                        return;
                    }
                    if (!artworkCounterMenu.hidden) {
                        setArtworkCounterMenuOpen(false);
                        artworkCounter.focus();
                        return;
                    }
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
                    if (artworkCounterMenu.contains(event.target)) {
                        return;
                    }
                    event.preventDefault();
                    showArtworkPost(activeArtworkIndex - 1, true);
                } else if (event.key === "ArrowRight") {
                    if (artworkCounterMenu.contains(event.target)) {
                        return;
                    }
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