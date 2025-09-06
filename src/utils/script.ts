import * as babelParser from '@babel/parser'
import * as t from '@babel/types'

/**
 * Извлекает props из вызова defineProps
 */
function extractPropsFromDefineProps(node: t.CallExpression): string[] {
  const args = node.arguments

  // 1. defineProps(['prop1', 'prop2'])
  if (args.length === 1 && t.isArrayExpression(args[0])) {
    return args[0].elements
      .filter((el): el is t.StringLiteral => t.isStringLiteral(el))
      .map((el: t.StringLiteral) => el.value)
  }

  // 2. defineProps({ prop: String, value: [Number, String] })
  if (args.length === 1 && t.isObjectExpression(args[0])) {
    return args[0].properties
      .filter((prop): prop is t.ObjectProperty => t.isObjectProperty(prop))
      .map((prop: t.ObjectProperty) => {
        if (t.isIdentifier(prop.key)) {
          return prop.key.name
        } else if (t.isStringLiteral(prop.key)) {
          return prop.key.value
        }
        return null
      })
      .filter((name): name is string => name !== null)
  }

  // 3. defineProps<{ prop: string }>() — TS тип
  if (node.typeParameters && node.typeParameters.params.length > 0) {
    const typeParam = node.typeParameters.params[0]
    if (t.isTSTypeLiteral(typeParam)) {
      return typeParam.members
        .filter((m): m is t.TSPropertySignature => t.isTSPropertySignature(m))
        .map((m: t.TSPropertySignature) => {
          if (t.isIdentifier(m.key)) return m.key.name
          if (t.isStringLiteral(m.key)) return m.key.value
          return null
        })
        .filter((name): name is string => name !== null)
    }
  }

  return []
}

/**
 * Извлекает имена всех импортированных идентификаторов из кода <script setup>
 */
export function findImportedIdentifiers(scriptContent: string, isScriptSetup?: boolean): string[] {
  if (!scriptContent?.trim()) return []

  try {
    const ast = babelParser.parse(scriptContent, {
      sourceType: 'module',
      plugins: ['typescript', 'decorators-legacy']
    })

    let isCompositionApi = false
    const identifiers: string[] = []
    const registeredComponents: string[] = []

    for (const node of ast.program.body) {
      if (node.type === 'ImportDeclaration') {
        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportSpecifier') {
            identifiers.push(specifier.local.name)
          } else if (specifier.type === 'ImportDefaultSpecifier') {
            identifiers.push(specifier.local.name)
          } else if (specifier.type === 'ImportNamespaceSpecifier') {
            identifiers.push(specifier.local.name)
          }
        }
      }
      if (t.isVariableDeclaration(node)) {
        for (const decl of node.declarations) {
          if (t.isIdentifier(decl.id)) {
            identifiers.push(decl.id.name)
          }
        }
      }

      // defineProps 
      let definePropsCallExpr: t.CallExpression | null = null

      // Вариант A: defineProps<...>() — ExpressionStatement
      if (t.isExpressionStatement(node) && t.isCallExpression(node.expression)) {
        if (t.isIdentifier(node.expression.callee) && node.expression.callee.name === 'defineProps') {
          definePropsCallExpr = node.expression
        }
      }
      // Вариант B: const x = defineProps<...>()
      else if (
        t.isVariableDeclaration(node) &&
        node.declarations.length === 1
      ) {
        const decl = node.declarations[0]
        if (
          t.isVariableDeclarator(decl) &&
          t.isCallExpression(decl.init) &&
          t.isIdentifier(decl.init.callee) &&
          decl.init.callee.name === 'defineProps'
        ) {
          definePropsCallExpr = decl.init
        }
      }

      if (definePropsCallExpr) {
        const propNames = extractPropsFromDefineProps(definePropsCallExpr)
        identifiers.push(...propNames)
      }

      // Options Api (Not Script Setup)
      if (
        t.isExportDefaultDeclaration(node) ||
        (t.isVariableDeclaration(node) &&
         node.declarations.some((d: t.VariableDeclarator) => t.isIdentifier(d.id) && d.id.name === 'component'))
      ) {
        let objExpr = null

        if (t.isExportDefaultDeclaration(node)) {
          if (t.isCallExpression(node.declaration)) {
            if (t.isIdentifier(node.declaration.callee) && node.declaration.callee.name === 'defineComponent') {
              objExpr = node.declaration.arguments[0]
            }
          } else if (t.isObjectExpression(node.declaration)) {
            objExpr = node.declaration
          }
        }

        if (!objExpr || !t.isObjectExpression(objExpr)) continue

        const componentsProp = objExpr.properties.find(
          (p): p is t.ObjectProperty =>
            t.isObjectProperty(p) &&
            t.isIdentifier(p.key) &&
            p.key.name === 'components'
        )

        if (componentsProp && t.isObjectExpression(componentsProp.value)) {
          for (const prop of componentsProp.value.properties) {
            if (t.isObjectProperty(prop) && t.isIdentifier(prop.key)) {
              registeredComponents.push(prop.key.name)
            }
          }
        }

        // Ищем setup в defineComponent({ ... })
        const setupNode = objExpr.properties.find((p: t.ObjectMethod | t.ObjectProperty | t.SpreadElement) => {
          return (
            (t.isObjectProperty(p) || t.isObjectMethod(p)) &&
            t.isIdentifier(p.key) &&
            p.key.name === 'setup'
          )
        })

        if (!setupNode) continue

        let returnStmt: t.ReturnStatement | null = null

        if (t.isObjectMethod(setupNode) && t.isBlockStatement(setupNode.body)) {
          returnStmt = setupNode.body.body.find((node: t.Statement) => t.isReturnStatement(node)) as t.ReturnStatement || null
        } else if (
          t.isObjectProperty(setupNode) &&
          (t.isFunctionExpression(setupNode.value) || t.isArrowFunctionExpression(setupNode.value))
        ) {
          const fnBody = setupNode.value.body
          if (t.isBlockStatement(fnBody)) {
            returnStmt = fnBody.body.find((node: t.Statement) => t.isReturnStatement(node)) as t.ReturnStatement || null
          }
        }

        // Извлекаем имена из return { A, B }
        if (returnStmt && t.isObjectExpression(returnStmt.argument)) {
          for (const prop of returnStmt.argument.properties) {
            if (t.isObjectProperty(prop) && t.isIdentifier(prop.key)) {
              registeredComponents.push(prop.key.name)
            }
          }
        }
      }
    }

    return !isScriptSetup || isCompositionApi ? registeredComponents : identifiers
  } catch (e: any) {
    console.warn('⚠️ Ошибка парсинга скрипта:', e.message)
    return []
  }
}