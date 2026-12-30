import { ProductLifecycleAction } from "@/src/feature/dashboard/catalog/types/product-lifecycle.types";

function segment(value: string): string {
    return encodeURIComponent(value);
}

function normalizeServerPath(path: string, prefix: "/api/server/public" | "/api/server/admin"): string {
    if (path.startsWith("/")) return path;
    const cleaned = path.replace(/^\/+/, "");
    return `${prefix}/${cleaned}`;
}

export function resolvePublicApiUrl(path: string): string {
    return normalizeServerPath(path, "/api/server/public");
}

export const ADMIN_ENDPOINTS = {
    auth: {
        me: "auth/me",
        meProfile: "auth/me/profile",
        meAvatar: "auth/me/avatar",
        refresh: "auth/refresh",
        login: "auth/login",
        logout: "auth/logout",

        initialMfaSetup: "auth/initial-mfa-setup",
        resendInitialMfaSetup: "auth/initial-mfa-setup/resend",

        totpEnroll: "auth/initial-mfa-setup/totp/enroll",
        totpVerify: "auth/initial-mfa-setup/totp/verify",

        passkeyRegistrationOptions:
            "auth/mfa/passkey/registration/options",
        passkeyRegistrationVerify:
            "auth/mfa/passkey/registration/verify",

        passkeyLoginOptions: "auth/login/passkey/options",
        passkeyLoginVerify: "auth/login/passkey/verify",

        recoveryCodeLoginVerify:
            "auth/login/recovery-code/verify",

        totpLoginVerify: "auth/login/totp/verify",


        // Inside ADMIN_ENDPOINTS.auth
        stepUpOptions: "auth/step-up/options",
        recoveryCodesRegenerate: "auth/recovery-codes/regenerate",
        sessions: "auth/sessions",
        session: (sessionId: string) => `auth/sessions/${segment(sessionId)}`,
        revokeOtherSessions: "auth/sessions/revoke-others",
        revokeAllSessions: "auth/sessions/revoke-all",
        passwordResetStepUpOptions: "auth/password-reset/step-up/options",

        forgotPassword: "auth/forgot-password",
        passwordResetVerify: "auth/password-reset/verify",
        resetPasswordVerify: "auth/reset-password/verify",
        passwordResetConfirm: "auth/password-reset/confirm",
        passwordChange: "auth/password/change",

        passkeyList: "auth/passkeys",
        passkeyRename: (credentialId: string) =>
            `auth/passkeys/${segment(credentialId)}`,
        passkeyRevoke: (credentialId: string) =>
            `auth/passkeys/${segment(credentialId)}/revoke`,
        passkeyAddOptions: "auth/passkeys/registration/options",
        passkeyAddVerify: "auth/passkeys/registration/verify",
        totpReplacementOptions: "auth/totp/replacement/options",
        totpReplacementVerify: "auth/totp/replacement/verify",
        totpRevoke: "auth/totp/revoke",
        auditLogs: "auth/audit-logs",
    },

    adminAccounts: {
        list: "auth/admin-accounts",
        detail: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}`,
        invite: "auth/admin-accounts",
        resendInvitation: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}/invitation/resend`,
        revokeInvitation: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}/invitation/revoke`,
        disable: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}/disable`,
        enable: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}/enable`,
        changeRole: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}/role`,
        revokeSessions: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}/sessions/revoke`,
        resetMfa: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}/mfa/reset`,
        delete: (adminUserId: string) =>
            `auth/admin-accounts/${segment(adminUserId)}/delete`,
    },

    adminInvitation: {
        validate: "auth/invitation/validate",
        accept: "auth/invitation/accept",
    },

    adminRoles: {
        list: "auth/roles",
        detail: (roleId: string) => `auth/roles/${segment(roleId)}`,
        permissions: (roleId: string) => `auth/roles/${segment(roleId)}/permissions`,
        availablePermissions: "auth/permissions",
    },

    media: {
        createUploadIntent: "media/uploads",
        confirmUpload: (mediaAssetId: string) =>
            `media/${segment(mediaAssetId)}/confirm`,
    },

    products: {
        list: "catalog/products",
        detail: (productId: string) =>
            `catalog/products/${segment(productId)}`,
        lifecycle: (action: ProductLifecycleAction) =>
            `catalog/products/${action}`,
    },
    attributes: {
        list: "catalog/attributes",
        detail: (attributeId: string) =>
            `catalog/attributes/${segment(attributeId)}`,
    },

    categories: {
        list: "catalog/categories",
        detail: (categoryId: string) =>
            `catalog/categories/${segment(categoryId)}`,
        active: "catalog/categories/active",
        productFormSchema: (categoryId: string) =>
            `catalog/categories/${segment(categoryId)}/product-form-schema`,
    },

    inquiries: {
        list: "inquiries",
        summary: "inquiries/summary",
        detail: (inquiryId: string) =>
            `inquiries/${segment(inquiryId)}`,
        updateStatus: (inquiryId: string) =>
            `inquiries/${segment(inquiryId)}/status`,
        assignment: (inquiryId: string) =>
            `inquiries/${segment(inquiryId)}/assignment`,
        restore: (inquiryId: string) =>
            `inquiries/${segment(inquiryId)}/restore`,
        attachmentDownload: (inquiryId: string, attachmentId: string) =>
            `/api/server/admin/inquiries/${segment(inquiryId)}/attachments/${segment(attachmentId)}/download`,
    },

    quotations: {
        list: "quotations",
        stats: "quotations/stats",
        create: "quotations",
        detail: (quotationId: string) =>
            `quotations/${segment(quotationId)}`,
        restore: (quotationId: string) =>
            `quotations/${segment(quotationId)}/restore`,
        send: (quotationId: string) =>
            `quotations/${segment(quotationId)}/send`,
        extendValidity: (quotationId: string) =>
            `quotations/${segment(quotationId)}/extend-validity`,
        cancel: (quotationId: string) =>
            `quotations/${segment(quotationId)}/cancel`,
        byInquiryId: (inquiryId: string) =>
            `quotations/inquiries/${segment(inquiryId)}/quotations`,
        versions: (quotationId: string) =>
            `quotations/${segment(quotationId)}/versions`,
        currentVersion: (quotationId: string) =>
            `quotations/${segment(quotationId)}/versions/current`,
        version: (quotationId: string, versionId: string) =>
            `quotations/${segment(quotationId)}/versions/${segment(versionId)}`,
        versionPdf: (quotationId: string, versionId: string) =>
            `quotations/${segment(quotationId)}/versions/${segment(versionId)}/pdf`,
        accessTokens: (quotationId: string) =>
            `quotations/${segment(quotationId)}/access-tokens`,
        accessToken: (quotationId: string, tokenId: string) =>
            `quotations/${segment(quotationId)}/access-tokens/${segment(tokenId)}`,
        activities: (quotationId: string) =>
            `quotations/${segment(quotationId)}/activity`,
    },

    reviews: {
        list: "reviews",
        stats: "reviews/stats",
        create: "reviews",
        reorder: "reviews/reorder",
        detail: (reviewId: string) =>
            `reviews/${segment(reviewId)}`,
        approve: (reviewId: string) =>
            `reviews/${segment(reviewId)}/approve`,
        reject: (reviewId: string) =>
            `reviews/${segment(reviewId)}/reject`,
        featured: (reviewId: string) =>
            `reviews/${segment(reviewId)}/featured`,
        restore: (reviewId: string) =>
            `reviews/${segment(reviewId)}/restore`,
    },

    faqs: {
        list: "faqs",
        categories: "faqs/categories",
        detail: (faqId: string) => `faqs/${segment(faqId)}`,
        create: "faqs",
        update: (faqId: string) => `faqs/${segment(faqId)}`,
        delete: (faqId: string) => `faqs/${segment(faqId)}`,
        restore: (faqId: string) => `faqs/${segment(faqId)}/restore`,
    },

    dashboard: {
        performance: "dashboard/performance",
        attention: "dashboard/attention",
        pipeline: "dashboard/pipeline",
        recent: "dashboard/recent",
        financial: "dashboard/financial",
        productPerformance: "dashboard/products",
        businessActivity: "dashboard/activity",
        overview: "dashboard/overview",
        products: "dashboard/overview/products",
        activity: "dashboard/overview/activity",
    },

    overview: {
        summary: "catalog/overview",
    },

    notifications: {
        list: "notifications",
        stats: "notifications/stats",
        detail: (notificationId: string) =>
            `notifications/${segment(notificationId)}`,
        recipients: (notificationId: string) =>
            `notifications/${segment(notificationId)}/recipients`,
        recipientStats: (notificationId: string) =>
            `notifications/${segment(notificationId)}/recipients/stats`,
        retryFailedRecipients: (notificationId: string) =>
            `notifications/${segment(notificationId)}/retry-failed`,
        emailOutbox: {
            list: "notifications/email-outbox",
            stats: "notifications/email-outbox/stats",
            detail: (emailOutboxId: string) =>
                `notifications/email-outbox/${segment(emailOutboxId)}`,
            retry: (emailOutboxId: string) =>
                `notifications/email-outbox/${segment(emailOutboxId)}/retry`,
        },
    },

    visitors: {
        overview: "visitors/overview",
        timeseries: "visitors/timeseries",
        topPages: "visitors/top-pages",
        referrers: "visitors/referrers",
        countries: "visitors/countries",
        devices: "visitors/devices",
        topProducts: "visitors/top-products",
        realtime: "visitors/realtime",
        sessions: "visitors/sessions",
        sessionDetail: (sessionId: string) =>
            `visitors/sessions/${segment(sessionId)}`,
    },

} as const;

