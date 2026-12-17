// Shop 数据契约生成器（R0-7，方案 §9.5）。
// 真源：examples/data/*.json + examples/data/scenarios/*.json（相对路径升序）。
// 产物：examples/data.generated.uts 与 examples/mock/index.uts，均以 `// sha256: <hash>` 开头。
// 生成物禁止手改；二次运行 sha 不变。输出固定：GEN entities=<n> scenarios=<n> bytes=<n> sha=<前 8 位>。
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const HERE = import.meta.dirname
const SHOP = path.resolve(process.argv[2] ?? path.join(HERE, '../../../common/shop'))
const EXAMPLES = path.join(SHOP, 'examples')
const DATA = path.join(EXAMPLES, 'data')
const SCEN = path.join(DATA, 'scenarios')
const OUT_DATA = path.join(EXAMPLES, 'data.generated.uts')
const OUT_INDEX = path.join(EXAMPLES, 'mock', 'index.uts')

function jsonFiles(dir) {
	if (!fs.existsSync(dir)) { return [] }
	return fs.readdirSync(dir, { withFileTypes: true })
		.filter((ent) => ent.isFile() && ent.name.endsWith('.json'))
		.map((ent) => ent.name)
		.sort()
}

function pascal(stem) {
	return stem.split('-').map((part) => (part.length > 0 ? part[0].toUpperCase() + part.slice(1) : part)).join('')
}

// region-sample.json 是 D4 的地区树样例，不是契约实体（推进表 §2 文件所有权注）。
const entities = jsonFiles(DATA).filter((name) => name !== 'region-sample.json')
const scenarios = jsonFiles(SCEN)
const inputs = [
	...entities.map((name) => ({ rel: name, abs: path.join(DATA, name) })),
	...scenarios.map((name) => ({ rel: 'scenarios/' + name, abs: path.join(SCEN, name) }))
]
inputs.sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0))

const hash = crypto.createHash('sha256')
const dataObject = {}
for (const input of inputs) {
	const raw = fs.readFileSync(input.abs, 'utf8')
	hash.update(input.rel + '\n' + raw)
	dataObject[input.rel.replace(/\.json$/, '')] = JSON.parse(raw)
}
const sha = hash.digest('hex')

const dataJson = JSON.stringify(dataObject)
const escaped = dataJson.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${')
const dataContent = '// sha256: ' + sha + '\nexport const shopDataJson: string = `' + escaped + '`\n'

function objectRootFns(stem) {
	const name = pascal(stem)
	const key = stem
	return [
		'export function mock' + name + '(): UTSJSONObject {',
		'\tconst all = JSON.parseObject(shopDataJson)!',
		"\treturn all.getJSON('" + key + "')!",
		'}',
		'',
		// 列表函数刻意返回 Array<any>（=UTSArray<Any>），不收窄成 UTSJSONObject[]：Kotlin 泛型不协变，
		// 收窄后 UTSArray<UTSJSONObject> 赋给演示页的 Array<any> 变量/组件 props 必报
		// “Assignment type mismatch / Return type mismatch”（2026-11-04 App 编译实测 4 处）。
		'export function mock' + name + 'List(count: number = 6): Array<any> {',
		'\tconst all = JSON.parseObject(shopDataJson)!',
		"\tconst base = all.getJSON('" + key + "')!",
		'\tconst out: Array<any> = []',
		"\tconst origId = base.getString('id')!",
		'\tfor (let i = 0; i < count; i++) {',
		'\t\tconst item = JSON.parseObject(JSON.stringify(base))!',
		"\t\titem.set('id', origId + '-' + i.toString())",
		'\t\tout.push(item)',
		'\t}',
		'\treturn out',
		'}',
		''
	]
}

function arrayRootFns(stem) {
	const name = pascal(stem)
	const key = stem
	return [
		'export function mock' + name + '(): Array<any> {',
		'\tconst all = JSON.parseObject(shopDataJson)!',
		"\treturn all.getArray<any>('" + key + "')!",
		'}',
		''
	]
}

function variantFn(stem, variant, isArray) {
	const name = pascal(stem) + variant[0].toUpperCase() + variant.slice(1)
	const key = 'scenarios/' + stem + '.' + variant
	const type = isArray ? 'Array<any>' : 'UTSJSONObject'
	const getter = isArray ? 'getArray' : 'getJSON'
	return [
		'export function mock' + name + '(): ' + type + ' {',
		'\tconst all = JSON.parseObject(shopDataJson)!',
		'// #ifdef WEB || MP',
		'\tconst table = all.toMap()',
		"\treturn table.get('" + key + "') as " + type,
		'// #endif',
		'// #ifdef APP',
		"\treturn all." + getter + (isArray ? '<any>' : '') + "('" + key + "')!",
		'// #endif',
		'}',
		''
	]
}

// 台账 219 的处置写在 variantFn 里（按端内联，不用 helper）：helper 里的 `all.getArray(key)!`
// 在 App(Kotlin) 侧推断不出泛型实参，必报 Return type mismatch；而同样的表达式在函数体里
// 用字面量键直返就能过。故整体避开 helper，让 App 分支与改动前逐字相同。

const indexLines = []
indexLines.push('// sha256: ' + sha)
indexLines.push("import { shopDataJson } from '../data.generated.uts'")
indexLines.push('export const shopMockEntityCount: number = ' + entities.length)
if (entities.length > 0) { indexLines.push('') }
for (const name of entities) {
	const stem = name.replace(/\.json$/, '')
	const isArray = fs.readFileSync(path.join(DATA, name), 'utf8').trimStart().startsWith('[')
	if (isArray) {
		indexLines.push(...arrayRootFns(stem))
	} else {
		indexLines.push(...objectRootFns(stem))
	}
	for (const variant of ['empty', 'boundary', 'error']) {
		indexLines.push(...variantFn(stem, variant, isArray))
	}
}
while (indexLines.length > 0 && indexLines[indexLines.length - 1] === '') { indexLines.pop() }
const indexContent = indexLines.join('\n') + '\n'

function writeReplace(file, content) {
	fs.mkdirSync(path.dirname(file), { recursive: true })
	const tmp = file + '.tmp'
	fs.writeFileSync(tmp, content)
	fs.renameSync(tmp, file)
}

writeReplace(OUT_DATA, dataContent)
writeReplace(OUT_INDEX, indexContent)

console.log('GEN entities=' + entities.length + ' scenarios=' + scenarios.length + ' bytes=' + Buffer.byteLength(dataContent) + ' sha=' + sha.slice(0, 8))
