// @ts-check
const eslint = require("@eslint/js");
const { defineConfig } = require("eslint/config");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");
const prettierConfig = require("eslint-config-prettier");

module.exports = defineConfig([
  {
    // =================================================================
    // TYPESCRIPT FÁJLOK SZABÁLYZATA (ÜZLETI LOGIKA ÉS ARCHITEKTÚRA)
    // =================================================================
    files: ["**/*.ts"],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      // --- ALAP ANGULAR SZABÁLYOK ---
      "@angular-eslint/directive-selector": [
        "error",
        { type: "attribute", prefix: "app", style: "camelCase" },
      ],
      "@angular-eslint/component-selector": [
        "error",
        { type: "element", prefix: "app", style: "kebab-case" },
      ],

      "@typescript-eslint/no-non-null-asserted-optional-chain": "off",
      // --- 1. LÁTHATÓSÁG ÉS OBJEKTUMORIENTÁLTSÁG (OOP) ---
      // Kötelező public/private/protected, de az Angular horgokat békén hagyja
      "@typescript-eslint/explicit-member-accessibility": [
        "error",
        {
          accessibility: "explicit",
          overrides: { constructors: "no-public" },
          ignoredMethodNames: [
            "ngOnInit",
            "ngOnChanges",
            "ngDoCheck",
            "ngAfterContentInit",
            "ngAfterContentChecked",
            "ngAfterViewInit",
            "ngAfterViewChecked",
            "ngOnDestroy",
          ],
        },
      ],

      // --- 2. TÍPUSBIOZTONSÁG ÉS INJECT() KOMPROMISSZUM ---
      "@typescript-eslint/no-inferrable-types": "off",
      "@typescript-eslint/typedef": [
        "error",
        {
          variableDeclaration: true,
          parameter: true,
          propertyDeclaration: false, // Kikapcsolva az inject() miatt
          memberVariableDeclaration: false, // Kikapcsolva az inject() miatt
        },
      ],
      "@typescript-eslint/explicit-function-return-type": [
        "error",
        { allowExpressions: true, allowTypedFunctionExpressions: true },
      ],

      // --- 3. FÜGGŐSÉGEK ÉS MEMÓRIAKEZELÉS (AST SZELEKTOROK) ---
      "no-duplicate-imports": "error",
      "no-restricted-syntax": [
        "error",
        {
          // Konstruktor DI tiltása
          selector: "MethodDefinition[kind='constructor'] TSParameterProperty",
          message:
            "A konstruktor alapú DI elavult! Használd az inject() függvényt.",
        },
        {
          // Manuális .subscribe() tiltása (Memóriaszivárgás ellen)
          selector:
            "CallExpression > MemberExpression[property.name='subscribe']",
          message:
            "Memóriaszivárgás veszély! Használj async pipe-ot, vagy takeUntilDestroyed() operátort!",
        },
      ],

      // --- 4. TISZTA KÓD (CLEAN CODE) ÉS KOMPLEXITÁS ---
      "max-params": ["error", 3], // Max 3 paraméter egy függvényben
      "max-lines-per-function": [
        "error",
        { max: 40, skipBlankLines: true, skipComments: true },
      ],
      "max-lines": [
        "error",
        { max: 400, skipBlankLines: true, skipComments: true },
      ], // Osztály mérete
      "max-depth": ["error", 3], // Max 3 if/for egymásba ágyazva
      complexity: ["error", { max: 10 }], // Küklomatikus komplexitás
      "no-else-return": "error", // Early return kikényszerítése

      // --- 5. HIBÁS GYAKORLATOK ÉS HOLT KÓD TILTÁSA ---
      "no-console": "warn", // Console.log figyelmeztetés
      "@typescript-eslint/no-empty-function": "error", // Üres függvények tiltása
      "@typescript-eslint/no-shadow": "error", // Változó árnyékolás tiltása
      "prefer-destructuring": ["error", { object: true, array: false }],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ], // Holt változók irtása
      "no-warning-comments": [
        "warn",
        { terms: ["todo", "fixme", "hack"], location: "anywhere" },
      ],

      // --- 6. MODERN JAVASCRIPT/TYPESCRIPT ---
      "@typescript-eslint/no-magic-numbers": [
        "warn",
        {
          ignore: [-1, 0, 1],
          ignoreEnums: true,
          ignoreNumericLiteralTypes: true,
        },
      ],
      "@typescript-eslint/naming-convention": [
        "error",
        { selector: "class", format: ["PascalCase"] },
        { selector: "interface", format: ["PascalCase"], prefix: ["Ipb"] },
      ],
    },
  },
  {
    // =================================================================
    // HTML TEMPLATE FÁJLOK SZABÁLYZATA (PREZENTÁCIÓS RÉTEG)
    // =================================================================
    files: ["**/*.html"],
    extends: [
      angular.configs.templateRecommended,
      angular.configs.templateAccessibility,
    ],
    rules: {
      // Szigorú típus-egyenlőség (===) kikényszerítése a HTML-ben
      "@angular-eslint/template/eqeqeq": "error",
    },
  },
  // =================================================================
  // PRETTIER (A LEGVEGÉN, HOGY FELÜLÍRJA A FORMÁZÁSI ÜTKÖZÉSEKET)
  // =================================================================
  prettierConfig,
]);
