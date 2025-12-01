document.addEventListener('DOMContentLoaded', function () {
    // Check if pdfjsLib is loaded and container exists
    const container = document.getElementById('pdf-render-container');
    if (typeof pdfjsLib !== 'undefined' && container) {
        // Set worker source
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'js/pdf.worker.min.js';

        const url = 'Speisekarte.pdf';

        const loadingTask = pdfjsLib.getDocument(url);
        loadingTask.promise.then(function (pdf) {
            console.log('PDF loaded with ' + pdf.numPages + ' pages');

            // Loop through all pages
            // We use a promise chain or async/await to ensure order if needed, 
            // but for side-by-side simple appending is usually fine if they render fast enough.
            // To be safe, let's just loop.
            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                pdf.getPage(pageNum).then(function (page) {
                    console.log('Page ' + pageNum + ' loaded');

                    // Determine scale based on container width? 
                    // For now, let's pick a reasonable scale.
                    // If we want side-by-side, we might want them to fit.
                    // Let's assume desktop view.
                    const scale = 1.5;
                    const viewport = page.getViewport({ scale: scale });

                    // Create wrapper for canvas to control layout if needed
                    const wrapper = document.createElement('div');
                    wrapper.className = 'pdf-page-wrapper';

                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;
                    canvas.className = 'pdf-page-canvas';

                    wrapper.appendChild(canvas);

                    // We need to insert in order. Since promises resolve async, 
                    // we should create the elements first or sort them.
                    // Simple hack: create placeholders first? 
                    // Or just append. Usually page 1 loads faster. 
                    // Let's rely on appending for now, but strictly we should handle order.
                    // Better: create container divs for each page immediately.

                });
            }

            // Better approach for ordering:
            const promises = [];
            for (let i = 1; i <= pdf.numPages; i++) {
                promises.push(pdf.getPage(i));
            }

            Promise.all(promises).then(function (pages) {
                pages.forEach(function (page) {
                    const scale = 1.5;
                    const viewport = page.getViewport({ scale: scale });

                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;
                    canvas.className = 'pdf-page-canvas';

                    // Styling handled in CSS

                    container.appendChild(canvas);

                    const renderContext = {
                        canvasContext: context,
                        viewport: viewport
                    };
                    page.render(renderContext);
                });
            });

        }, function (reason) {
            console.error(reason);
            container.innerHTML = '<p class="text-center">Das Menü konnte nicht geladen werden. <a href="Speisekarte.pdf">PDF herunterladen</a></p>';
        });
    }
});
