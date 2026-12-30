// src/feature/dashboard/quotation/components/versions/QuotationVersionPricingFields.tsx
"use client";

import { Input } from "@/src/components/ui/input";
import { FormField, FormSection } from "@/src/feature/common/components/form";

export type QuotationVersionPricingValues = {
    currency: string;
    discountAmount: string;
    shippingCost: string;
    taxAmount: string;
    paymentTerms: string;
    deliveryTerms: string;
    notes: string;
};

type QuotationVersionPricingFieldsProps = {
    values: QuotationVersionPricingValues;
    onChange: (patch: Partial<QuotationVersionPricingValues>) => void;
};

export function QuotationVersionPricingFields({
    values,
    onChange,
}: QuotationVersionPricingFieldsProps) {
    return (
        <FormSection
            title="Pricing & Terms"
            description="Configure currency, order-level adjustments, and commercial terms."
        >
            <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <FormField label="Currency (ISO)">
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                required
                                maxLength={3}
                                value={values.currency}
                                onChange={(e) =>
                                    onChange({
                                        currency: e.target.value.toUpperCase(),
                                    })
                                }
                                placeholder="USD"
                            />
                        )}
                    </FormField>

                    <FormField label="Order Discount">
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                type="number"
                                step="0.01"
                                min="0"
                                value={values.discountAmount}
                                onChange={(e) =>
                                    onChange({ discountAmount: e.target.value })
                                }
                            />
                        )}
                    </FormField>

                    <FormField label="Shipping Cost">
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                type="number"
                                step="0.01"
                                min="0"
                                value={values.shippingCost}
                                onChange={(e) =>
                                    onChange({ shippingCost: e.target.value })
                                }
                            />
                        )}
                    </FormField>

                    <FormField label="Tax Amount">
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                type="number"
                                step="0.01"
                                min="0"
                                value={values.taxAmount}
                                onChange={(e) =>
                                    onChange({ taxAmount: e.target.value })
                                }
                            />
                        )}
                    </FormField>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Payment Terms">
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                maxLength={2000}
                                value={values.paymentTerms}
                                onChange={(e) =>
                                    onChange({ paymentTerms: e.target.value })
                                }
                                placeholder="e.g. 30% deposit, 70% before shipment"
                            />
                        )}
                    </FormField>

                    <FormField label="Delivery Terms">
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                maxLength={2000}
                                value={values.deliveryTerms}
                                onChange={(e) =>
                                    onChange({ deliveryTerms: e.target.value })
                                }
                                placeholder="e.g. FOB Guangzhou, 25 days"
                            />
                        )}
                    </FormField>
                </div>

                <FormField label="Notes">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            maxLength={5000}
                            value={values.notes}
                            onChange={(e) =>
                                onChange({ notes: e.target.value })
                            }
                            placeholder="Optional quotation notes..."
                        />
                    )}
                </FormField>
            </div>
        </FormSection>
    );
}