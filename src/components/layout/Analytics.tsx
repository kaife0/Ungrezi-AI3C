'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { SITE_CONFIG } from '@/config/site'
import { captureUtm } from '@/lib/utm'

const { metaPixelId, ga4MeasurementId } = SITE_CONFIG.integrations

export function Analytics() {
  useEffect(captureUtm, [])

  return (
    <>
      {ga4MeasurementId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`} />
          <Script id="ga4">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${ga4MeasurementId}')`}
          </Script>
        </>
      )}
      {metaPixelId && (
        <Script id="meta-pixel">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView')`}
        </Script>
      )}
    </>
  )
}
