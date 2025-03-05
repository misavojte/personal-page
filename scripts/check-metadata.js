/**
 * A script to check all page files for proper metadata definitions
 * Run with: node scripts/check-metadata.js
 *
 * @type {module}
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as globModule from 'glob';
const glob = globModule.glob || globModule.default;

// Get the current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Colors for terminal output
const colors = {
	reset: '\x1b[0m',
	red: '\x1b[31m',
	green: '\x1b[32m',
	yellow: '\x1b[33m',
	blue: '\x1b[34m',
	magenta: '\x1b[35m',
	cyan: '\x1b[36m'
};

// Path to the routes directory
const routesDir = path.join(__dirname, '../src/routes');

// Function to check if a file contains metadata
function checkFileForMetadata(filePath) {
	const content = fs.readFileSync(filePath, 'utf8');

	// Look for metadata patterns
	const hasMetadataObject = /metadata:.*?{.*?title:/s.test(content);
	const hasMetadataImport = /import.*?metadata.*?from/s.test(content);
	const hasValidateMetadata = /validatePageMetadata\(/s.test(content);

	return {
		hasMetadata: hasMetadataObject || hasMetadataImport || hasValidateMetadata,
		filePath: filePath.replace(path.join(__dirname, '..'), '')
	};
}

// Function to get all page files in the routes directory
async function getAllPageFiles() {
	const pageFiles = await glob('**/*+page.{ts,js,svelte}', { cwd: routesDir });
	// In glob v7, we need to ensure pageFiles is treated as an array
	return Array.isArray(pageFiles)
		? pageFiles.map((file) => path.join(routesDir, file))
		: Object.keys(pageFiles).map((file) => path.join(routesDir, file));
}

// Main function
async function main() {
	console.log(`${colors.cyan}Checking page files for metadata definitions...${colors.reset}\n`);

	const pageFiles = await getAllPageFiles();
	const results = pageFiles.map(checkFileForMetadata);

	const pagesWithMetadata = results.filter((r) => r.hasMetadata);
	const pagesWithoutMetadata = results.filter((r) => !r.hasMetadata);

	// Print results
	console.log(`${colors.green}Pages with metadata (${pagesWithMetadata.length}):${colors.reset}`);
	pagesWithMetadata.forEach((r) => console.log(`  ✅ ${r.filePath}`));

	console.log(
		`\n${colors.red}Pages without metadata (${pagesWithoutMetadata.length}):${colors.reset}`
	);
	pagesWithoutMetadata.forEach((r) => console.log(`  ❌ ${r.filePath}`));

	// Print summary
	const total = pageFiles.length;
	const percentComplete = Math.round((pagesWithMetadata.length / total) * 100);

	console.log(`\n${colors.cyan}Summary:${colors.reset}`);
	console.log(`  Total page files: ${total}`);
	console.log(`  Pages with metadata: ${pagesWithMetadata.length} (${percentComplete}%)`);
	console.log(
		`  Pages without metadata: ${pagesWithoutMetadata.length} (${100 - percentComplete}%)`
	);

	if (pagesWithoutMetadata.length > 0) {
		console.log(
			`\n${colors.yellow}Action needed:${colors.reset} Add metadata to the pages listed above.`
		);
		process.exit(1); // Exit with error code
	} else {
		console.log(`\n${colors.green}All pages have metadata defined! 🎉${colors.reset}`);
		process.exit(0); // Exit successfully
	}
}

main().catch((error) => {
	console.error(`${colors.red}Error:${colors.reset}`, error);
	process.exit(1);
});
