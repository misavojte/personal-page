// Define custom type for breadcrumb items
export interface BreadcrumbItem {
	label: string;
	href?: string;
}

// Define page metadata structure
export interface PageMetadata {
	title: string; // Mandatory title for all pages
	breadcrumbName?: string; // Optional alternative name to use in breadcrumbs
	description?: string; // Optional meta description
	canonical?: string; // Optional canonical URL override
}
