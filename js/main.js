/**
 * Shared utilities for AquaSense AI pages.
 */

/**
 * Initialize a contact form with async submission, loading state, and
 * either a redirect or in-page success message on completion.
 *
 * @param {string} formId - The id attribute of the <form> element.
 * @param {Object} [options]
 * @param {string} [options.redirectUrl] - URL to navigate to on success.
 * @param {string} [options.successElementId] - Element to reveal on success
 *     (used when redirectUrl is not set).
 */
function initContactForm(formId, options) {
    options = options || {};
    var form = document.getElementById(formId);
    if (!form) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    var successEl = options.successElementId
        ? document.getElementById(options.successElementId)
        : null;
    var redirectUrl = options.redirectUrl || null;
    var defaultBtnText = submitBtn ? submitBtn.innerHTML : 'Send Message';

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        var data = new FormData(event.target);

        if (submitBtn) {
            submitBtn.innerHTML =
                '<i class="fa-solid fa-spinner animate-spin"></i> Sending...';
            submitBtn.disabled = true;
        }

        fetch(event.target.action, {
            method: form.method,
            body: data,
            headers: { Accept: 'application/json' },
        })
            .then(function (response) {
                if (response.ok) {
                    if (redirectUrl) {
                        window.location.href = redirectUrl;
                    } else if (successEl) {
                        form.classList.add('hidden');
                        successEl.classList.remove('hidden');
                    }
                } else {
                    throw new Error('Submission failed');
                }
            })
            .catch(function () {
                if (submitBtn) {
                    submitBtn.innerHTML = defaultBtnText;
                    submitBtn.disabled = false;
                }
                alert(
                    'Oops! There was a problem. Please check your internet and try again.'
                );
            });
    });
}

/**
 * Render the brand logo markup (droplet icon + name) into an element.
 * Eliminates copy-pasting the logo HTML across nav and footer.
 *
 * @param {string} containerId - The id of the container element.
 * @param {Object} [style]
 * @param {string} [style.iconColor]  - Tailwind text color class for the icon.
 * @param {string} [style.iconSize]   - Tailwind text size class for the icon.
 * @param {string} [style.textColor]  - Tailwind text color class for the name.
 * @param {string} [style.textSize]   - Tailwind text size class for the name.
 */
function renderBrandLogo(containerId, style) {
    style = style || {};
    var el = document.getElementById(containerId);
    if (!el) return;

    var config = (typeof SITE_CONFIG !== 'undefined') ? SITE_CONFIG : {};
    var brand = config.brand || {};

    var iconColor = style.iconColor || 'text-blue-600';
    var iconSize = style.iconSize || 'text-2xl';
    var textColor = style.textColor || 'text-green-800';
    var textSize = style.textSize || 'text-xl';

    el.innerHTML =
        '<i class="' + (brand.iconClass || 'fa-solid fa-droplet') + ' ' + iconColor + ' ' + iconSize + ' mr-2"></i>' +
        '<span class="' + textSize + ' font-bold ' + textColor + '">' + (brand.name || 'AquaSense AI') + '</span>';
}
