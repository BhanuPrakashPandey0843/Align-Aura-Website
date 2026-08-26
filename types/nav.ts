export interface NavLink {
  label: string;
  href: string;
  description?: string;
  /**
   * When set, this link scrolls to an in-page section (by element id)
   * instead of navigating to a separate route. `href` is still provided
   * as a real "/#id" fallback for non-JS navigation and for linking in
   * from other pages (e.g. /contact).
   */
  sectionId?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
