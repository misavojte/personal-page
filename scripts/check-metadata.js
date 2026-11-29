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
function checkFileForMetadata(filePath, routesDir) {
	const content = fs.readFileSync(filePath, 'utf8');

	// Look for metadata patterns
	const hasMetadataObject = /metadata:\s*{[\s\S]*?title\s*:/s.test(content);
	const hasMetadataImport = /import[\s\S]*?\{?\s*metadata\s*\}?[\s\S]*?from/s.test(content);
	const hasValidateMetadata = /validatePageMetadata\(/s.test(content);
	// Allow Svelte-only reactive metadata via store helper
	const hasSetPageMetadata = /setPageMetadata\(/s.test(content);

	const relativePath = path.relative(routesDir, filePath);
	const routeDir = path.dirname(relativePath);

	return {
		hasMetadata:
			hasMetadataObject || hasMetadataImport || hasValidateMetadata || hasSetPageMetadata,
		absolutePath: filePath,
		relativePath,
		routeDir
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
	console.log(`${colors.cyan}Checking page routes for metadata definitions...${colors.reset}\n`);

	const pageFiles = await getAllPageFiles();
	const results = pageFiles.map((fp) => checkFileForMetadata(fp, routesDir));

	// Group by route directory; a route is OK if any of its files declare metadata
	const groups = new Map();
	for (const r of results) {
		if (!groups.has(r.routeDir)) {
			groups.set(r.routeDir, {
				routeDir: r.routeDir,
				files: [],
				hasMetadata: false,
				metadataFiles: []
			});
		}
		const group = groups.get(r.routeDir);
		group.files.push(r);
		if (r.hasMetadata) {
			group.hasMetadata = true;
			group.metadataFiles.push(r);
		}
	}

	const groupArray = Array.from(groups.values());
	const routesWithMetadata = groupArray.filter((g) => g.hasMetadata);
	const routesWithoutMetadata = groupArray.filter((g) => !g.hasMetadata);

	// Print results (one line per route)
	console.log(`${colors.green}Routes with metadata (${routesWithMetadata.length}):${colors.reset}`);
	routesWithMetadata.forEach((g) => {
		// Prefer to show the TS/JS file that declared metadata; otherwise show the first file
		const representative =
			g.metadataFiles.find((f) => /\+page\.(ts|js)$/.test(f.relativePath)) || g.metadataFiles[0];
		const show = representative ? representative.relativePath : g.files[0].relativePath;
		console.log(`  ✅ ${show}`);
	});

	console.log(
		`\n${colors.red}Routes without metadata (${routesWithoutMetadata.length}):${colors.reset}`
	);
	routesWithoutMetadata.forEach((g) => {
		// Show the route directory for clarity
		console.log(`  ❌ ${g.routeDir}`);
	});

	// Summary by routes (not files)
	const totalRoutes = groupArray.length;
	const percentComplete =
		totalRoutes === 0 ? 100 : Math.round((routesWithMetadata.length / totalRoutes) * 100);

	console.log(`\n${colors.cyan}Summary:${colors.reset}`);
	console.log(`  Total routes: ${totalRoutes}`);
	console.log(`  Routes with metadata: ${routesWithMetadata.length} (${percentComplete}%)`);
	console.log(
		`  Routes without metadata: ${routesWithoutMetadata.length} (${100 - percentComplete}%)`
	);

	if (routesWithoutMetadata.length > 0) {
		console.log(
			`\n${colors.yellow}Action needed:${colors.reset} Add metadata to the routes listed above.`
		);
		process.exit(1);
	} else {
		console.log(`\n${colors.green}All routes have metadata defined! 🎉${colors.reset}`);
		process.exit(0);
	}
}

main().catch((error) => {
	console.error(`${colors.red}Error:${colors.reset}`, error);
	process.exit(1);
});
