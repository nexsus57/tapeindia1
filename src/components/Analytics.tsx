
import { useEffect } from 'react';

const Analytics = () => {
    useEffect(() => {
        // Placeholder for analytics integration (e.g., Google Tag Manager)
        // You would replace 'GTM-XXXXXXX' with your actual GTM ID.
        const gtmId = localStorage.getItem('gtm_id'); // Example of getting it from storage
        
        if (gtmId && import.meta.env.PROD) {
            const script = document.createElement('script');
            script.innerHTML = `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${gtmId}');
            `;
            document.head.appendChild(script);

            const noscript = document.createElement('noscript');
            const iframe = document.createElement('iframe');
            iframe.src = `https://www.googletagmanager.com/ns.html?id=${gtmId}`;
            iframe.height = '0';
            iframe.width = '0';
            iframe.style.display = 'none';
            iframe.style.visibility = 'hidden';
            noscript.appendChild(iframe);
            document.body.insertBefore(noscript, document.body.firstChild);

            return () => {
                // Cleanup script and noscript tags if component unmounts
                if (document.head.contains(script)) {
                    document.head.removeChild(script);
                }
                if (document.body.contains(noscript)) {
                    document.body.removeChild(noscript);
                }
            }
        }
    }, []);

    return null;
};

export default Analytics;
