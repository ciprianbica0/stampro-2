.PHONY: version patch minor major

# Helper script to increment version
define increment_version
	@node -e "\
	const fs = require('fs'); \
	const path = require('path'); \
	const pkgPath = './package.json'; \
	const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')); \
	const version = pkg.version.split('.'); \
	const major = parseInt(version[0]); \
	const minor = parseInt(version[1]); \
	const patch = parseInt(version[2]); \
	let newVersion; \
	if ('$(1)' === 'major') { \
		newVersion = (major + 1) + '.0.0'; \
	} else if ('$(1)' === 'minor') { \
		newVersion = major + '.' + (minor + 1) + '.0'; \
	} else if ('$(1)' === 'patch') { \
		newVersion = major + '.' + minor + '.' + (patch + 1); \
	} \
	pkg.version = newVersion; \
	fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n'); \
	console.log('Version bumped to: ' + newVersion); \
	const lockPath = './package-lock.json'; \
	if (fs.existsSync(lockPath)) { \
		const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8')); \
		lock.version = newVersion; \
		if (lock.packages && lock.packages['']) { \
			lock.packages[''].version = newVersion; \
		} \
		fs.writeFileSync(lockPath, JSON.stringify(lock, null, 2) + '\n'); \
		console.log('package-lock.json updated'); \
	} \
	"
endef



patch:
	$(call increment_version,patch)

minor:
	$(call increment_version,minor)

major:
	$(call increment_version,major)
