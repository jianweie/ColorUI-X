// Shop OpenAPI 片段合并与本地 $ref 检查（R0-4）。
// 默认：按文件名升序合并 examples/openapi.fragments/*.json → examples/openapi.json。
// --check：不写盘，只解析 openapi.json（缺失时用片段在内存合并）的全部本地 $ref。
import fs from 'node:fs'
import path from 'node:path'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '../../../common/shop')
const FRAG_DIR = path.join(SHOP, 'examples', 'openapi.fragments')
const OUT = path.join(SHOP, 'examples', 'openapi.json')
const checkOnly = process.argv.includes('--check')
const METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace']

function isObject(value) {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function deepMerge(target, source) {
	for (const [key, value] of Object.entries(source)) {
		if (!(key in target)) { target[key] = value; continue }
		if (Array.isArray(target[key]) && Array.isArray(value)) { target[key] = target[key].concat(value); continue }
		if (isObject(target[key]) && isObject(value)) { deepMerge(target[key], value); continue }
		target[key] = value
	}
	return target
}

function loadFragments() {
	if (!fs.existsSync(FRAG_DIR)) { return [] }
	const names = fs.readdirSync(FRAG_DIR, { withFileTypes: true })
		.filter((ent) => ent.isFile() && ent.name.endsWith('.json'))
		.map((ent) => ent.name)
		.sort()
	const list = []
	for (const name of names) {
		const file = path.join(FRAG_DIR, name)
		try {
			list.push({ name, doc: JSON.parse(fs.readFileSync(file, 'utf8')) })
		} catch (e) {
			console.log('FAIL 片段不是合法 JSON：' + name + '：' + e.message)
			process.exit(1)
		}
	}
	return list
}

function mergeDocs(fragments) {
	const merged = {}
	for (const frag of fragments) { deepMerge(merged, frag.doc) }
	return merged
}

function countOperations(doc) {
	let count = 0
	for (const item of Object.values(doc.paths ?? {})) {
		if (!isObject(item)) { continue }
		for (const method of METHODS) {
			if (isObject(item[method])) { count++ }
		}
	}
	return count
}

function resolvePointer(ref, root) {
	if (!ref.startsWith('#/')) { return undefined }
	let cur = root
	for (const raw of ref.slice(2).split('/')) {
		const key = raw.replaceAll('~1', '/').replaceAll('~0', '~')
		if (cur == null || typeof cur !== 'object') { return undefined }
		cur = cur[key]
	}
	return cur
}

function collectRefs(node, at, out) {
	if (Array.isArray(node)) {
		for (let i = 0; i < node.length; i++) { collectRefs(node[i], at + '[' + i + ']', out) }
		return
	}
	if (!isObject(node)) { return }
	for (const [key, value] of Object.entries(node)) {
		if (key === '$ref' && typeof value === 'string' && value.startsWith('#/')) {
			out.push({ ref: value, at })
		} else {
			collectRefs(value, at + '.' + key, out)
		}
	}
}

function checkRefs(doc) {
	const refs = []
	collectRefs(doc, '$', refs)
	const broken = []
	for (const item of refs) {
		if (resolvePointer(item.ref, doc) === undefined) { broken.push(item) }
	}
	for (const item of broken) {
		console.log('BROKEN ' + item.ref + ' @ ' + item.at)
	}
	return { refs: refs.length, broken }
}

function writeJson(file, data) {
	const tmp = file + '.tmp'
	fs.mkdirSync(path.dirname(file), { recursive: true })
	fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n')
	fs.renameSync(tmp, file)
}

const fragments = loadFragments()

if (checkOnly) {
	let doc = {}
	if (fs.existsSync(OUT)) {
		doc = JSON.parse(fs.readFileSync(OUT, 'utf8'))
	} else {
		doc = mergeDocs(fragments)
	}
	const result = checkRefs(doc)
	if (result.broken.length > 0) { process.exit(1) }
	console.log('REFS ok refs=' + result.refs)
	process.exit(0)
}

const merged = mergeDocs(fragments)
const operations = countOperations(merged)
if (fragments.length > 0) { writeJson(OUT, merged) }
const result = checkRefs(merged)
console.log(`MERGED fragments=${fragments.length} operations=${operations}`)
process.exit(result.broken.length === 0 ? 0 : 1)
