/**
 * Google Analytics Event Tracking Utilities
 * Use these functions to track user interactions across the site
 */

// TypeScript declarations for gtag
declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetId: string,
      config?: Record<string, any>
    ) => void;
    dataLayer?: any[];
  }
}

/**
 * Track calculator interactions
 * @param calculatorType - Type of calculator (e.g., 'salary_to_hourly')
 * @param action - Action performed (e.g., 'calculate', 'currency_change')
 * @param additionalParams - Additional parameters to track
 */
export const trackCalculatorEvent = (
  calculatorType: string,
  action: string,
  additionalParams?: Record<string, any>
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'calculator_interaction', {
      calculator_type: calculatorType,
      action: action,
      ...additionalParams,
    });
  }
};

/**
 * Track when a calculation is performed
 * @param calculatorType - Type of calculator
 * @param inputs - Input values (sanitized - no personal data)
 */
export const trackCalculation = (
  calculatorType: string,
  inputs: Record<string, any>
) => {
  // Remove any potentially sensitive data, only track types/ranges
  const sanitizedInputs = {
    currency: inputs.currency,
    has_all_required_fields: Object.keys(inputs).length > 0,
  };

  trackCalculatorEvent(calculatorType, 'calculate', sanitizedInputs);
};

/**
 * Track currency selection changes
 * @param calculatorType - Type of calculator
 * @param currency - Selected currency (USD, EUR, GBP)
 */
export const trackCurrencyChange = (
  calculatorType: string,
  currency: string
) => {
  trackCalculatorEvent(calculatorType, 'currency_change', { currency });
};

/**
 * Track navigation to calculator pages
 * @param calculatorType - Type of calculator being accessed
 */
export const trackCalculatorView = (calculatorType: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_view', {
      page_title: `${calculatorType} Calculator`,
      calculator_type: calculatorType,
    });
  }
};

/**
 * Track outbound link clicks
 * @param url - Destination URL
 * @param linkText - Text of the link clicked
 */
export const trackOutboundLink = (url: string, linkText?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'click', {
      event_category: 'outbound_link',
      event_label: url,
      link_text: linkText,
      link_url: url,
    });
  }
};

/**
 * Track form submissions (for contact page)
 * @param formName - Name of the form
 * @param success - Whether submission was successful
 */
export const trackFormSubmission = (formName: string, success: boolean) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_submission', {
      form_name: formName,
      success: success,
    });
  }
};

/**
 * Track errors
 * @param errorType - Type of error
 * @param errorMessage - Error message (sanitized)
 */
export const trackError = (errorType: string, errorMessage: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'exception', {
      description: errorMessage,
      error_type: errorType,
      fatal: false,
    });
  }
};