export const PUBLIC_ENDPOINTS = {
    products: {
        list: "products",
        detail: (productId: string) => `products/${segment(productId)}`,
    },
    categories: {
        list: "categories",
    },
    inquiries: {
        create: "/api/server/public/inquiry",
        createAttachmentUpload: "/api/server/public/inquiry/attachments",
        confirmAttachmentUpload: (mediaAssetId: string) =>
            `/api/server/public/inquiry/attachments/${segment(mediaAssetId)}/confirm`,
    },

    chat: {
        create: "chat",
        feedback: (conversationId: string, messageId: string) =>
            `chat/conversations/${segment(conversationId)}/messages/${segment(messageId)}/feedback`,
    },

    faqs: {
        list: "faqs",
    },

    home: {
        featuredProducts: "home/featured-products",
    },

    reviews: {
        list: "reviews",
        summary: "reviews/summary",
    },

    quotations: {
        detail: (token: string) =>
            `quotations/${segment(token)}`,
        pdf: (token: string) =>
            `quotations/${segment(token)}/pdf`,
        accept: (token: string) =>
            `quotations/${segment(token)}/accept`,
        reject: (token: string) =>
            `quotations/${segment(token)}/reject`,
        changeRequests: (token: string) =>
            `quotations/${segment(token)}/change-requests`,
    },

    visitors: {
        recordPageView: "visitors/page-views",
    },


} as const;
