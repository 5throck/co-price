
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Company
 * 
 */
export type Company = $Result.DefaultSelection<Prisma.$CompanyPayload>
/**
 * Model Project
 * 
 */
export type Project = $Result.DefaultSelection<Prisma.$ProjectPayload>
/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model FinancialStatement
 * 
 */
export type FinancialStatement = $Result.DefaultSelection<Prisma.$FinancialStatementPayload>
/**
 * Model IncomeStatement
 * 
 */
export type IncomeStatement = $Result.DefaultSelection<Prisma.$IncomeStatementPayload>
/**
 * Model BalanceSheet
 * 
 */
export type BalanceSheet = $Result.DefaultSelection<Prisma.$BalanceSheetPayload>
/**
 * Model CashFlowStatement
 * 
 */
export type CashFlowStatement = $Result.DefaultSelection<Prisma.$CashFlowStatementPayload>
/**
 * Model LaborItem
 * 
 */
export type LaborItem = $Result.DefaultSelection<Prisma.$LaborItemPayload>
/**
 * Model CostItem
 * 
 */
export type CostItem = $Result.DefaultSelection<Prisma.$CostItemPayload>
/**
 * Model ExchangeRate
 * 
 */
export type ExchangeRate = $Result.DefaultSelection<Prisma.$ExchangeRatePayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.company`: Exposes CRUD operations for the **Company** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Companies
    * const companies = await prisma.company.findMany()
    * ```
    */
  get company(): Prisma.CompanyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.project`: Exposes CRUD operations for the **Project** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Projects
    * const projects = await prisma.project.findMany()
    * ```
    */
  get project(): Prisma.ProjectDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.financialStatement`: Exposes CRUD operations for the **FinancialStatement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FinancialStatements
    * const financialStatements = await prisma.financialStatement.findMany()
    * ```
    */
  get financialStatement(): Prisma.FinancialStatementDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.incomeStatement`: Exposes CRUD operations for the **IncomeStatement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IncomeStatements
    * const incomeStatements = await prisma.incomeStatement.findMany()
    * ```
    */
  get incomeStatement(): Prisma.IncomeStatementDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.balanceSheet`: Exposes CRUD operations for the **BalanceSheet** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BalanceSheets
    * const balanceSheets = await prisma.balanceSheet.findMany()
    * ```
    */
  get balanceSheet(): Prisma.BalanceSheetDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.cashFlowStatement`: Exposes CRUD operations for the **CashFlowStatement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CashFlowStatements
    * const cashFlowStatements = await prisma.cashFlowStatement.findMany()
    * ```
    */
  get cashFlowStatement(): Prisma.CashFlowStatementDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.laborItem`: Exposes CRUD operations for the **LaborItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LaborItems
    * const laborItems = await prisma.laborItem.findMany()
    * ```
    */
  get laborItem(): Prisma.LaborItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.costItem`: Exposes CRUD operations for the **CostItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CostItems
    * const costItems = await prisma.costItem.findMany()
    * ```
    */
  get costItem(): Prisma.CostItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.exchangeRate`: Exposes CRUD operations for the **ExchangeRate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExchangeRates
    * const exchangeRates = await prisma.exchangeRate.findMany()
    * ```
    */
  get exchangeRate(): Prisma.ExchangeRateDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Company: 'Company',
    Project: 'Project',
    Product: 'Product',
    FinancialStatement: 'FinancialStatement',
    IncomeStatement: 'IncomeStatement',
    BalanceSheet: 'BalanceSheet',
    CashFlowStatement: 'CashFlowStatement',
    LaborItem: 'LaborItem',
    CostItem: 'CostItem',
    ExchangeRate: 'ExchangeRate'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "company" | "project" | "product" | "financialStatement" | "incomeStatement" | "balanceSheet" | "cashFlowStatement" | "laborItem" | "costItem" | "exchangeRate"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Company: {
        payload: Prisma.$CompanyPayload<ExtArgs>
        fields: Prisma.CompanyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CompanyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CompanyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          findFirst: {
            args: Prisma.CompanyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CompanyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          findMany: {
            args: Prisma.CompanyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          create: {
            args: Prisma.CompanyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          createMany: {
            args: Prisma.CompanyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CompanyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          delete: {
            args: Prisma.CompanyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          update: {
            args: Prisma.CompanyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          deleteMany: {
            args: Prisma.CompanyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CompanyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CompanyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          upsert: {
            args: Prisma.CompanyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          aggregate: {
            args: Prisma.CompanyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCompany>
          }
          groupBy: {
            args: Prisma.CompanyGroupByArgs<ExtArgs>
            result: $Utils.Optional<CompanyGroupByOutputType>[]
          }
          count: {
            args: Prisma.CompanyCountArgs<ExtArgs>
            result: $Utils.Optional<CompanyCountAggregateOutputType> | number
          }
        }
      }
      Project: {
        payload: Prisma.$ProjectPayload<ExtArgs>
        fields: Prisma.ProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          findFirst: {
            args: Prisma.ProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          findMany: {
            args: Prisma.ProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          create: {
            args: Prisma.ProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          createMany: {
            args: Prisma.ProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          delete: {
            args: Prisma.ProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          update: {
            args: Prisma.ProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          deleteMany: {
            args: Prisma.ProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          upsert: {
            args: Prisma.ProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          aggregate: {
            args: Prisma.ProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProject>
          }
          groupBy: {
            args: Prisma.ProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectCountAggregateOutputType> | number
          }
        }
      }
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      FinancialStatement: {
        payload: Prisma.$FinancialStatementPayload<ExtArgs>
        fields: Prisma.FinancialStatementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FinancialStatementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FinancialStatementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>
          }
          findFirst: {
            args: Prisma.FinancialStatementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FinancialStatementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>
          }
          findMany: {
            args: Prisma.FinancialStatementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>[]
          }
          create: {
            args: Prisma.FinancialStatementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>
          }
          createMany: {
            args: Prisma.FinancialStatementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FinancialStatementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>[]
          }
          delete: {
            args: Prisma.FinancialStatementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>
          }
          update: {
            args: Prisma.FinancialStatementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>
          }
          deleteMany: {
            args: Prisma.FinancialStatementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FinancialStatementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FinancialStatementUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>[]
          }
          upsert: {
            args: Prisma.FinancialStatementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialStatementPayload>
          }
          aggregate: {
            args: Prisma.FinancialStatementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFinancialStatement>
          }
          groupBy: {
            args: Prisma.FinancialStatementGroupByArgs<ExtArgs>
            result: $Utils.Optional<FinancialStatementGroupByOutputType>[]
          }
          count: {
            args: Prisma.FinancialStatementCountArgs<ExtArgs>
            result: $Utils.Optional<FinancialStatementCountAggregateOutputType> | number
          }
        }
      }
      IncomeStatement: {
        payload: Prisma.$IncomeStatementPayload<ExtArgs>
        fields: Prisma.IncomeStatementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IncomeStatementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IncomeStatementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>
          }
          findFirst: {
            args: Prisma.IncomeStatementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IncomeStatementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>
          }
          findMany: {
            args: Prisma.IncomeStatementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>[]
          }
          create: {
            args: Prisma.IncomeStatementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>
          }
          createMany: {
            args: Prisma.IncomeStatementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IncomeStatementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>[]
          }
          delete: {
            args: Prisma.IncomeStatementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>
          }
          update: {
            args: Prisma.IncomeStatementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>
          }
          deleteMany: {
            args: Prisma.IncomeStatementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IncomeStatementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IncomeStatementUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>[]
          }
          upsert: {
            args: Prisma.IncomeStatementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IncomeStatementPayload>
          }
          aggregate: {
            args: Prisma.IncomeStatementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIncomeStatement>
          }
          groupBy: {
            args: Prisma.IncomeStatementGroupByArgs<ExtArgs>
            result: $Utils.Optional<IncomeStatementGroupByOutputType>[]
          }
          count: {
            args: Prisma.IncomeStatementCountArgs<ExtArgs>
            result: $Utils.Optional<IncomeStatementCountAggregateOutputType> | number
          }
        }
      }
      BalanceSheet: {
        payload: Prisma.$BalanceSheetPayload<ExtArgs>
        fields: Prisma.BalanceSheetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BalanceSheetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BalanceSheetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>
          }
          findFirst: {
            args: Prisma.BalanceSheetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BalanceSheetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>
          }
          findMany: {
            args: Prisma.BalanceSheetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>[]
          }
          create: {
            args: Prisma.BalanceSheetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>
          }
          createMany: {
            args: Prisma.BalanceSheetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BalanceSheetCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>[]
          }
          delete: {
            args: Prisma.BalanceSheetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>
          }
          update: {
            args: Prisma.BalanceSheetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>
          }
          deleteMany: {
            args: Prisma.BalanceSheetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BalanceSheetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BalanceSheetUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>[]
          }
          upsert: {
            args: Prisma.BalanceSheetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BalanceSheetPayload>
          }
          aggregate: {
            args: Prisma.BalanceSheetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBalanceSheet>
          }
          groupBy: {
            args: Prisma.BalanceSheetGroupByArgs<ExtArgs>
            result: $Utils.Optional<BalanceSheetGroupByOutputType>[]
          }
          count: {
            args: Prisma.BalanceSheetCountArgs<ExtArgs>
            result: $Utils.Optional<BalanceSheetCountAggregateOutputType> | number
          }
        }
      }
      CashFlowStatement: {
        payload: Prisma.$CashFlowStatementPayload<ExtArgs>
        fields: Prisma.CashFlowStatementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CashFlowStatementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CashFlowStatementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>
          }
          findFirst: {
            args: Prisma.CashFlowStatementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CashFlowStatementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>
          }
          findMany: {
            args: Prisma.CashFlowStatementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>[]
          }
          create: {
            args: Prisma.CashFlowStatementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>
          }
          createMany: {
            args: Prisma.CashFlowStatementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CashFlowStatementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>[]
          }
          delete: {
            args: Prisma.CashFlowStatementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>
          }
          update: {
            args: Prisma.CashFlowStatementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>
          }
          deleteMany: {
            args: Prisma.CashFlowStatementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CashFlowStatementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CashFlowStatementUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>[]
          }
          upsert: {
            args: Prisma.CashFlowStatementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashFlowStatementPayload>
          }
          aggregate: {
            args: Prisma.CashFlowStatementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCashFlowStatement>
          }
          groupBy: {
            args: Prisma.CashFlowStatementGroupByArgs<ExtArgs>
            result: $Utils.Optional<CashFlowStatementGroupByOutputType>[]
          }
          count: {
            args: Prisma.CashFlowStatementCountArgs<ExtArgs>
            result: $Utils.Optional<CashFlowStatementCountAggregateOutputType> | number
          }
        }
      }
      LaborItem: {
        payload: Prisma.$LaborItemPayload<ExtArgs>
        fields: Prisma.LaborItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LaborItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LaborItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>
          }
          findFirst: {
            args: Prisma.LaborItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LaborItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>
          }
          findMany: {
            args: Prisma.LaborItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>[]
          }
          create: {
            args: Prisma.LaborItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>
          }
          createMany: {
            args: Prisma.LaborItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LaborItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>[]
          }
          delete: {
            args: Prisma.LaborItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>
          }
          update: {
            args: Prisma.LaborItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>
          }
          deleteMany: {
            args: Prisma.LaborItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LaborItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LaborItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>[]
          }
          upsert: {
            args: Prisma.LaborItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaborItemPayload>
          }
          aggregate: {
            args: Prisma.LaborItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLaborItem>
          }
          groupBy: {
            args: Prisma.LaborItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<LaborItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.LaborItemCountArgs<ExtArgs>
            result: $Utils.Optional<LaborItemCountAggregateOutputType> | number
          }
        }
      }
      CostItem: {
        payload: Prisma.$CostItemPayload<ExtArgs>
        fields: Prisma.CostItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CostItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CostItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          findFirst: {
            args: Prisma.CostItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CostItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          findMany: {
            args: Prisma.CostItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>[]
          }
          create: {
            args: Prisma.CostItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          createMany: {
            args: Prisma.CostItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CostItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>[]
          }
          delete: {
            args: Prisma.CostItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          update: {
            args: Prisma.CostItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          deleteMany: {
            args: Prisma.CostItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CostItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CostItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>[]
          }
          upsert: {
            args: Prisma.CostItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          aggregate: {
            args: Prisma.CostItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCostItem>
          }
          groupBy: {
            args: Prisma.CostItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<CostItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.CostItemCountArgs<ExtArgs>
            result: $Utils.Optional<CostItemCountAggregateOutputType> | number
          }
        }
      }
      ExchangeRate: {
        payload: Prisma.$ExchangeRatePayload<ExtArgs>
        fields: Prisma.ExchangeRateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExchangeRateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExchangeRateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>
          }
          findFirst: {
            args: Prisma.ExchangeRateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExchangeRateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>
          }
          findMany: {
            args: Prisma.ExchangeRateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>[]
          }
          create: {
            args: Prisma.ExchangeRateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>
          }
          createMany: {
            args: Prisma.ExchangeRateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExchangeRateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>[]
          }
          delete: {
            args: Prisma.ExchangeRateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>
          }
          update: {
            args: Prisma.ExchangeRateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>
          }
          deleteMany: {
            args: Prisma.ExchangeRateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExchangeRateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExchangeRateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>[]
          }
          upsert: {
            args: Prisma.ExchangeRateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExchangeRatePayload>
          }
          aggregate: {
            args: Prisma.ExchangeRateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExchangeRate>
          }
          groupBy: {
            args: Prisma.ExchangeRateGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExchangeRateGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExchangeRateCountArgs<ExtArgs>
            result: $Utils.Optional<ExchangeRateCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    company?: CompanyOmit
    project?: ProjectOmit
    product?: ProductOmit
    financialStatement?: FinancialStatementOmit
    incomeStatement?: IncomeStatementOmit
    balanceSheet?: BalanceSheetOmit
    cashFlowStatement?: CashFlowStatementOmit
    laborItem?: LaborItemOmit
    costItem?: CostItemOmit
    exchangeRate?: ExchangeRateOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    companies: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    companies?: boolean | UserCountOutputTypeCountCompaniesArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCompaniesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyWhereInput
  }


  /**
   * Count Type CompanyCountOutputType
   */

  export type CompanyCountOutputType = {
    projects: number
  }

  export type CompanyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projects?: boolean | CompanyCountOutputTypeCountProjectsArgs
  }

  // Custom InputTypes
  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyCountOutputType
     */
    select?: CompanyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountProjectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectWhereInput
  }


  /**
   * Count Type ProjectCountOutputType
   */

  export type ProjectCountOutputType = {
    costItems: number
    financialStatements: number
    laborItems: number
    products: number
  }

  export type ProjectCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    costItems?: boolean | ProjectCountOutputTypeCountCostItemsArgs
    financialStatements?: boolean | ProjectCountOutputTypeCountFinancialStatementsArgs
    laborItems?: boolean | ProjectCountOutputTypeCountLaborItemsArgs
    products?: boolean | ProjectCountOutputTypeCountProductsArgs
  }

  // Custom InputTypes
  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectCountOutputType
     */
    select?: ProjectCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountCostItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CostItemWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountFinancialStatementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FinancialStatementWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountLaborItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaborItemWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    name: string | null
    image: string | null
    role: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    mustChangePassword: boolean | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    name: string | null
    image: string | null
    role: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    mustChangePassword: boolean | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    name: number
    image: number
    role: number
    status: number
    createdAt: number
    updatedAt: number
    mustChangePassword: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    image?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    mustChangePassword?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    image?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    mustChangePassword?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    image?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    mustChangePassword?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    password: string | null
    name: string | null
    image: string | null
    role: string
    status: string
    createdAt: Date
    updatedAt: Date
    mustChangePassword: boolean
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    image?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mustChangePassword?: boolean
    companies?: boolean | User$companiesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    image?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mustChangePassword?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    image?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mustChangePassword?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    image?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mustChangePassword?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "name" | "image" | "role" | "status" | "createdAt" | "updatedAt" | "mustChangePassword", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    companies?: boolean | User$companiesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      companies: Prisma.$CompanyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      password: string | null
      name: string | null
      image: string | null
      role: string
      status: string
      createdAt: Date
      updatedAt: Date
      mustChangePassword: boolean
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    companies<T extends User$companiesArgs<ExtArgs> = {}>(args?: Subset<T, User$companiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly image: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
    readonly status: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
    readonly mustChangePassword: FieldRef<"User", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.companies
   */
  export type User$companiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    where?: CompanyWhereInput
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    cursor?: CompanyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Company
   */

  export type AggregateCompany = {
    _count: CompanyCountAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  export type CompanyMinAggregateOutputType = {
    id: string | null
    userId: string | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CompanyMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CompanyCountAggregateOutputType = {
    id: number
    userId: number
    name: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CompanyMinAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CompanyMaxAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CompanyCountAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CompanyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Company to aggregate.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Companies
    **/
    _count?: true | CompanyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CompanyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CompanyMaxAggregateInputType
  }

  export type GetCompanyAggregateType<T extends CompanyAggregateArgs> = {
        [P in keyof T & keyof AggregateCompany]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCompany[P]>
      : GetScalarType<T[P], AggregateCompany[P]>
  }




  export type CompanyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyWhereInput
    orderBy?: CompanyOrderByWithAggregationInput | CompanyOrderByWithAggregationInput[]
    by: CompanyScalarFieldEnum[] | CompanyScalarFieldEnum
    having?: CompanyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CompanyCountAggregateInputType | true
    _min?: CompanyMinAggregateInputType
    _max?: CompanyMaxAggregateInputType
  }

  export type CompanyGroupByOutputType = {
    id: string
    userId: string
    name: string
    createdAt: Date
    updatedAt: Date
    _count: CompanyCountAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  type GetCompanyGroupByPayload<T extends CompanyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CompanyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CompanyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CompanyGroupByOutputType[P]>
            : GetScalarType<T[P], CompanyGroupByOutputType[P]>
        }
      >
    >


  export type CompanySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    projects?: boolean | Company$projectsArgs<ExtArgs>
    _count?: boolean | CompanyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["company"]>

  export type CompanySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["company"]>

  export type CompanySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["company"]>

  export type CompanySelectScalar = {
    id?: boolean
    userId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CompanyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "name" | "createdAt" | "updatedAt", ExtArgs["result"]["company"]>
  export type CompanyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    projects?: boolean | Company$projectsArgs<ExtArgs>
    _count?: boolean | CompanyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CompanyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type CompanyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $CompanyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Company"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      projects: Prisma.$ProjectPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      name: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["company"]>
    composites: {}
  }

  type CompanyGetPayload<S extends boolean | null | undefined | CompanyDefaultArgs> = $Result.GetResult<Prisma.$CompanyPayload, S>

  type CompanyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CompanyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CompanyCountAggregateInputType | true
    }

  export interface CompanyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Company'], meta: { name: 'Company' } }
    /**
     * Find zero or one Company that matches the filter.
     * @param {CompanyFindUniqueArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CompanyFindUniqueArgs>(args: SelectSubset<T, CompanyFindUniqueArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Company that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CompanyFindUniqueOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CompanyFindUniqueOrThrowArgs>(args: SelectSubset<T, CompanyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindFirstArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CompanyFindFirstArgs>(args?: SelectSubset<T, CompanyFindFirstArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindFirstOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CompanyFindFirstOrThrowArgs>(args?: SelectSubset<T, CompanyFindFirstOrThrowArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Companies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Companies
     * const companies = await prisma.company.findMany()
     * 
     * // Get first 10 Companies
     * const companies = await prisma.company.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const companyWithIdOnly = await prisma.company.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CompanyFindManyArgs>(args?: SelectSubset<T, CompanyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Company.
     * @param {CompanyCreateArgs} args - Arguments to create a Company.
     * @example
     * // Create one Company
     * const Company = await prisma.company.create({
     *   data: {
     *     // ... data to create a Company
     *   }
     * })
     * 
     */
    create<T extends CompanyCreateArgs>(args: SelectSubset<T, CompanyCreateArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Companies.
     * @param {CompanyCreateManyArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CompanyCreateManyArgs>(args?: SelectSubset<T, CompanyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Companies and returns the data saved in the database.
     * @param {CompanyCreateManyAndReturnArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Companies and only return the `id`
     * const companyWithIdOnly = await prisma.company.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CompanyCreateManyAndReturnArgs>(args?: SelectSubset<T, CompanyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Company.
     * @param {CompanyDeleteArgs} args - Arguments to delete one Company.
     * @example
     * // Delete one Company
     * const Company = await prisma.company.delete({
     *   where: {
     *     // ... filter to delete one Company
     *   }
     * })
     * 
     */
    delete<T extends CompanyDeleteArgs>(args: SelectSubset<T, CompanyDeleteArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Company.
     * @param {CompanyUpdateArgs} args - Arguments to update one Company.
     * @example
     * // Update one Company
     * const company = await prisma.company.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CompanyUpdateArgs>(args: SelectSubset<T, CompanyUpdateArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Companies.
     * @param {CompanyDeleteManyArgs} args - Arguments to filter Companies to delete.
     * @example
     * // Delete a few Companies
     * const { count } = await prisma.company.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CompanyDeleteManyArgs>(args?: SelectSubset<T, CompanyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CompanyUpdateManyArgs>(args: SelectSubset<T, CompanyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies and returns the data updated in the database.
     * @param {CompanyUpdateManyAndReturnArgs} args - Arguments to update many Companies.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Companies and only return the `id`
     * const companyWithIdOnly = await prisma.company.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CompanyUpdateManyAndReturnArgs>(args: SelectSubset<T, CompanyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Company.
     * @param {CompanyUpsertArgs} args - Arguments to update or create a Company.
     * @example
     * // Update or create a Company
     * const company = await prisma.company.upsert({
     *   create: {
     *     // ... data to create a Company
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Company we want to update
     *   }
     * })
     */
    upsert<T extends CompanyUpsertArgs>(args: SelectSubset<T, CompanyUpsertArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyCountArgs} args - Arguments to filter Companies to count.
     * @example
     * // Count the number of Companies
     * const count = await prisma.company.count({
     *   where: {
     *     // ... the filter for the Companies we want to count
     *   }
     * })
    **/
    count<T extends CompanyCountArgs>(
      args?: Subset<T, CompanyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CompanyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CompanyAggregateArgs>(args: Subset<T, CompanyAggregateArgs>): Prisma.PrismaPromise<GetCompanyAggregateType<T>>

    /**
     * Group by Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CompanyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CompanyGroupByArgs['orderBy'] }
        : { orderBy?: CompanyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CompanyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompanyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Company model
   */
  readonly fields: CompanyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Company.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CompanyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    projects<T extends Company$projectsArgs<ExtArgs> = {}>(args?: Subset<T, Company$projectsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Company model
   */
  interface CompanyFieldRefs {
    readonly id: FieldRef<"Company", 'String'>
    readonly userId: FieldRef<"Company", 'String'>
    readonly name: FieldRef<"Company", 'String'>
    readonly createdAt: FieldRef<"Company", 'DateTime'>
    readonly updatedAt: FieldRef<"Company", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Company findUnique
   */
  export type CompanyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company findUniqueOrThrow
   */
  export type CompanyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company findFirst
   */
  export type CompanyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company findFirstOrThrow
   */
  export type CompanyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company findMany
   */
  export type CompanyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter, which Companies to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company create
   */
  export type CompanyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The data needed to create a Company.
     */
    data: XOR<CompanyCreateInput, CompanyUncheckedCreateInput>
  }

  /**
   * Company createMany
   */
  export type CompanyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Companies.
     */
    data: CompanyCreateManyInput | CompanyCreateManyInput[]
  }

  /**
   * Company createManyAndReturn
   */
  export type CompanyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data used to create many Companies.
     */
    data: CompanyCreateManyInput | CompanyCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Company update
   */
  export type CompanyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The data needed to update a Company.
     */
    data: XOR<CompanyUpdateInput, CompanyUncheckedUpdateInput>
    /**
     * Choose, which Company to update.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company updateMany
   */
  export type CompanyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Companies.
     */
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyInput>
    /**
     * Filter which Companies to update
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to update.
     */
    limit?: number
  }

  /**
   * Company updateManyAndReturn
   */
  export type CompanyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data used to update Companies.
     */
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyInput>
    /**
     * Filter which Companies to update
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Company upsert
   */
  export type CompanyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * The filter to search for the Company to update in case it exists.
     */
    where: CompanyWhereUniqueInput
    /**
     * In case the Company found by the `where` argument doesn't exist, create a new Company with this data.
     */
    create: XOR<CompanyCreateInput, CompanyUncheckedCreateInput>
    /**
     * In case the Company was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CompanyUpdateInput, CompanyUncheckedUpdateInput>
  }

  /**
   * Company delete
   */
  export type CompanyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
    /**
     * Filter which Company to delete.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company deleteMany
   */
  export type CompanyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Companies to delete
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to delete.
     */
    limit?: number
  }

  /**
   * Company.projects
   */
  export type Company$projectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    where?: ProjectWhereInput
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    cursor?: ProjectWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Company without action
   */
  export type CompanyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyInclude<ExtArgs> | null
  }


  /**
   * Model Project
   */

  export type AggregateProject = {
    _count: ProjectCountAggregateOutputType | null
    _min: ProjectMinAggregateOutputType | null
    _max: ProjectMaxAggregateOutputType | null
  }

  export type ProjectMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    name: string | null
    industry: string | null
    stateData: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    name: string | null
    industry: string | null
    stateData: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectCountAggregateOutputType = {
    id: number
    companyId: number
    name: number
    industry: number
    stateData: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProjectMinAggregateInputType = {
    id?: true
    companyId?: true
    name?: true
    industry?: true
    stateData?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectMaxAggregateInputType = {
    id?: true
    companyId?: true
    name?: true
    industry?: true
    stateData?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectCountAggregateInputType = {
    id?: true
    companyId?: true
    name?: true
    industry?: true
    stateData?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Project to aggregate.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Projects
    **/
    _count?: true | ProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectMaxAggregateInputType
  }

  export type GetProjectAggregateType<T extends ProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProject[P]>
      : GetScalarType<T[P], AggregateProject[P]>
  }




  export type ProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectWhereInput
    orderBy?: ProjectOrderByWithAggregationInput | ProjectOrderByWithAggregationInput[]
    by: ProjectScalarFieldEnum[] | ProjectScalarFieldEnum
    having?: ProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectCountAggregateInputType | true
    _min?: ProjectMinAggregateInputType
    _max?: ProjectMaxAggregateInputType
  }

  export type ProjectGroupByOutputType = {
    id: string
    companyId: string
    name: string
    industry: string
    stateData: string | null
    createdAt: Date
    updatedAt: Date
    _count: ProjectCountAggregateOutputType | null
    _min: ProjectMinAggregateOutputType | null
    _max: ProjectMaxAggregateOutputType | null
  }

  type GetProjectGroupByPayload<T extends ProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectGroupByOutputType[P]>
        }
      >
    >


  export type ProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    name?: boolean
    industry?: boolean
    stateData?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    costItems?: boolean | Project$costItemsArgs<ExtArgs>
    financialStatements?: boolean | Project$financialStatementsArgs<ExtArgs>
    laborItems?: boolean | Project$laborItemsArgs<ExtArgs>
    products?: boolean | Project$productsArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
    _count?: boolean | ProjectCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>

  export type ProjectSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    name?: boolean
    industry?: boolean
    stateData?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>

  export type ProjectSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    name?: boolean
    industry?: boolean
    stateData?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>

  export type ProjectSelectScalar = {
    id?: boolean
    companyId?: boolean
    name?: boolean
    industry?: boolean
    stateData?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProjectOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "name" | "industry" | "stateData" | "createdAt" | "updatedAt", ExtArgs["result"]["project"]>
  export type ProjectInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    costItems?: boolean | Project$costItemsArgs<ExtArgs>
    financialStatements?: boolean | Project$financialStatementsArgs<ExtArgs>
    laborItems?: boolean | Project$laborItemsArgs<ExtArgs>
    products?: boolean | Project$productsArgs<ExtArgs>
    company?: boolean | CompanyDefaultArgs<ExtArgs>
    _count?: boolean | ProjectCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProjectIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }
  export type ProjectIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    company?: boolean | CompanyDefaultArgs<ExtArgs>
  }

  export type $ProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Project"
    objects: {
      costItems: Prisma.$CostItemPayload<ExtArgs>[]
      financialStatements: Prisma.$FinancialStatementPayload<ExtArgs>[]
      laborItems: Prisma.$LaborItemPayload<ExtArgs>[]
      products: Prisma.$ProductPayload<ExtArgs>[]
      company: Prisma.$CompanyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      name: string
      industry: string
      stateData: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["project"]>
    composites: {}
  }

  type ProjectGetPayload<S extends boolean | null | undefined | ProjectDefaultArgs> = $Result.GetResult<Prisma.$ProjectPayload, S>

  type ProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectCountAggregateInputType | true
    }

  export interface ProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Project'], meta: { name: 'Project' } }
    /**
     * Find zero or one Project that matches the filter.
     * @param {ProjectFindUniqueArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectFindUniqueArgs>(args: SelectSubset<T, ProjectFindUniqueArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Project that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectFindUniqueOrThrowArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Project that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindFirstArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectFindFirstArgs>(args?: SelectSubset<T, ProjectFindFirstArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Project that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindFirstOrThrowArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Projects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Projects
     * const projects = await prisma.project.findMany()
     * 
     * // Get first 10 Projects
     * const projects = await prisma.project.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectWithIdOnly = await prisma.project.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectFindManyArgs>(args?: SelectSubset<T, ProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Project.
     * @param {ProjectCreateArgs} args - Arguments to create a Project.
     * @example
     * // Create one Project
     * const Project = await prisma.project.create({
     *   data: {
     *     // ... data to create a Project
     *   }
     * })
     * 
     */
    create<T extends ProjectCreateArgs>(args: SelectSubset<T, ProjectCreateArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Projects.
     * @param {ProjectCreateManyArgs} args - Arguments to create many Projects.
     * @example
     * // Create many Projects
     * const project = await prisma.project.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectCreateManyArgs>(args?: SelectSubset<T, ProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Projects and returns the data saved in the database.
     * @param {ProjectCreateManyAndReturnArgs} args - Arguments to create many Projects.
     * @example
     * // Create many Projects
     * const project = await prisma.project.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Projects and only return the `id`
     * const projectWithIdOnly = await prisma.project.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Project.
     * @param {ProjectDeleteArgs} args - Arguments to delete one Project.
     * @example
     * // Delete one Project
     * const Project = await prisma.project.delete({
     *   where: {
     *     // ... filter to delete one Project
     *   }
     * })
     * 
     */
    delete<T extends ProjectDeleteArgs>(args: SelectSubset<T, ProjectDeleteArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Project.
     * @param {ProjectUpdateArgs} args - Arguments to update one Project.
     * @example
     * // Update one Project
     * const project = await prisma.project.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectUpdateArgs>(args: SelectSubset<T, ProjectUpdateArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Projects.
     * @param {ProjectDeleteManyArgs} args - Arguments to filter Projects to delete.
     * @example
     * // Delete a few Projects
     * const { count } = await prisma.project.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectDeleteManyArgs>(args?: SelectSubset<T, ProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Projects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Projects
     * const project = await prisma.project.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectUpdateManyArgs>(args: SelectSubset<T, ProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Projects and returns the data updated in the database.
     * @param {ProjectUpdateManyAndReturnArgs} args - Arguments to update many Projects.
     * @example
     * // Update many Projects
     * const project = await prisma.project.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Projects and only return the `id`
     * const projectWithIdOnly = await prisma.project.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Project.
     * @param {ProjectUpsertArgs} args - Arguments to update or create a Project.
     * @example
     * // Update or create a Project
     * const project = await prisma.project.upsert({
     *   create: {
     *     // ... data to create a Project
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Project we want to update
     *   }
     * })
     */
    upsert<T extends ProjectUpsertArgs>(args: SelectSubset<T, ProjectUpsertArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Projects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectCountArgs} args - Arguments to filter Projects to count.
     * @example
     * // Count the number of Projects
     * const count = await prisma.project.count({
     *   where: {
     *     // ... the filter for the Projects we want to count
     *   }
     * })
    **/
    count<T extends ProjectCountArgs>(
      args?: Subset<T, ProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Project.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectAggregateArgs>(args: Subset<T, ProjectAggregateArgs>): Prisma.PrismaPromise<GetProjectAggregateType<T>>

    /**
     * Group by Project.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectGroupByArgs['orderBy'] }
        : { orderBy?: ProjectGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Project model
   */
  readonly fields: ProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Project.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    costItems<T extends Project$costItemsArgs<ExtArgs> = {}>(args?: Subset<T, Project$costItemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    financialStatements<T extends Project$financialStatementsArgs<ExtArgs> = {}>(args?: Subset<T, Project$financialStatementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    laborItems<T extends Project$laborItemsArgs<ExtArgs> = {}>(args?: Subset<T, Project$laborItemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    products<T extends Project$productsArgs<ExtArgs> = {}>(args?: Subset<T, Project$productsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    company<T extends CompanyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyDefaultArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Project model
   */
  interface ProjectFieldRefs {
    readonly id: FieldRef<"Project", 'String'>
    readonly companyId: FieldRef<"Project", 'String'>
    readonly name: FieldRef<"Project", 'String'>
    readonly industry: FieldRef<"Project", 'String'>
    readonly stateData: FieldRef<"Project", 'String'>
    readonly createdAt: FieldRef<"Project", 'DateTime'>
    readonly updatedAt: FieldRef<"Project", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Project findUnique
   */
  export type ProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project findUniqueOrThrow
   */
  export type ProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project findFirst
   */
  export type ProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project findFirstOrThrow
   */
  export type ProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project findMany
   */
  export type ProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Projects to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project create
   */
  export type ProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The data needed to create a Project.
     */
    data: XOR<ProjectCreateInput, ProjectUncheckedCreateInput>
  }

  /**
   * Project createMany
   */
  export type ProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Projects.
     */
    data: ProjectCreateManyInput | ProjectCreateManyInput[]
  }

  /**
   * Project createManyAndReturn
   */
  export type ProjectCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * The data used to create many Projects.
     */
    data: ProjectCreateManyInput | ProjectCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Project update
   */
  export type ProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The data needed to update a Project.
     */
    data: XOR<ProjectUpdateInput, ProjectUncheckedUpdateInput>
    /**
     * Choose, which Project to update.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project updateMany
   */
  export type ProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Projects.
     */
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyInput>
    /**
     * Filter which Projects to update
     */
    where?: ProjectWhereInput
    /**
     * Limit how many Projects to update.
     */
    limit?: number
  }

  /**
   * Project updateManyAndReturn
   */
  export type ProjectUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * The data used to update Projects.
     */
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyInput>
    /**
     * Filter which Projects to update
     */
    where?: ProjectWhereInput
    /**
     * Limit how many Projects to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Project upsert
   */
  export type ProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The filter to search for the Project to update in case it exists.
     */
    where: ProjectWhereUniqueInput
    /**
     * In case the Project found by the `where` argument doesn't exist, create a new Project with this data.
     */
    create: XOR<ProjectCreateInput, ProjectUncheckedCreateInput>
    /**
     * In case the Project was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectUpdateInput, ProjectUncheckedUpdateInput>
  }

  /**
   * Project delete
   */
  export type ProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter which Project to delete.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project deleteMany
   */
  export type ProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Projects to delete
     */
    where?: ProjectWhereInput
    /**
     * Limit how many Projects to delete.
     */
    limit?: number
  }

  /**
   * Project.costItems
   */
  export type Project$costItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    where?: CostItemWhereInput
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    cursor?: CostItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * Project.financialStatements
   */
  export type Project$financialStatementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    where?: FinancialStatementWhereInput
    orderBy?: FinancialStatementOrderByWithRelationInput | FinancialStatementOrderByWithRelationInput[]
    cursor?: FinancialStatementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FinancialStatementScalarFieldEnum | FinancialStatementScalarFieldEnum[]
  }

  /**
   * Project.laborItems
   */
  export type Project$laborItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    where?: LaborItemWhereInput
    orderBy?: LaborItemOrderByWithRelationInput | LaborItemOrderByWithRelationInput[]
    cursor?: LaborItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LaborItemScalarFieldEnum | LaborItemScalarFieldEnum[]
  }

  /**
   * Project.products
   */
  export type Project$productsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    cursor?: ProductWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Project without action
   */
  export type ProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
  }


  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    fixedBOM: number | null
    variableBOM: number | null
    multiplier: number | null
    yearlyTargetQty: number | null
    salesRatio: number | null
    launchYear: number | null
    discontinueYear: number | null
  }

  export type ProductSumAggregateOutputType = {
    fixedBOM: number | null
    variableBOM: number | null
    multiplier: number | null
    yearlyTargetQty: number | null
    salesRatio: number | null
    launchYear: number | null
    discontinueYear: number | null
  }

  export type ProductMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    name: string | null
    fixedBOM: number | null
    variableBOM: number | null
    multiplier: number | null
    yearlyTargetQty: number | null
    monthlyDistribution: string | null
    salesRatio: number | null
    launchYear: number | null
    discontinueYear: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    name: string | null
    fixedBOM: number | null
    variableBOM: number | null
    multiplier: number | null
    yearlyTargetQty: number | null
    monthlyDistribution: string | null
    salesRatio: number | null
    launchYear: number | null
    discontinueYear: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    projectId: number
    name: number
    fixedBOM: number
    variableBOM: number
    multiplier: number
    yearlyTargetQty: number
    monthlyDistribution: number
    salesRatio: number
    launchYear: number
    discontinueYear: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    fixedBOM?: true
    variableBOM?: true
    multiplier?: true
    yearlyTargetQty?: true
    salesRatio?: true
    launchYear?: true
    discontinueYear?: true
  }

  export type ProductSumAggregateInputType = {
    fixedBOM?: true
    variableBOM?: true
    multiplier?: true
    yearlyTargetQty?: true
    salesRatio?: true
    launchYear?: true
    discontinueYear?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    projectId?: true
    name?: true
    fixedBOM?: true
    variableBOM?: true
    multiplier?: true
    yearlyTargetQty?: true
    monthlyDistribution?: true
    salesRatio?: true
    launchYear?: true
    discontinueYear?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    projectId?: true
    name?: true
    fixedBOM?: true
    variableBOM?: true
    multiplier?: true
    yearlyTargetQty?: true
    monthlyDistribution?: true
    salesRatio?: true
    launchYear?: true
    discontinueYear?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    projectId?: true
    name?: true
    fixedBOM?: true
    variableBOM?: true
    multiplier?: true
    yearlyTargetQty?: true
    monthlyDistribution?: true
    salesRatio?: true
    launchYear?: true
    discontinueYear?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: string
    projectId: string
    name: string
    fixedBOM: number
    variableBOM: number
    multiplier: number
    yearlyTargetQty: number
    monthlyDistribution: string
    salesRatio: number
    launchYear: number
    discontinueYear: number
    createdAt: Date
    updatedAt: Date
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    name?: boolean
    fixedBOM?: boolean
    variableBOM?: boolean
    multiplier?: boolean
    yearlyTargetQty?: boolean
    monthlyDistribution?: boolean
    salesRatio?: boolean
    launchYear?: boolean
    discontinueYear?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    name?: boolean
    fixedBOM?: boolean
    variableBOM?: boolean
    multiplier?: boolean
    yearlyTargetQty?: boolean
    monthlyDistribution?: boolean
    salesRatio?: boolean
    launchYear?: boolean
    discontinueYear?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    name?: boolean
    fixedBOM?: boolean
    variableBOM?: boolean
    multiplier?: boolean
    yearlyTargetQty?: boolean
    monthlyDistribution?: boolean
    salesRatio?: boolean
    launchYear?: boolean
    discontinueYear?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    projectId?: boolean
    name?: boolean
    fixedBOM?: boolean
    variableBOM?: boolean
    multiplier?: boolean
    yearlyTargetQty?: boolean
    monthlyDistribution?: boolean
    salesRatio?: boolean
    launchYear?: boolean
    discontinueYear?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "name" | "fixedBOM" | "variableBOM" | "multiplier" | "yearlyTargetQty" | "monthlyDistribution" | "salesRatio" | "launchYear" | "discontinueYear" | "createdAt" | "updatedAt", ExtArgs["result"]["product"]>
  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type ProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type ProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      name: string
      fixedBOM: number
      variableBOM: number
      multiplier: number
      yearlyTargetQty: number
      monthlyDistribution: string
      salesRatio: number
      launchYear: number
      discontinueYear: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Products and returns the data saved in the database.
     * @param {ProductCreateManyAndReturnArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Products and only return the `id`
     * const productWithIdOnly = await prisma.product.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products and returns the data updated in the database.
     * @param {ProductUpdateManyAndReturnArgs} args - Arguments to update many Products.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Products and only return the `id`
     * const productWithIdOnly = await prisma.product.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Product model
   */
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'String'>
    readonly projectId: FieldRef<"Product", 'String'>
    readonly name: FieldRef<"Product", 'String'>
    readonly fixedBOM: FieldRef<"Product", 'Float'>
    readonly variableBOM: FieldRef<"Product", 'Float'>
    readonly multiplier: FieldRef<"Product", 'Float'>
    readonly yearlyTargetQty: FieldRef<"Product", 'Int'>
    readonly monthlyDistribution: FieldRef<"Product", 'String'>
    readonly salesRatio: FieldRef<"Product", 'Float'>
    readonly launchYear: FieldRef<"Product", 'Int'>
    readonly discontinueYear: FieldRef<"Product", 'Int'>
    readonly createdAt: FieldRef<"Product", 'DateTime'>
    readonly updatedAt: FieldRef<"Product", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
  }

  /**
   * Product createManyAndReturn
   */
  export type ProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product updateManyAndReturn
   */
  export type ProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to delete.
     */
    limit?: number
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model FinancialStatement
   */

  export type AggregateFinancialStatement = {
    _count: FinancialStatementCountAggregateOutputType | null
    _avg: FinancialStatementAvgAggregateOutputType | null
    _sum: FinancialStatementSumAggregateOutputType | null
    _min: FinancialStatementMinAggregateOutputType | null
    _max: FinancialStatementMaxAggregateOutputType | null
  }

  export type FinancialStatementAvgAggregateOutputType = {
    year: number | null
    month: number | null
  }

  export type FinancialStatementSumAggregateOutputType = {
    year: number | null
    month: number | null
  }

  export type FinancialStatementMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    year: number | null
    month: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FinancialStatementMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    year: number | null
    month: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FinancialStatementCountAggregateOutputType = {
    id: number
    projectId: number
    year: number
    month: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FinancialStatementAvgAggregateInputType = {
    year?: true
    month?: true
  }

  export type FinancialStatementSumAggregateInputType = {
    year?: true
    month?: true
  }

  export type FinancialStatementMinAggregateInputType = {
    id?: true
    projectId?: true
    year?: true
    month?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FinancialStatementMaxAggregateInputType = {
    id?: true
    projectId?: true
    year?: true
    month?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FinancialStatementCountAggregateInputType = {
    id?: true
    projectId?: true
    year?: true
    month?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FinancialStatementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FinancialStatement to aggregate.
     */
    where?: FinancialStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinancialStatements to fetch.
     */
    orderBy?: FinancialStatementOrderByWithRelationInput | FinancialStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FinancialStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinancialStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinancialStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FinancialStatements
    **/
    _count?: true | FinancialStatementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FinancialStatementAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FinancialStatementSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FinancialStatementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FinancialStatementMaxAggregateInputType
  }

  export type GetFinancialStatementAggregateType<T extends FinancialStatementAggregateArgs> = {
        [P in keyof T & keyof AggregateFinancialStatement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFinancialStatement[P]>
      : GetScalarType<T[P], AggregateFinancialStatement[P]>
  }




  export type FinancialStatementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FinancialStatementWhereInput
    orderBy?: FinancialStatementOrderByWithAggregationInput | FinancialStatementOrderByWithAggregationInput[]
    by: FinancialStatementScalarFieldEnum[] | FinancialStatementScalarFieldEnum
    having?: FinancialStatementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FinancialStatementCountAggregateInputType | true
    _avg?: FinancialStatementAvgAggregateInputType
    _sum?: FinancialStatementSumAggregateInputType
    _min?: FinancialStatementMinAggregateInputType
    _max?: FinancialStatementMaxAggregateInputType
  }

  export type FinancialStatementGroupByOutputType = {
    id: string
    projectId: string
    year: number
    month: number
    createdAt: Date
    updatedAt: Date
    _count: FinancialStatementCountAggregateOutputType | null
    _avg: FinancialStatementAvgAggregateOutputType | null
    _sum: FinancialStatementSumAggregateOutputType | null
    _min: FinancialStatementMinAggregateOutputType | null
    _max: FinancialStatementMaxAggregateOutputType | null
  }

  type GetFinancialStatementGroupByPayload<T extends FinancialStatementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FinancialStatementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FinancialStatementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FinancialStatementGroupByOutputType[P]>
            : GetScalarType<T[P], FinancialStatementGroupByOutputType[P]>
        }
      >
    >


  export type FinancialStatementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    year?: boolean
    month?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
    incomeStatement?: boolean | FinancialStatement$incomeStatementArgs<ExtArgs>
    balanceSheet?: boolean | FinancialStatement$balanceSheetArgs<ExtArgs>
    cashFlow?: boolean | FinancialStatement$cashFlowArgs<ExtArgs>
  }, ExtArgs["result"]["financialStatement"]>

  export type FinancialStatementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    year?: boolean
    month?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["financialStatement"]>

  export type FinancialStatementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    year?: boolean
    month?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["financialStatement"]>

  export type FinancialStatementSelectScalar = {
    id?: boolean
    projectId?: boolean
    year?: boolean
    month?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FinancialStatementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "year" | "month" | "createdAt" | "updatedAt", ExtArgs["result"]["financialStatement"]>
  export type FinancialStatementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
    incomeStatement?: boolean | FinancialStatement$incomeStatementArgs<ExtArgs>
    balanceSheet?: boolean | FinancialStatement$balanceSheetArgs<ExtArgs>
    cashFlow?: boolean | FinancialStatement$cashFlowArgs<ExtArgs>
  }
  export type FinancialStatementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type FinancialStatementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $FinancialStatementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FinancialStatement"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
      incomeStatement: Prisma.$IncomeStatementPayload<ExtArgs> | null
      balanceSheet: Prisma.$BalanceSheetPayload<ExtArgs> | null
      cashFlow: Prisma.$CashFlowStatementPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      year: number
      month: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["financialStatement"]>
    composites: {}
  }

  type FinancialStatementGetPayload<S extends boolean | null | undefined | FinancialStatementDefaultArgs> = $Result.GetResult<Prisma.$FinancialStatementPayload, S>

  type FinancialStatementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FinancialStatementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FinancialStatementCountAggregateInputType | true
    }

  export interface FinancialStatementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FinancialStatement'], meta: { name: 'FinancialStatement' } }
    /**
     * Find zero or one FinancialStatement that matches the filter.
     * @param {FinancialStatementFindUniqueArgs} args - Arguments to find a FinancialStatement
     * @example
     * // Get one FinancialStatement
     * const financialStatement = await prisma.financialStatement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FinancialStatementFindUniqueArgs>(args: SelectSubset<T, FinancialStatementFindUniqueArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FinancialStatement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FinancialStatementFindUniqueOrThrowArgs} args - Arguments to find a FinancialStatement
     * @example
     * // Get one FinancialStatement
     * const financialStatement = await prisma.financialStatement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FinancialStatementFindUniqueOrThrowArgs>(args: SelectSubset<T, FinancialStatementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FinancialStatement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialStatementFindFirstArgs} args - Arguments to find a FinancialStatement
     * @example
     * // Get one FinancialStatement
     * const financialStatement = await prisma.financialStatement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FinancialStatementFindFirstArgs>(args?: SelectSubset<T, FinancialStatementFindFirstArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FinancialStatement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialStatementFindFirstOrThrowArgs} args - Arguments to find a FinancialStatement
     * @example
     * // Get one FinancialStatement
     * const financialStatement = await prisma.financialStatement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FinancialStatementFindFirstOrThrowArgs>(args?: SelectSubset<T, FinancialStatementFindFirstOrThrowArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FinancialStatements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialStatementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FinancialStatements
     * const financialStatements = await prisma.financialStatement.findMany()
     * 
     * // Get first 10 FinancialStatements
     * const financialStatements = await prisma.financialStatement.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const financialStatementWithIdOnly = await prisma.financialStatement.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FinancialStatementFindManyArgs>(args?: SelectSubset<T, FinancialStatementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FinancialStatement.
     * @param {FinancialStatementCreateArgs} args - Arguments to create a FinancialStatement.
     * @example
     * // Create one FinancialStatement
     * const FinancialStatement = await prisma.financialStatement.create({
     *   data: {
     *     // ... data to create a FinancialStatement
     *   }
     * })
     * 
     */
    create<T extends FinancialStatementCreateArgs>(args: SelectSubset<T, FinancialStatementCreateArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FinancialStatements.
     * @param {FinancialStatementCreateManyArgs} args - Arguments to create many FinancialStatements.
     * @example
     * // Create many FinancialStatements
     * const financialStatement = await prisma.financialStatement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FinancialStatementCreateManyArgs>(args?: SelectSubset<T, FinancialStatementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FinancialStatements and returns the data saved in the database.
     * @param {FinancialStatementCreateManyAndReturnArgs} args - Arguments to create many FinancialStatements.
     * @example
     * // Create many FinancialStatements
     * const financialStatement = await prisma.financialStatement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FinancialStatements and only return the `id`
     * const financialStatementWithIdOnly = await prisma.financialStatement.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FinancialStatementCreateManyAndReturnArgs>(args?: SelectSubset<T, FinancialStatementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FinancialStatement.
     * @param {FinancialStatementDeleteArgs} args - Arguments to delete one FinancialStatement.
     * @example
     * // Delete one FinancialStatement
     * const FinancialStatement = await prisma.financialStatement.delete({
     *   where: {
     *     // ... filter to delete one FinancialStatement
     *   }
     * })
     * 
     */
    delete<T extends FinancialStatementDeleteArgs>(args: SelectSubset<T, FinancialStatementDeleteArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FinancialStatement.
     * @param {FinancialStatementUpdateArgs} args - Arguments to update one FinancialStatement.
     * @example
     * // Update one FinancialStatement
     * const financialStatement = await prisma.financialStatement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FinancialStatementUpdateArgs>(args: SelectSubset<T, FinancialStatementUpdateArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FinancialStatements.
     * @param {FinancialStatementDeleteManyArgs} args - Arguments to filter FinancialStatements to delete.
     * @example
     * // Delete a few FinancialStatements
     * const { count } = await prisma.financialStatement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FinancialStatementDeleteManyArgs>(args?: SelectSubset<T, FinancialStatementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FinancialStatements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialStatementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FinancialStatements
     * const financialStatement = await prisma.financialStatement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FinancialStatementUpdateManyArgs>(args: SelectSubset<T, FinancialStatementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FinancialStatements and returns the data updated in the database.
     * @param {FinancialStatementUpdateManyAndReturnArgs} args - Arguments to update many FinancialStatements.
     * @example
     * // Update many FinancialStatements
     * const financialStatement = await prisma.financialStatement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FinancialStatements and only return the `id`
     * const financialStatementWithIdOnly = await prisma.financialStatement.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FinancialStatementUpdateManyAndReturnArgs>(args: SelectSubset<T, FinancialStatementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FinancialStatement.
     * @param {FinancialStatementUpsertArgs} args - Arguments to update or create a FinancialStatement.
     * @example
     * // Update or create a FinancialStatement
     * const financialStatement = await prisma.financialStatement.upsert({
     *   create: {
     *     // ... data to create a FinancialStatement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FinancialStatement we want to update
     *   }
     * })
     */
    upsert<T extends FinancialStatementUpsertArgs>(args: SelectSubset<T, FinancialStatementUpsertArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FinancialStatements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialStatementCountArgs} args - Arguments to filter FinancialStatements to count.
     * @example
     * // Count the number of FinancialStatements
     * const count = await prisma.financialStatement.count({
     *   where: {
     *     // ... the filter for the FinancialStatements we want to count
     *   }
     * })
    **/
    count<T extends FinancialStatementCountArgs>(
      args?: Subset<T, FinancialStatementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FinancialStatementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FinancialStatement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialStatementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FinancialStatementAggregateArgs>(args: Subset<T, FinancialStatementAggregateArgs>): Prisma.PrismaPromise<GetFinancialStatementAggregateType<T>>

    /**
     * Group by FinancialStatement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialStatementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FinancialStatementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FinancialStatementGroupByArgs['orderBy'] }
        : { orderBy?: FinancialStatementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FinancialStatementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFinancialStatementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FinancialStatement model
   */
  readonly fields: FinancialStatementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FinancialStatement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FinancialStatementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    incomeStatement<T extends FinancialStatement$incomeStatementArgs<ExtArgs> = {}>(args?: Subset<T, FinancialStatement$incomeStatementArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    balanceSheet<T extends FinancialStatement$balanceSheetArgs<ExtArgs> = {}>(args?: Subset<T, FinancialStatement$balanceSheetArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    cashFlow<T extends FinancialStatement$cashFlowArgs<ExtArgs> = {}>(args?: Subset<T, FinancialStatement$cashFlowArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FinancialStatement model
   */
  interface FinancialStatementFieldRefs {
    readonly id: FieldRef<"FinancialStatement", 'String'>
    readonly projectId: FieldRef<"FinancialStatement", 'String'>
    readonly year: FieldRef<"FinancialStatement", 'Int'>
    readonly month: FieldRef<"FinancialStatement", 'Int'>
    readonly createdAt: FieldRef<"FinancialStatement", 'DateTime'>
    readonly updatedAt: FieldRef<"FinancialStatement", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FinancialStatement findUnique
   */
  export type FinancialStatementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * Filter, which FinancialStatement to fetch.
     */
    where: FinancialStatementWhereUniqueInput
  }

  /**
   * FinancialStatement findUniqueOrThrow
   */
  export type FinancialStatementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * Filter, which FinancialStatement to fetch.
     */
    where: FinancialStatementWhereUniqueInput
  }

  /**
   * FinancialStatement findFirst
   */
  export type FinancialStatementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * Filter, which FinancialStatement to fetch.
     */
    where?: FinancialStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinancialStatements to fetch.
     */
    orderBy?: FinancialStatementOrderByWithRelationInput | FinancialStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FinancialStatements.
     */
    cursor?: FinancialStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinancialStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinancialStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FinancialStatements.
     */
    distinct?: FinancialStatementScalarFieldEnum | FinancialStatementScalarFieldEnum[]
  }

  /**
   * FinancialStatement findFirstOrThrow
   */
  export type FinancialStatementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * Filter, which FinancialStatement to fetch.
     */
    where?: FinancialStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinancialStatements to fetch.
     */
    orderBy?: FinancialStatementOrderByWithRelationInput | FinancialStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FinancialStatements.
     */
    cursor?: FinancialStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinancialStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinancialStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FinancialStatements.
     */
    distinct?: FinancialStatementScalarFieldEnum | FinancialStatementScalarFieldEnum[]
  }

  /**
   * FinancialStatement findMany
   */
  export type FinancialStatementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * Filter, which FinancialStatements to fetch.
     */
    where?: FinancialStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinancialStatements to fetch.
     */
    orderBy?: FinancialStatementOrderByWithRelationInput | FinancialStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FinancialStatements.
     */
    cursor?: FinancialStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinancialStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinancialStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FinancialStatements.
     */
    distinct?: FinancialStatementScalarFieldEnum | FinancialStatementScalarFieldEnum[]
  }

  /**
   * FinancialStatement create
   */
  export type FinancialStatementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * The data needed to create a FinancialStatement.
     */
    data: XOR<FinancialStatementCreateInput, FinancialStatementUncheckedCreateInput>
  }

  /**
   * FinancialStatement createMany
   */
  export type FinancialStatementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FinancialStatements.
     */
    data: FinancialStatementCreateManyInput | FinancialStatementCreateManyInput[]
  }

  /**
   * FinancialStatement createManyAndReturn
   */
  export type FinancialStatementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * The data used to create many FinancialStatements.
     */
    data: FinancialStatementCreateManyInput | FinancialStatementCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FinancialStatement update
   */
  export type FinancialStatementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * The data needed to update a FinancialStatement.
     */
    data: XOR<FinancialStatementUpdateInput, FinancialStatementUncheckedUpdateInput>
    /**
     * Choose, which FinancialStatement to update.
     */
    where: FinancialStatementWhereUniqueInput
  }

  /**
   * FinancialStatement updateMany
   */
  export type FinancialStatementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FinancialStatements.
     */
    data: XOR<FinancialStatementUpdateManyMutationInput, FinancialStatementUncheckedUpdateManyInput>
    /**
     * Filter which FinancialStatements to update
     */
    where?: FinancialStatementWhereInput
    /**
     * Limit how many FinancialStatements to update.
     */
    limit?: number
  }

  /**
   * FinancialStatement updateManyAndReturn
   */
  export type FinancialStatementUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * The data used to update FinancialStatements.
     */
    data: XOR<FinancialStatementUpdateManyMutationInput, FinancialStatementUncheckedUpdateManyInput>
    /**
     * Filter which FinancialStatements to update
     */
    where?: FinancialStatementWhereInput
    /**
     * Limit how many FinancialStatements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FinancialStatement upsert
   */
  export type FinancialStatementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * The filter to search for the FinancialStatement to update in case it exists.
     */
    where: FinancialStatementWhereUniqueInput
    /**
     * In case the FinancialStatement found by the `where` argument doesn't exist, create a new FinancialStatement with this data.
     */
    create: XOR<FinancialStatementCreateInput, FinancialStatementUncheckedCreateInput>
    /**
     * In case the FinancialStatement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FinancialStatementUpdateInput, FinancialStatementUncheckedUpdateInput>
  }

  /**
   * FinancialStatement delete
   */
  export type FinancialStatementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
    /**
     * Filter which FinancialStatement to delete.
     */
    where: FinancialStatementWhereUniqueInput
  }

  /**
   * FinancialStatement deleteMany
   */
  export type FinancialStatementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FinancialStatements to delete
     */
    where?: FinancialStatementWhereInput
    /**
     * Limit how many FinancialStatements to delete.
     */
    limit?: number
  }

  /**
   * FinancialStatement.incomeStatement
   */
  export type FinancialStatement$incomeStatementArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    where?: IncomeStatementWhereInput
  }

  /**
   * FinancialStatement.balanceSheet
   */
  export type FinancialStatement$balanceSheetArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    where?: BalanceSheetWhereInput
  }

  /**
   * FinancialStatement.cashFlow
   */
  export type FinancialStatement$cashFlowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    where?: CashFlowStatementWhereInput
  }

  /**
   * FinancialStatement without action
   */
  export type FinancialStatementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialStatement
     */
    select?: FinancialStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinancialStatement
     */
    omit?: FinancialStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinancialStatementInclude<ExtArgs> | null
  }


  /**
   * Model IncomeStatement
   */

  export type AggregateIncomeStatement = {
    _count: IncomeStatementCountAggregateOutputType | null
    _avg: IncomeStatementAvgAggregateOutputType | null
    _sum: IncomeStatementSumAggregateOutputType | null
    _min: IncomeStatementMinAggregateOutputType | null
    _max: IncomeStatementMaxAggregateOutputType | null
  }

  export type IncomeStatementAvgAggregateOutputType = {
    revenue: number | null
    cogsVariable: number | null
    cogsFixed: number | null
    grossProfit: number | null
    sgaVariable: number | null
    sgaFixed: number | null
    depreciation: number | null
    amortization: number | null
    ebitda: number | null
    operatingProfit: number | null
    interestExpense: number | null
    interestIncome: number | null
    ebt: number | null
    taxes: number | null
    netIncome: number | null
  }

  export type IncomeStatementSumAggregateOutputType = {
    revenue: number | null
    cogsVariable: number | null
    cogsFixed: number | null
    grossProfit: number | null
    sgaVariable: number | null
    sgaFixed: number | null
    depreciation: number | null
    amortization: number | null
    ebitda: number | null
    operatingProfit: number | null
    interestExpense: number | null
    interestIncome: number | null
    ebt: number | null
    taxes: number | null
    netIncome: number | null
  }

  export type IncomeStatementMinAggregateOutputType = {
    id: string | null
    financialStatementId: string | null
    revenue: number | null
    cogsVariable: number | null
    cogsFixed: number | null
    grossProfit: number | null
    sgaVariable: number | null
    sgaFixed: number | null
    depreciation: number | null
    amortization: number | null
    ebitda: number | null
    operatingProfit: number | null
    interestExpense: number | null
    interestIncome: number | null
    ebt: number | null
    taxes: number | null
    netIncome: number | null
  }

  export type IncomeStatementMaxAggregateOutputType = {
    id: string | null
    financialStatementId: string | null
    revenue: number | null
    cogsVariable: number | null
    cogsFixed: number | null
    grossProfit: number | null
    sgaVariable: number | null
    sgaFixed: number | null
    depreciation: number | null
    amortization: number | null
    ebitda: number | null
    operatingProfit: number | null
    interestExpense: number | null
    interestIncome: number | null
    ebt: number | null
    taxes: number | null
    netIncome: number | null
  }

  export type IncomeStatementCountAggregateOutputType = {
    id: number
    financialStatementId: number
    revenue: number
    cogsVariable: number
    cogsFixed: number
    grossProfit: number
    sgaVariable: number
    sgaFixed: number
    depreciation: number
    amortization: number
    ebitda: number
    operatingProfit: number
    interestExpense: number
    interestIncome: number
    ebt: number
    taxes: number
    netIncome: number
    _all: number
  }


  export type IncomeStatementAvgAggregateInputType = {
    revenue?: true
    cogsVariable?: true
    cogsFixed?: true
    grossProfit?: true
    sgaVariable?: true
    sgaFixed?: true
    depreciation?: true
    amortization?: true
    ebitda?: true
    operatingProfit?: true
    interestExpense?: true
    interestIncome?: true
    ebt?: true
    taxes?: true
    netIncome?: true
  }

  export type IncomeStatementSumAggregateInputType = {
    revenue?: true
    cogsVariable?: true
    cogsFixed?: true
    grossProfit?: true
    sgaVariable?: true
    sgaFixed?: true
    depreciation?: true
    amortization?: true
    ebitda?: true
    operatingProfit?: true
    interestExpense?: true
    interestIncome?: true
    ebt?: true
    taxes?: true
    netIncome?: true
  }

  export type IncomeStatementMinAggregateInputType = {
    id?: true
    financialStatementId?: true
    revenue?: true
    cogsVariable?: true
    cogsFixed?: true
    grossProfit?: true
    sgaVariable?: true
    sgaFixed?: true
    depreciation?: true
    amortization?: true
    ebitda?: true
    operatingProfit?: true
    interestExpense?: true
    interestIncome?: true
    ebt?: true
    taxes?: true
    netIncome?: true
  }

  export type IncomeStatementMaxAggregateInputType = {
    id?: true
    financialStatementId?: true
    revenue?: true
    cogsVariable?: true
    cogsFixed?: true
    grossProfit?: true
    sgaVariable?: true
    sgaFixed?: true
    depreciation?: true
    amortization?: true
    ebitda?: true
    operatingProfit?: true
    interestExpense?: true
    interestIncome?: true
    ebt?: true
    taxes?: true
    netIncome?: true
  }

  export type IncomeStatementCountAggregateInputType = {
    id?: true
    financialStatementId?: true
    revenue?: true
    cogsVariable?: true
    cogsFixed?: true
    grossProfit?: true
    sgaVariable?: true
    sgaFixed?: true
    depreciation?: true
    amortization?: true
    ebitda?: true
    operatingProfit?: true
    interestExpense?: true
    interestIncome?: true
    ebt?: true
    taxes?: true
    netIncome?: true
    _all?: true
  }

  export type IncomeStatementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IncomeStatement to aggregate.
     */
    where?: IncomeStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IncomeStatements to fetch.
     */
    orderBy?: IncomeStatementOrderByWithRelationInput | IncomeStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IncomeStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IncomeStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IncomeStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IncomeStatements
    **/
    _count?: true | IncomeStatementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: IncomeStatementAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: IncomeStatementSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IncomeStatementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IncomeStatementMaxAggregateInputType
  }

  export type GetIncomeStatementAggregateType<T extends IncomeStatementAggregateArgs> = {
        [P in keyof T & keyof AggregateIncomeStatement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIncomeStatement[P]>
      : GetScalarType<T[P], AggregateIncomeStatement[P]>
  }




  export type IncomeStatementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IncomeStatementWhereInput
    orderBy?: IncomeStatementOrderByWithAggregationInput | IncomeStatementOrderByWithAggregationInput[]
    by: IncomeStatementScalarFieldEnum[] | IncomeStatementScalarFieldEnum
    having?: IncomeStatementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IncomeStatementCountAggregateInputType | true
    _avg?: IncomeStatementAvgAggregateInputType
    _sum?: IncomeStatementSumAggregateInputType
    _min?: IncomeStatementMinAggregateInputType
    _max?: IncomeStatementMaxAggregateInputType
  }

  export type IncomeStatementGroupByOutputType = {
    id: string
    financialStatementId: string
    revenue: number
    cogsVariable: number
    cogsFixed: number
    grossProfit: number
    sgaVariable: number
    sgaFixed: number
    depreciation: number
    amortization: number
    ebitda: number
    operatingProfit: number
    interestExpense: number
    interestIncome: number
    ebt: number
    taxes: number
    netIncome: number
    _count: IncomeStatementCountAggregateOutputType | null
    _avg: IncomeStatementAvgAggregateOutputType | null
    _sum: IncomeStatementSumAggregateOutputType | null
    _min: IncomeStatementMinAggregateOutputType | null
    _max: IncomeStatementMaxAggregateOutputType | null
  }

  type GetIncomeStatementGroupByPayload<T extends IncomeStatementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IncomeStatementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IncomeStatementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IncomeStatementGroupByOutputType[P]>
            : GetScalarType<T[P], IncomeStatementGroupByOutputType[P]>
        }
      >
    >


  export type IncomeStatementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    revenue?: boolean
    cogsVariable?: boolean
    cogsFixed?: boolean
    grossProfit?: boolean
    sgaVariable?: boolean
    sgaFixed?: boolean
    depreciation?: boolean
    amortization?: boolean
    ebitda?: boolean
    operatingProfit?: boolean
    interestExpense?: boolean
    interestIncome?: boolean
    ebt?: boolean
    taxes?: boolean
    netIncome?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["incomeStatement"]>

  export type IncomeStatementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    revenue?: boolean
    cogsVariable?: boolean
    cogsFixed?: boolean
    grossProfit?: boolean
    sgaVariable?: boolean
    sgaFixed?: boolean
    depreciation?: boolean
    amortization?: boolean
    ebitda?: boolean
    operatingProfit?: boolean
    interestExpense?: boolean
    interestIncome?: boolean
    ebt?: boolean
    taxes?: boolean
    netIncome?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["incomeStatement"]>

  export type IncomeStatementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    revenue?: boolean
    cogsVariable?: boolean
    cogsFixed?: boolean
    grossProfit?: boolean
    sgaVariable?: boolean
    sgaFixed?: boolean
    depreciation?: boolean
    amortization?: boolean
    ebitda?: boolean
    operatingProfit?: boolean
    interestExpense?: boolean
    interestIncome?: boolean
    ebt?: boolean
    taxes?: boolean
    netIncome?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["incomeStatement"]>

  export type IncomeStatementSelectScalar = {
    id?: boolean
    financialStatementId?: boolean
    revenue?: boolean
    cogsVariable?: boolean
    cogsFixed?: boolean
    grossProfit?: boolean
    sgaVariable?: boolean
    sgaFixed?: boolean
    depreciation?: boolean
    amortization?: boolean
    ebitda?: boolean
    operatingProfit?: boolean
    interestExpense?: boolean
    interestIncome?: boolean
    ebt?: boolean
    taxes?: boolean
    netIncome?: boolean
  }

  export type IncomeStatementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "financialStatementId" | "revenue" | "cogsVariable" | "cogsFixed" | "grossProfit" | "sgaVariable" | "sgaFixed" | "depreciation" | "amortization" | "ebitda" | "operatingProfit" | "interestExpense" | "interestIncome" | "ebt" | "taxes" | "netIncome", ExtArgs["result"]["incomeStatement"]>
  export type IncomeStatementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }
  export type IncomeStatementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }
  export type IncomeStatementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }

  export type $IncomeStatementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IncomeStatement"
    objects: {
      statement: Prisma.$FinancialStatementPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      financialStatementId: string
      revenue: number
      cogsVariable: number
      cogsFixed: number
      grossProfit: number
      sgaVariable: number
      sgaFixed: number
      depreciation: number
      amortization: number
      ebitda: number
      operatingProfit: number
      interestExpense: number
      interestIncome: number
      ebt: number
      taxes: number
      netIncome: number
    }, ExtArgs["result"]["incomeStatement"]>
    composites: {}
  }

  type IncomeStatementGetPayload<S extends boolean | null | undefined | IncomeStatementDefaultArgs> = $Result.GetResult<Prisma.$IncomeStatementPayload, S>

  type IncomeStatementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IncomeStatementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IncomeStatementCountAggregateInputType | true
    }

  export interface IncomeStatementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IncomeStatement'], meta: { name: 'IncomeStatement' } }
    /**
     * Find zero or one IncomeStatement that matches the filter.
     * @param {IncomeStatementFindUniqueArgs} args - Arguments to find a IncomeStatement
     * @example
     * // Get one IncomeStatement
     * const incomeStatement = await prisma.incomeStatement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IncomeStatementFindUniqueArgs>(args: SelectSubset<T, IncomeStatementFindUniqueArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IncomeStatement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IncomeStatementFindUniqueOrThrowArgs} args - Arguments to find a IncomeStatement
     * @example
     * // Get one IncomeStatement
     * const incomeStatement = await prisma.incomeStatement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IncomeStatementFindUniqueOrThrowArgs>(args: SelectSubset<T, IncomeStatementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IncomeStatement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IncomeStatementFindFirstArgs} args - Arguments to find a IncomeStatement
     * @example
     * // Get one IncomeStatement
     * const incomeStatement = await prisma.incomeStatement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IncomeStatementFindFirstArgs>(args?: SelectSubset<T, IncomeStatementFindFirstArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IncomeStatement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IncomeStatementFindFirstOrThrowArgs} args - Arguments to find a IncomeStatement
     * @example
     * // Get one IncomeStatement
     * const incomeStatement = await prisma.incomeStatement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IncomeStatementFindFirstOrThrowArgs>(args?: SelectSubset<T, IncomeStatementFindFirstOrThrowArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IncomeStatements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IncomeStatementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IncomeStatements
     * const incomeStatements = await prisma.incomeStatement.findMany()
     * 
     * // Get first 10 IncomeStatements
     * const incomeStatements = await prisma.incomeStatement.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const incomeStatementWithIdOnly = await prisma.incomeStatement.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IncomeStatementFindManyArgs>(args?: SelectSubset<T, IncomeStatementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IncomeStatement.
     * @param {IncomeStatementCreateArgs} args - Arguments to create a IncomeStatement.
     * @example
     * // Create one IncomeStatement
     * const IncomeStatement = await prisma.incomeStatement.create({
     *   data: {
     *     // ... data to create a IncomeStatement
     *   }
     * })
     * 
     */
    create<T extends IncomeStatementCreateArgs>(args: SelectSubset<T, IncomeStatementCreateArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IncomeStatements.
     * @param {IncomeStatementCreateManyArgs} args - Arguments to create many IncomeStatements.
     * @example
     * // Create many IncomeStatements
     * const incomeStatement = await prisma.incomeStatement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IncomeStatementCreateManyArgs>(args?: SelectSubset<T, IncomeStatementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IncomeStatements and returns the data saved in the database.
     * @param {IncomeStatementCreateManyAndReturnArgs} args - Arguments to create many IncomeStatements.
     * @example
     * // Create many IncomeStatements
     * const incomeStatement = await prisma.incomeStatement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IncomeStatements and only return the `id`
     * const incomeStatementWithIdOnly = await prisma.incomeStatement.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IncomeStatementCreateManyAndReturnArgs>(args?: SelectSubset<T, IncomeStatementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IncomeStatement.
     * @param {IncomeStatementDeleteArgs} args - Arguments to delete one IncomeStatement.
     * @example
     * // Delete one IncomeStatement
     * const IncomeStatement = await prisma.incomeStatement.delete({
     *   where: {
     *     // ... filter to delete one IncomeStatement
     *   }
     * })
     * 
     */
    delete<T extends IncomeStatementDeleteArgs>(args: SelectSubset<T, IncomeStatementDeleteArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IncomeStatement.
     * @param {IncomeStatementUpdateArgs} args - Arguments to update one IncomeStatement.
     * @example
     * // Update one IncomeStatement
     * const incomeStatement = await prisma.incomeStatement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IncomeStatementUpdateArgs>(args: SelectSubset<T, IncomeStatementUpdateArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IncomeStatements.
     * @param {IncomeStatementDeleteManyArgs} args - Arguments to filter IncomeStatements to delete.
     * @example
     * // Delete a few IncomeStatements
     * const { count } = await prisma.incomeStatement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IncomeStatementDeleteManyArgs>(args?: SelectSubset<T, IncomeStatementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IncomeStatements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IncomeStatementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IncomeStatements
     * const incomeStatement = await prisma.incomeStatement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IncomeStatementUpdateManyArgs>(args: SelectSubset<T, IncomeStatementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IncomeStatements and returns the data updated in the database.
     * @param {IncomeStatementUpdateManyAndReturnArgs} args - Arguments to update many IncomeStatements.
     * @example
     * // Update many IncomeStatements
     * const incomeStatement = await prisma.incomeStatement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IncomeStatements and only return the `id`
     * const incomeStatementWithIdOnly = await prisma.incomeStatement.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IncomeStatementUpdateManyAndReturnArgs>(args: SelectSubset<T, IncomeStatementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IncomeStatement.
     * @param {IncomeStatementUpsertArgs} args - Arguments to update or create a IncomeStatement.
     * @example
     * // Update or create a IncomeStatement
     * const incomeStatement = await prisma.incomeStatement.upsert({
     *   create: {
     *     // ... data to create a IncomeStatement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IncomeStatement we want to update
     *   }
     * })
     */
    upsert<T extends IncomeStatementUpsertArgs>(args: SelectSubset<T, IncomeStatementUpsertArgs<ExtArgs>>): Prisma__IncomeStatementClient<$Result.GetResult<Prisma.$IncomeStatementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IncomeStatements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IncomeStatementCountArgs} args - Arguments to filter IncomeStatements to count.
     * @example
     * // Count the number of IncomeStatements
     * const count = await prisma.incomeStatement.count({
     *   where: {
     *     // ... the filter for the IncomeStatements we want to count
     *   }
     * })
    **/
    count<T extends IncomeStatementCountArgs>(
      args?: Subset<T, IncomeStatementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IncomeStatementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IncomeStatement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IncomeStatementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IncomeStatementAggregateArgs>(args: Subset<T, IncomeStatementAggregateArgs>): Prisma.PrismaPromise<GetIncomeStatementAggregateType<T>>

    /**
     * Group by IncomeStatement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IncomeStatementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IncomeStatementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IncomeStatementGroupByArgs['orderBy'] }
        : { orderBy?: IncomeStatementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IncomeStatementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIncomeStatementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IncomeStatement model
   */
  readonly fields: IncomeStatementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IncomeStatement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IncomeStatementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    statement<T extends FinancialStatementDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FinancialStatementDefaultArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the IncomeStatement model
   */
  interface IncomeStatementFieldRefs {
    readonly id: FieldRef<"IncomeStatement", 'String'>
    readonly financialStatementId: FieldRef<"IncomeStatement", 'String'>
    readonly revenue: FieldRef<"IncomeStatement", 'Float'>
    readonly cogsVariable: FieldRef<"IncomeStatement", 'Float'>
    readonly cogsFixed: FieldRef<"IncomeStatement", 'Float'>
    readonly grossProfit: FieldRef<"IncomeStatement", 'Float'>
    readonly sgaVariable: FieldRef<"IncomeStatement", 'Float'>
    readonly sgaFixed: FieldRef<"IncomeStatement", 'Float'>
    readonly depreciation: FieldRef<"IncomeStatement", 'Float'>
    readonly amortization: FieldRef<"IncomeStatement", 'Float'>
    readonly ebitda: FieldRef<"IncomeStatement", 'Float'>
    readonly operatingProfit: FieldRef<"IncomeStatement", 'Float'>
    readonly interestExpense: FieldRef<"IncomeStatement", 'Float'>
    readonly interestIncome: FieldRef<"IncomeStatement", 'Float'>
    readonly ebt: FieldRef<"IncomeStatement", 'Float'>
    readonly taxes: FieldRef<"IncomeStatement", 'Float'>
    readonly netIncome: FieldRef<"IncomeStatement", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * IncomeStatement findUnique
   */
  export type IncomeStatementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * Filter, which IncomeStatement to fetch.
     */
    where: IncomeStatementWhereUniqueInput
  }

  /**
   * IncomeStatement findUniqueOrThrow
   */
  export type IncomeStatementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * Filter, which IncomeStatement to fetch.
     */
    where: IncomeStatementWhereUniqueInput
  }

  /**
   * IncomeStatement findFirst
   */
  export type IncomeStatementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * Filter, which IncomeStatement to fetch.
     */
    where?: IncomeStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IncomeStatements to fetch.
     */
    orderBy?: IncomeStatementOrderByWithRelationInput | IncomeStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IncomeStatements.
     */
    cursor?: IncomeStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IncomeStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IncomeStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IncomeStatements.
     */
    distinct?: IncomeStatementScalarFieldEnum | IncomeStatementScalarFieldEnum[]
  }

  /**
   * IncomeStatement findFirstOrThrow
   */
  export type IncomeStatementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * Filter, which IncomeStatement to fetch.
     */
    where?: IncomeStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IncomeStatements to fetch.
     */
    orderBy?: IncomeStatementOrderByWithRelationInput | IncomeStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IncomeStatements.
     */
    cursor?: IncomeStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IncomeStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IncomeStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IncomeStatements.
     */
    distinct?: IncomeStatementScalarFieldEnum | IncomeStatementScalarFieldEnum[]
  }

  /**
   * IncomeStatement findMany
   */
  export type IncomeStatementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * Filter, which IncomeStatements to fetch.
     */
    where?: IncomeStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IncomeStatements to fetch.
     */
    orderBy?: IncomeStatementOrderByWithRelationInput | IncomeStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IncomeStatements.
     */
    cursor?: IncomeStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IncomeStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IncomeStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IncomeStatements.
     */
    distinct?: IncomeStatementScalarFieldEnum | IncomeStatementScalarFieldEnum[]
  }

  /**
   * IncomeStatement create
   */
  export type IncomeStatementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * The data needed to create a IncomeStatement.
     */
    data: XOR<IncomeStatementCreateInput, IncomeStatementUncheckedCreateInput>
  }

  /**
   * IncomeStatement createMany
   */
  export type IncomeStatementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IncomeStatements.
     */
    data: IncomeStatementCreateManyInput | IncomeStatementCreateManyInput[]
  }

  /**
   * IncomeStatement createManyAndReturn
   */
  export type IncomeStatementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * The data used to create many IncomeStatements.
     */
    data: IncomeStatementCreateManyInput | IncomeStatementCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * IncomeStatement update
   */
  export type IncomeStatementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * The data needed to update a IncomeStatement.
     */
    data: XOR<IncomeStatementUpdateInput, IncomeStatementUncheckedUpdateInput>
    /**
     * Choose, which IncomeStatement to update.
     */
    where: IncomeStatementWhereUniqueInput
  }

  /**
   * IncomeStatement updateMany
   */
  export type IncomeStatementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IncomeStatements.
     */
    data: XOR<IncomeStatementUpdateManyMutationInput, IncomeStatementUncheckedUpdateManyInput>
    /**
     * Filter which IncomeStatements to update
     */
    where?: IncomeStatementWhereInput
    /**
     * Limit how many IncomeStatements to update.
     */
    limit?: number
  }

  /**
   * IncomeStatement updateManyAndReturn
   */
  export type IncomeStatementUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * The data used to update IncomeStatements.
     */
    data: XOR<IncomeStatementUpdateManyMutationInput, IncomeStatementUncheckedUpdateManyInput>
    /**
     * Filter which IncomeStatements to update
     */
    where?: IncomeStatementWhereInput
    /**
     * Limit how many IncomeStatements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * IncomeStatement upsert
   */
  export type IncomeStatementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * The filter to search for the IncomeStatement to update in case it exists.
     */
    where: IncomeStatementWhereUniqueInput
    /**
     * In case the IncomeStatement found by the `where` argument doesn't exist, create a new IncomeStatement with this data.
     */
    create: XOR<IncomeStatementCreateInput, IncomeStatementUncheckedCreateInput>
    /**
     * In case the IncomeStatement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IncomeStatementUpdateInput, IncomeStatementUncheckedUpdateInput>
  }

  /**
   * IncomeStatement delete
   */
  export type IncomeStatementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
    /**
     * Filter which IncomeStatement to delete.
     */
    where: IncomeStatementWhereUniqueInput
  }

  /**
   * IncomeStatement deleteMany
   */
  export type IncomeStatementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IncomeStatements to delete
     */
    where?: IncomeStatementWhereInput
    /**
     * Limit how many IncomeStatements to delete.
     */
    limit?: number
  }

  /**
   * IncomeStatement without action
   */
  export type IncomeStatementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IncomeStatement
     */
    select?: IncomeStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IncomeStatement
     */
    omit?: IncomeStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IncomeStatementInclude<ExtArgs> | null
  }


  /**
   * Model BalanceSheet
   */

  export type AggregateBalanceSheet = {
    _count: BalanceSheetCountAggregateOutputType | null
    _avg: BalanceSheetAvgAggregateOutputType | null
    _sum: BalanceSheetSumAggregateOutputType | null
    _min: BalanceSheetMinAggregateOutputType | null
    _max: BalanceSheetMaxAggregateOutputType | null
  }

  export type BalanceSheetAvgAggregateOutputType = {
    cashAndEquivalents: number | null
    accountsReceivable: number | null
    inventory: number | null
    prepaidExpenses: number | null
    totalCurrentAssets: number | null
    grossPPE: number | null
    accumulatedDepreciation: number | null
    netPPE: number | null
    intangibleAssets: number | null
    totalNonCurrentAssets: number | null
    totalAssets: number | null
    accountsPayable: number | null
    accruedExpenses: number | null
    taxesPayable: number | null
    shortTermDebt: number | null
    deferredRevenue: number | null
    totalCurrentLiabs: number | null
    longTermDebt: number | null
    totalNonCurrentLiabs: number | null
    totalLiabilities: number | null
    retainedEarnings: number | null
    capitalStock: number | null
    totalEquity: number | null
  }

  export type BalanceSheetSumAggregateOutputType = {
    cashAndEquivalents: number | null
    accountsReceivable: number | null
    inventory: number | null
    prepaidExpenses: number | null
    totalCurrentAssets: number | null
    grossPPE: number | null
    accumulatedDepreciation: number | null
    netPPE: number | null
    intangibleAssets: number | null
    totalNonCurrentAssets: number | null
    totalAssets: number | null
    accountsPayable: number | null
    accruedExpenses: number | null
    taxesPayable: number | null
    shortTermDebt: number | null
    deferredRevenue: number | null
    totalCurrentLiabs: number | null
    longTermDebt: number | null
    totalNonCurrentLiabs: number | null
    totalLiabilities: number | null
    retainedEarnings: number | null
    capitalStock: number | null
    totalEquity: number | null
  }

  export type BalanceSheetMinAggregateOutputType = {
    id: string | null
    financialStatementId: string | null
    cashAndEquivalents: number | null
    accountsReceivable: number | null
    inventory: number | null
    prepaidExpenses: number | null
    totalCurrentAssets: number | null
    grossPPE: number | null
    accumulatedDepreciation: number | null
    netPPE: number | null
    intangibleAssets: number | null
    totalNonCurrentAssets: number | null
    totalAssets: number | null
    accountsPayable: number | null
    accruedExpenses: number | null
    taxesPayable: number | null
    shortTermDebt: number | null
    deferredRevenue: number | null
    totalCurrentLiabs: number | null
    longTermDebt: number | null
    totalNonCurrentLiabs: number | null
    totalLiabilities: number | null
    retainedEarnings: number | null
    capitalStock: number | null
    totalEquity: number | null
  }

  export type BalanceSheetMaxAggregateOutputType = {
    id: string | null
    financialStatementId: string | null
    cashAndEquivalents: number | null
    accountsReceivable: number | null
    inventory: number | null
    prepaidExpenses: number | null
    totalCurrentAssets: number | null
    grossPPE: number | null
    accumulatedDepreciation: number | null
    netPPE: number | null
    intangibleAssets: number | null
    totalNonCurrentAssets: number | null
    totalAssets: number | null
    accountsPayable: number | null
    accruedExpenses: number | null
    taxesPayable: number | null
    shortTermDebt: number | null
    deferredRevenue: number | null
    totalCurrentLiabs: number | null
    longTermDebt: number | null
    totalNonCurrentLiabs: number | null
    totalLiabilities: number | null
    retainedEarnings: number | null
    capitalStock: number | null
    totalEquity: number | null
  }

  export type BalanceSheetCountAggregateOutputType = {
    id: number
    financialStatementId: number
    cashAndEquivalents: number
    accountsReceivable: number
    inventory: number
    prepaidExpenses: number
    totalCurrentAssets: number
    grossPPE: number
    accumulatedDepreciation: number
    netPPE: number
    intangibleAssets: number
    totalNonCurrentAssets: number
    totalAssets: number
    accountsPayable: number
    accruedExpenses: number
    taxesPayable: number
    shortTermDebt: number
    deferredRevenue: number
    totalCurrentLiabs: number
    longTermDebt: number
    totalNonCurrentLiabs: number
    totalLiabilities: number
    retainedEarnings: number
    capitalStock: number
    totalEquity: number
    _all: number
  }


  export type BalanceSheetAvgAggregateInputType = {
    cashAndEquivalents?: true
    accountsReceivable?: true
    inventory?: true
    prepaidExpenses?: true
    totalCurrentAssets?: true
    grossPPE?: true
    accumulatedDepreciation?: true
    netPPE?: true
    intangibleAssets?: true
    totalNonCurrentAssets?: true
    totalAssets?: true
    accountsPayable?: true
    accruedExpenses?: true
    taxesPayable?: true
    shortTermDebt?: true
    deferredRevenue?: true
    totalCurrentLiabs?: true
    longTermDebt?: true
    totalNonCurrentLiabs?: true
    totalLiabilities?: true
    retainedEarnings?: true
    capitalStock?: true
    totalEquity?: true
  }

  export type BalanceSheetSumAggregateInputType = {
    cashAndEquivalents?: true
    accountsReceivable?: true
    inventory?: true
    prepaidExpenses?: true
    totalCurrentAssets?: true
    grossPPE?: true
    accumulatedDepreciation?: true
    netPPE?: true
    intangibleAssets?: true
    totalNonCurrentAssets?: true
    totalAssets?: true
    accountsPayable?: true
    accruedExpenses?: true
    taxesPayable?: true
    shortTermDebt?: true
    deferredRevenue?: true
    totalCurrentLiabs?: true
    longTermDebt?: true
    totalNonCurrentLiabs?: true
    totalLiabilities?: true
    retainedEarnings?: true
    capitalStock?: true
    totalEquity?: true
  }

  export type BalanceSheetMinAggregateInputType = {
    id?: true
    financialStatementId?: true
    cashAndEquivalents?: true
    accountsReceivable?: true
    inventory?: true
    prepaidExpenses?: true
    totalCurrentAssets?: true
    grossPPE?: true
    accumulatedDepreciation?: true
    netPPE?: true
    intangibleAssets?: true
    totalNonCurrentAssets?: true
    totalAssets?: true
    accountsPayable?: true
    accruedExpenses?: true
    taxesPayable?: true
    shortTermDebt?: true
    deferredRevenue?: true
    totalCurrentLiabs?: true
    longTermDebt?: true
    totalNonCurrentLiabs?: true
    totalLiabilities?: true
    retainedEarnings?: true
    capitalStock?: true
    totalEquity?: true
  }

  export type BalanceSheetMaxAggregateInputType = {
    id?: true
    financialStatementId?: true
    cashAndEquivalents?: true
    accountsReceivable?: true
    inventory?: true
    prepaidExpenses?: true
    totalCurrentAssets?: true
    grossPPE?: true
    accumulatedDepreciation?: true
    netPPE?: true
    intangibleAssets?: true
    totalNonCurrentAssets?: true
    totalAssets?: true
    accountsPayable?: true
    accruedExpenses?: true
    taxesPayable?: true
    shortTermDebt?: true
    deferredRevenue?: true
    totalCurrentLiabs?: true
    longTermDebt?: true
    totalNonCurrentLiabs?: true
    totalLiabilities?: true
    retainedEarnings?: true
    capitalStock?: true
    totalEquity?: true
  }

  export type BalanceSheetCountAggregateInputType = {
    id?: true
    financialStatementId?: true
    cashAndEquivalents?: true
    accountsReceivable?: true
    inventory?: true
    prepaidExpenses?: true
    totalCurrentAssets?: true
    grossPPE?: true
    accumulatedDepreciation?: true
    netPPE?: true
    intangibleAssets?: true
    totalNonCurrentAssets?: true
    totalAssets?: true
    accountsPayable?: true
    accruedExpenses?: true
    taxesPayable?: true
    shortTermDebt?: true
    deferredRevenue?: true
    totalCurrentLiabs?: true
    longTermDebt?: true
    totalNonCurrentLiabs?: true
    totalLiabilities?: true
    retainedEarnings?: true
    capitalStock?: true
    totalEquity?: true
    _all?: true
  }

  export type BalanceSheetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BalanceSheet to aggregate.
     */
    where?: BalanceSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BalanceSheets to fetch.
     */
    orderBy?: BalanceSheetOrderByWithRelationInput | BalanceSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BalanceSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BalanceSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BalanceSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BalanceSheets
    **/
    _count?: true | BalanceSheetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BalanceSheetAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BalanceSheetSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BalanceSheetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BalanceSheetMaxAggregateInputType
  }

  export type GetBalanceSheetAggregateType<T extends BalanceSheetAggregateArgs> = {
        [P in keyof T & keyof AggregateBalanceSheet]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBalanceSheet[P]>
      : GetScalarType<T[P], AggregateBalanceSheet[P]>
  }




  export type BalanceSheetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BalanceSheetWhereInput
    orderBy?: BalanceSheetOrderByWithAggregationInput | BalanceSheetOrderByWithAggregationInput[]
    by: BalanceSheetScalarFieldEnum[] | BalanceSheetScalarFieldEnum
    having?: BalanceSheetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BalanceSheetCountAggregateInputType | true
    _avg?: BalanceSheetAvgAggregateInputType
    _sum?: BalanceSheetSumAggregateInputType
    _min?: BalanceSheetMinAggregateInputType
    _max?: BalanceSheetMaxAggregateInputType
  }

  export type BalanceSheetGroupByOutputType = {
    id: string
    financialStatementId: string
    cashAndEquivalents: number
    accountsReceivable: number
    inventory: number
    prepaidExpenses: number
    totalCurrentAssets: number
    grossPPE: number
    accumulatedDepreciation: number
    netPPE: number
    intangibleAssets: number
    totalNonCurrentAssets: number
    totalAssets: number
    accountsPayable: number
    accruedExpenses: number
    taxesPayable: number
    shortTermDebt: number
    deferredRevenue: number
    totalCurrentLiabs: number
    longTermDebt: number
    totalNonCurrentLiabs: number
    totalLiabilities: number
    retainedEarnings: number
    capitalStock: number
    totalEquity: number
    _count: BalanceSheetCountAggregateOutputType | null
    _avg: BalanceSheetAvgAggregateOutputType | null
    _sum: BalanceSheetSumAggregateOutputType | null
    _min: BalanceSheetMinAggregateOutputType | null
    _max: BalanceSheetMaxAggregateOutputType | null
  }

  type GetBalanceSheetGroupByPayload<T extends BalanceSheetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BalanceSheetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BalanceSheetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BalanceSheetGroupByOutputType[P]>
            : GetScalarType<T[P], BalanceSheetGroupByOutputType[P]>
        }
      >
    >


  export type BalanceSheetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    cashAndEquivalents?: boolean
    accountsReceivable?: boolean
    inventory?: boolean
    prepaidExpenses?: boolean
    totalCurrentAssets?: boolean
    grossPPE?: boolean
    accumulatedDepreciation?: boolean
    netPPE?: boolean
    intangibleAssets?: boolean
    totalNonCurrentAssets?: boolean
    totalAssets?: boolean
    accountsPayable?: boolean
    accruedExpenses?: boolean
    taxesPayable?: boolean
    shortTermDebt?: boolean
    deferredRevenue?: boolean
    totalCurrentLiabs?: boolean
    longTermDebt?: boolean
    totalNonCurrentLiabs?: boolean
    totalLiabilities?: boolean
    retainedEarnings?: boolean
    capitalStock?: boolean
    totalEquity?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["balanceSheet"]>

  export type BalanceSheetSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    cashAndEquivalents?: boolean
    accountsReceivable?: boolean
    inventory?: boolean
    prepaidExpenses?: boolean
    totalCurrentAssets?: boolean
    grossPPE?: boolean
    accumulatedDepreciation?: boolean
    netPPE?: boolean
    intangibleAssets?: boolean
    totalNonCurrentAssets?: boolean
    totalAssets?: boolean
    accountsPayable?: boolean
    accruedExpenses?: boolean
    taxesPayable?: boolean
    shortTermDebt?: boolean
    deferredRevenue?: boolean
    totalCurrentLiabs?: boolean
    longTermDebt?: boolean
    totalNonCurrentLiabs?: boolean
    totalLiabilities?: boolean
    retainedEarnings?: boolean
    capitalStock?: boolean
    totalEquity?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["balanceSheet"]>

  export type BalanceSheetSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    cashAndEquivalents?: boolean
    accountsReceivable?: boolean
    inventory?: boolean
    prepaidExpenses?: boolean
    totalCurrentAssets?: boolean
    grossPPE?: boolean
    accumulatedDepreciation?: boolean
    netPPE?: boolean
    intangibleAssets?: boolean
    totalNonCurrentAssets?: boolean
    totalAssets?: boolean
    accountsPayable?: boolean
    accruedExpenses?: boolean
    taxesPayable?: boolean
    shortTermDebt?: boolean
    deferredRevenue?: boolean
    totalCurrentLiabs?: boolean
    longTermDebt?: boolean
    totalNonCurrentLiabs?: boolean
    totalLiabilities?: boolean
    retainedEarnings?: boolean
    capitalStock?: boolean
    totalEquity?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["balanceSheet"]>

  export type BalanceSheetSelectScalar = {
    id?: boolean
    financialStatementId?: boolean
    cashAndEquivalents?: boolean
    accountsReceivable?: boolean
    inventory?: boolean
    prepaidExpenses?: boolean
    totalCurrentAssets?: boolean
    grossPPE?: boolean
    accumulatedDepreciation?: boolean
    netPPE?: boolean
    intangibleAssets?: boolean
    totalNonCurrentAssets?: boolean
    totalAssets?: boolean
    accountsPayable?: boolean
    accruedExpenses?: boolean
    taxesPayable?: boolean
    shortTermDebt?: boolean
    deferredRevenue?: boolean
    totalCurrentLiabs?: boolean
    longTermDebt?: boolean
    totalNonCurrentLiabs?: boolean
    totalLiabilities?: boolean
    retainedEarnings?: boolean
    capitalStock?: boolean
    totalEquity?: boolean
  }

  export type BalanceSheetOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "financialStatementId" | "cashAndEquivalents" | "accountsReceivable" | "inventory" | "prepaidExpenses" | "totalCurrentAssets" | "grossPPE" | "accumulatedDepreciation" | "netPPE" | "intangibleAssets" | "totalNonCurrentAssets" | "totalAssets" | "accountsPayable" | "accruedExpenses" | "taxesPayable" | "shortTermDebt" | "deferredRevenue" | "totalCurrentLiabs" | "longTermDebt" | "totalNonCurrentLiabs" | "totalLiabilities" | "retainedEarnings" | "capitalStock" | "totalEquity", ExtArgs["result"]["balanceSheet"]>
  export type BalanceSheetInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }
  export type BalanceSheetIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }
  export type BalanceSheetIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }

  export type $BalanceSheetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BalanceSheet"
    objects: {
      statement: Prisma.$FinancialStatementPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      financialStatementId: string
      cashAndEquivalents: number
      accountsReceivable: number
      inventory: number
      prepaidExpenses: number
      totalCurrentAssets: number
      grossPPE: number
      accumulatedDepreciation: number
      netPPE: number
      intangibleAssets: number
      totalNonCurrentAssets: number
      totalAssets: number
      accountsPayable: number
      accruedExpenses: number
      taxesPayable: number
      shortTermDebt: number
      deferredRevenue: number
      totalCurrentLiabs: number
      longTermDebt: number
      totalNonCurrentLiabs: number
      totalLiabilities: number
      retainedEarnings: number
      capitalStock: number
      totalEquity: number
    }, ExtArgs["result"]["balanceSheet"]>
    composites: {}
  }

  type BalanceSheetGetPayload<S extends boolean | null | undefined | BalanceSheetDefaultArgs> = $Result.GetResult<Prisma.$BalanceSheetPayload, S>

  type BalanceSheetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BalanceSheetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BalanceSheetCountAggregateInputType | true
    }

  export interface BalanceSheetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BalanceSheet'], meta: { name: 'BalanceSheet' } }
    /**
     * Find zero or one BalanceSheet that matches the filter.
     * @param {BalanceSheetFindUniqueArgs} args - Arguments to find a BalanceSheet
     * @example
     * // Get one BalanceSheet
     * const balanceSheet = await prisma.balanceSheet.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BalanceSheetFindUniqueArgs>(args: SelectSubset<T, BalanceSheetFindUniqueArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BalanceSheet that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BalanceSheetFindUniqueOrThrowArgs} args - Arguments to find a BalanceSheet
     * @example
     * // Get one BalanceSheet
     * const balanceSheet = await prisma.balanceSheet.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BalanceSheetFindUniqueOrThrowArgs>(args: SelectSubset<T, BalanceSheetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BalanceSheet that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BalanceSheetFindFirstArgs} args - Arguments to find a BalanceSheet
     * @example
     * // Get one BalanceSheet
     * const balanceSheet = await prisma.balanceSheet.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BalanceSheetFindFirstArgs>(args?: SelectSubset<T, BalanceSheetFindFirstArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BalanceSheet that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BalanceSheetFindFirstOrThrowArgs} args - Arguments to find a BalanceSheet
     * @example
     * // Get one BalanceSheet
     * const balanceSheet = await prisma.balanceSheet.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BalanceSheetFindFirstOrThrowArgs>(args?: SelectSubset<T, BalanceSheetFindFirstOrThrowArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BalanceSheets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BalanceSheetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BalanceSheets
     * const balanceSheets = await prisma.balanceSheet.findMany()
     * 
     * // Get first 10 BalanceSheets
     * const balanceSheets = await prisma.balanceSheet.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const balanceSheetWithIdOnly = await prisma.balanceSheet.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BalanceSheetFindManyArgs>(args?: SelectSubset<T, BalanceSheetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BalanceSheet.
     * @param {BalanceSheetCreateArgs} args - Arguments to create a BalanceSheet.
     * @example
     * // Create one BalanceSheet
     * const BalanceSheet = await prisma.balanceSheet.create({
     *   data: {
     *     // ... data to create a BalanceSheet
     *   }
     * })
     * 
     */
    create<T extends BalanceSheetCreateArgs>(args: SelectSubset<T, BalanceSheetCreateArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BalanceSheets.
     * @param {BalanceSheetCreateManyArgs} args - Arguments to create many BalanceSheets.
     * @example
     * // Create many BalanceSheets
     * const balanceSheet = await prisma.balanceSheet.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BalanceSheetCreateManyArgs>(args?: SelectSubset<T, BalanceSheetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BalanceSheets and returns the data saved in the database.
     * @param {BalanceSheetCreateManyAndReturnArgs} args - Arguments to create many BalanceSheets.
     * @example
     * // Create many BalanceSheets
     * const balanceSheet = await prisma.balanceSheet.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BalanceSheets and only return the `id`
     * const balanceSheetWithIdOnly = await prisma.balanceSheet.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BalanceSheetCreateManyAndReturnArgs>(args?: SelectSubset<T, BalanceSheetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BalanceSheet.
     * @param {BalanceSheetDeleteArgs} args - Arguments to delete one BalanceSheet.
     * @example
     * // Delete one BalanceSheet
     * const BalanceSheet = await prisma.balanceSheet.delete({
     *   where: {
     *     // ... filter to delete one BalanceSheet
     *   }
     * })
     * 
     */
    delete<T extends BalanceSheetDeleteArgs>(args: SelectSubset<T, BalanceSheetDeleteArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BalanceSheet.
     * @param {BalanceSheetUpdateArgs} args - Arguments to update one BalanceSheet.
     * @example
     * // Update one BalanceSheet
     * const balanceSheet = await prisma.balanceSheet.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BalanceSheetUpdateArgs>(args: SelectSubset<T, BalanceSheetUpdateArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BalanceSheets.
     * @param {BalanceSheetDeleteManyArgs} args - Arguments to filter BalanceSheets to delete.
     * @example
     * // Delete a few BalanceSheets
     * const { count } = await prisma.balanceSheet.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BalanceSheetDeleteManyArgs>(args?: SelectSubset<T, BalanceSheetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BalanceSheets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BalanceSheetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BalanceSheets
     * const balanceSheet = await prisma.balanceSheet.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BalanceSheetUpdateManyArgs>(args: SelectSubset<T, BalanceSheetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BalanceSheets and returns the data updated in the database.
     * @param {BalanceSheetUpdateManyAndReturnArgs} args - Arguments to update many BalanceSheets.
     * @example
     * // Update many BalanceSheets
     * const balanceSheet = await prisma.balanceSheet.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BalanceSheets and only return the `id`
     * const balanceSheetWithIdOnly = await prisma.balanceSheet.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BalanceSheetUpdateManyAndReturnArgs>(args: SelectSubset<T, BalanceSheetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BalanceSheet.
     * @param {BalanceSheetUpsertArgs} args - Arguments to update or create a BalanceSheet.
     * @example
     * // Update or create a BalanceSheet
     * const balanceSheet = await prisma.balanceSheet.upsert({
     *   create: {
     *     // ... data to create a BalanceSheet
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BalanceSheet we want to update
     *   }
     * })
     */
    upsert<T extends BalanceSheetUpsertArgs>(args: SelectSubset<T, BalanceSheetUpsertArgs<ExtArgs>>): Prisma__BalanceSheetClient<$Result.GetResult<Prisma.$BalanceSheetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BalanceSheets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BalanceSheetCountArgs} args - Arguments to filter BalanceSheets to count.
     * @example
     * // Count the number of BalanceSheets
     * const count = await prisma.balanceSheet.count({
     *   where: {
     *     // ... the filter for the BalanceSheets we want to count
     *   }
     * })
    **/
    count<T extends BalanceSheetCountArgs>(
      args?: Subset<T, BalanceSheetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BalanceSheetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BalanceSheet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BalanceSheetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BalanceSheetAggregateArgs>(args: Subset<T, BalanceSheetAggregateArgs>): Prisma.PrismaPromise<GetBalanceSheetAggregateType<T>>

    /**
     * Group by BalanceSheet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BalanceSheetGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BalanceSheetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BalanceSheetGroupByArgs['orderBy'] }
        : { orderBy?: BalanceSheetGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BalanceSheetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBalanceSheetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BalanceSheet model
   */
  readonly fields: BalanceSheetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BalanceSheet.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BalanceSheetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    statement<T extends FinancialStatementDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FinancialStatementDefaultArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BalanceSheet model
   */
  interface BalanceSheetFieldRefs {
    readonly id: FieldRef<"BalanceSheet", 'String'>
    readonly financialStatementId: FieldRef<"BalanceSheet", 'String'>
    readonly cashAndEquivalents: FieldRef<"BalanceSheet", 'Float'>
    readonly accountsReceivable: FieldRef<"BalanceSheet", 'Float'>
    readonly inventory: FieldRef<"BalanceSheet", 'Float'>
    readonly prepaidExpenses: FieldRef<"BalanceSheet", 'Float'>
    readonly totalCurrentAssets: FieldRef<"BalanceSheet", 'Float'>
    readonly grossPPE: FieldRef<"BalanceSheet", 'Float'>
    readonly accumulatedDepreciation: FieldRef<"BalanceSheet", 'Float'>
    readonly netPPE: FieldRef<"BalanceSheet", 'Float'>
    readonly intangibleAssets: FieldRef<"BalanceSheet", 'Float'>
    readonly totalNonCurrentAssets: FieldRef<"BalanceSheet", 'Float'>
    readonly totalAssets: FieldRef<"BalanceSheet", 'Float'>
    readonly accountsPayable: FieldRef<"BalanceSheet", 'Float'>
    readonly accruedExpenses: FieldRef<"BalanceSheet", 'Float'>
    readonly taxesPayable: FieldRef<"BalanceSheet", 'Float'>
    readonly shortTermDebt: FieldRef<"BalanceSheet", 'Float'>
    readonly deferredRevenue: FieldRef<"BalanceSheet", 'Float'>
    readonly totalCurrentLiabs: FieldRef<"BalanceSheet", 'Float'>
    readonly longTermDebt: FieldRef<"BalanceSheet", 'Float'>
    readonly totalNonCurrentLiabs: FieldRef<"BalanceSheet", 'Float'>
    readonly totalLiabilities: FieldRef<"BalanceSheet", 'Float'>
    readonly retainedEarnings: FieldRef<"BalanceSheet", 'Float'>
    readonly capitalStock: FieldRef<"BalanceSheet", 'Float'>
    readonly totalEquity: FieldRef<"BalanceSheet", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * BalanceSheet findUnique
   */
  export type BalanceSheetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * Filter, which BalanceSheet to fetch.
     */
    where: BalanceSheetWhereUniqueInput
  }

  /**
   * BalanceSheet findUniqueOrThrow
   */
  export type BalanceSheetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * Filter, which BalanceSheet to fetch.
     */
    where: BalanceSheetWhereUniqueInput
  }

  /**
   * BalanceSheet findFirst
   */
  export type BalanceSheetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * Filter, which BalanceSheet to fetch.
     */
    where?: BalanceSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BalanceSheets to fetch.
     */
    orderBy?: BalanceSheetOrderByWithRelationInput | BalanceSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BalanceSheets.
     */
    cursor?: BalanceSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BalanceSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BalanceSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BalanceSheets.
     */
    distinct?: BalanceSheetScalarFieldEnum | BalanceSheetScalarFieldEnum[]
  }

  /**
   * BalanceSheet findFirstOrThrow
   */
  export type BalanceSheetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * Filter, which BalanceSheet to fetch.
     */
    where?: BalanceSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BalanceSheets to fetch.
     */
    orderBy?: BalanceSheetOrderByWithRelationInput | BalanceSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BalanceSheets.
     */
    cursor?: BalanceSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BalanceSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BalanceSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BalanceSheets.
     */
    distinct?: BalanceSheetScalarFieldEnum | BalanceSheetScalarFieldEnum[]
  }

  /**
   * BalanceSheet findMany
   */
  export type BalanceSheetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * Filter, which BalanceSheets to fetch.
     */
    where?: BalanceSheetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BalanceSheets to fetch.
     */
    orderBy?: BalanceSheetOrderByWithRelationInput | BalanceSheetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BalanceSheets.
     */
    cursor?: BalanceSheetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BalanceSheets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BalanceSheets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BalanceSheets.
     */
    distinct?: BalanceSheetScalarFieldEnum | BalanceSheetScalarFieldEnum[]
  }

  /**
   * BalanceSheet create
   */
  export type BalanceSheetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * The data needed to create a BalanceSheet.
     */
    data: XOR<BalanceSheetCreateInput, BalanceSheetUncheckedCreateInput>
  }

  /**
   * BalanceSheet createMany
   */
  export type BalanceSheetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BalanceSheets.
     */
    data: BalanceSheetCreateManyInput | BalanceSheetCreateManyInput[]
  }

  /**
   * BalanceSheet createManyAndReturn
   */
  export type BalanceSheetCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * The data used to create many BalanceSheets.
     */
    data: BalanceSheetCreateManyInput | BalanceSheetCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BalanceSheet update
   */
  export type BalanceSheetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * The data needed to update a BalanceSheet.
     */
    data: XOR<BalanceSheetUpdateInput, BalanceSheetUncheckedUpdateInput>
    /**
     * Choose, which BalanceSheet to update.
     */
    where: BalanceSheetWhereUniqueInput
  }

  /**
   * BalanceSheet updateMany
   */
  export type BalanceSheetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BalanceSheets.
     */
    data: XOR<BalanceSheetUpdateManyMutationInput, BalanceSheetUncheckedUpdateManyInput>
    /**
     * Filter which BalanceSheets to update
     */
    where?: BalanceSheetWhereInput
    /**
     * Limit how many BalanceSheets to update.
     */
    limit?: number
  }

  /**
   * BalanceSheet updateManyAndReturn
   */
  export type BalanceSheetUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * The data used to update BalanceSheets.
     */
    data: XOR<BalanceSheetUpdateManyMutationInput, BalanceSheetUncheckedUpdateManyInput>
    /**
     * Filter which BalanceSheets to update
     */
    where?: BalanceSheetWhereInput
    /**
     * Limit how many BalanceSheets to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BalanceSheet upsert
   */
  export type BalanceSheetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * The filter to search for the BalanceSheet to update in case it exists.
     */
    where: BalanceSheetWhereUniqueInput
    /**
     * In case the BalanceSheet found by the `where` argument doesn't exist, create a new BalanceSheet with this data.
     */
    create: XOR<BalanceSheetCreateInput, BalanceSheetUncheckedCreateInput>
    /**
     * In case the BalanceSheet was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BalanceSheetUpdateInput, BalanceSheetUncheckedUpdateInput>
  }

  /**
   * BalanceSheet delete
   */
  export type BalanceSheetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
    /**
     * Filter which BalanceSheet to delete.
     */
    where: BalanceSheetWhereUniqueInput
  }

  /**
   * BalanceSheet deleteMany
   */
  export type BalanceSheetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BalanceSheets to delete
     */
    where?: BalanceSheetWhereInput
    /**
     * Limit how many BalanceSheets to delete.
     */
    limit?: number
  }

  /**
   * BalanceSheet without action
   */
  export type BalanceSheetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BalanceSheet
     */
    select?: BalanceSheetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BalanceSheet
     */
    omit?: BalanceSheetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BalanceSheetInclude<ExtArgs> | null
  }


  /**
   * Model CashFlowStatement
   */

  export type AggregateCashFlowStatement = {
    _count: CashFlowStatementCountAggregateOutputType | null
    _avg: CashFlowStatementAvgAggregateOutputType | null
    _sum: CashFlowStatementSumAggregateOutputType | null
    _min: CashFlowStatementMinAggregateOutputType | null
    _max: CashFlowStatementMaxAggregateOutputType | null
  }

  export type CashFlowStatementAvgAggregateOutputType = {
    netIncome: number | null
    depreciationAndAmort: number | null
    changeInAR: number | null
    changeInInventory: number | null
    changeInPrepaid: number | null
    changeInAP: number | null
    changeInAccrued: number | null
    changeInTaxesPayable: number | null
    changeInDeferredRev: number | null
    cashFromOperations: number | null
    capitalExpenditures: number | null
    cashFromInvesting: number | null
    shortTermDebtIssued: number | null
    longTermDebtIssued: number | null
    equityIssued: number | null
    dividendsPaid: number | null
    cashFromFinancing: number | null
    netChangeInCash: number | null
    beginningCashBalance: number | null
    endingCashBalance: number | null
  }

  export type CashFlowStatementSumAggregateOutputType = {
    netIncome: number | null
    depreciationAndAmort: number | null
    changeInAR: number | null
    changeInInventory: number | null
    changeInPrepaid: number | null
    changeInAP: number | null
    changeInAccrued: number | null
    changeInTaxesPayable: number | null
    changeInDeferredRev: number | null
    cashFromOperations: number | null
    capitalExpenditures: number | null
    cashFromInvesting: number | null
    shortTermDebtIssued: number | null
    longTermDebtIssued: number | null
    equityIssued: number | null
    dividendsPaid: number | null
    cashFromFinancing: number | null
    netChangeInCash: number | null
    beginningCashBalance: number | null
    endingCashBalance: number | null
  }

  export type CashFlowStatementMinAggregateOutputType = {
    id: string | null
    financialStatementId: string | null
    netIncome: number | null
    depreciationAndAmort: number | null
    changeInAR: number | null
    changeInInventory: number | null
    changeInPrepaid: number | null
    changeInAP: number | null
    changeInAccrued: number | null
    changeInTaxesPayable: number | null
    changeInDeferredRev: number | null
    cashFromOperations: number | null
    capitalExpenditures: number | null
    cashFromInvesting: number | null
    shortTermDebtIssued: number | null
    longTermDebtIssued: number | null
    equityIssued: number | null
    dividendsPaid: number | null
    cashFromFinancing: number | null
    netChangeInCash: number | null
    beginningCashBalance: number | null
    endingCashBalance: number | null
  }

  export type CashFlowStatementMaxAggregateOutputType = {
    id: string | null
    financialStatementId: string | null
    netIncome: number | null
    depreciationAndAmort: number | null
    changeInAR: number | null
    changeInInventory: number | null
    changeInPrepaid: number | null
    changeInAP: number | null
    changeInAccrued: number | null
    changeInTaxesPayable: number | null
    changeInDeferredRev: number | null
    cashFromOperations: number | null
    capitalExpenditures: number | null
    cashFromInvesting: number | null
    shortTermDebtIssued: number | null
    longTermDebtIssued: number | null
    equityIssued: number | null
    dividendsPaid: number | null
    cashFromFinancing: number | null
    netChangeInCash: number | null
    beginningCashBalance: number | null
    endingCashBalance: number | null
  }

  export type CashFlowStatementCountAggregateOutputType = {
    id: number
    financialStatementId: number
    netIncome: number
    depreciationAndAmort: number
    changeInAR: number
    changeInInventory: number
    changeInPrepaid: number
    changeInAP: number
    changeInAccrued: number
    changeInTaxesPayable: number
    changeInDeferredRev: number
    cashFromOperations: number
    capitalExpenditures: number
    cashFromInvesting: number
    shortTermDebtIssued: number
    longTermDebtIssued: number
    equityIssued: number
    dividendsPaid: number
    cashFromFinancing: number
    netChangeInCash: number
    beginningCashBalance: number
    endingCashBalance: number
    _all: number
  }


  export type CashFlowStatementAvgAggregateInputType = {
    netIncome?: true
    depreciationAndAmort?: true
    changeInAR?: true
    changeInInventory?: true
    changeInPrepaid?: true
    changeInAP?: true
    changeInAccrued?: true
    changeInTaxesPayable?: true
    changeInDeferredRev?: true
    cashFromOperations?: true
    capitalExpenditures?: true
    cashFromInvesting?: true
    shortTermDebtIssued?: true
    longTermDebtIssued?: true
    equityIssued?: true
    dividendsPaid?: true
    cashFromFinancing?: true
    netChangeInCash?: true
    beginningCashBalance?: true
    endingCashBalance?: true
  }

  export type CashFlowStatementSumAggregateInputType = {
    netIncome?: true
    depreciationAndAmort?: true
    changeInAR?: true
    changeInInventory?: true
    changeInPrepaid?: true
    changeInAP?: true
    changeInAccrued?: true
    changeInTaxesPayable?: true
    changeInDeferredRev?: true
    cashFromOperations?: true
    capitalExpenditures?: true
    cashFromInvesting?: true
    shortTermDebtIssued?: true
    longTermDebtIssued?: true
    equityIssued?: true
    dividendsPaid?: true
    cashFromFinancing?: true
    netChangeInCash?: true
    beginningCashBalance?: true
    endingCashBalance?: true
  }

  export type CashFlowStatementMinAggregateInputType = {
    id?: true
    financialStatementId?: true
    netIncome?: true
    depreciationAndAmort?: true
    changeInAR?: true
    changeInInventory?: true
    changeInPrepaid?: true
    changeInAP?: true
    changeInAccrued?: true
    changeInTaxesPayable?: true
    changeInDeferredRev?: true
    cashFromOperations?: true
    capitalExpenditures?: true
    cashFromInvesting?: true
    shortTermDebtIssued?: true
    longTermDebtIssued?: true
    equityIssued?: true
    dividendsPaid?: true
    cashFromFinancing?: true
    netChangeInCash?: true
    beginningCashBalance?: true
    endingCashBalance?: true
  }

  export type CashFlowStatementMaxAggregateInputType = {
    id?: true
    financialStatementId?: true
    netIncome?: true
    depreciationAndAmort?: true
    changeInAR?: true
    changeInInventory?: true
    changeInPrepaid?: true
    changeInAP?: true
    changeInAccrued?: true
    changeInTaxesPayable?: true
    changeInDeferredRev?: true
    cashFromOperations?: true
    capitalExpenditures?: true
    cashFromInvesting?: true
    shortTermDebtIssued?: true
    longTermDebtIssued?: true
    equityIssued?: true
    dividendsPaid?: true
    cashFromFinancing?: true
    netChangeInCash?: true
    beginningCashBalance?: true
    endingCashBalance?: true
  }

  export type CashFlowStatementCountAggregateInputType = {
    id?: true
    financialStatementId?: true
    netIncome?: true
    depreciationAndAmort?: true
    changeInAR?: true
    changeInInventory?: true
    changeInPrepaid?: true
    changeInAP?: true
    changeInAccrued?: true
    changeInTaxesPayable?: true
    changeInDeferredRev?: true
    cashFromOperations?: true
    capitalExpenditures?: true
    cashFromInvesting?: true
    shortTermDebtIssued?: true
    longTermDebtIssued?: true
    equityIssued?: true
    dividendsPaid?: true
    cashFromFinancing?: true
    netChangeInCash?: true
    beginningCashBalance?: true
    endingCashBalance?: true
    _all?: true
  }

  export type CashFlowStatementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashFlowStatement to aggregate.
     */
    where?: CashFlowStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashFlowStatements to fetch.
     */
    orderBy?: CashFlowStatementOrderByWithRelationInput | CashFlowStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CashFlowStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashFlowStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashFlowStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CashFlowStatements
    **/
    _count?: true | CashFlowStatementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CashFlowStatementAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CashFlowStatementSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CashFlowStatementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CashFlowStatementMaxAggregateInputType
  }

  export type GetCashFlowStatementAggregateType<T extends CashFlowStatementAggregateArgs> = {
        [P in keyof T & keyof AggregateCashFlowStatement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCashFlowStatement[P]>
      : GetScalarType<T[P], AggregateCashFlowStatement[P]>
  }




  export type CashFlowStatementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashFlowStatementWhereInput
    orderBy?: CashFlowStatementOrderByWithAggregationInput | CashFlowStatementOrderByWithAggregationInput[]
    by: CashFlowStatementScalarFieldEnum[] | CashFlowStatementScalarFieldEnum
    having?: CashFlowStatementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CashFlowStatementCountAggregateInputType | true
    _avg?: CashFlowStatementAvgAggregateInputType
    _sum?: CashFlowStatementSumAggregateInputType
    _min?: CashFlowStatementMinAggregateInputType
    _max?: CashFlowStatementMaxAggregateInputType
  }

  export type CashFlowStatementGroupByOutputType = {
    id: string
    financialStatementId: string
    netIncome: number
    depreciationAndAmort: number
    changeInAR: number
    changeInInventory: number
    changeInPrepaid: number
    changeInAP: number
    changeInAccrued: number
    changeInTaxesPayable: number
    changeInDeferredRev: number
    cashFromOperations: number
    capitalExpenditures: number
    cashFromInvesting: number
    shortTermDebtIssued: number
    longTermDebtIssued: number
    equityIssued: number
    dividendsPaid: number
    cashFromFinancing: number
    netChangeInCash: number
    beginningCashBalance: number
    endingCashBalance: number
    _count: CashFlowStatementCountAggregateOutputType | null
    _avg: CashFlowStatementAvgAggregateOutputType | null
    _sum: CashFlowStatementSumAggregateOutputType | null
    _min: CashFlowStatementMinAggregateOutputType | null
    _max: CashFlowStatementMaxAggregateOutputType | null
  }

  type GetCashFlowStatementGroupByPayload<T extends CashFlowStatementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CashFlowStatementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CashFlowStatementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CashFlowStatementGroupByOutputType[P]>
            : GetScalarType<T[P], CashFlowStatementGroupByOutputType[P]>
        }
      >
    >


  export type CashFlowStatementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    netIncome?: boolean
    depreciationAndAmort?: boolean
    changeInAR?: boolean
    changeInInventory?: boolean
    changeInPrepaid?: boolean
    changeInAP?: boolean
    changeInAccrued?: boolean
    changeInTaxesPayable?: boolean
    changeInDeferredRev?: boolean
    cashFromOperations?: boolean
    capitalExpenditures?: boolean
    cashFromInvesting?: boolean
    shortTermDebtIssued?: boolean
    longTermDebtIssued?: boolean
    equityIssued?: boolean
    dividendsPaid?: boolean
    cashFromFinancing?: boolean
    netChangeInCash?: boolean
    beginningCashBalance?: boolean
    endingCashBalance?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashFlowStatement"]>

  export type CashFlowStatementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    netIncome?: boolean
    depreciationAndAmort?: boolean
    changeInAR?: boolean
    changeInInventory?: boolean
    changeInPrepaid?: boolean
    changeInAP?: boolean
    changeInAccrued?: boolean
    changeInTaxesPayable?: boolean
    changeInDeferredRev?: boolean
    cashFromOperations?: boolean
    capitalExpenditures?: boolean
    cashFromInvesting?: boolean
    shortTermDebtIssued?: boolean
    longTermDebtIssued?: boolean
    equityIssued?: boolean
    dividendsPaid?: boolean
    cashFromFinancing?: boolean
    netChangeInCash?: boolean
    beginningCashBalance?: boolean
    endingCashBalance?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashFlowStatement"]>

  export type CashFlowStatementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    financialStatementId?: boolean
    netIncome?: boolean
    depreciationAndAmort?: boolean
    changeInAR?: boolean
    changeInInventory?: boolean
    changeInPrepaid?: boolean
    changeInAP?: boolean
    changeInAccrued?: boolean
    changeInTaxesPayable?: boolean
    changeInDeferredRev?: boolean
    cashFromOperations?: boolean
    capitalExpenditures?: boolean
    cashFromInvesting?: boolean
    shortTermDebtIssued?: boolean
    longTermDebtIssued?: boolean
    equityIssued?: boolean
    dividendsPaid?: boolean
    cashFromFinancing?: boolean
    netChangeInCash?: boolean
    beginningCashBalance?: boolean
    endingCashBalance?: boolean
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashFlowStatement"]>

  export type CashFlowStatementSelectScalar = {
    id?: boolean
    financialStatementId?: boolean
    netIncome?: boolean
    depreciationAndAmort?: boolean
    changeInAR?: boolean
    changeInInventory?: boolean
    changeInPrepaid?: boolean
    changeInAP?: boolean
    changeInAccrued?: boolean
    changeInTaxesPayable?: boolean
    changeInDeferredRev?: boolean
    cashFromOperations?: boolean
    capitalExpenditures?: boolean
    cashFromInvesting?: boolean
    shortTermDebtIssued?: boolean
    longTermDebtIssued?: boolean
    equityIssued?: boolean
    dividendsPaid?: boolean
    cashFromFinancing?: boolean
    netChangeInCash?: boolean
    beginningCashBalance?: boolean
    endingCashBalance?: boolean
  }

  export type CashFlowStatementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "financialStatementId" | "netIncome" | "depreciationAndAmort" | "changeInAR" | "changeInInventory" | "changeInPrepaid" | "changeInAP" | "changeInAccrued" | "changeInTaxesPayable" | "changeInDeferredRev" | "cashFromOperations" | "capitalExpenditures" | "cashFromInvesting" | "shortTermDebtIssued" | "longTermDebtIssued" | "equityIssued" | "dividendsPaid" | "cashFromFinancing" | "netChangeInCash" | "beginningCashBalance" | "endingCashBalance", ExtArgs["result"]["cashFlowStatement"]>
  export type CashFlowStatementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }
  export type CashFlowStatementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }
  export type CashFlowStatementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statement?: boolean | FinancialStatementDefaultArgs<ExtArgs>
  }

  export type $CashFlowStatementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CashFlowStatement"
    objects: {
      statement: Prisma.$FinancialStatementPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      financialStatementId: string
      netIncome: number
      depreciationAndAmort: number
      changeInAR: number
      changeInInventory: number
      changeInPrepaid: number
      changeInAP: number
      changeInAccrued: number
      changeInTaxesPayable: number
      changeInDeferredRev: number
      cashFromOperations: number
      capitalExpenditures: number
      cashFromInvesting: number
      shortTermDebtIssued: number
      longTermDebtIssued: number
      equityIssued: number
      dividendsPaid: number
      cashFromFinancing: number
      netChangeInCash: number
      beginningCashBalance: number
      endingCashBalance: number
    }, ExtArgs["result"]["cashFlowStatement"]>
    composites: {}
  }

  type CashFlowStatementGetPayload<S extends boolean | null | undefined | CashFlowStatementDefaultArgs> = $Result.GetResult<Prisma.$CashFlowStatementPayload, S>

  type CashFlowStatementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CashFlowStatementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CashFlowStatementCountAggregateInputType | true
    }

  export interface CashFlowStatementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CashFlowStatement'], meta: { name: 'CashFlowStatement' } }
    /**
     * Find zero or one CashFlowStatement that matches the filter.
     * @param {CashFlowStatementFindUniqueArgs} args - Arguments to find a CashFlowStatement
     * @example
     * // Get one CashFlowStatement
     * const cashFlowStatement = await prisma.cashFlowStatement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CashFlowStatementFindUniqueArgs>(args: SelectSubset<T, CashFlowStatementFindUniqueArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CashFlowStatement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CashFlowStatementFindUniqueOrThrowArgs} args - Arguments to find a CashFlowStatement
     * @example
     * // Get one CashFlowStatement
     * const cashFlowStatement = await prisma.cashFlowStatement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CashFlowStatementFindUniqueOrThrowArgs>(args: SelectSubset<T, CashFlowStatementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CashFlowStatement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashFlowStatementFindFirstArgs} args - Arguments to find a CashFlowStatement
     * @example
     * // Get one CashFlowStatement
     * const cashFlowStatement = await prisma.cashFlowStatement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CashFlowStatementFindFirstArgs>(args?: SelectSubset<T, CashFlowStatementFindFirstArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CashFlowStatement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashFlowStatementFindFirstOrThrowArgs} args - Arguments to find a CashFlowStatement
     * @example
     * // Get one CashFlowStatement
     * const cashFlowStatement = await prisma.cashFlowStatement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CashFlowStatementFindFirstOrThrowArgs>(args?: SelectSubset<T, CashFlowStatementFindFirstOrThrowArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CashFlowStatements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashFlowStatementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CashFlowStatements
     * const cashFlowStatements = await prisma.cashFlowStatement.findMany()
     * 
     * // Get first 10 CashFlowStatements
     * const cashFlowStatements = await prisma.cashFlowStatement.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cashFlowStatementWithIdOnly = await prisma.cashFlowStatement.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CashFlowStatementFindManyArgs>(args?: SelectSubset<T, CashFlowStatementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CashFlowStatement.
     * @param {CashFlowStatementCreateArgs} args - Arguments to create a CashFlowStatement.
     * @example
     * // Create one CashFlowStatement
     * const CashFlowStatement = await prisma.cashFlowStatement.create({
     *   data: {
     *     // ... data to create a CashFlowStatement
     *   }
     * })
     * 
     */
    create<T extends CashFlowStatementCreateArgs>(args: SelectSubset<T, CashFlowStatementCreateArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CashFlowStatements.
     * @param {CashFlowStatementCreateManyArgs} args - Arguments to create many CashFlowStatements.
     * @example
     * // Create many CashFlowStatements
     * const cashFlowStatement = await prisma.cashFlowStatement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CashFlowStatementCreateManyArgs>(args?: SelectSubset<T, CashFlowStatementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CashFlowStatements and returns the data saved in the database.
     * @param {CashFlowStatementCreateManyAndReturnArgs} args - Arguments to create many CashFlowStatements.
     * @example
     * // Create many CashFlowStatements
     * const cashFlowStatement = await prisma.cashFlowStatement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CashFlowStatements and only return the `id`
     * const cashFlowStatementWithIdOnly = await prisma.cashFlowStatement.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CashFlowStatementCreateManyAndReturnArgs>(args?: SelectSubset<T, CashFlowStatementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CashFlowStatement.
     * @param {CashFlowStatementDeleteArgs} args - Arguments to delete one CashFlowStatement.
     * @example
     * // Delete one CashFlowStatement
     * const CashFlowStatement = await prisma.cashFlowStatement.delete({
     *   where: {
     *     // ... filter to delete one CashFlowStatement
     *   }
     * })
     * 
     */
    delete<T extends CashFlowStatementDeleteArgs>(args: SelectSubset<T, CashFlowStatementDeleteArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CashFlowStatement.
     * @param {CashFlowStatementUpdateArgs} args - Arguments to update one CashFlowStatement.
     * @example
     * // Update one CashFlowStatement
     * const cashFlowStatement = await prisma.cashFlowStatement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CashFlowStatementUpdateArgs>(args: SelectSubset<T, CashFlowStatementUpdateArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CashFlowStatements.
     * @param {CashFlowStatementDeleteManyArgs} args - Arguments to filter CashFlowStatements to delete.
     * @example
     * // Delete a few CashFlowStatements
     * const { count } = await prisma.cashFlowStatement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CashFlowStatementDeleteManyArgs>(args?: SelectSubset<T, CashFlowStatementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CashFlowStatements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashFlowStatementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CashFlowStatements
     * const cashFlowStatement = await prisma.cashFlowStatement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CashFlowStatementUpdateManyArgs>(args: SelectSubset<T, CashFlowStatementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CashFlowStatements and returns the data updated in the database.
     * @param {CashFlowStatementUpdateManyAndReturnArgs} args - Arguments to update many CashFlowStatements.
     * @example
     * // Update many CashFlowStatements
     * const cashFlowStatement = await prisma.cashFlowStatement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CashFlowStatements and only return the `id`
     * const cashFlowStatementWithIdOnly = await prisma.cashFlowStatement.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CashFlowStatementUpdateManyAndReturnArgs>(args: SelectSubset<T, CashFlowStatementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CashFlowStatement.
     * @param {CashFlowStatementUpsertArgs} args - Arguments to update or create a CashFlowStatement.
     * @example
     * // Update or create a CashFlowStatement
     * const cashFlowStatement = await prisma.cashFlowStatement.upsert({
     *   create: {
     *     // ... data to create a CashFlowStatement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CashFlowStatement we want to update
     *   }
     * })
     */
    upsert<T extends CashFlowStatementUpsertArgs>(args: SelectSubset<T, CashFlowStatementUpsertArgs<ExtArgs>>): Prisma__CashFlowStatementClient<$Result.GetResult<Prisma.$CashFlowStatementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CashFlowStatements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashFlowStatementCountArgs} args - Arguments to filter CashFlowStatements to count.
     * @example
     * // Count the number of CashFlowStatements
     * const count = await prisma.cashFlowStatement.count({
     *   where: {
     *     // ... the filter for the CashFlowStatements we want to count
     *   }
     * })
    **/
    count<T extends CashFlowStatementCountArgs>(
      args?: Subset<T, CashFlowStatementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CashFlowStatementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CashFlowStatement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashFlowStatementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CashFlowStatementAggregateArgs>(args: Subset<T, CashFlowStatementAggregateArgs>): Prisma.PrismaPromise<GetCashFlowStatementAggregateType<T>>

    /**
     * Group by CashFlowStatement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashFlowStatementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CashFlowStatementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CashFlowStatementGroupByArgs['orderBy'] }
        : { orderBy?: CashFlowStatementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CashFlowStatementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCashFlowStatementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CashFlowStatement model
   */
  readonly fields: CashFlowStatementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CashFlowStatement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CashFlowStatementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    statement<T extends FinancialStatementDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FinancialStatementDefaultArgs<ExtArgs>>): Prisma__FinancialStatementClient<$Result.GetResult<Prisma.$FinancialStatementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CashFlowStatement model
   */
  interface CashFlowStatementFieldRefs {
    readonly id: FieldRef<"CashFlowStatement", 'String'>
    readonly financialStatementId: FieldRef<"CashFlowStatement", 'String'>
    readonly netIncome: FieldRef<"CashFlowStatement", 'Float'>
    readonly depreciationAndAmort: FieldRef<"CashFlowStatement", 'Float'>
    readonly changeInAR: FieldRef<"CashFlowStatement", 'Float'>
    readonly changeInInventory: FieldRef<"CashFlowStatement", 'Float'>
    readonly changeInPrepaid: FieldRef<"CashFlowStatement", 'Float'>
    readonly changeInAP: FieldRef<"CashFlowStatement", 'Float'>
    readonly changeInAccrued: FieldRef<"CashFlowStatement", 'Float'>
    readonly changeInTaxesPayable: FieldRef<"CashFlowStatement", 'Float'>
    readonly changeInDeferredRev: FieldRef<"CashFlowStatement", 'Float'>
    readonly cashFromOperations: FieldRef<"CashFlowStatement", 'Float'>
    readonly capitalExpenditures: FieldRef<"CashFlowStatement", 'Float'>
    readonly cashFromInvesting: FieldRef<"CashFlowStatement", 'Float'>
    readonly shortTermDebtIssued: FieldRef<"CashFlowStatement", 'Float'>
    readonly longTermDebtIssued: FieldRef<"CashFlowStatement", 'Float'>
    readonly equityIssued: FieldRef<"CashFlowStatement", 'Float'>
    readonly dividendsPaid: FieldRef<"CashFlowStatement", 'Float'>
    readonly cashFromFinancing: FieldRef<"CashFlowStatement", 'Float'>
    readonly netChangeInCash: FieldRef<"CashFlowStatement", 'Float'>
    readonly beginningCashBalance: FieldRef<"CashFlowStatement", 'Float'>
    readonly endingCashBalance: FieldRef<"CashFlowStatement", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * CashFlowStatement findUnique
   */
  export type CashFlowStatementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * Filter, which CashFlowStatement to fetch.
     */
    where: CashFlowStatementWhereUniqueInput
  }

  /**
   * CashFlowStatement findUniqueOrThrow
   */
  export type CashFlowStatementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * Filter, which CashFlowStatement to fetch.
     */
    where: CashFlowStatementWhereUniqueInput
  }

  /**
   * CashFlowStatement findFirst
   */
  export type CashFlowStatementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * Filter, which CashFlowStatement to fetch.
     */
    where?: CashFlowStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashFlowStatements to fetch.
     */
    orderBy?: CashFlowStatementOrderByWithRelationInput | CashFlowStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashFlowStatements.
     */
    cursor?: CashFlowStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashFlowStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashFlowStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashFlowStatements.
     */
    distinct?: CashFlowStatementScalarFieldEnum | CashFlowStatementScalarFieldEnum[]
  }

  /**
   * CashFlowStatement findFirstOrThrow
   */
  export type CashFlowStatementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * Filter, which CashFlowStatement to fetch.
     */
    where?: CashFlowStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashFlowStatements to fetch.
     */
    orderBy?: CashFlowStatementOrderByWithRelationInput | CashFlowStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashFlowStatements.
     */
    cursor?: CashFlowStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashFlowStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashFlowStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashFlowStatements.
     */
    distinct?: CashFlowStatementScalarFieldEnum | CashFlowStatementScalarFieldEnum[]
  }

  /**
   * CashFlowStatement findMany
   */
  export type CashFlowStatementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * Filter, which CashFlowStatements to fetch.
     */
    where?: CashFlowStatementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashFlowStatements to fetch.
     */
    orderBy?: CashFlowStatementOrderByWithRelationInput | CashFlowStatementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CashFlowStatements.
     */
    cursor?: CashFlowStatementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashFlowStatements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashFlowStatements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashFlowStatements.
     */
    distinct?: CashFlowStatementScalarFieldEnum | CashFlowStatementScalarFieldEnum[]
  }

  /**
   * CashFlowStatement create
   */
  export type CashFlowStatementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * The data needed to create a CashFlowStatement.
     */
    data: XOR<CashFlowStatementCreateInput, CashFlowStatementUncheckedCreateInput>
  }

  /**
   * CashFlowStatement createMany
   */
  export type CashFlowStatementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CashFlowStatements.
     */
    data: CashFlowStatementCreateManyInput | CashFlowStatementCreateManyInput[]
  }

  /**
   * CashFlowStatement createManyAndReturn
   */
  export type CashFlowStatementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * The data used to create many CashFlowStatements.
     */
    data: CashFlowStatementCreateManyInput | CashFlowStatementCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CashFlowStatement update
   */
  export type CashFlowStatementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * The data needed to update a CashFlowStatement.
     */
    data: XOR<CashFlowStatementUpdateInput, CashFlowStatementUncheckedUpdateInput>
    /**
     * Choose, which CashFlowStatement to update.
     */
    where: CashFlowStatementWhereUniqueInput
  }

  /**
   * CashFlowStatement updateMany
   */
  export type CashFlowStatementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CashFlowStatements.
     */
    data: XOR<CashFlowStatementUpdateManyMutationInput, CashFlowStatementUncheckedUpdateManyInput>
    /**
     * Filter which CashFlowStatements to update
     */
    where?: CashFlowStatementWhereInput
    /**
     * Limit how many CashFlowStatements to update.
     */
    limit?: number
  }

  /**
   * CashFlowStatement updateManyAndReturn
   */
  export type CashFlowStatementUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * The data used to update CashFlowStatements.
     */
    data: XOR<CashFlowStatementUpdateManyMutationInput, CashFlowStatementUncheckedUpdateManyInput>
    /**
     * Filter which CashFlowStatements to update
     */
    where?: CashFlowStatementWhereInput
    /**
     * Limit how many CashFlowStatements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CashFlowStatement upsert
   */
  export type CashFlowStatementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * The filter to search for the CashFlowStatement to update in case it exists.
     */
    where: CashFlowStatementWhereUniqueInput
    /**
     * In case the CashFlowStatement found by the `where` argument doesn't exist, create a new CashFlowStatement with this data.
     */
    create: XOR<CashFlowStatementCreateInput, CashFlowStatementUncheckedCreateInput>
    /**
     * In case the CashFlowStatement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CashFlowStatementUpdateInput, CashFlowStatementUncheckedUpdateInput>
  }

  /**
   * CashFlowStatement delete
   */
  export type CashFlowStatementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
    /**
     * Filter which CashFlowStatement to delete.
     */
    where: CashFlowStatementWhereUniqueInput
  }

  /**
   * CashFlowStatement deleteMany
   */
  export type CashFlowStatementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashFlowStatements to delete
     */
    where?: CashFlowStatementWhereInput
    /**
     * Limit how many CashFlowStatements to delete.
     */
    limit?: number
  }

  /**
   * CashFlowStatement without action
   */
  export type CashFlowStatementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashFlowStatement
     */
    select?: CashFlowStatementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CashFlowStatement
     */
    omit?: CashFlowStatementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashFlowStatementInclude<ExtArgs> | null
  }


  /**
   * Model LaborItem
   */

  export type AggregateLaborItem = {
    _count: LaborItemCountAggregateOutputType | null
    _avg: LaborItemAvgAggregateOutputType | null
    _sum: LaborItemSumAggregateOutputType | null
    _min: LaborItemMinAggregateOutputType | null
    _max: LaborItemMaxAggregateOutputType | null
  }

  export type LaborItemAvgAggregateOutputType = {
    count: number | null
    avgSalary: number | null
    bonusRatio: number | null
    benefitsRatio: number | null
    severanceRatio: number | null
    annualIncreaseRate: number | null
  }

  export type LaborItemSumAggregateOutputType = {
    count: number | null
    avgSalary: number | null
    bonusRatio: number | null
    benefitsRatio: number | null
    severanceRatio: number | null
    annualIncreaseRate: number | null
  }

  export type LaborItemMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    category: string | null
    title: string | null
    count: number | null
    avgSalary: number | null
    bonusRatio: number | null
    benefitsRatio: number | null
    severanceRatio: number | null
    annualIncreaseRate: number | null
    headcountByYear: string | null
    salaryByYear: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaborItemMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    category: string | null
    title: string | null
    count: number | null
    avgSalary: number | null
    bonusRatio: number | null
    benefitsRatio: number | null
    severanceRatio: number | null
    annualIncreaseRate: number | null
    headcountByYear: string | null
    salaryByYear: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaborItemCountAggregateOutputType = {
    id: number
    projectId: number
    category: number
    title: number
    count: number
    avgSalary: number
    bonusRatio: number
    benefitsRatio: number
    severanceRatio: number
    annualIncreaseRate: number
    headcountByYear: number
    salaryByYear: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LaborItemAvgAggregateInputType = {
    count?: true
    avgSalary?: true
    bonusRatio?: true
    benefitsRatio?: true
    severanceRatio?: true
    annualIncreaseRate?: true
  }

  export type LaborItemSumAggregateInputType = {
    count?: true
    avgSalary?: true
    bonusRatio?: true
    benefitsRatio?: true
    severanceRatio?: true
    annualIncreaseRate?: true
  }

  export type LaborItemMinAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    title?: true
    count?: true
    avgSalary?: true
    bonusRatio?: true
    benefitsRatio?: true
    severanceRatio?: true
    annualIncreaseRate?: true
    headcountByYear?: true
    salaryByYear?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaborItemMaxAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    title?: true
    count?: true
    avgSalary?: true
    bonusRatio?: true
    benefitsRatio?: true
    severanceRatio?: true
    annualIncreaseRate?: true
    headcountByYear?: true
    salaryByYear?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaborItemCountAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    title?: true
    count?: true
    avgSalary?: true
    bonusRatio?: true
    benefitsRatio?: true
    severanceRatio?: true
    annualIncreaseRate?: true
    headcountByYear?: true
    salaryByYear?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LaborItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaborItem to aggregate.
     */
    where?: LaborItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaborItems to fetch.
     */
    orderBy?: LaborItemOrderByWithRelationInput | LaborItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LaborItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaborItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaborItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LaborItems
    **/
    _count?: true | LaborItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LaborItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LaborItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LaborItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LaborItemMaxAggregateInputType
  }

  export type GetLaborItemAggregateType<T extends LaborItemAggregateArgs> = {
        [P in keyof T & keyof AggregateLaborItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLaborItem[P]>
      : GetScalarType<T[P], AggregateLaborItem[P]>
  }




  export type LaborItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaborItemWhereInput
    orderBy?: LaborItemOrderByWithAggregationInput | LaborItemOrderByWithAggregationInput[]
    by: LaborItemScalarFieldEnum[] | LaborItemScalarFieldEnum
    having?: LaborItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LaborItemCountAggregateInputType | true
    _avg?: LaborItemAvgAggregateInputType
    _sum?: LaborItemSumAggregateInputType
    _min?: LaborItemMinAggregateInputType
    _max?: LaborItemMaxAggregateInputType
  }

  export type LaborItemGroupByOutputType = {
    id: string
    projectId: string
    category: string
    title: string
    count: number
    avgSalary: number
    bonusRatio: number
    benefitsRatio: number
    severanceRatio: number
    annualIncreaseRate: number
    headcountByYear: string | null
    salaryByYear: string | null
    createdAt: Date
    updatedAt: Date
    _count: LaborItemCountAggregateOutputType | null
    _avg: LaborItemAvgAggregateOutputType | null
    _sum: LaborItemSumAggregateOutputType | null
    _min: LaborItemMinAggregateOutputType | null
    _max: LaborItemMaxAggregateOutputType | null
  }

  type GetLaborItemGroupByPayload<T extends LaborItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LaborItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LaborItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LaborItemGroupByOutputType[P]>
            : GetScalarType<T[P], LaborItemGroupByOutputType[P]>
        }
      >
    >


  export type LaborItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    category?: boolean
    title?: boolean
    count?: boolean
    avgSalary?: boolean
    bonusRatio?: boolean
    benefitsRatio?: boolean
    severanceRatio?: boolean
    annualIncreaseRate?: boolean
    headcountByYear?: boolean
    salaryByYear?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laborItem"]>

  export type LaborItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    category?: boolean
    title?: boolean
    count?: boolean
    avgSalary?: boolean
    bonusRatio?: boolean
    benefitsRatio?: boolean
    severanceRatio?: boolean
    annualIncreaseRate?: boolean
    headcountByYear?: boolean
    salaryByYear?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laborItem"]>

  export type LaborItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    category?: boolean
    title?: boolean
    count?: boolean
    avgSalary?: boolean
    bonusRatio?: boolean
    benefitsRatio?: boolean
    severanceRatio?: boolean
    annualIncreaseRate?: boolean
    headcountByYear?: boolean
    salaryByYear?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laborItem"]>

  export type LaborItemSelectScalar = {
    id?: boolean
    projectId?: boolean
    category?: boolean
    title?: boolean
    count?: boolean
    avgSalary?: boolean
    bonusRatio?: boolean
    benefitsRatio?: boolean
    severanceRatio?: boolean
    annualIncreaseRate?: boolean
    headcountByYear?: boolean
    salaryByYear?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LaborItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "category" | "title" | "count" | "avgSalary" | "bonusRatio" | "benefitsRatio" | "severanceRatio" | "annualIncreaseRate" | "headcountByYear" | "salaryByYear" | "createdAt" | "updatedAt", ExtArgs["result"]["laborItem"]>
  export type LaborItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type LaborItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type LaborItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $LaborItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LaborItem"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      category: string
      title: string
      count: number
      avgSalary: number
      bonusRatio: number
      benefitsRatio: number
      severanceRatio: number
      annualIncreaseRate: number
      headcountByYear: string | null
      salaryByYear: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["laborItem"]>
    composites: {}
  }

  type LaborItemGetPayload<S extends boolean | null | undefined | LaborItemDefaultArgs> = $Result.GetResult<Prisma.$LaborItemPayload, S>

  type LaborItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LaborItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LaborItemCountAggregateInputType | true
    }

  export interface LaborItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LaborItem'], meta: { name: 'LaborItem' } }
    /**
     * Find zero or one LaborItem that matches the filter.
     * @param {LaborItemFindUniqueArgs} args - Arguments to find a LaborItem
     * @example
     * // Get one LaborItem
     * const laborItem = await prisma.laborItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LaborItemFindUniqueArgs>(args: SelectSubset<T, LaborItemFindUniqueArgs<ExtArgs>>): Prisma__LaborItemClient<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LaborItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LaborItemFindUniqueOrThrowArgs} args - Arguments to find a LaborItem
     * @example
     * // Get one LaborItem
     * const laborItem = await prisma.laborItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LaborItemFindUniqueOrThrowArgs>(args: SelectSubset<T, LaborItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LaborItemClient<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaborItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaborItemFindFirstArgs} args - Arguments to find a LaborItem
     * @example
     * // Get one LaborItem
     * const laborItem = await prisma.laborItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LaborItemFindFirstArgs>(args?: SelectSubset<T, LaborItemFindFirstArgs<ExtArgs>>): Prisma__LaborItemClient<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaborItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaborItemFindFirstOrThrowArgs} args - Arguments to find a LaborItem
     * @example
     * // Get one LaborItem
     * const laborItem = await prisma.laborItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LaborItemFindFirstOrThrowArgs>(args?: SelectSubset<T, LaborItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__LaborItemClient<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LaborItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaborItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LaborItems
     * const laborItems = await prisma.laborItem.findMany()
     * 
     * // Get first 10 LaborItems
     * const laborItems = await prisma.laborItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const laborItemWithIdOnly = await prisma.laborItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LaborItemFindManyArgs>(args?: SelectSubset<T, LaborItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LaborItem.
     * @param {LaborItemCreateArgs} args - Arguments to create a LaborItem.
     * @example
     * // Create one LaborItem
     * const LaborItem = await prisma.laborItem.create({
     *   data: {
     *     // ... data to create a LaborItem
     *   }
     * })
     * 
     */
    create<T extends LaborItemCreateArgs>(args: SelectSubset<T, LaborItemCreateArgs<ExtArgs>>): Prisma__LaborItemClient<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LaborItems.
     * @param {LaborItemCreateManyArgs} args - Arguments to create many LaborItems.
     * @example
     * // Create many LaborItems
     * const laborItem = await prisma.laborItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LaborItemCreateManyArgs>(args?: SelectSubset<T, LaborItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LaborItems and returns the data saved in the database.
     * @param {LaborItemCreateManyAndReturnArgs} args - Arguments to create many LaborItems.
     * @example
     * // Create many LaborItems
     * const laborItem = await prisma.laborItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LaborItems and only return the `id`
     * const laborItemWithIdOnly = await prisma.laborItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LaborItemCreateManyAndReturnArgs>(args?: SelectSubset<T, LaborItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LaborItem.
     * @param {LaborItemDeleteArgs} args - Arguments to delete one LaborItem.
     * @example
     * // Delete one LaborItem
     * const LaborItem = await prisma.laborItem.delete({
     *   where: {
     *     // ... filter to delete one LaborItem
     *   }
     * })
     * 
     */
    delete<T extends LaborItemDeleteArgs>(args: SelectSubset<T, LaborItemDeleteArgs<ExtArgs>>): Prisma__LaborItemClient<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LaborItem.
     * @param {LaborItemUpdateArgs} args - Arguments to update one LaborItem.
     * @example
     * // Update one LaborItem
     * const laborItem = await prisma.laborItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LaborItemUpdateArgs>(args: SelectSubset<T, LaborItemUpdateArgs<ExtArgs>>): Prisma__LaborItemClient<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LaborItems.
     * @param {LaborItemDeleteManyArgs} args - Arguments to filter LaborItems to delete.
     * @example
     * // Delete a few LaborItems
     * const { count } = await prisma.laborItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LaborItemDeleteManyArgs>(args?: SelectSubset<T, LaborItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaborItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaborItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LaborItems
     * const laborItem = await prisma.laborItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LaborItemUpdateManyArgs>(args: SelectSubset<T, LaborItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaborItems and returns the data updated in the database.
     * @param {LaborItemUpdateManyAndReturnArgs} args - Arguments to update many LaborItems.
     * @example
     * // Update many LaborItems
     * const laborItem = await prisma.laborItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LaborItems and only return the `id`
     * const laborItemWithIdOnly = await prisma.laborItem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LaborItemUpdateManyAndReturnArgs>(args: SelectSubset<T, LaborItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LaborItem.
     * @param {LaborItemUpsertArgs} args - Arguments to update or create a LaborItem.
     * @example
     * // Update or create a LaborItem
     * const laborItem = await prisma.laborItem.upsert({
     *   create: {
     *     // ... data to create a LaborItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LaborItem we want to update
     *   }
     * })
     */
    upsert<T extends LaborItemUpsertArgs>(args: SelectSubset<T, LaborItemUpsertArgs<ExtArgs>>): Prisma__LaborItemClient<$Result.GetResult<Prisma.$LaborItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LaborItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaborItemCountArgs} args - Arguments to filter LaborItems to count.
     * @example
     * // Count the number of LaborItems
     * const count = await prisma.laborItem.count({
     *   where: {
     *     // ... the filter for the LaborItems we want to count
     *   }
     * })
    **/
    count<T extends LaborItemCountArgs>(
      args?: Subset<T, LaborItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LaborItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LaborItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaborItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LaborItemAggregateArgs>(args: Subset<T, LaborItemAggregateArgs>): Prisma.PrismaPromise<GetLaborItemAggregateType<T>>

    /**
     * Group by LaborItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaborItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LaborItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LaborItemGroupByArgs['orderBy'] }
        : { orderBy?: LaborItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LaborItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLaborItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LaborItem model
   */
  readonly fields: LaborItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LaborItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LaborItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LaborItem model
   */
  interface LaborItemFieldRefs {
    readonly id: FieldRef<"LaborItem", 'String'>
    readonly projectId: FieldRef<"LaborItem", 'String'>
    readonly category: FieldRef<"LaborItem", 'String'>
    readonly title: FieldRef<"LaborItem", 'String'>
    readonly count: FieldRef<"LaborItem", 'Int'>
    readonly avgSalary: FieldRef<"LaborItem", 'Float'>
    readonly bonusRatio: FieldRef<"LaborItem", 'Float'>
    readonly benefitsRatio: FieldRef<"LaborItem", 'Float'>
    readonly severanceRatio: FieldRef<"LaborItem", 'Float'>
    readonly annualIncreaseRate: FieldRef<"LaborItem", 'Float'>
    readonly headcountByYear: FieldRef<"LaborItem", 'String'>
    readonly salaryByYear: FieldRef<"LaborItem", 'String'>
    readonly createdAt: FieldRef<"LaborItem", 'DateTime'>
    readonly updatedAt: FieldRef<"LaborItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LaborItem findUnique
   */
  export type LaborItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * Filter, which LaborItem to fetch.
     */
    where: LaborItemWhereUniqueInput
  }

  /**
   * LaborItem findUniqueOrThrow
   */
  export type LaborItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * Filter, which LaborItem to fetch.
     */
    where: LaborItemWhereUniqueInput
  }

  /**
   * LaborItem findFirst
   */
  export type LaborItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * Filter, which LaborItem to fetch.
     */
    where?: LaborItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaborItems to fetch.
     */
    orderBy?: LaborItemOrderByWithRelationInput | LaborItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaborItems.
     */
    cursor?: LaborItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaborItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaborItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaborItems.
     */
    distinct?: LaborItemScalarFieldEnum | LaborItemScalarFieldEnum[]
  }

  /**
   * LaborItem findFirstOrThrow
   */
  export type LaborItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * Filter, which LaborItem to fetch.
     */
    where?: LaborItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaborItems to fetch.
     */
    orderBy?: LaborItemOrderByWithRelationInput | LaborItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaborItems.
     */
    cursor?: LaborItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaborItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaborItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaborItems.
     */
    distinct?: LaborItemScalarFieldEnum | LaborItemScalarFieldEnum[]
  }

  /**
   * LaborItem findMany
   */
  export type LaborItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * Filter, which LaborItems to fetch.
     */
    where?: LaborItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaborItems to fetch.
     */
    orderBy?: LaborItemOrderByWithRelationInput | LaborItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LaborItems.
     */
    cursor?: LaborItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaborItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaborItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaborItems.
     */
    distinct?: LaborItemScalarFieldEnum | LaborItemScalarFieldEnum[]
  }

  /**
   * LaborItem create
   */
  export type LaborItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * The data needed to create a LaborItem.
     */
    data: XOR<LaborItemCreateInput, LaborItemUncheckedCreateInput>
  }

  /**
   * LaborItem createMany
   */
  export type LaborItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LaborItems.
     */
    data: LaborItemCreateManyInput | LaborItemCreateManyInput[]
  }

  /**
   * LaborItem createManyAndReturn
   */
  export type LaborItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * The data used to create many LaborItems.
     */
    data: LaborItemCreateManyInput | LaborItemCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaborItem update
   */
  export type LaborItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * The data needed to update a LaborItem.
     */
    data: XOR<LaborItemUpdateInput, LaborItemUncheckedUpdateInput>
    /**
     * Choose, which LaborItem to update.
     */
    where: LaborItemWhereUniqueInput
  }

  /**
   * LaborItem updateMany
   */
  export type LaborItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LaborItems.
     */
    data: XOR<LaborItemUpdateManyMutationInput, LaborItemUncheckedUpdateManyInput>
    /**
     * Filter which LaborItems to update
     */
    where?: LaborItemWhereInput
    /**
     * Limit how many LaborItems to update.
     */
    limit?: number
  }

  /**
   * LaborItem updateManyAndReturn
   */
  export type LaborItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * The data used to update LaborItems.
     */
    data: XOR<LaborItemUpdateManyMutationInput, LaborItemUncheckedUpdateManyInput>
    /**
     * Filter which LaborItems to update
     */
    where?: LaborItemWhereInput
    /**
     * Limit how many LaborItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaborItem upsert
   */
  export type LaborItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * The filter to search for the LaborItem to update in case it exists.
     */
    where: LaborItemWhereUniqueInput
    /**
     * In case the LaborItem found by the `where` argument doesn't exist, create a new LaborItem with this data.
     */
    create: XOR<LaborItemCreateInput, LaborItemUncheckedCreateInput>
    /**
     * In case the LaborItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LaborItemUpdateInput, LaborItemUncheckedUpdateInput>
  }

  /**
   * LaborItem delete
   */
  export type LaborItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
    /**
     * Filter which LaborItem to delete.
     */
    where: LaborItemWhereUniqueInput
  }

  /**
   * LaborItem deleteMany
   */
  export type LaborItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaborItems to delete
     */
    where?: LaborItemWhereInput
    /**
     * Limit how many LaborItems to delete.
     */
    limit?: number
  }

  /**
   * LaborItem without action
   */
  export type LaborItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaborItem
     */
    select?: LaborItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaborItem
     */
    omit?: LaborItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaborItemInclude<ExtArgs> | null
  }


  /**
   * Model CostItem
   */

  export type AggregateCostItem = {
    _count: CostItemCountAggregateOutputType | null
    _avg: CostItemAvgAggregateOutputType | null
    _sum: CostItemSumAggregateOutputType | null
    _min: CostItemMinAggregateOutputType | null
    _max: CostItemMaxAggregateOutputType | null
  }

  export type CostItemAvgAggregateOutputType = {
    yearlyAmount: number | null
    variableRatio: number | null
  }

  export type CostItemSumAggregateOutputType = {
    yearlyAmount: number | null
    variableRatio: number | null
  }

  export type CostItemMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    category: string | null
    name: string | null
    yearlyAmount: number | null
    monthlyDistribution: string | null
    isVariable: boolean | null
    variableRatio: number | null
    createdAt: Date | null
    updatedAt: Date | null
    amountByYear: string | null
  }

  export type CostItemMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    category: string | null
    name: string | null
    yearlyAmount: number | null
    monthlyDistribution: string | null
    isVariable: boolean | null
    variableRatio: number | null
    createdAt: Date | null
    updatedAt: Date | null
    amountByYear: string | null
  }

  export type CostItemCountAggregateOutputType = {
    id: number
    projectId: number
    category: number
    name: number
    yearlyAmount: number
    monthlyDistribution: number
    isVariable: number
    variableRatio: number
    createdAt: number
    updatedAt: number
    amountByYear: number
    _all: number
  }


  export type CostItemAvgAggregateInputType = {
    yearlyAmount?: true
    variableRatio?: true
  }

  export type CostItemSumAggregateInputType = {
    yearlyAmount?: true
    variableRatio?: true
  }

  export type CostItemMinAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    name?: true
    yearlyAmount?: true
    monthlyDistribution?: true
    isVariable?: true
    variableRatio?: true
    createdAt?: true
    updatedAt?: true
    amountByYear?: true
  }

  export type CostItemMaxAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    name?: true
    yearlyAmount?: true
    monthlyDistribution?: true
    isVariable?: true
    variableRatio?: true
    createdAt?: true
    updatedAt?: true
    amountByYear?: true
  }

  export type CostItemCountAggregateInputType = {
    id?: true
    projectId?: true
    category?: true
    name?: true
    yearlyAmount?: true
    monthlyDistribution?: true
    isVariable?: true
    variableRatio?: true
    createdAt?: true
    updatedAt?: true
    amountByYear?: true
    _all?: true
  }

  export type CostItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CostItem to aggregate.
     */
    where?: CostItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostItems to fetch.
     */
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CostItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CostItems
    **/
    _count?: true | CostItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CostItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CostItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CostItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CostItemMaxAggregateInputType
  }

  export type GetCostItemAggregateType<T extends CostItemAggregateArgs> = {
        [P in keyof T & keyof AggregateCostItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCostItem[P]>
      : GetScalarType<T[P], AggregateCostItem[P]>
  }




  export type CostItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CostItemWhereInput
    orderBy?: CostItemOrderByWithAggregationInput | CostItemOrderByWithAggregationInput[]
    by: CostItemScalarFieldEnum[] | CostItemScalarFieldEnum
    having?: CostItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CostItemCountAggregateInputType | true
    _avg?: CostItemAvgAggregateInputType
    _sum?: CostItemSumAggregateInputType
    _min?: CostItemMinAggregateInputType
    _max?: CostItemMaxAggregateInputType
  }

  export type CostItemGroupByOutputType = {
    id: string
    projectId: string
    category: string
    name: string
    yearlyAmount: number
    monthlyDistribution: string
    isVariable: boolean
    variableRatio: number | null
    createdAt: Date
    updatedAt: Date
    amountByYear: string | null
    _count: CostItemCountAggregateOutputType | null
    _avg: CostItemAvgAggregateOutputType | null
    _sum: CostItemSumAggregateOutputType | null
    _min: CostItemMinAggregateOutputType | null
    _max: CostItemMaxAggregateOutputType | null
  }

  type GetCostItemGroupByPayload<T extends CostItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CostItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CostItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CostItemGroupByOutputType[P]>
            : GetScalarType<T[P], CostItemGroupByOutputType[P]>
        }
      >
    >


  export type CostItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    category?: boolean
    name?: boolean
    yearlyAmount?: boolean
    monthlyDistribution?: boolean
    isVariable?: boolean
    variableRatio?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    amountByYear?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costItem"]>

  export type CostItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    category?: boolean
    name?: boolean
    yearlyAmount?: boolean
    monthlyDistribution?: boolean
    isVariable?: boolean
    variableRatio?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    amountByYear?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costItem"]>

  export type CostItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    category?: boolean
    name?: boolean
    yearlyAmount?: boolean
    monthlyDistribution?: boolean
    isVariable?: boolean
    variableRatio?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    amountByYear?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costItem"]>

  export type CostItemSelectScalar = {
    id?: boolean
    projectId?: boolean
    category?: boolean
    name?: boolean
    yearlyAmount?: boolean
    monthlyDistribution?: boolean
    isVariable?: boolean
    variableRatio?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    amountByYear?: boolean
  }

  export type CostItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "category" | "name" | "yearlyAmount" | "monthlyDistribution" | "isVariable" | "variableRatio" | "createdAt" | "updatedAt" | "amountByYear", ExtArgs["result"]["costItem"]>
  export type CostItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type CostItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type CostItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $CostItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CostItem"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      category: string
      name: string
      yearlyAmount: number
      monthlyDistribution: string
      isVariable: boolean
      variableRatio: number | null
      createdAt: Date
      updatedAt: Date
      amountByYear: string | null
    }, ExtArgs["result"]["costItem"]>
    composites: {}
  }

  type CostItemGetPayload<S extends boolean | null | undefined | CostItemDefaultArgs> = $Result.GetResult<Prisma.$CostItemPayload, S>

  type CostItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CostItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CostItemCountAggregateInputType | true
    }

  export interface CostItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CostItem'], meta: { name: 'CostItem' } }
    /**
     * Find zero or one CostItem that matches the filter.
     * @param {CostItemFindUniqueArgs} args - Arguments to find a CostItem
     * @example
     * // Get one CostItem
     * const costItem = await prisma.costItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CostItemFindUniqueArgs>(args: SelectSubset<T, CostItemFindUniqueArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CostItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CostItemFindUniqueOrThrowArgs} args - Arguments to find a CostItem
     * @example
     * // Get one CostItem
     * const costItem = await prisma.costItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CostItemFindUniqueOrThrowArgs>(args: SelectSubset<T, CostItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CostItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemFindFirstArgs} args - Arguments to find a CostItem
     * @example
     * // Get one CostItem
     * const costItem = await prisma.costItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CostItemFindFirstArgs>(args?: SelectSubset<T, CostItemFindFirstArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CostItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemFindFirstOrThrowArgs} args - Arguments to find a CostItem
     * @example
     * // Get one CostItem
     * const costItem = await prisma.costItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CostItemFindFirstOrThrowArgs>(args?: SelectSubset<T, CostItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CostItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CostItems
     * const costItems = await prisma.costItem.findMany()
     * 
     * // Get first 10 CostItems
     * const costItems = await prisma.costItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const costItemWithIdOnly = await prisma.costItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CostItemFindManyArgs>(args?: SelectSubset<T, CostItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CostItem.
     * @param {CostItemCreateArgs} args - Arguments to create a CostItem.
     * @example
     * // Create one CostItem
     * const CostItem = await prisma.costItem.create({
     *   data: {
     *     // ... data to create a CostItem
     *   }
     * })
     * 
     */
    create<T extends CostItemCreateArgs>(args: SelectSubset<T, CostItemCreateArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CostItems.
     * @param {CostItemCreateManyArgs} args - Arguments to create many CostItems.
     * @example
     * // Create many CostItems
     * const costItem = await prisma.costItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CostItemCreateManyArgs>(args?: SelectSubset<T, CostItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CostItems and returns the data saved in the database.
     * @param {CostItemCreateManyAndReturnArgs} args - Arguments to create many CostItems.
     * @example
     * // Create many CostItems
     * const costItem = await prisma.costItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CostItems and only return the `id`
     * const costItemWithIdOnly = await prisma.costItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CostItemCreateManyAndReturnArgs>(args?: SelectSubset<T, CostItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CostItem.
     * @param {CostItemDeleteArgs} args - Arguments to delete one CostItem.
     * @example
     * // Delete one CostItem
     * const CostItem = await prisma.costItem.delete({
     *   where: {
     *     // ... filter to delete one CostItem
     *   }
     * })
     * 
     */
    delete<T extends CostItemDeleteArgs>(args: SelectSubset<T, CostItemDeleteArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CostItem.
     * @param {CostItemUpdateArgs} args - Arguments to update one CostItem.
     * @example
     * // Update one CostItem
     * const costItem = await prisma.costItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CostItemUpdateArgs>(args: SelectSubset<T, CostItemUpdateArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CostItems.
     * @param {CostItemDeleteManyArgs} args - Arguments to filter CostItems to delete.
     * @example
     * // Delete a few CostItems
     * const { count } = await prisma.costItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CostItemDeleteManyArgs>(args?: SelectSubset<T, CostItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CostItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CostItems
     * const costItem = await prisma.costItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CostItemUpdateManyArgs>(args: SelectSubset<T, CostItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CostItems and returns the data updated in the database.
     * @param {CostItemUpdateManyAndReturnArgs} args - Arguments to update many CostItems.
     * @example
     * // Update many CostItems
     * const costItem = await prisma.costItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CostItems and only return the `id`
     * const costItemWithIdOnly = await prisma.costItem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CostItemUpdateManyAndReturnArgs>(args: SelectSubset<T, CostItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CostItem.
     * @param {CostItemUpsertArgs} args - Arguments to update or create a CostItem.
     * @example
     * // Update or create a CostItem
     * const costItem = await prisma.costItem.upsert({
     *   create: {
     *     // ... data to create a CostItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CostItem we want to update
     *   }
     * })
     */
    upsert<T extends CostItemUpsertArgs>(args: SelectSubset<T, CostItemUpsertArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CostItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemCountArgs} args - Arguments to filter CostItems to count.
     * @example
     * // Count the number of CostItems
     * const count = await prisma.costItem.count({
     *   where: {
     *     // ... the filter for the CostItems we want to count
     *   }
     * })
    **/
    count<T extends CostItemCountArgs>(
      args?: Subset<T, CostItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CostItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CostItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CostItemAggregateArgs>(args: Subset<T, CostItemAggregateArgs>): Prisma.PrismaPromise<GetCostItemAggregateType<T>>

    /**
     * Group by CostItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CostItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CostItemGroupByArgs['orderBy'] }
        : { orderBy?: CostItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CostItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCostItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CostItem model
   */
  readonly fields: CostItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CostItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CostItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CostItem model
   */
  interface CostItemFieldRefs {
    readonly id: FieldRef<"CostItem", 'String'>
    readonly projectId: FieldRef<"CostItem", 'String'>
    readonly category: FieldRef<"CostItem", 'String'>
    readonly name: FieldRef<"CostItem", 'String'>
    readonly yearlyAmount: FieldRef<"CostItem", 'Float'>
    readonly monthlyDistribution: FieldRef<"CostItem", 'String'>
    readonly isVariable: FieldRef<"CostItem", 'Boolean'>
    readonly variableRatio: FieldRef<"CostItem", 'Float'>
    readonly createdAt: FieldRef<"CostItem", 'DateTime'>
    readonly updatedAt: FieldRef<"CostItem", 'DateTime'>
    readonly amountByYear: FieldRef<"CostItem", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CostItem findUnique
   */
  export type CostItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItem to fetch.
     */
    where: CostItemWhereUniqueInput
  }

  /**
   * CostItem findUniqueOrThrow
   */
  export type CostItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItem to fetch.
     */
    where: CostItemWhereUniqueInput
  }

  /**
   * CostItem findFirst
   */
  export type CostItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItem to fetch.
     */
    where?: CostItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostItems to fetch.
     */
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CostItems.
     */
    cursor?: CostItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostItems.
     */
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * CostItem findFirstOrThrow
   */
  export type CostItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItem to fetch.
     */
    where?: CostItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostItems to fetch.
     */
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CostItems.
     */
    cursor?: CostItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostItems.
     */
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * CostItem findMany
   */
  export type CostItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItems to fetch.
     */
    where?: CostItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostItems to fetch.
     */
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CostItems.
     */
    cursor?: CostItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostItems.
     */
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * CostItem create
   */
  export type CostItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * The data needed to create a CostItem.
     */
    data: XOR<CostItemCreateInput, CostItemUncheckedCreateInput>
  }

  /**
   * CostItem createMany
   */
  export type CostItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CostItems.
     */
    data: CostItemCreateManyInput | CostItemCreateManyInput[]
  }

  /**
   * CostItem createManyAndReturn
   */
  export type CostItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * The data used to create many CostItems.
     */
    data: CostItemCreateManyInput | CostItemCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CostItem update
   */
  export type CostItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * The data needed to update a CostItem.
     */
    data: XOR<CostItemUpdateInput, CostItemUncheckedUpdateInput>
    /**
     * Choose, which CostItem to update.
     */
    where: CostItemWhereUniqueInput
  }

  /**
   * CostItem updateMany
   */
  export type CostItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CostItems.
     */
    data: XOR<CostItemUpdateManyMutationInput, CostItemUncheckedUpdateManyInput>
    /**
     * Filter which CostItems to update
     */
    where?: CostItemWhereInput
    /**
     * Limit how many CostItems to update.
     */
    limit?: number
  }

  /**
   * CostItem updateManyAndReturn
   */
  export type CostItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * The data used to update CostItems.
     */
    data: XOR<CostItemUpdateManyMutationInput, CostItemUncheckedUpdateManyInput>
    /**
     * Filter which CostItems to update
     */
    where?: CostItemWhereInput
    /**
     * Limit how many CostItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CostItem upsert
   */
  export type CostItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * The filter to search for the CostItem to update in case it exists.
     */
    where: CostItemWhereUniqueInput
    /**
     * In case the CostItem found by the `where` argument doesn't exist, create a new CostItem with this data.
     */
    create: XOR<CostItemCreateInput, CostItemUncheckedCreateInput>
    /**
     * In case the CostItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CostItemUpdateInput, CostItemUncheckedUpdateInput>
  }

  /**
   * CostItem delete
   */
  export type CostItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter which CostItem to delete.
     */
    where: CostItemWhereUniqueInput
  }

  /**
   * CostItem deleteMany
   */
  export type CostItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CostItems to delete
     */
    where?: CostItemWhereInput
    /**
     * Limit how many CostItems to delete.
     */
    limit?: number
  }

  /**
   * CostItem without action
   */
  export type CostItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
  }


  /**
   * Model ExchangeRate
   */

  export type AggregateExchangeRate = {
    _count: ExchangeRateCountAggregateOutputType | null
    _avg: ExchangeRateAvgAggregateOutputType | null
    _sum: ExchangeRateSumAggregateOutputType | null
    _min: ExchangeRateMinAggregateOutputType | null
    _max: ExchangeRateMaxAggregateOutputType | null
  }

  export type ExchangeRateAvgAggregateOutputType = {
    rate: number | null
  }

  export type ExchangeRateSumAggregateOutputType = {
    rate: number | null
  }

  export type ExchangeRateMinAggregateOutputType = {
    id: string | null
    code: string | null
    rate: number | null
    benchmarkDate: Date | null
    lastSync: Date | null
    updatedAt: Date | null
  }

  export type ExchangeRateMaxAggregateOutputType = {
    id: string | null
    code: string | null
    rate: number | null
    benchmarkDate: Date | null
    lastSync: Date | null
    updatedAt: Date | null
  }

  export type ExchangeRateCountAggregateOutputType = {
    id: number
    code: number
    rate: number
    benchmarkDate: number
    lastSync: number
    updatedAt: number
    _all: number
  }


  export type ExchangeRateAvgAggregateInputType = {
    rate?: true
  }

  export type ExchangeRateSumAggregateInputType = {
    rate?: true
  }

  export type ExchangeRateMinAggregateInputType = {
    id?: true
    code?: true
    rate?: true
    benchmarkDate?: true
    lastSync?: true
    updatedAt?: true
  }

  export type ExchangeRateMaxAggregateInputType = {
    id?: true
    code?: true
    rate?: true
    benchmarkDate?: true
    lastSync?: true
    updatedAt?: true
  }

  export type ExchangeRateCountAggregateInputType = {
    id?: true
    code?: true
    rate?: true
    benchmarkDate?: true
    lastSync?: true
    updatedAt?: true
    _all?: true
  }

  export type ExchangeRateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExchangeRate to aggregate.
     */
    where?: ExchangeRateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExchangeRates to fetch.
     */
    orderBy?: ExchangeRateOrderByWithRelationInput | ExchangeRateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExchangeRateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExchangeRates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExchangeRates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExchangeRates
    **/
    _count?: true | ExchangeRateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExchangeRateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExchangeRateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExchangeRateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExchangeRateMaxAggregateInputType
  }

  export type GetExchangeRateAggregateType<T extends ExchangeRateAggregateArgs> = {
        [P in keyof T & keyof AggregateExchangeRate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExchangeRate[P]>
      : GetScalarType<T[P], AggregateExchangeRate[P]>
  }




  export type ExchangeRateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExchangeRateWhereInput
    orderBy?: ExchangeRateOrderByWithAggregationInput | ExchangeRateOrderByWithAggregationInput[]
    by: ExchangeRateScalarFieldEnum[] | ExchangeRateScalarFieldEnum
    having?: ExchangeRateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExchangeRateCountAggregateInputType | true
    _avg?: ExchangeRateAvgAggregateInputType
    _sum?: ExchangeRateSumAggregateInputType
    _min?: ExchangeRateMinAggregateInputType
    _max?: ExchangeRateMaxAggregateInputType
  }

  export type ExchangeRateGroupByOutputType = {
    id: string
    code: string
    rate: number
    benchmarkDate: Date
    lastSync: Date
    updatedAt: Date
    _count: ExchangeRateCountAggregateOutputType | null
    _avg: ExchangeRateAvgAggregateOutputType | null
    _sum: ExchangeRateSumAggregateOutputType | null
    _min: ExchangeRateMinAggregateOutputType | null
    _max: ExchangeRateMaxAggregateOutputType | null
  }

  type GetExchangeRateGroupByPayload<T extends ExchangeRateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExchangeRateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExchangeRateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExchangeRateGroupByOutputType[P]>
            : GetScalarType<T[P], ExchangeRateGroupByOutputType[P]>
        }
      >
    >


  export type ExchangeRateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    rate?: boolean
    benchmarkDate?: boolean
    lastSync?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["exchangeRate"]>

  export type ExchangeRateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    rate?: boolean
    benchmarkDate?: boolean
    lastSync?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["exchangeRate"]>

  export type ExchangeRateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    rate?: boolean
    benchmarkDate?: boolean
    lastSync?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["exchangeRate"]>

  export type ExchangeRateSelectScalar = {
    id?: boolean
    code?: boolean
    rate?: boolean
    benchmarkDate?: boolean
    lastSync?: boolean
    updatedAt?: boolean
  }

  export type ExchangeRateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "rate" | "benchmarkDate" | "lastSync" | "updatedAt", ExtArgs["result"]["exchangeRate"]>

  export type $ExchangeRatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExchangeRate"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      rate: number
      benchmarkDate: Date
      lastSync: Date
      updatedAt: Date
    }, ExtArgs["result"]["exchangeRate"]>
    composites: {}
  }

  type ExchangeRateGetPayload<S extends boolean | null | undefined | ExchangeRateDefaultArgs> = $Result.GetResult<Prisma.$ExchangeRatePayload, S>

  type ExchangeRateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExchangeRateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExchangeRateCountAggregateInputType | true
    }

  export interface ExchangeRateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExchangeRate'], meta: { name: 'ExchangeRate' } }
    /**
     * Find zero or one ExchangeRate that matches the filter.
     * @param {ExchangeRateFindUniqueArgs} args - Arguments to find a ExchangeRate
     * @example
     * // Get one ExchangeRate
     * const exchangeRate = await prisma.exchangeRate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExchangeRateFindUniqueArgs>(args: SelectSubset<T, ExchangeRateFindUniqueArgs<ExtArgs>>): Prisma__ExchangeRateClient<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExchangeRate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExchangeRateFindUniqueOrThrowArgs} args - Arguments to find a ExchangeRate
     * @example
     * // Get one ExchangeRate
     * const exchangeRate = await prisma.exchangeRate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExchangeRateFindUniqueOrThrowArgs>(args: SelectSubset<T, ExchangeRateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExchangeRateClient<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExchangeRate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExchangeRateFindFirstArgs} args - Arguments to find a ExchangeRate
     * @example
     * // Get one ExchangeRate
     * const exchangeRate = await prisma.exchangeRate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExchangeRateFindFirstArgs>(args?: SelectSubset<T, ExchangeRateFindFirstArgs<ExtArgs>>): Prisma__ExchangeRateClient<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExchangeRate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExchangeRateFindFirstOrThrowArgs} args - Arguments to find a ExchangeRate
     * @example
     * // Get one ExchangeRate
     * const exchangeRate = await prisma.exchangeRate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExchangeRateFindFirstOrThrowArgs>(args?: SelectSubset<T, ExchangeRateFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExchangeRateClient<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExchangeRates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExchangeRateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExchangeRates
     * const exchangeRates = await prisma.exchangeRate.findMany()
     * 
     * // Get first 10 ExchangeRates
     * const exchangeRates = await prisma.exchangeRate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const exchangeRateWithIdOnly = await prisma.exchangeRate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExchangeRateFindManyArgs>(args?: SelectSubset<T, ExchangeRateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExchangeRate.
     * @param {ExchangeRateCreateArgs} args - Arguments to create a ExchangeRate.
     * @example
     * // Create one ExchangeRate
     * const ExchangeRate = await prisma.exchangeRate.create({
     *   data: {
     *     // ... data to create a ExchangeRate
     *   }
     * })
     * 
     */
    create<T extends ExchangeRateCreateArgs>(args: SelectSubset<T, ExchangeRateCreateArgs<ExtArgs>>): Prisma__ExchangeRateClient<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExchangeRates.
     * @param {ExchangeRateCreateManyArgs} args - Arguments to create many ExchangeRates.
     * @example
     * // Create many ExchangeRates
     * const exchangeRate = await prisma.exchangeRate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExchangeRateCreateManyArgs>(args?: SelectSubset<T, ExchangeRateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExchangeRates and returns the data saved in the database.
     * @param {ExchangeRateCreateManyAndReturnArgs} args - Arguments to create many ExchangeRates.
     * @example
     * // Create many ExchangeRates
     * const exchangeRate = await prisma.exchangeRate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExchangeRates and only return the `id`
     * const exchangeRateWithIdOnly = await prisma.exchangeRate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExchangeRateCreateManyAndReturnArgs>(args?: SelectSubset<T, ExchangeRateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExchangeRate.
     * @param {ExchangeRateDeleteArgs} args - Arguments to delete one ExchangeRate.
     * @example
     * // Delete one ExchangeRate
     * const ExchangeRate = await prisma.exchangeRate.delete({
     *   where: {
     *     // ... filter to delete one ExchangeRate
     *   }
     * })
     * 
     */
    delete<T extends ExchangeRateDeleteArgs>(args: SelectSubset<T, ExchangeRateDeleteArgs<ExtArgs>>): Prisma__ExchangeRateClient<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExchangeRate.
     * @param {ExchangeRateUpdateArgs} args - Arguments to update one ExchangeRate.
     * @example
     * // Update one ExchangeRate
     * const exchangeRate = await prisma.exchangeRate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExchangeRateUpdateArgs>(args: SelectSubset<T, ExchangeRateUpdateArgs<ExtArgs>>): Prisma__ExchangeRateClient<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExchangeRates.
     * @param {ExchangeRateDeleteManyArgs} args - Arguments to filter ExchangeRates to delete.
     * @example
     * // Delete a few ExchangeRates
     * const { count } = await prisma.exchangeRate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExchangeRateDeleteManyArgs>(args?: SelectSubset<T, ExchangeRateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExchangeRates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExchangeRateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExchangeRates
     * const exchangeRate = await prisma.exchangeRate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExchangeRateUpdateManyArgs>(args: SelectSubset<T, ExchangeRateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExchangeRates and returns the data updated in the database.
     * @param {ExchangeRateUpdateManyAndReturnArgs} args - Arguments to update many ExchangeRates.
     * @example
     * // Update many ExchangeRates
     * const exchangeRate = await prisma.exchangeRate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExchangeRates and only return the `id`
     * const exchangeRateWithIdOnly = await prisma.exchangeRate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExchangeRateUpdateManyAndReturnArgs>(args: SelectSubset<T, ExchangeRateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExchangeRate.
     * @param {ExchangeRateUpsertArgs} args - Arguments to update or create a ExchangeRate.
     * @example
     * // Update or create a ExchangeRate
     * const exchangeRate = await prisma.exchangeRate.upsert({
     *   create: {
     *     // ... data to create a ExchangeRate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExchangeRate we want to update
     *   }
     * })
     */
    upsert<T extends ExchangeRateUpsertArgs>(args: SelectSubset<T, ExchangeRateUpsertArgs<ExtArgs>>): Prisma__ExchangeRateClient<$Result.GetResult<Prisma.$ExchangeRatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExchangeRates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExchangeRateCountArgs} args - Arguments to filter ExchangeRates to count.
     * @example
     * // Count the number of ExchangeRates
     * const count = await prisma.exchangeRate.count({
     *   where: {
     *     // ... the filter for the ExchangeRates we want to count
     *   }
     * })
    **/
    count<T extends ExchangeRateCountArgs>(
      args?: Subset<T, ExchangeRateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExchangeRateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExchangeRate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExchangeRateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExchangeRateAggregateArgs>(args: Subset<T, ExchangeRateAggregateArgs>): Prisma.PrismaPromise<GetExchangeRateAggregateType<T>>

    /**
     * Group by ExchangeRate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExchangeRateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExchangeRateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExchangeRateGroupByArgs['orderBy'] }
        : { orderBy?: ExchangeRateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExchangeRateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExchangeRateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExchangeRate model
   */
  readonly fields: ExchangeRateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExchangeRate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExchangeRateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExchangeRate model
   */
  interface ExchangeRateFieldRefs {
    readonly id: FieldRef<"ExchangeRate", 'String'>
    readonly code: FieldRef<"ExchangeRate", 'String'>
    readonly rate: FieldRef<"ExchangeRate", 'Float'>
    readonly benchmarkDate: FieldRef<"ExchangeRate", 'DateTime'>
    readonly lastSync: FieldRef<"ExchangeRate", 'DateTime'>
    readonly updatedAt: FieldRef<"ExchangeRate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ExchangeRate findUnique
   */
  export type ExchangeRateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * Filter, which ExchangeRate to fetch.
     */
    where: ExchangeRateWhereUniqueInput
  }

  /**
   * ExchangeRate findUniqueOrThrow
   */
  export type ExchangeRateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * Filter, which ExchangeRate to fetch.
     */
    where: ExchangeRateWhereUniqueInput
  }

  /**
   * ExchangeRate findFirst
   */
  export type ExchangeRateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * Filter, which ExchangeRate to fetch.
     */
    where?: ExchangeRateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExchangeRates to fetch.
     */
    orderBy?: ExchangeRateOrderByWithRelationInput | ExchangeRateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExchangeRates.
     */
    cursor?: ExchangeRateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExchangeRates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExchangeRates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExchangeRates.
     */
    distinct?: ExchangeRateScalarFieldEnum | ExchangeRateScalarFieldEnum[]
  }

  /**
   * ExchangeRate findFirstOrThrow
   */
  export type ExchangeRateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * Filter, which ExchangeRate to fetch.
     */
    where?: ExchangeRateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExchangeRates to fetch.
     */
    orderBy?: ExchangeRateOrderByWithRelationInput | ExchangeRateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExchangeRates.
     */
    cursor?: ExchangeRateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExchangeRates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExchangeRates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExchangeRates.
     */
    distinct?: ExchangeRateScalarFieldEnum | ExchangeRateScalarFieldEnum[]
  }

  /**
   * ExchangeRate findMany
   */
  export type ExchangeRateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * Filter, which ExchangeRates to fetch.
     */
    where?: ExchangeRateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExchangeRates to fetch.
     */
    orderBy?: ExchangeRateOrderByWithRelationInput | ExchangeRateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExchangeRates.
     */
    cursor?: ExchangeRateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExchangeRates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExchangeRates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExchangeRates.
     */
    distinct?: ExchangeRateScalarFieldEnum | ExchangeRateScalarFieldEnum[]
  }

  /**
   * ExchangeRate create
   */
  export type ExchangeRateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * The data needed to create a ExchangeRate.
     */
    data: XOR<ExchangeRateCreateInput, ExchangeRateUncheckedCreateInput>
  }

  /**
   * ExchangeRate createMany
   */
  export type ExchangeRateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExchangeRates.
     */
    data: ExchangeRateCreateManyInput | ExchangeRateCreateManyInput[]
  }

  /**
   * ExchangeRate createManyAndReturn
   */
  export type ExchangeRateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * The data used to create many ExchangeRates.
     */
    data: ExchangeRateCreateManyInput | ExchangeRateCreateManyInput[]
  }

  /**
   * ExchangeRate update
   */
  export type ExchangeRateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * The data needed to update a ExchangeRate.
     */
    data: XOR<ExchangeRateUpdateInput, ExchangeRateUncheckedUpdateInput>
    /**
     * Choose, which ExchangeRate to update.
     */
    where: ExchangeRateWhereUniqueInput
  }

  /**
   * ExchangeRate updateMany
   */
  export type ExchangeRateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExchangeRates.
     */
    data: XOR<ExchangeRateUpdateManyMutationInput, ExchangeRateUncheckedUpdateManyInput>
    /**
     * Filter which ExchangeRates to update
     */
    where?: ExchangeRateWhereInput
    /**
     * Limit how many ExchangeRates to update.
     */
    limit?: number
  }

  /**
   * ExchangeRate updateManyAndReturn
   */
  export type ExchangeRateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * The data used to update ExchangeRates.
     */
    data: XOR<ExchangeRateUpdateManyMutationInput, ExchangeRateUncheckedUpdateManyInput>
    /**
     * Filter which ExchangeRates to update
     */
    where?: ExchangeRateWhereInput
    /**
     * Limit how many ExchangeRates to update.
     */
    limit?: number
  }

  /**
   * ExchangeRate upsert
   */
  export type ExchangeRateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * The filter to search for the ExchangeRate to update in case it exists.
     */
    where: ExchangeRateWhereUniqueInput
    /**
     * In case the ExchangeRate found by the `where` argument doesn't exist, create a new ExchangeRate with this data.
     */
    create: XOR<ExchangeRateCreateInput, ExchangeRateUncheckedCreateInput>
    /**
     * In case the ExchangeRate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExchangeRateUpdateInput, ExchangeRateUncheckedUpdateInput>
  }

  /**
   * ExchangeRate delete
   */
  export type ExchangeRateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
    /**
     * Filter which ExchangeRate to delete.
     */
    where: ExchangeRateWhereUniqueInput
  }

  /**
   * ExchangeRate deleteMany
   */
  export type ExchangeRateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExchangeRates to delete
     */
    where?: ExchangeRateWhereInput
    /**
     * Limit how many ExchangeRates to delete.
     */
    limit?: number
  }

  /**
   * ExchangeRate without action
   */
  export type ExchangeRateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExchangeRate
     */
    select?: ExchangeRateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExchangeRate
     */
    omit?: ExchangeRateOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    name: 'name',
    image: 'image',
    role: 'role',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    mustChangePassword: 'mustChangePassword'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const CompanyScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CompanyScalarFieldEnum = (typeof CompanyScalarFieldEnum)[keyof typeof CompanyScalarFieldEnum]


  export const ProjectScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    name: 'name',
    industry: 'industry',
    stateData: 'stateData',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum]


  export const ProductScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    name: 'name',
    fixedBOM: 'fixedBOM',
    variableBOM: 'variableBOM',
    multiplier: 'multiplier',
    yearlyTargetQty: 'yearlyTargetQty',
    monthlyDistribution: 'monthlyDistribution',
    salesRatio: 'salesRatio',
    launchYear: 'launchYear',
    discontinueYear: 'discontinueYear',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const FinancialStatementScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    year: 'year',
    month: 'month',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FinancialStatementScalarFieldEnum = (typeof FinancialStatementScalarFieldEnum)[keyof typeof FinancialStatementScalarFieldEnum]


  export const IncomeStatementScalarFieldEnum: {
    id: 'id',
    financialStatementId: 'financialStatementId',
    revenue: 'revenue',
    cogsVariable: 'cogsVariable',
    cogsFixed: 'cogsFixed',
    grossProfit: 'grossProfit',
    sgaVariable: 'sgaVariable',
    sgaFixed: 'sgaFixed',
    depreciation: 'depreciation',
    amortization: 'amortization',
    ebitda: 'ebitda',
    operatingProfit: 'operatingProfit',
    interestExpense: 'interestExpense',
    interestIncome: 'interestIncome',
    ebt: 'ebt',
    taxes: 'taxes',
    netIncome: 'netIncome'
  };

  export type IncomeStatementScalarFieldEnum = (typeof IncomeStatementScalarFieldEnum)[keyof typeof IncomeStatementScalarFieldEnum]


  export const BalanceSheetScalarFieldEnum: {
    id: 'id',
    financialStatementId: 'financialStatementId',
    cashAndEquivalents: 'cashAndEquivalents',
    accountsReceivable: 'accountsReceivable',
    inventory: 'inventory',
    prepaidExpenses: 'prepaidExpenses',
    totalCurrentAssets: 'totalCurrentAssets',
    grossPPE: 'grossPPE',
    accumulatedDepreciation: 'accumulatedDepreciation',
    netPPE: 'netPPE',
    intangibleAssets: 'intangibleAssets',
    totalNonCurrentAssets: 'totalNonCurrentAssets',
    totalAssets: 'totalAssets',
    accountsPayable: 'accountsPayable',
    accruedExpenses: 'accruedExpenses',
    taxesPayable: 'taxesPayable',
    shortTermDebt: 'shortTermDebt',
    deferredRevenue: 'deferredRevenue',
    totalCurrentLiabs: 'totalCurrentLiabs',
    longTermDebt: 'longTermDebt',
    totalNonCurrentLiabs: 'totalNonCurrentLiabs',
    totalLiabilities: 'totalLiabilities',
    retainedEarnings: 'retainedEarnings',
    capitalStock: 'capitalStock',
    totalEquity: 'totalEquity'
  };

  export type BalanceSheetScalarFieldEnum = (typeof BalanceSheetScalarFieldEnum)[keyof typeof BalanceSheetScalarFieldEnum]


  export const CashFlowStatementScalarFieldEnum: {
    id: 'id',
    financialStatementId: 'financialStatementId',
    netIncome: 'netIncome',
    depreciationAndAmort: 'depreciationAndAmort',
    changeInAR: 'changeInAR',
    changeInInventory: 'changeInInventory',
    changeInPrepaid: 'changeInPrepaid',
    changeInAP: 'changeInAP',
    changeInAccrued: 'changeInAccrued',
    changeInTaxesPayable: 'changeInTaxesPayable',
    changeInDeferredRev: 'changeInDeferredRev',
    cashFromOperations: 'cashFromOperations',
    capitalExpenditures: 'capitalExpenditures',
    cashFromInvesting: 'cashFromInvesting',
    shortTermDebtIssued: 'shortTermDebtIssued',
    longTermDebtIssued: 'longTermDebtIssued',
    equityIssued: 'equityIssued',
    dividendsPaid: 'dividendsPaid',
    cashFromFinancing: 'cashFromFinancing',
    netChangeInCash: 'netChangeInCash',
    beginningCashBalance: 'beginningCashBalance',
    endingCashBalance: 'endingCashBalance'
  };

  export type CashFlowStatementScalarFieldEnum = (typeof CashFlowStatementScalarFieldEnum)[keyof typeof CashFlowStatementScalarFieldEnum]


  export const LaborItemScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    category: 'category',
    title: 'title',
    count: 'count',
    avgSalary: 'avgSalary',
    bonusRatio: 'bonusRatio',
    benefitsRatio: 'benefitsRatio',
    severanceRatio: 'severanceRatio',
    annualIncreaseRate: 'annualIncreaseRate',
    headcountByYear: 'headcountByYear',
    salaryByYear: 'salaryByYear',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LaborItemScalarFieldEnum = (typeof LaborItemScalarFieldEnum)[keyof typeof LaborItemScalarFieldEnum]


  export const CostItemScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    category: 'category',
    name: 'name',
    yearlyAmount: 'yearlyAmount',
    monthlyDistribution: 'monthlyDistribution',
    isVariable: 'isVariable',
    variableRatio: 'variableRatio',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    amountByYear: 'amountByYear'
  };

  export type CostItemScalarFieldEnum = (typeof CostItemScalarFieldEnum)[keyof typeof CostItemScalarFieldEnum]


  export const ExchangeRateScalarFieldEnum: {
    id: 'id',
    code: 'code',
    rate: 'rate',
    benchmarkDate: 'benchmarkDate',
    lastSync: 'lastSync',
    updatedAt: 'updatedAt'
  };

  export type ExchangeRateScalarFieldEnum = (typeof ExchangeRateScalarFieldEnum)[keyof typeof ExchangeRateScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringNullableFilter<"User"> | string | null
    name?: StringNullableFilter<"User"> | string | null
    image?: StringNullableFilter<"User"> | string | null
    role?: StringFilter<"User"> | string
    status?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    mustChangePassword?: BoolFilter<"User"> | boolean
    companies?: CompanyListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mustChangePassword?: SortOrder
    companies?: CompanyOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringNullableFilter<"User"> | string | null
    name?: StringNullableFilter<"User"> | string | null
    image?: StringNullableFilter<"User"> | string | null
    role?: StringFilter<"User"> | string
    status?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    mustChangePassword?: BoolFilter<"User"> | boolean
    companies?: CompanyListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mustChangePassword?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringNullableWithAggregatesFilter<"User"> | string | null
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    image?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: StringWithAggregatesFilter<"User"> | string
    status?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    mustChangePassword?: BoolWithAggregatesFilter<"User"> | boolean
  }

  export type CompanyWhereInput = {
    AND?: CompanyWhereInput | CompanyWhereInput[]
    OR?: CompanyWhereInput[]
    NOT?: CompanyWhereInput | CompanyWhereInput[]
    id?: StringFilter<"Company"> | string
    userId?: StringFilter<"Company"> | string
    name?: StringFilter<"Company"> | string
    createdAt?: DateTimeFilter<"Company"> | Date | string
    updatedAt?: DateTimeFilter<"Company"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    projects?: ProjectListRelationFilter
  }

  export type CompanyOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    projects?: ProjectOrderByRelationAggregateInput
  }

  export type CompanyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CompanyWhereInput | CompanyWhereInput[]
    OR?: CompanyWhereInput[]
    NOT?: CompanyWhereInput | CompanyWhereInput[]
    userId?: StringFilter<"Company"> | string
    name?: StringFilter<"Company"> | string
    createdAt?: DateTimeFilter<"Company"> | Date | string
    updatedAt?: DateTimeFilter<"Company"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    projects?: ProjectListRelationFilter
  }, "id">

  export type CompanyOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CompanyCountOrderByAggregateInput
    _max?: CompanyMaxOrderByAggregateInput
    _min?: CompanyMinOrderByAggregateInput
  }

  export type CompanyScalarWhereWithAggregatesInput = {
    AND?: CompanyScalarWhereWithAggregatesInput | CompanyScalarWhereWithAggregatesInput[]
    OR?: CompanyScalarWhereWithAggregatesInput[]
    NOT?: CompanyScalarWhereWithAggregatesInput | CompanyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Company"> | string
    userId?: StringWithAggregatesFilter<"Company"> | string
    name?: StringWithAggregatesFilter<"Company"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Company"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Company"> | Date | string
  }

  export type ProjectWhereInput = {
    AND?: ProjectWhereInput | ProjectWhereInput[]
    OR?: ProjectWhereInput[]
    NOT?: ProjectWhereInput | ProjectWhereInput[]
    id?: StringFilter<"Project"> | string
    companyId?: StringFilter<"Project"> | string
    name?: StringFilter<"Project"> | string
    industry?: StringFilter<"Project"> | string
    stateData?: StringNullableFilter<"Project"> | string | null
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
    costItems?: CostItemListRelationFilter
    financialStatements?: FinancialStatementListRelationFilter
    laborItems?: LaborItemListRelationFilter
    products?: ProductListRelationFilter
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }

  export type ProjectOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    name?: SortOrder
    industry?: SortOrder
    stateData?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    costItems?: CostItemOrderByRelationAggregateInput
    financialStatements?: FinancialStatementOrderByRelationAggregateInput
    laborItems?: LaborItemOrderByRelationAggregateInput
    products?: ProductOrderByRelationAggregateInput
    company?: CompanyOrderByWithRelationInput
  }

  export type ProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProjectWhereInput | ProjectWhereInput[]
    OR?: ProjectWhereInput[]
    NOT?: ProjectWhereInput | ProjectWhereInput[]
    companyId?: StringFilter<"Project"> | string
    name?: StringFilter<"Project"> | string
    industry?: StringFilter<"Project"> | string
    stateData?: StringNullableFilter<"Project"> | string | null
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
    costItems?: CostItemListRelationFilter
    financialStatements?: FinancialStatementListRelationFilter
    laborItems?: LaborItemListRelationFilter
    products?: ProductListRelationFilter
    company?: XOR<CompanyScalarRelationFilter, CompanyWhereInput>
  }, "id">

  export type ProjectOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    name?: SortOrder
    industry?: SortOrder
    stateData?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProjectCountOrderByAggregateInput
    _max?: ProjectMaxOrderByAggregateInput
    _min?: ProjectMinOrderByAggregateInput
  }

  export type ProjectScalarWhereWithAggregatesInput = {
    AND?: ProjectScalarWhereWithAggregatesInput | ProjectScalarWhereWithAggregatesInput[]
    OR?: ProjectScalarWhereWithAggregatesInput[]
    NOT?: ProjectScalarWhereWithAggregatesInput | ProjectScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Project"> | string
    companyId?: StringWithAggregatesFilter<"Project"> | string
    name?: StringWithAggregatesFilter<"Project"> | string
    industry?: StringWithAggregatesFilter<"Project"> | string
    stateData?: StringNullableWithAggregatesFilter<"Project"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Project"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Project"> | Date | string
  }

  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: StringFilter<"Product"> | string
    projectId?: StringFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    fixedBOM?: FloatFilter<"Product"> | number
    variableBOM?: FloatFilter<"Product"> | number
    multiplier?: FloatFilter<"Product"> | number
    yearlyTargetQty?: IntFilter<"Product"> | number
    monthlyDistribution?: StringFilter<"Product"> | string
    salesRatio?: FloatFilter<"Product"> | number
    launchYear?: IntFilter<"Product"> | number
    discontinueYear?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    fixedBOM?: SortOrder
    variableBOM?: SortOrder
    multiplier?: SortOrder
    yearlyTargetQty?: SortOrder
    monthlyDistribution?: SortOrder
    salesRatio?: SortOrder
    launchYear?: SortOrder
    discontinueYear?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    project?: ProjectOrderByWithRelationInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    projectId?: StringFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    fixedBOM?: FloatFilter<"Product"> | number
    variableBOM?: FloatFilter<"Product"> | number
    multiplier?: FloatFilter<"Product"> | number
    yearlyTargetQty?: IntFilter<"Product"> | number
    monthlyDistribution?: StringFilter<"Product"> | string
    salesRatio?: FloatFilter<"Product"> | number
    launchYear?: IntFilter<"Product"> | number
    discontinueYear?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    fixedBOM?: SortOrder
    variableBOM?: SortOrder
    multiplier?: SortOrder
    yearlyTargetQty?: SortOrder
    monthlyDistribution?: SortOrder
    salesRatio?: SortOrder
    launchYear?: SortOrder
    discontinueYear?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Product"> | string
    projectId?: StringWithAggregatesFilter<"Product"> | string
    name?: StringWithAggregatesFilter<"Product"> | string
    fixedBOM?: FloatWithAggregatesFilter<"Product"> | number
    variableBOM?: FloatWithAggregatesFilter<"Product"> | number
    multiplier?: FloatWithAggregatesFilter<"Product"> | number
    yearlyTargetQty?: IntWithAggregatesFilter<"Product"> | number
    monthlyDistribution?: StringWithAggregatesFilter<"Product"> | string
    salesRatio?: FloatWithAggregatesFilter<"Product"> | number
    launchYear?: IntWithAggregatesFilter<"Product"> | number
    discontinueYear?: IntWithAggregatesFilter<"Product"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
  }

  export type FinancialStatementWhereInput = {
    AND?: FinancialStatementWhereInput | FinancialStatementWhereInput[]
    OR?: FinancialStatementWhereInput[]
    NOT?: FinancialStatementWhereInput | FinancialStatementWhereInput[]
    id?: StringFilter<"FinancialStatement"> | string
    projectId?: StringFilter<"FinancialStatement"> | string
    year?: IntFilter<"FinancialStatement"> | number
    month?: IntFilter<"FinancialStatement"> | number
    createdAt?: DateTimeFilter<"FinancialStatement"> | Date | string
    updatedAt?: DateTimeFilter<"FinancialStatement"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
    incomeStatement?: XOR<IncomeStatementNullableScalarRelationFilter, IncomeStatementWhereInput> | null
    balanceSheet?: XOR<BalanceSheetNullableScalarRelationFilter, BalanceSheetWhereInput> | null
    cashFlow?: XOR<CashFlowStatementNullableScalarRelationFilter, CashFlowStatementWhereInput> | null
  }

  export type FinancialStatementOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    year?: SortOrder
    month?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    project?: ProjectOrderByWithRelationInput
    incomeStatement?: IncomeStatementOrderByWithRelationInput
    balanceSheet?: BalanceSheetOrderByWithRelationInput
    cashFlow?: CashFlowStatementOrderByWithRelationInput
  }

  export type FinancialStatementWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    projectId_year_month?: FinancialStatementProjectIdYearMonthCompoundUniqueInput
    AND?: FinancialStatementWhereInput | FinancialStatementWhereInput[]
    OR?: FinancialStatementWhereInput[]
    NOT?: FinancialStatementWhereInput | FinancialStatementWhereInput[]
    projectId?: StringFilter<"FinancialStatement"> | string
    year?: IntFilter<"FinancialStatement"> | number
    month?: IntFilter<"FinancialStatement"> | number
    createdAt?: DateTimeFilter<"FinancialStatement"> | Date | string
    updatedAt?: DateTimeFilter<"FinancialStatement"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
    incomeStatement?: XOR<IncomeStatementNullableScalarRelationFilter, IncomeStatementWhereInput> | null
    balanceSheet?: XOR<BalanceSheetNullableScalarRelationFilter, BalanceSheetWhereInput> | null
    cashFlow?: XOR<CashFlowStatementNullableScalarRelationFilter, CashFlowStatementWhereInput> | null
  }, "id" | "projectId_year_month">

  export type FinancialStatementOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    year?: SortOrder
    month?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FinancialStatementCountOrderByAggregateInput
    _avg?: FinancialStatementAvgOrderByAggregateInput
    _max?: FinancialStatementMaxOrderByAggregateInput
    _min?: FinancialStatementMinOrderByAggregateInput
    _sum?: FinancialStatementSumOrderByAggregateInput
  }

  export type FinancialStatementScalarWhereWithAggregatesInput = {
    AND?: FinancialStatementScalarWhereWithAggregatesInput | FinancialStatementScalarWhereWithAggregatesInput[]
    OR?: FinancialStatementScalarWhereWithAggregatesInput[]
    NOT?: FinancialStatementScalarWhereWithAggregatesInput | FinancialStatementScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FinancialStatement"> | string
    projectId?: StringWithAggregatesFilter<"FinancialStatement"> | string
    year?: IntWithAggregatesFilter<"FinancialStatement"> | number
    month?: IntWithAggregatesFilter<"FinancialStatement"> | number
    createdAt?: DateTimeWithAggregatesFilter<"FinancialStatement"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"FinancialStatement"> | Date | string
  }

  export type IncomeStatementWhereInput = {
    AND?: IncomeStatementWhereInput | IncomeStatementWhereInput[]
    OR?: IncomeStatementWhereInput[]
    NOT?: IncomeStatementWhereInput | IncomeStatementWhereInput[]
    id?: StringFilter<"IncomeStatement"> | string
    financialStatementId?: StringFilter<"IncomeStatement"> | string
    revenue?: FloatFilter<"IncomeStatement"> | number
    cogsVariable?: FloatFilter<"IncomeStatement"> | number
    cogsFixed?: FloatFilter<"IncomeStatement"> | number
    grossProfit?: FloatFilter<"IncomeStatement"> | number
    sgaVariable?: FloatFilter<"IncomeStatement"> | number
    sgaFixed?: FloatFilter<"IncomeStatement"> | number
    depreciation?: FloatFilter<"IncomeStatement"> | number
    amortization?: FloatFilter<"IncomeStatement"> | number
    ebitda?: FloatFilter<"IncomeStatement"> | number
    operatingProfit?: FloatFilter<"IncomeStatement"> | number
    interestExpense?: FloatFilter<"IncomeStatement"> | number
    interestIncome?: FloatFilter<"IncomeStatement"> | number
    ebt?: FloatFilter<"IncomeStatement"> | number
    taxes?: FloatFilter<"IncomeStatement"> | number
    netIncome?: FloatFilter<"IncomeStatement"> | number
    statement?: XOR<FinancialStatementScalarRelationFilter, FinancialStatementWhereInput>
  }

  export type IncomeStatementOrderByWithRelationInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    revenue?: SortOrder
    cogsVariable?: SortOrder
    cogsFixed?: SortOrder
    grossProfit?: SortOrder
    sgaVariable?: SortOrder
    sgaFixed?: SortOrder
    depreciation?: SortOrder
    amortization?: SortOrder
    ebitda?: SortOrder
    operatingProfit?: SortOrder
    interestExpense?: SortOrder
    interestIncome?: SortOrder
    ebt?: SortOrder
    taxes?: SortOrder
    netIncome?: SortOrder
    statement?: FinancialStatementOrderByWithRelationInput
  }

  export type IncomeStatementWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    financialStatementId?: string
    AND?: IncomeStatementWhereInput | IncomeStatementWhereInput[]
    OR?: IncomeStatementWhereInput[]
    NOT?: IncomeStatementWhereInput | IncomeStatementWhereInput[]
    revenue?: FloatFilter<"IncomeStatement"> | number
    cogsVariable?: FloatFilter<"IncomeStatement"> | number
    cogsFixed?: FloatFilter<"IncomeStatement"> | number
    grossProfit?: FloatFilter<"IncomeStatement"> | number
    sgaVariable?: FloatFilter<"IncomeStatement"> | number
    sgaFixed?: FloatFilter<"IncomeStatement"> | number
    depreciation?: FloatFilter<"IncomeStatement"> | number
    amortization?: FloatFilter<"IncomeStatement"> | number
    ebitda?: FloatFilter<"IncomeStatement"> | number
    operatingProfit?: FloatFilter<"IncomeStatement"> | number
    interestExpense?: FloatFilter<"IncomeStatement"> | number
    interestIncome?: FloatFilter<"IncomeStatement"> | number
    ebt?: FloatFilter<"IncomeStatement"> | number
    taxes?: FloatFilter<"IncomeStatement"> | number
    netIncome?: FloatFilter<"IncomeStatement"> | number
    statement?: XOR<FinancialStatementScalarRelationFilter, FinancialStatementWhereInput>
  }, "id" | "financialStatementId">

  export type IncomeStatementOrderByWithAggregationInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    revenue?: SortOrder
    cogsVariable?: SortOrder
    cogsFixed?: SortOrder
    grossProfit?: SortOrder
    sgaVariable?: SortOrder
    sgaFixed?: SortOrder
    depreciation?: SortOrder
    amortization?: SortOrder
    ebitda?: SortOrder
    operatingProfit?: SortOrder
    interestExpense?: SortOrder
    interestIncome?: SortOrder
    ebt?: SortOrder
    taxes?: SortOrder
    netIncome?: SortOrder
    _count?: IncomeStatementCountOrderByAggregateInput
    _avg?: IncomeStatementAvgOrderByAggregateInput
    _max?: IncomeStatementMaxOrderByAggregateInput
    _min?: IncomeStatementMinOrderByAggregateInput
    _sum?: IncomeStatementSumOrderByAggregateInput
  }

  export type IncomeStatementScalarWhereWithAggregatesInput = {
    AND?: IncomeStatementScalarWhereWithAggregatesInput | IncomeStatementScalarWhereWithAggregatesInput[]
    OR?: IncomeStatementScalarWhereWithAggregatesInput[]
    NOT?: IncomeStatementScalarWhereWithAggregatesInput | IncomeStatementScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"IncomeStatement"> | string
    financialStatementId?: StringWithAggregatesFilter<"IncomeStatement"> | string
    revenue?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    cogsVariable?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    cogsFixed?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    grossProfit?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    sgaVariable?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    sgaFixed?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    depreciation?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    amortization?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    ebitda?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    operatingProfit?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    interestExpense?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    interestIncome?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    ebt?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    taxes?: FloatWithAggregatesFilter<"IncomeStatement"> | number
    netIncome?: FloatWithAggregatesFilter<"IncomeStatement"> | number
  }

  export type BalanceSheetWhereInput = {
    AND?: BalanceSheetWhereInput | BalanceSheetWhereInput[]
    OR?: BalanceSheetWhereInput[]
    NOT?: BalanceSheetWhereInput | BalanceSheetWhereInput[]
    id?: StringFilter<"BalanceSheet"> | string
    financialStatementId?: StringFilter<"BalanceSheet"> | string
    cashAndEquivalents?: FloatFilter<"BalanceSheet"> | number
    accountsReceivable?: FloatFilter<"BalanceSheet"> | number
    inventory?: FloatFilter<"BalanceSheet"> | number
    prepaidExpenses?: FloatFilter<"BalanceSheet"> | number
    totalCurrentAssets?: FloatFilter<"BalanceSheet"> | number
    grossPPE?: FloatFilter<"BalanceSheet"> | number
    accumulatedDepreciation?: FloatFilter<"BalanceSheet"> | number
    netPPE?: FloatFilter<"BalanceSheet"> | number
    intangibleAssets?: FloatFilter<"BalanceSheet"> | number
    totalNonCurrentAssets?: FloatFilter<"BalanceSheet"> | number
    totalAssets?: FloatFilter<"BalanceSheet"> | number
    accountsPayable?: FloatFilter<"BalanceSheet"> | number
    accruedExpenses?: FloatFilter<"BalanceSheet"> | number
    taxesPayable?: FloatFilter<"BalanceSheet"> | number
    shortTermDebt?: FloatFilter<"BalanceSheet"> | number
    deferredRevenue?: FloatFilter<"BalanceSheet"> | number
    totalCurrentLiabs?: FloatFilter<"BalanceSheet"> | number
    longTermDebt?: FloatFilter<"BalanceSheet"> | number
    totalNonCurrentLiabs?: FloatFilter<"BalanceSheet"> | number
    totalLiabilities?: FloatFilter<"BalanceSheet"> | number
    retainedEarnings?: FloatFilter<"BalanceSheet"> | number
    capitalStock?: FloatFilter<"BalanceSheet"> | number
    totalEquity?: FloatFilter<"BalanceSheet"> | number
    statement?: XOR<FinancialStatementScalarRelationFilter, FinancialStatementWhereInput>
  }

  export type BalanceSheetOrderByWithRelationInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    cashAndEquivalents?: SortOrder
    accountsReceivable?: SortOrder
    inventory?: SortOrder
    prepaidExpenses?: SortOrder
    totalCurrentAssets?: SortOrder
    grossPPE?: SortOrder
    accumulatedDepreciation?: SortOrder
    netPPE?: SortOrder
    intangibleAssets?: SortOrder
    totalNonCurrentAssets?: SortOrder
    totalAssets?: SortOrder
    accountsPayable?: SortOrder
    accruedExpenses?: SortOrder
    taxesPayable?: SortOrder
    shortTermDebt?: SortOrder
    deferredRevenue?: SortOrder
    totalCurrentLiabs?: SortOrder
    longTermDebt?: SortOrder
    totalNonCurrentLiabs?: SortOrder
    totalLiabilities?: SortOrder
    retainedEarnings?: SortOrder
    capitalStock?: SortOrder
    totalEquity?: SortOrder
    statement?: FinancialStatementOrderByWithRelationInput
  }

  export type BalanceSheetWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    financialStatementId?: string
    AND?: BalanceSheetWhereInput | BalanceSheetWhereInput[]
    OR?: BalanceSheetWhereInput[]
    NOT?: BalanceSheetWhereInput | BalanceSheetWhereInput[]
    cashAndEquivalents?: FloatFilter<"BalanceSheet"> | number
    accountsReceivable?: FloatFilter<"BalanceSheet"> | number
    inventory?: FloatFilter<"BalanceSheet"> | number
    prepaidExpenses?: FloatFilter<"BalanceSheet"> | number
    totalCurrentAssets?: FloatFilter<"BalanceSheet"> | number
    grossPPE?: FloatFilter<"BalanceSheet"> | number
    accumulatedDepreciation?: FloatFilter<"BalanceSheet"> | number
    netPPE?: FloatFilter<"BalanceSheet"> | number
    intangibleAssets?: FloatFilter<"BalanceSheet"> | number
    totalNonCurrentAssets?: FloatFilter<"BalanceSheet"> | number
    totalAssets?: FloatFilter<"BalanceSheet"> | number
    accountsPayable?: FloatFilter<"BalanceSheet"> | number
    accruedExpenses?: FloatFilter<"BalanceSheet"> | number
    taxesPayable?: FloatFilter<"BalanceSheet"> | number
    shortTermDebt?: FloatFilter<"BalanceSheet"> | number
    deferredRevenue?: FloatFilter<"BalanceSheet"> | number
    totalCurrentLiabs?: FloatFilter<"BalanceSheet"> | number
    longTermDebt?: FloatFilter<"BalanceSheet"> | number
    totalNonCurrentLiabs?: FloatFilter<"BalanceSheet"> | number
    totalLiabilities?: FloatFilter<"BalanceSheet"> | number
    retainedEarnings?: FloatFilter<"BalanceSheet"> | number
    capitalStock?: FloatFilter<"BalanceSheet"> | number
    totalEquity?: FloatFilter<"BalanceSheet"> | number
    statement?: XOR<FinancialStatementScalarRelationFilter, FinancialStatementWhereInput>
  }, "id" | "financialStatementId">

  export type BalanceSheetOrderByWithAggregationInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    cashAndEquivalents?: SortOrder
    accountsReceivable?: SortOrder
    inventory?: SortOrder
    prepaidExpenses?: SortOrder
    totalCurrentAssets?: SortOrder
    grossPPE?: SortOrder
    accumulatedDepreciation?: SortOrder
    netPPE?: SortOrder
    intangibleAssets?: SortOrder
    totalNonCurrentAssets?: SortOrder
    totalAssets?: SortOrder
    accountsPayable?: SortOrder
    accruedExpenses?: SortOrder
    taxesPayable?: SortOrder
    shortTermDebt?: SortOrder
    deferredRevenue?: SortOrder
    totalCurrentLiabs?: SortOrder
    longTermDebt?: SortOrder
    totalNonCurrentLiabs?: SortOrder
    totalLiabilities?: SortOrder
    retainedEarnings?: SortOrder
    capitalStock?: SortOrder
    totalEquity?: SortOrder
    _count?: BalanceSheetCountOrderByAggregateInput
    _avg?: BalanceSheetAvgOrderByAggregateInput
    _max?: BalanceSheetMaxOrderByAggregateInput
    _min?: BalanceSheetMinOrderByAggregateInput
    _sum?: BalanceSheetSumOrderByAggregateInput
  }

  export type BalanceSheetScalarWhereWithAggregatesInput = {
    AND?: BalanceSheetScalarWhereWithAggregatesInput | BalanceSheetScalarWhereWithAggregatesInput[]
    OR?: BalanceSheetScalarWhereWithAggregatesInput[]
    NOT?: BalanceSheetScalarWhereWithAggregatesInput | BalanceSheetScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"BalanceSheet"> | string
    financialStatementId?: StringWithAggregatesFilter<"BalanceSheet"> | string
    cashAndEquivalents?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    accountsReceivable?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    inventory?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    prepaidExpenses?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    totalCurrentAssets?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    grossPPE?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    accumulatedDepreciation?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    netPPE?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    intangibleAssets?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    totalNonCurrentAssets?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    totalAssets?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    accountsPayable?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    accruedExpenses?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    taxesPayable?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    shortTermDebt?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    deferredRevenue?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    totalCurrentLiabs?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    longTermDebt?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    totalNonCurrentLiabs?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    totalLiabilities?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    retainedEarnings?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    capitalStock?: FloatWithAggregatesFilter<"BalanceSheet"> | number
    totalEquity?: FloatWithAggregatesFilter<"BalanceSheet"> | number
  }

  export type CashFlowStatementWhereInput = {
    AND?: CashFlowStatementWhereInput | CashFlowStatementWhereInput[]
    OR?: CashFlowStatementWhereInput[]
    NOT?: CashFlowStatementWhereInput | CashFlowStatementWhereInput[]
    id?: StringFilter<"CashFlowStatement"> | string
    financialStatementId?: StringFilter<"CashFlowStatement"> | string
    netIncome?: FloatFilter<"CashFlowStatement"> | number
    depreciationAndAmort?: FloatFilter<"CashFlowStatement"> | number
    changeInAR?: FloatFilter<"CashFlowStatement"> | number
    changeInInventory?: FloatFilter<"CashFlowStatement"> | number
    changeInPrepaid?: FloatFilter<"CashFlowStatement"> | number
    changeInAP?: FloatFilter<"CashFlowStatement"> | number
    changeInAccrued?: FloatFilter<"CashFlowStatement"> | number
    changeInTaxesPayable?: FloatFilter<"CashFlowStatement"> | number
    changeInDeferredRev?: FloatFilter<"CashFlowStatement"> | number
    cashFromOperations?: FloatFilter<"CashFlowStatement"> | number
    capitalExpenditures?: FloatFilter<"CashFlowStatement"> | number
    cashFromInvesting?: FloatFilter<"CashFlowStatement"> | number
    shortTermDebtIssued?: FloatFilter<"CashFlowStatement"> | number
    longTermDebtIssued?: FloatFilter<"CashFlowStatement"> | number
    equityIssued?: FloatFilter<"CashFlowStatement"> | number
    dividendsPaid?: FloatFilter<"CashFlowStatement"> | number
    cashFromFinancing?: FloatFilter<"CashFlowStatement"> | number
    netChangeInCash?: FloatFilter<"CashFlowStatement"> | number
    beginningCashBalance?: FloatFilter<"CashFlowStatement"> | number
    endingCashBalance?: FloatFilter<"CashFlowStatement"> | number
    statement?: XOR<FinancialStatementScalarRelationFilter, FinancialStatementWhereInput>
  }

  export type CashFlowStatementOrderByWithRelationInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    netIncome?: SortOrder
    depreciationAndAmort?: SortOrder
    changeInAR?: SortOrder
    changeInInventory?: SortOrder
    changeInPrepaid?: SortOrder
    changeInAP?: SortOrder
    changeInAccrued?: SortOrder
    changeInTaxesPayable?: SortOrder
    changeInDeferredRev?: SortOrder
    cashFromOperations?: SortOrder
    capitalExpenditures?: SortOrder
    cashFromInvesting?: SortOrder
    shortTermDebtIssued?: SortOrder
    longTermDebtIssued?: SortOrder
    equityIssued?: SortOrder
    dividendsPaid?: SortOrder
    cashFromFinancing?: SortOrder
    netChangeInCash?: SortOrder
    beginningCashBalance?: SortOrder
    endingCashBalance?: SortOrder
    statement?: FinancialStatementOrderByWithRelationInput
  }

  export type CashFlowStatementWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    financialStatementId?: string
    AND?: CashFlowStatementWhereInput | CashFlowStatementWhereInput[]
    OR?: CashFlowStatementWhereInput[]
    NOT?: CashFlowStatementWhereInput | CashFlowStatementWhereInput[]
    netIncome?: FloatFilter<"CashFlowStatement"> | number
    depreciationAndAmort?: FloatFilter<"CashFlowStatement"> | number
    changeInAR?: FloatFilter<"CashFlowStatement"> | number
    changeInInventory?: FloatFilter<"CashFlowStatement"> | number
    changeInPrepaid?: FloatFilter<"CashFlowStatement"> | number
    changeInAP?: FloatFilter<"CashFlowStatement"> | number
    changeInAccrued?: FloatFilter<"CashFlowStatement"> | number
    changeInTaxesPayable?: FloatFilter<"CashFlowStatement"> | number
    changeInDeferredRev?: FloatFilter<"CashFlowStatement"> | number
    cashFromOperations?: FloatFilter<"CashFlowStatement"> | number
    capitalExpenditures?: FloatFilter<"CashFlowStatement"> | number
    cashFromInvesting?: FloatFilter<"CashFlowStatement"> | number
    shortTermDebtIssued?: FloatFilter<"CashFlowStatement"> | number
    longTermDebtIssued?: FloatFilter<"CashFlowStatement"> | number
    equityIssued?: FloatFilter<"CashFlowStatement"> | number
    dividendsPaid?: FloatFilter<"CashFlowStatement"> | number
    cashFromFinancing?: FloatFilter<"CashFlowStatement"> | number
    netChangeInCash?: FloatFilter<"CashFlowStatement"> | number
    beginningCashBalance?: FloatFilter<"CashFlowStatement"> | number
    endingCashBalance?: FloatFilter<"CashFlowStatement"> | number
    statement?: XOR<FinancialStatementScalarRelationFilter, FinancialStatementWhereInput>
  }, "id" | "financialStatementId">

  export type CashFlowStatementOrderByWithAggregationInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    netIncome?: SortOrder
    depreciationAndAmort?: SortOrder
    changeInAR?: SortOrder
    changeInInventory?: SortOrder
    changeInPrepaid?: SortOrder
    changeInAP?: SortOrder
    changeInAccrued?: SortOrder
    changeInTaxesPayable?: SortOrder
    changeInDeferredRev?: SortOrder
    cashFromOperations?: SortOrder
    capitalExpenditures?: SortOrder
    cashFromInvesting?: SortOrder
    shortTermDebtIssued?: SortOrder
    longTermDebtIssued?: SortOrder
    equityIssued?: SortOrder
    dividendsPaid?: SortOrder
    cashFromFinancing?: SortOrder
    netChangeInCash?: SortOrder
    beginningCashBalance?: SortOrder
    endingCashBalance?: SortOrder
    _count?: CashFlowStatementCountOrderByAggregateInput
    _avg?: CashFlowStatementAvgOrderByAggregateInput
    _max?: CashFlowStatementMaxOrderByAggregateInput
    _min?: CashFlowStatementMinOrderByAggregateInput
    _sum?: CashFlowStatementSumOrderByAggregateInput
  }

  export type CashFlowStatementScalarWhereWithAggregatesInput = {
    AND?: CashFlowStatementScalarWhereWithAggregatesInput | CashFlowStatementScalarWhereWithAggregatesInput[]
    OR?: CashFlowStatementScalarWhereWithAggregatesInput[]
    NOT?: CashFlowStatementScalarWhereWithAggregatesInput | CashFlowStatementScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CashFlowStatement"> | string
    financialStatementId?: StringWithAggregatesFilter<"CashFlowStatement"> | string
    netIncome?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    depreciationAndAmort?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    changeInAR?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    changeInInventory?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    changeInPrepaid?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    changeInAP?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    changeInAccrued?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    changeInTaxesPayable?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    changeInDeferredRev?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    cashFromOperations?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    capitalExpenditures?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    cashFromInvesting?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    shortTermDebtIssued?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    longTermDebtIssued?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    equityIssued?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    dividendsPaid?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    cashFromFinancing?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    netChangeInCash?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    beginningCashBalance?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
    endingCashBalance?: FloatWithAggregatesFilter<"CashFlowStatement"> | number
  }

  export type LaborItemWhereInput = {
    AND?: LaborItemWhereInput | LaborItemWhereInput[]
    OR?: LaborItemWhereInput[]
    NOT?: LaborItemWhereInput | LaborItemWhereInput[]
    id?: StringFilter<"LaborItem"> | string
    projectId?: StringFilter<"LaborItem"> | string
    category?: StringFilter<"LaborItem"> | string
    title?: StringFilter<"LaborItem"> | string
    count?: IntFilter<"LaborItem"> | number
    avgSalary?: FloatFilter<"LaborItem"> | number
    bonusRatio?: FloatFilter<"LaborItem"> | number
    benefitsRatio?: FloatFilter<"LaborItem"> | number
    severanceRatio?: FloatFilter<"LaborItem"> | number
    annualIncreaseRate?: FloatFilter<"LaborItem"> | number
    headcountByYear?: StringNullableFilter<"LaborItem"> | string | null
    salaryByYear?: StringNullableFilter<"LaborItem"> | string | null
    createdAt?: DateTimeFilter<"LaborItem"> | Date | string
    updatedAt?: DateTimeFilter<"LaborItem"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type LaborItemOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    title?: SortOrder
    count?: SortOrder
    avgSalary?: SortOrder
    bonusRatio?: SortOrder
    benefitsRatio?: SortOrder
    severanceRatio?: SortOrder
    annualIncreaseRate?: SortOrder
    headcountByYear?: SortOrderInput | SortOrder
    salaryByYear?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    project?: ProjectOrderByWithRelationInput
  }

  export type LaborItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LaborItemWhereInput | LaborItemWhereInput[]
    OR?: LaborItemWhereInput[]
    NOT?: LaborItemWhereInput | LaborItemWhereInput[]
    projectId?: StringFilter<"LaborItem"> | string
    category?: StringFilter<"LaborItem"> | string
    title?: StringFilter<"LaborItem"> | string
    count?: IntFilter<"LaborItem"> | number
    avgSalary?: FloatFilter<"LaborItem"> | number
    bonusRatio?: FloatFilter<"LaborItem"> | number
    benefitsRatio?: FloatFilter<"LaborItem"> | number
    severanceRatio?: FloatFilter<"LaborItem"> | number
    annualIncreaseRate?: FloatFilter<"LaborItem"> | number
    headcountByYear?: StringNullableFilter<"LaborItem"> | string | null
    salaryByYear?: StringNullableFilter<"LaborItem"> | string | null
    createdAt?: DateTimeFilter<"LaborItem"> | Date | string
    updatedAt?: DateTimeFilter<"LaborItem"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type LaborItemOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    title?: SortOrder
    count?: SortOrder
    avgSalary?: SortOrder
    bonusRatio?: SortOrder
    benefitsRatio?: SortOrder
    severanceRatio?: SortOrder
    annualIncreaseRate?: SortOrder
    headcountByYear?: SortOrderInput | SortOrder
    salaryByYear?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LaborItemCountOrderByAggregateInput
    _avg?: LaborItemAvgOrderByAggregateInput
    _max?: LaborItemMaxOrderByAggregateInput
    _min?: LaborItemMinOrderByAggregateInput
    _sum?: LaborItemSumOrderByAggregateInput
  }

  export type LaborItemScalarWhereWithAggregatesInput = {
    AND?: LaborItemScalarWhereWithAggregatesInput | LaborItemScalarWhereWithAggregatesInput[]
    OR?: LaborItemScalarWhereWithAggregatesInput[]
    NOT?: LaborItemScalarWhereWithAggregatesInput | LaborItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LaborItem"> | string
    projectId?: StringWithAggregatesFilter<"LaborItem"> | string
    category?: StringWithAggregatesFilter<"LaborItem"> | string
    title?: StringWithAggregatesFilter<"LaborItem"> | string
    count?: IntWithAggregatesFilter<"LaborItem"> | number
    avgSalary?: FloatWithAggregatesFilter<"LaborItem"> | number
    bonusRatio?: FloatWithAggregatesFilter<"LaborItem"> | number
    benefitsRatio?: FloatWithAggregatesFilter<"LaborItem"> | number
    severanceRatio?: FloatWithAggregatesFilter<"LaborItem"> | number
    annualIncreaseRate?: FloatWithAggregatesFilter<"LaborItem"> | number
    headcountByYear?: StringNullableWithAggregatesFilter<"LaborItem"> | string | null
    salaryByYear?: StringNullableWithAggregatesFilter<"LaborItem"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"LaborItem"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LaborItem"> | Date | string
  }

  export type CostItemWhereInput = {
    AND?: CostItemWhereInput | CostItemWhereInput[]
    OR?: CostItemWhereInput[]
    NOT?: CostItemWhereInput | CostItemWhereInput[]
    id?: StringFilter<"CostItem"> | string
    projectId?: StringFilter<"CostItem"> | string
    category?: StringFilter<"CostItem"> | string
    name?: StringFilter<"CostItem"> | string
    yearlyAmount?: FloatFilter<"CostItem"> | number
    monthlyDistribution?: StringFilter<"CostItem"> | string
    isVariable?: BoolFilter<"CostItem"> | boolean
    variableRatio?: FloatNullableFilter<"CostItem"> | number | null
    createdAt?: DateTimeFilter<"CostItem"> | Date | string
    updatedAt?: DateTimeFilter<"CostItem"> | Date | string
    amountByYear?: StringNullableFilter<"CostItem"> | string | null
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type CostItemOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    name?: SortOrder
    yearlyAmount?: SortOrder
    monthlyDistribution?: SortOrder
    isVariable?: SortOrder
    variableRatio?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    amountByYear?: SortOrderInput | SortOrder
    project?: ProjectOrderByWithRelationInput
  }

  export type CostItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CostItemWhereInput | CostItemWhereInput[]
    OR?: CostItemWhereInput[]
    NOT?: CostItemWhereInput | CostItemWhereInput[]
    projectId?: StringFilter<"CostItem"> | string
    category?: StringFilter<"CostItem"> | string
    name?: StringFilter<"CostItem"> | string
    yearlyAmount?: FloatFilter<"CostItem"> | number
    monthlyDistribution?: StringFilter<"CostItem"> | string
    isVariable?: BoolFilter<"CostItem"> | boolean
    variableRatio?: FloatNullableFilter<"CostItem"> | number | null
    createdAt?: DateTimeFilter<"CostItem"> | Date | string
    updatedAt?: DateTimeFilter<"CostItem"> | Date | string
    amountByYear?: StringNullableFilter<"CostItem"> | string | null
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type CostItemOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    name?: SortOrder
    yearlyAmount?: SortOrder
    monthlyDistribution?: SortOrder
    isVariable?: SortOrder
    variableRatio?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    amountByYear?: SortOrderInput | SortOrder
    _count?: CostItemCountOrderByAggregateInput
    _avg?: CostItemAvgOrderByAggregateInput
    _max?: CostItemMaxOrderByAggregateInput
    _min?: CostItemMinOrderByAggregateInput
    _sum?: CostItemSumOrderByAggregateInput
  }

  export type CostItemScalarWhereWithAggregatesInput = {
    AND?: CostItemScalarWhereWithAggregatesInput | CostItemScalarWhereWithAggregatesInput[]
    OR?: CostItemScalarWhereWithAggregatesInput[]
    NOT?: CostItemScalarWhereWithAggregatesInput | CostItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CostItem"> | string
    projectId?: StringWithAggregatesFilter<"CostItem"> | string
    category?: StringWithAggregatesFilter<"CostItem"> | string
    name?: StringWithAggregatesFilter<"CostItem"> | string
    yearlyAmount?: FloatWithAggregatesFilter<"CostItem"> | number
    monthlyDistribution?: StringWithAggregatesFilter<"CostItem"> | string
    isVariable?: BoolWithAggregatesFilter<"CostItem"> | boolean
    variableRatio?: FloatNullableWithAggregatesFilter<"CostItem"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"CostItem"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CostItem"> | Date | string
    amountByYear?: StringNullableWithAggregatesFilter<"CostItem"> | string | null
  }

  export type ExchangeRateWhereInput = {
    AND?: ExchangeRateWhereInput | ExchangeRateWhereInput[]
    OR?: ExchangeRateWhereInput[]
    NOT?: ExchangeRateWhereInput | ExchangeRateWhereInput[]
    id?: StringFilter<"ExchangeRate"> | string
    code?: StringFilter<"ExchangeRate"> | string
    rate?: FloatFilter<"ExchangeRate"> | number
    benchmarkDate?: DateTimeFilter<"ExchangeRate"> | Date | string
    lastSync?: DateTimeFilter<"ExchangeRate"> | Date | string
    updatedAt?: DateTimeFilter<"ExchangeRate"> | Date | string
  }

  export type ExchangeRateOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    rate?: SortOrder
    benchmarkDate?: SortOrder
    lastSync?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExchangeRateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: ExchangeRateWhereInput | ExchangeRateWhereInput[]
    OR?: ExchangeRateWhereInput[]
    NOT?: ExchangeRateWhereInput | ExchangeRateWhereInput[]
    rate?: FloatFilter<"ExchangeRate"> | number
    benchmarkDate?: DateTimeFilter<"ExchangeRate"> | Date | string
    lastSync?: DateTimeFilter<"ExchangeRate"> | Date | string
    updatedAt?: DateTimeFilter<"ExchangeRate"> | Date | string
  }, "id" | "code">

  export type ExchangeRateOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    rate?: SortOrder
    benchmarkDate?: SortOrder
    lastSync?: SortOrder
    updatedAt?: SortOrder
    _count?: ExchangeRateCountOrderByAggregateInput
    _avg?: ExchangeRateAvgOrderByAggregateInput
    _max?: ExchangeRateMaxOrderByAggregateInput
    _min?: ExchangeRateMinOrderByAggregateInput
    _sum?: ExchangeRateSumOrderByAggregateInput
  }

  export type ExchangeRateScalarWhereWithAggregatesInput = {
    AND?: ExchangeRateScalarWhereWithAggregatesInput | ExchangeRateScalarWhereWithAggregatesInput[]
    OR?: ExchangeRateScalarWhereWithAggregatesInput[]
    NOT?: ExchangeRateScalarWhereWithAggregatesInput | ExchangeRateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExchangeRate"> | string
    code?: StringWithAggregatesFilter<"ExchangeRate"> | string
    rate?: FloatWithAggregatesFilter<"ExchangeRate"> | number
    benchmarkDate?: DateTimeWithAggregatesFilter<"ExchangeRate"> | Date | string
    lastSync?: DateTimeWithAggregatesFilter<"ExchangeRate"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ExchangeRate"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    password?: string | null
    name?: string | null
    image?: string | null
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mustChangePassword?: boolean
    companies?: CompanyCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    password?: string | null
    name?: string | null
    image?: string | null
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mustChangePassword?: boolean
    companies?: CompanyUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    companies?: CompanyUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    companies?: CompanyUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    password?: string | null
    name?: string | null
    image?: string | null
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mustChangePassword?: boolean
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CompanyCreateInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutCompaniesInput
    projects?: ProjectCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateInput = {
    id?: string
    userId: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    projects?: ProjectUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutCompaniesNestedInput
    projects?: ProjectUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    projects?: ProjectUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyCreateManyInput = {
    id?: string
    userId: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CompanyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectCreateInput = {
    id?: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemCreateNestedManyWithoutProjectInput
    financialStatements?: FinancialStatementCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemCreateNestedManyWithoutProjectInput
    products?: ProductCreateNestedManyWithoutProjectInput
    company: CompanyCreateNestedOneWithoutProjectsInput
  }

  export type ProjectUncheckedCreateInput = {
    id?: string
    companyId: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemUncheckedCreateNestedManyWithoutProjectInput
    financialStatements?: FinancialStatementUncheckedCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemUncheckedCreateNestedManyWithoutProjectInput
    products?: ProductUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUpdateManyWithoutProjectNestedInput
    financialStatements?: FinancialStatementUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUpdateManyWithoutProjectNestedInput
    products?: ProductUpdateManyWithoutProjectNestedInput
    company?: CompanyUpdateOneRequiredWithoutProjectsNestedInput
  }

  export type ProjectUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUncheckedUpdateManyWithoutProjectNestedInput
    financialStatements?: FinancialStatementUncheckedUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUncheckedUpdateManyWithoutProjectNestedInput
    products?: ProductUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateManyInput = {
    id?: string
    companyId: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProjectUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCreateInput = {
    id?: string
    name: string
    fixedBOM?: number
    variableBOM?: number
    multiplier?: number
    yearlyTargetQty?: number
    monthlyDistribution: string
    salesRatio?: number
    launchYear?: number
    discontinueYear?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: ProjectCreateNestedOneWithoutProductsInput
  }

  export type ProductUncheckedCreateInput = {
    id?: string
    projectId: string
    name: string
    fixedBOM?: number
    variableBOM?: number
    multiplier?: number
    yearlyTargetQty?: number
    monthlyDistribution: string
    salesRatio?: number
    launchYear?: number
    discontinueYear?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    fixedBOM?: FloatFieldUpdateOperationsInput | number
    variableBOM?: FloatFieldUpdateOperationsInput | number
    multiplier?: FloatFieldUpdateOperationsInput | number
    yearlyTargetQty?: IntFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    salesRatio?: FloatFieldUpdateOperationsInput | number
    launchYear?: IntFieldUpdateOperationsInput | number
    discontinueYear?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutProductsNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    fixedBOM?: FloatFieldUpdateOperationsInput | number
    variableBOM?: FloatFieldUpdateOperationsInput | number
    multiplier?: FloatFieldUpdateOperationsInput | number
    yearlyTargetQty?: IntFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    salesRatio?: FloatFieldUpdateOperationsInput | number
    launchYear?: IntFieldUpdateOperationsInput | number
    discontinueYear?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCreateManyInput = {
    id?: string
    projectId: string
    name: string
    fixedBOM?: number
    variableBOM?: number
    multiplier?: number
    yearlyTargetQty?: number
    monthlyDistribution: string
    salesRatio?: number
    launchYear?: number
    discontinueYear?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    fixedBOM?: FloatFieldUpdateOperationsInput | number
    variableBOM?: FloatFieldUpdateOperationsInput | number
    multiplier?: FloatFieldUpdateOperationsInput | number
    yearlyTargetQty?: IntFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    salesRatio?: FloatFieldUpdateOperationsInput | number
    launchYear?: IntFieldUpdateOperationsInput | number
    discontinueYear?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    fixedBOM?: FloatFieldUpdateOperationsInput | number
    variableBOM?: FloatFieldUpdateOperationsInput | number
    multiplier?: FloatFieldUpdateOperationsInput | number
    yearlyTargetQty?: IntFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    salesRatio?: FloatFieldUpdateOperationsInput | number
    launchYear?: IntFieldUpdateOperationsInput | number
    discontinueYear?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinancialStatementCreateInput = {
    id?: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: ProjectCreateNestedOneWithoutFinancialStatementsInput
    incomeStatement?: IncomeStatementCreateNestedOneWithoutStatementInput
    balanceSheet?: BalanceSheetCreateNestedOneWithoutStatementInput
    cashFlow?: CashFlowStatementCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementUncheckedCreateInput = {
    id?: string
    projectId: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    incomeStatement?: IncomeStatementUncheckedCreateNestedOneWithoutStatementInput
    balanceSheet?: BalanceSheetUncheckedCreateNestedOneWithoutStatementInput
    cashFlow?: CashFlowStatementUncheckedCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutFinancialStatementsNestedInput
    incomeStatement?: IncomeStatementUpdateOneWithoutStatementNestedInput
    balanceSheet?: BalanceSheetUpdateOneWithoutStatementNestedInput
    cashFlow?: CashFlowStatementUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    incomeStatement?: IncomeStatementUncheckedUpdateOneWithoutStatementNestedInput
    balanceSheet?: BalanceSheetUncheckedUpdateOneWithoutStatementNestedInput
    cashFlow?: CashFlowStatementUncheckedUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementCreateManyInput = {
    id?: string
    projectId: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FinancialStatementUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinancialStatementUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IncomeStatementCreateInput = {
    id?: string
    revenue?: number
    cogsVariable?: number
    cogsFixed?: number
    grossProfit?: number
    sgaVariable?: number
    sgaFixed?: number
    depreciation?: number
    amortization?: number
    ebitda?: number
    operatingProfit?: number
    interestExpense?: number
    interestIncome?: number
    ebt?: number
    taxes?: number
    netIncome?: number
    statement: FinancialStatementCreateNestedOneWithoutIncomeStatementInput
  }

  export type IncomeStatementUncheckedCreateInput = {
    id?: string
    financialStatementId: string
    revenue?: number
    cogsVariable?: number
    cogsFixed?: number
    grossProfit?: number
    sgaVariable?: number
    sgaFixed?: number
    depreciation?: number
    amortization?: number
    ebitda?: number
    operatingProfit?: number
    interestExpense?: number
    interestIncome?: number
    ebt?: number
    taxes?: number
    netIncome?: number
  }

  export type IncomeStatementUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    revenue?: FloatFieldUpdateOperationsInput | number
    cogsVariable?: FloatFieldUpdateOperationsInput | number
    cogsFixed?: FloatFieldUpdateOperationsInput | number
    grossProfit?: FloatFieldUpdateOperationsInput | number
    sgaVariable?: FloatFieldUpdateOperationsInput | number
    sgaFixed?: FloatFieldUpdateOperationsInput | number
    depreciation?: FloatFieldUpdateOperationsInput | number
    amortization?: FloatFieldUpdateOperationsInput | number
    ebitda?: FloatFieldUpdateOperationsInput | number
    operatingProfit?: FloatFieldUpdateOperationsInput | number
    interestExpense?: FloatFieldUpdateOperationsInput | number
    interestIncome?: FloatFieldUpdateOperationsInput | number
    ebt?: FloatFieldUpdateOperationsInput | number
    taxes?: FloatFieldUpdateOperationsInput | number
    netIncome?: FloatFieldUpdateOperationsInput | number
    statement?: FinancialStatementUpdateOneRequiredWithoutIncomeStatementNestedInput
  }

  export type IncomeStatementUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    financialStatementId?: StringFieldUpdateOperationsInput | string
    revenue?: FloatFieldUpdateOperationsInput | number
    cogsVariable?: FloatFieldUpdateOperationsInput | number
    cogsFixed?: FloatFieldUpdateOperationsInput | number
    grossProfit?: FloatFieldUpdateOperationsInput | number
    sgaVariable?: FloatFieldUpdateOperationsInput | number
    sgaFixed?: FloatFieldUpdateOperationsInput | number
    depreciation?: FloatFieldUpdateOperationsInput | number
    amortization?: FloatFieldUpdateOperationsInput | number
    ebitda?: FloatFieldUpdateOperationsInput | number
    operatingProfit?: FloatFieldUpdateOperationsInput | number
    interestExpense?: FloatFieldUpdateOperationsInput | number
    interestIncome?: FloatFieldUpdateOperationsInput | number
    ebt?: FloatFieldUpdateOperationsInput | number
    taxes?: FloatFieldUpdateOperationsInput | number
    netIncome?: FloatFieldUpdateOperationsInput | number
  }

  export type IncomeStatementCreateManyInput = {
    id?: string
    financialStatementId: string
    revenue?: number
    cogsVariable?: number
    cogsFixed?: number
    grossProfit?: number
    sgaVariable?: number
    sgaFixed?: number
    depreciation?: number
    amortization?: number
    ebitda?: number
    operatingProfit?: number
    interestExpense?: number
    interestIncome?: number
    ebt?: number
    taxes?: number
    netIncome?: number
  }

  export type IncomeStatementUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    revenue?: FloatFieldUpdateOperationsInput | number
    cogsVariable?: FloatFieldUpdateOperationsInput | number
    cogsFixed?: FloatFieldUpdateOperationsInput | number
    grossProfit?: FloatFieldUpdateOperationsInput | number
    sgaVariable?: FloatFieldUpdateOperationsInput | number
    sgaFixed?: FloatFieldUpdateOperationsInput | number
    depreciation?: FloatFieldUpdateOperationsInput | number
    amortization?: FloatFieldUpdateOperationsInput | number
    ebitda?: FloatFieldUpdateOperationsInput | number
    operatingProfit?: FloatFieldUpdateOperationsInput | number
    interestExpense?: FloatFieldUpdateOperationsInput | number
    interestIncome?: FloatFieldUpdateOperationsInput | number
    ebt?: FloatFieldUpdateOperationsInput | number
    taxes?: FloatFieldUpdateOperationsInput | number
    netIncome?: FloatFieldUpdateOperationsInput | number
  }

  export type IncomeStatementUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    financialStatementId?: StringFieldUpdateOperationsInput | string
    revenue?: FloatFieldUpdateOperationsInput | number
    cogsVariable?: FloatFieldUpdateOperationsInput | number
    cogsFixed?: FloatFieldUpdateOperationsInput | number
    grossProfit?: FloatFieldUpdateOperationsInput | number
    sgaVariable?: FloatFieldUpdateOperationsInput | number
    sgaFixed?: FloatFieldUpdateOperationsInput | number
    depreciation?: FloatFieldUpdateOperationsInput | number
    amortization?: FloatFieldUpdateOperationsInput | number
    ebitda?: FloatFieldUpdateOperationsInput | number
    operatingProfit?: FloatFieldUpdateOperationsInput | number
    interestExpense?: FloatFieldUpdateOperationsInput | number
    interestIncome?: FloatFieldUpdateOperationsInput | number
    ebt?: FloatFieldUpdateOperationsInput | number
    taxes?: FloatFieldUpdateOperationsInput | number
    netIncome?: FloatFieldUpdateOperationsInput | number
  }

  export type BalanceSheetCreateInput = {
    id?: string
    cashAndEquivalents?: number
    accountsReceivable?: number
    inventory?: number
    prepaidExpenses?: number
    totalCurrentAssets?: number
    grossPPE?: number
    accumulatedDepreciation?: number
    netPPE?: number
    intangibleAssets?: number
    totalNonCurrentAssets?: number
    totalAssets?: number
    accountsPayable?: number
    accruedExpenses?: number
    taxesPayable?: number
    shortTermDebt?: number
    deferredRevenue?: number
    totalCurrentLiabs?: number
    longTermDebt?: number
    totalNonCurrentLiabs?: number
    totalLiabilities?: number
    retainedEarnings?: number
    capitalStock?: number
    totalEquity?: number
    statement: FinancialStatementCreateNestedOneWithoutBalanceSheetInput
  }

  export type BalanceSheetUncheckedCreateInput = {
    id?: string
    financialStatementId: string
    cashAndEquivalents?: number
    accountsReceivable?: number
    inventory?: number
    prepaidExpenses?: number
    totalCurrentAssets?: number
    grossPPE?: number
    accumulatedDepreciation?: number
    netPPE?: number
    intangibleAssets?: number
    totalNonCurrentAssets?: number
    totalAssets?: number
    accountsPayable?: number
    accruedExpenses?: number
    taxesPayable?: number
    shortTermDebt?: number
    deferredRevenue?: number
    totalCurrentLiabs?: number
    longTermDebt?: number
    totalNonCurrentLiabs?: number
    totalLiabilities?: number
    retainedEarnings?: number
    capitalStock?: number
    totalEquity?: number
  }

  export type BalanceSheetUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    cashAndEquivalents?: FloatFieldUpdateOperationsInput | number
    accountsReceivable?: FloatFieldUpdateOperationsInput | number
    inventory?: FloatFieldUpdateOperationsInput | number
    prepaidExpenses?: FloatFieldUpdateOperationsInput | number
    totalCurrentAssets?: FloatFieldUpdateOperationsInput | number
    grossPPE?: FloatFieldUpdateOperationsInput | number
    accumulatedDepreciation?: FloatFieldUpdateOperationsInput | number
    netPPE?: FloatFieldUpdateOperationsInput | number
    intangibleAssets?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentAssets?: FloatFieldUpdateOperationsInput | number
    totalAssets?: FloatFieldUpdateOperationsInput | number
    accountsPayable?: FloatFieldUpdateOperationsInput | number
    accruedExpenses?: FloatFieldUpdateOperationsInput | number
    taxesPayable?: FloatFieldUpdateOperationsInput | number
    shortTermDebt?: FloatFieldUpdateOperationsInput | number
    deferredRevenue?: FloatFieldUpdateOperationsInput | number
    totalCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    longTermDebt?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    totalLiabilities?: FloatFieldUpdateOperationsInput | number
    retainedEarnings?: FloatFieldUpdateOperationsInput | number
    capitalStock?: FloatFieldUpdateOperationsInput | number
    totalEquity?: FloatFieldUpdateOperationsInput | number
    statement?: FinancialStatementUpdateOneRequiredWithoutBalanceSheetNestedInput
  }

  export type BalanceSheetUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    financialStatementId?: StringFieldUpdateOperationsInput | string
    cashAndEquivalents?: FloatFieldUpdateOperationsInput | number
    accountsReceivable?: FloatFieldUpdateOperationsInput | number
    inventory?: FloatFieldUpdateOperationsInput | number
    prepaidExpenses?: FloatFieldUpdateOperationsInput | number
    totalCurrentAssets?: FloatFieldUpdateOperationsInput | number
    grossPPE?: FloatFieldUpdateOperationsInput | number
    accumulatedDepreciation?: FloatFieldUpdateOperationsInput | number
    netPPE?: FloatFieldUpdateOperationsInput | number
    intangibleAssets?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentAssets?: FloatFieldUpdateOperationsInput | number
    totalAssets?: FloatFieldUpdateOperationsInput | number
    accountsPayable?: FloatFieldUpdateOperationsInput | number
    accruedExpenses?: FloatFieldUpdateOperationsInput | number
    taxesPayable?: FloatFieldUpdateOperationsInput | number
    shortTermDebt?: FloatFieldUpdateOperationsInput | number
    deferredRevenue?: FloatFieldUpdateOperationsInput | number
    totalCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    longTermDebt?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    totalLiabilities?: FloatFieldUpdateOperationsInput | number
    retainedEarnings?: FloatFieldUpdateOperationsInput | number
    capitalStock?: FloatFieldUpdateOperationsInput | number
    totalEquity?: FloatFieldUpdateOperationsInput | number
  }

  export type BalanceSheetCreateManyInput = {
    id?: string
    financialStatementId: string
    cashAndEquivalents?: number
    accountsReceivable?: number
    inventory?: number
    prepaidExpenses?: number
    totalCurrentAssets?: number
    grossPPE?: number
    accumulatedDepreciation?: number
    netPPE?: number
    intangibleAssets?: number
    totalNonCurrentAssets?: number
    totalAssets?: number
    accountsPayable?: number
    accruedExpenses?: number
    taxesPayable?: number
    shortTermDebt?: number
    deferredRevenue?: number
    totalCurrentLiabs?: number
    longTermDebt?: number
    totalNonCurrentLiabs?: number
    totalLiabilities?: number
    retainedEarnings?: number
    capitalStock?: number
    totalEquity?: number
  }

  export type BalanceSheetUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    cashAndEquivalents?: FloatFieldUpdateOperationsInput | number
    accountsReceivable?: FloatFieldUpdateOperationsInput | number
    inventory?: FloatFieldUpdateOperationsInput | number
    prepaidExpenses?: FloatFieldUpdateOperationsInput | number
    totalCurrentAssets?: FloatFieldUpdateOperationsInput | number
    grossPPE?: FloatFieldUpdateOperationsInput | number
    accumulatedDepreciation?: FloatFieldUpdateOperationsInput | number
    netPPE?: FloatFieldUpdateOperationsInput | number
    intangibleAssets?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentAssets?: FloatFieldUpdateOperationsInput | number
    totalAssets?: FloatFieldUpdateOperationsInput | number
    accountsPayable?: FloatFieldUpdateOperationsInput | number
    accruedExpenses?: FloatFieldUpdateOperationsInput | number
    taxesPayable?: FloatFieldUpdateOperationsInput | number
    shortTermDebt?: FloatFieldUpdateOperationsInput | number
    deferredRevenue?: FloatFieldUpdateOperationsInput | number
    totalCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    longTermDebt?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    totalLiabilities?: FloatFieldUpdateOperationsInput | number
    retainedEarnings?: FloatFieldUpdateOperationsInput | number
    capitalStock?: FloatFieldUpdateOperationsInput | number
    totalEquity?: FloatFieldUpdateOperationsInput | number
  }

  export type BalanceSheetUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    financialStatementId?: StringFieldUpdateOperationsInput | string
    cashAndEquivalents?: FloatFieldUpdateOperationsInput | number
    accountsReceivable?: FloatFieldUpdateOperationsInput | number
    inventory?: FloatFieldUpdateOperationsInput | number
    prepaidExpenses?: FloatFieldUpdateOperationsInput | number
    totalCurrentAssets?: FloatFieldUpdateOperationsInput | number
    grossPPE?: FloatFieldUpdateOperationsInput | number
    accumulatedDepreciation?: FloatFieldUpdateOperationsInput | number
    netPPE?: FloatFieldUpdateOperationsInput | number
    intangibleAssets?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentAssets?: FloatFieldUpdateOperationsInput | number
    totalAssets?: FloatFieldUpdateOperationsInput | number
    accountsPayable?: FloatFieldUpdateOperationsInput | number
    accruedExpenses?: FloatFieldUpdateOperationsInput | number
    taxesPayable?: FloatFieldUpdateOperationsInput | number
    shortTermDebt?: FloatFieldUpdateOperationsInput | number
    deferredRevenue?: FloatFieldUpdateOperationsInput | number
    totalCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    longTermDebt?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    totalLiabilities?: FloatFieldUpdateOperationsInput | number
    retainedEarnings?: FloatFieldUpdateOperationsInput | number
    capitalStock?: FloatFieldUpdateOperationsInput | number
    totalEquity?: FloatFieldUpdateOperationsInput | number
  }

  export type CashFlowStatementCreateInput = {
    id?: string
    netIncome?: number
    depreciationAndAmort?: number
    changeInAR?: number
    changeInInventory?: number
    changeInPrepaid?: number
    changeInAP?: number
    changeInAccrued?: number
    changeInTaxesPayable?: number
    changeInDeferredRev?: number
    cashFromOperations?: number
    capitalExpenditures?: number
    cashFromInvesting?: number
    shortTermDebtIssued?: number
    longTermDebtIssued?: number
    equityIssued?: number
    dividendsPaid?: number
    cashFromFinancing?: number
    netChangeInCash?: number
    beginningCashBalance?: number
    endingCashBalance?: number
    statement: FinancialStatementCreateNestedOneWithoutCashFlowInput
  }

  export type CashFlowStatementUncheckedCreateInput = {
    id?: string
    financialStatementId: string
    netIncome?: number
    depreciationAndAmort?: number
    changeInAR?: number
    changeInInventory?: number
    changeInPrepaid?: number
    changeInAP?: number
    changeInAccrued?: number
    changeInTaxesPayable?: number
    changeInDeferredRev?: number
    cashFromOperations?: number
    capitalExpenditures?: number
    cashFromInvesting?: number
    shortTermDebtIssued?: number
    longTermDebtIssued?: number
    equityIssued?: number
    dividendsPaid?: number
    cashFromFinancing?: number
    netChangeInCash?: number
    beginningCashBalance?: number
    endingCashBalance?: number
  }

  export type CashFlowStatementUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    netIncome?: FloatFieldUpdateOperationsInput | number
    depreciationAndAmort?: FloatFieldUpdateOperationsInput | number
    changeInAR?: FloatFieldUpdateOperationsInput | number
    changeInInventory?: FloatFieldUpdateOperationsInput | number
    changeInPrepaid?: FloatFieldUpdateOperationsInput | number
    changeInAP?: FloatFieldUpdateOperationsInput | number
    changeInAccrued?: FloatFieldUpdateOperationsInput | number
    changeInTaxesPayable?: FloatFieldUpdateOperationsInput | number
    changeInDeferredRev?: FloatFieldUpdateOperationsInput | number
    cashFromOperations?: FloatFieldUpdateOperationsInput | number
    capitalExpenditures?: FloatFieldUpdateOperationsInput | number
    cashFromInvesting?: FloatFieldUpdateOperationsInput | number
    shortTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    longTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    equityIssued?: FloatFieldUpdateOperationsInput | number
    dividendsPaid?: FloatFieldUpdateOperationsInput | number
    cashFromFinancing?: FloatFieldUpdateOperationsInput | number
    netChangeInCash?: FloatFieldUpdateOperationsInput | number
    beginningCashBalance?: FloatFieldUpdateOperationsInput | number
    endingCashBalance?: FloatFieldUpdateOperationsInput | number
    statement?: FinancialStatementUpdateOneRequiredWithoutCashFlowNestedInput
  }

  export type CashFlowStatementUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    financialStatementId?: StringFieldUpdateOperationsInput | string
    netIncome?: FloatFieldUpdateOperationsInput | number
    depreciationAndAmort?: FloatFieldUpdateOperationsInput | number
    changeInAR?: FloatFieldUpdateOperationsInput | number
    changeInInventory?: FloatFieldUpdateOperationsInput | number
    changeInPrepaid?: FloatFieldUpdateOperationsInput | number
    changeInAP?: FloatFieldUpdateOperationsInput | number
    changeInAccrued?: FloatFieldUpdateOperationsInput | number
    changeInTaxesPayable?: FloatFieldUpdateOperationsInput | number
    changeInDeferredRev?: FloatFieldUpdateOperationsInput | number
    cashFromOperations?: FloatFieldUpdateOperationsInput | number
    capitalExpenditures?: FloatFieldUpdateOperationsInput | number
    cashFromInvesting?: FloatFieldUpdateOperationsInput | number
    shortTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    longTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    equityIssued?: FloatFieldUpdateOperationsInput | number
    dividendsPaid?: FloatFieldUpdateOperationsInput | number
    cashFromFinancing?: FloatFieldUpdateOperationsInput | number
    netChangeInCash?: FloatFieldUpdateOperationsInput | number
    beginningCashBalance?: FloatFieldUpdateOperationsInput | number
    endingCashBalance?: FloatFieldUpdateOperationsInput | number
  }

  export type CashFlowStatementCreateManyInput = {
    id?: string
    financialStatementId: string
    netIncome?: number
    depreciationAndAmort?: number
    changeInAR?: number
    changeInInventory?: number
    changeInPrepaid?: number
    changeInAP?: number
    changeInAccrued?: number
    changeInTaxesPayable?: number
    changeInDeferredRev?: number
    cashFromOperations?: number
    capitalExpenditures?: number
    cashFromInvesting?: number
    shortTermDebtIssued?: number
    longTermDebtIssued?: number
    equityIssued?: number
    dividendsPaid?: number
    cashFromFinancing?: number
    netChangeInCash?: number
    beginningCashBalance?: number
    endingCashBalance?: number
  }

  export type CashFlowStatementUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    netIncome?: FloatFieldUpdateOperationsInput | number
    depreciationAndAmort?: FloatFieldUpdateOperationsInput | number
    changeInAR?: FloatFieldUpdateOperationsInput | number
    changeInInventory?: FloatFieldUpdateOperationsInput | number
    changeInPrepaid?: FloatFieldUpdateOperationsInput | number
    changeInAP?: FloatFieldUpdateOperationsInput | number
    changeInAccrued?: FloatFieldUpdateOperationsInput | number
    changeInTaxesPayable?: FloatFieldUpdateOperationsInput | number
    changeInDeferredRev?: FloatFieldUpdateOperationsInput | number
    cashFromOperations?: FloatFieldUpdateOperationsInput | number
    capitalExpenditures?: FloatFieldUpdateOperationsInput | number
    cashFromInvesting?: FloatFieldUpdateOperationsInput | number
    shortTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    longTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    equityIssued?: FloatFieldUpdateOperationsInput | number
    dividendsPaid?: FloatFieldUpdateOperationsInput | number
    cashFromFinancing?: FloatFieldUpdateOperationsInput | number
    netChangeInCash?: FloatFieldUpdateOperationsInput | number
    beginningCashBalance?: FloatFieldUpdateOperationsInput | number
    endingCashBalance?: FloatFieldUpdateOperationsInput | number
  }

  export type CashFlowStatementUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    financialStatementId?: StringFieldUpdateOperationsInput | string
    netIncome?: FloatFieldUpdateOperationsInput | number
    depreciationAndAmort?: FloatFieldUpdateOperationsInput | number
    changeInAR?: FloatFieldUpdateOperationsInput | number
    changeInInventory?: FloatFieldUpdateOperationsInput | number
    changeInPrepaid?: FloatFieldUpdateOperationsInput | number
    changeInAP?: FloatFieldUpdateOperationsInput | number
    changeInAccrued?: FloatFieldUpdateOperationsInput | number
    changeInTaxesPayable?: FloatFieldUpdateOperationsInput | number
    changeInDeferredRev?: FloatFieldUpdateOperationsInput | number
    cashFromOperations?: FloatFieldUpdateOperationsInput | number
    capitalExpenditures?: FloatFieldUpdateOperationsInput | number
    cashFromInvesting?: FloatFieldUpdateOperationsInput | number
    shortTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    longTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    equityIssued?: FloatFieldUpdateOperationsInput | number
    dividendsPaid?: FloatFieldUpdateOperationsInput | number
    cashFromFinancing?: FloatFieldUpdateOperationsInput | number
    netChangeInCash?: FloatFieldUpdateOperationsInput | number
    beginningCashBalance?: FloatFieldUpdateOperationsInput | number
    endingCashBalance?: FloatFieldUpdateOperationsInput | number
  }

  export type LaborItemCreateInput = {
    id?: string
    category: string
    title?: string
    count?: number
    avgSalary?: number
    bonusRatio?: number
    benefitsRatio?: number
    severanceRatio?: number
    annualIncreaseRate?: number
    headcountByYear?: string | null
    salaryByYear?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    project: ProjectCreateNestedOneWithoutLaborItemsInput
  }

  export type LaborItemUncheckedCreateInput = {
    id?: string
    projectId: string
    category: string
    title?: string
    count?: number
    avgSalary?: number
    bonusRatio?: number
    benefitsRatio?: number
    severanceRatio?: number
    annualIncreaseRate?: number
    headcountByYear?: string | null
    salaryByYear?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaborItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    avgSalary?: FloatFieldUpdateOperationsInput | number
    bonusRatio?: FloatFieldUpdateOperationsInput | number
    benefitsRatio?: FloatFieldUpdateOperationsInput | number
    severanceRatio?: FloatFieldUpdateOperationsInput | number
    annualIncreaseRate?: FloatFieldUpdateOperationsInput | number
    headcountByYear?: NullableStringFieldUpdateOperationsInput | string | null
    salaryByYear?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutLaborItemsNestedInput
  }

  export type LaborItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    avgSalary?: FloatFieldUpdateOperationsInput | number
    bonusRatio?: FloatFieldUpdateOperationsInput | number
    benefitsRatio?: FloatFieldUpdateOperationsInput | number
    severanceRatio?: FloatFieldUpdateOperationsInput | number
    annualIncreaseRate?: FloatFieldUpdateOperationsInput | number
    headcountByYear?: NullableStringFieldUpdateOperationsInput | string | null
    salaryByYear?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaborItemCreateManyInput = {
    id?: string
    projectId: string
    category: string
    title?: string
    count?: number
    avgSalary?: number
    bonusRatio?: number
    benefitsRatio?: number
    severanceRatio?: number
    annualIncreaseRate?: number
    headcountByYear?: string | null
    salaryByYear?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaborItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    avgSalary?: FloatFieldUpdateOperationsInput | number
    bonusRatio?: FloatFieldUpdateOperationsInput | number
    benefitsRatio?: FloatFieldUpdateOperationsInput | number
    severanceRatio?: FloatFieldUpdateOperationsInput | number
    annualIncreaseRate?: FloatFieldUpdateOperationsInput | number
    headcountByYear?: NullableStringFieldUpdateOperationsInput | string | null
    salaryByYear?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaborItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    avgSalary?: FloatFieldUpdateOperationsInput | number
    bonusRatio?: FloatFieldUpdateOperationsInput | number
    benefitsRatio?: FloatFieldUpdateOperationsInput | number
    severanceRatio?: FloatFieldUpdateOperationsInput | number
    annualIncreaseRate?: FloatFieldUpdateOperationsInput | number
    headcountByYear?: NullableStringFieldUpdateOperationsInput | string | null
    salaryByYear?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CostItemCreateInput = {
    id?: string
    category: string
    name: string
    yearlyAmount?: number
    monthlyDistribution: string
    isVariable?: boolean
    variableRatio?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    amountByYear?: string | null
    project: ProjectCreateNestedOneWithoutCostItemsInput
  }

  export type CostItemUncheckedCreateInput = {
    id?: string
    projectId: string
    category: string
    name: string
    yearlyAmount?: number
    monthlyDistribution: string
    isVariable?: boolean
    variableRatio?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    amountByYear?: string | null
  }

  export type CostItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    yearlyAmount?: FloatFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    isVariable?: BoolFieldUpdateOperationsInput | boolean
    variableRatio?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    amountByYear?: NullableStringFieldUpdateOperationsInput | string | null
    project?: ProjectUpdateOneRequiredWithoutCostItemsNestedInput
  }

  export type CostItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    yearlyAmount?: FloatFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    isVariable?: BoolFieldUpdateOperationsInput | boolean
    variableRatio?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    amountByYear?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CostItemCreateManyInput = {
    id?: string
    projectId: string
    category: string
    name: string
    yearlyAmount?: number
    monthlyDistribution: string
    isVariable?: boolean
    variableRatio?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    amountByYear?: string | null
  }

  export type CostItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    yearlyAmount?: FloatFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    isVariable?: BoolFieldUpdateOperationsInput | boolean
    variableRatio?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    amountByYear?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CostItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    yearlyAmount?: FloatFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    isVariable?: BoolFieldUpdateOperationsInput | boolean
    variableRatio?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    amountByYear?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ExchangeRateCreateInput = {
    id?: string
    code: string
    rate: number
    benchmarkDate: Date | string
    lastSync?: Date | string
    updatedAt?: Date | string
  }

  export type ExchangeRateUncheckedCreateInput = {
    id?: string
    code: string
    rate: number
    benchmarkDate: Date | string
    lastSync?: Date | string
    updatedAt?: Date | string
  }

  export type ExchangeRateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    rate?: FloatFieldUpdateOperationsInput | number
    benchmarkDate?: DateTimeFieldUpdateOperationsInput | Date | string
    lastSync?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExchangeRateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    rate?: FloatFieldUpdateOperationsInput | number
    benchmarkDate?: DateTimeFieldUpdateOperationsInput | Date | string
    lastSync?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExchangeRateCreateManyInput = {
    id?: string
    code: string
    rate: number
    benchmarkDate: Date | string
    lastSync?: Date | string
    updatedAt?: Date | string
  }

  export type ExchangeRateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    rate?: FloatFieldUpdateOperationsInput | number
    benchmarkDate?: DateTimeFieldUpdateOperationsInput | Date | string
    lastSync?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExchangeRateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    rate?: FloatFieldUpdateOperationsInput | number
    benchmarkDate?: DateTimeFieldUpdateOperationsInput | Date | string
    lastSync?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type CompanyListRelationFilter = {
    every?: CompanyWhereInput
    some?: CompanyWhereInput
    none?: CompanyWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CompanyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    image?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mustChangePassword?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    image?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mustChangePassword?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    image?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mustChangePassword?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ProjectListRelationFilter = {
    every?: ProjectWhereInput
    some?: ProjectWhereInput
    none?: ProjectWhereInput
  }

  export type ProjectOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CompanyCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CompanyMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CompanyMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CostItemListRelationFilter = {
    every?: CostItemWhereInput
    some?: CostItemWhereInput
    none?: CostItemWhereInput
  }

  export type FinancialStatementListRelationFilter = {
    every?: FinancialStatementWhereInput
    some?: FinancialStatementWhereInput
    none?: FinancialStatementWhereInput
  }

  export type LaborItemListRelationFilter = {
    every?: LaborItemWhereInput
    some?: LaborItemWhereInput
    none?: LaborItemWhereInput
  }

  export type ProductListRelationFilter = {
    every?: ProductWhereInput
    some?: ProductWhereInput
    none?: ProductWhereInput
  }

  export type CompanyScalarRelationFilter = {
    is?: CompanyWhereInput
    isNot?: CompanyWhereInput
  }

  export type CostItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FinancialStatementOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LaborItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    name?: SortOrder
    industry?: SortOrder
    stateData?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    name?: SortOrder
    industry?: SortOrder
    stateData?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    name?: SortOrder
    industry?: SortOrder
    stateData?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type ProjectScalarRelationFilter = {
    is?: ProjectWhereInput
    isNot?: ProjectWhereInput
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    fixedBOM?: SortOrder
    variableBOM?: SortOrder
    multiplier?: SortOrder
    yearlyTargetQty?: SortOrder
    monthlyDistribution?: SortOrder
    salesRatio?: SortOrder
    launchYear?: SortOrder
    discontinueYear?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    fixedBOM?: SortOrder
    variableBOM?: SortOrder
    multiplier?: SortOrder
    yearlyTargetQty?: SortOrder
    salesRatio?: SortOrder
    launchYear?: SortOrder
    discontinueYear?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    fixedBOM?: SortOrder
    variableBOM?: SortOrder
    multiplier?: SortOrder
    yearlyTargetQty?: SortOrder
    monthlyDistribution?: SortOrder
    salesRatio?: SortOrder
    launchYear?: SortOrder
    discontinueYear?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    fixedBOM?: SortOrder
    variableBOM?: SortOrder
    multiplier?: SortOrder
    yearlyTargetQty?: SortOrder
    monthlyDistribution?: SortOrder
    salesRatio?: SortOrder
    launchYear?: SortOrder
    discontinueYear?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    fixedBOM?: SortOrder
    variableBOM?: SortOrder
    multiplier?: SortOrder
    yearlyTargetQty?: SortOrder
    salesRatio?: SortOrder
    launchYear?: SortOrder
    discontinueYear?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type IncomeStatementNullableScalarRelationFilter = {
    is?: IncomeStatementWhereInput | null
    isNot?: IncomeStatementWhereInput | null
  }

  export type BalanceSheetNullableScalarRelationFilter = {
    is?: BalanceSheetWhereInput | null
    isNot?: BalanceSheetWhereInput | null
  }

  export type CashFlowStatementNullableScalarRelationFilter = {
    is?: CashFlowStatementWhereInput | null
    isNot?: CashFlowStatementWhereInput | null
  }

  export type FinancialStatementProjectIdYearMonthCompoundUniqueInput = {
    projectId: string
    year: number
    month: number
  }

  export type FinancialStatementCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    year?: SortOrder
    month?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinancialStatementAvgOrderByAggregateInput = {
    year?: SortOrder
    month?: SortOrder
  }

  export type FinancialStatementMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    year?: SortOrder
    month?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinancialStatementMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    year?: SortOrder
    month?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinancialStatementSumOrderByAggregateInput = {
    year?: SortOrder
    month?: SortOrder
  }

  export type FinancialStatementScalarRelationFilter = {
    is?: FinancialStatementWhereInput
    isNot?: FinancialStatementWhereInput
  }

  export type IncomeStatementCountOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    revenue?: SortOrder
    cogsVariable?: SortOrder
    cogsFixed?: SortOrder
    grossProfit?: SortOrder
    sgaVariable?: SortOrder
    sgaFixed?: SortOrder
    depreciation?: SortOrder
    amortization?: SortOrder
    ebitda?: SortOrder
    operatingProfit?: SortOrder
    interestExpense?: SortOrder
    interestIncome?: SortOrder
    ebt?: SortOrder
    taxes?: SortOrder
    netIncome?: SortOrder
  }

  export type IncomeStatementAvgOrderByAggregateInput = {
    revenue?: SortOrder
    cogsVariable?: SortOrder
    cogsFixed?: SortOrder
    grossProfit?: SortOrder
    sgaVariable?: SortOrder
    sgaFixed?: SortOrder
    depreciation?: SortOrder
    amortization?: SortOrder
    ebitda?: SortOrder
    operatingProfit?: SortOrder
    interestExpense?: SortOrder
    interestIncome?: SortOrder
    ebt?: SortOrder
    taxes?: SortOrder
    netIncome?: SortOrder
  }

  export type IncomeStatementMaxOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    revenue?: SortOrder
    cogsVariable?: SortOrder
    cogsFixed?: SortOrder
    grossProfit?: SortOrder
    sgaVariable?: SortOrder
    sgaFixed?: SortOrder
    depreciation?: SortOrder
    amortization?: SortOrder
    ebitda?: SortOrder
    operatingProfit?: SortOrder
    interestExpense?: SortOrder
    interestIncome?: SortOrder
    ebt?: SortOrder
    taxes?: SortOrder
    netIncome?: SortOrder
  }

  export type IncomeStatementMinOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    revenue?: SortOrder
    cogsVariable?: SortOrder
    cogsFixed?: SortOrder
    grossProfit?: SortOrder
    sgaVariable?: SortOrder
    sgaFixed?: SortOrder
    depreciation?: SortOrder
    amortization?: SortOrder
    ebitda?: SortOrder
    operatingProfit?: SortOrder
    interestExpense?: SortOrder
    interestIncome?: SortOrder
    ebt?: SortOrder
    taxes?: SortOrder
    netIncome?: SortOrder
  }

  export type IncomeStatementSumOrderByAggregateInput = {
    revenue?: SortOrder
    cogsVariable?: SortOrder
    cogsFixed?: SortOrder
    grossProfit?: SortOrder
    sgaVariable?: SortOrder
    sgaFixed?: SortOrder
    depreciation?: SortOrder
    amortization?: SortOrder
    ebitda?: SortOrder
    operatingProfit?: SortOrder
    interestExpense?: SortOrder
    interestIncome?: SortOrder
    ebt?: SortOrder
    taxes?: SortOrder
    netIncome?: SortOrder
  }

  export type BalanceSheetCountOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    cashAndEquivalents?: SortOrder
    accountsReceivable?: SortOrder
    inventory?: SortOrder
    prepaidExpenses?: SortOrder
    totalCurrentAssets?: SortOrder
    grossPPE?: SortOrder
    accumulatedDepreciation?: SortOrder
    netPPE?: SortOrder
    intangibleAssets?: SortOrder
    totalNonCurrentAssets?: SortOrder
    totalAssets?: SortOrder
    accountsPayable?: SortOrder
    accruedExpenses?: SortOrder
    taxesPayable?: SortOrder
    shortTermDebt?: SortOrder
    deferredRevenue?: SortOrder
    totalCurrentLiabs?: SortOrder
    longTermDebt?: SortOrder
    totalNonCurrentLiabs?: SortOrder
    totalLiabilities?: SortOrder
    retainedEarnings?: SortOrder
    capitalStock?: SortOrder
    totalEquity?: SortOrder
  }

  export type BalanceSheetAvgOrderByAggregateInput = {
    cashAndEquivalents?: SortOrder
    accountsReceivable?: SortOrder
    inventory?: SortOrder
    prepaidExpenses?: SortOrder
    totalCurrentAssets?: SortOrder
    grossPPE?: SortOrder
    accumulatedDepreciation?: SortOrder
    netPPE?: SortOrder
    intangibleAssets?: SortOrder
    totalNonCurrentAssets?: SortOrder
    totalAssets?: SortOrder
    accountsPayable?: SortOrder
    accruedExpenses?: SortOrder
    taxesPayable?: SortOrder
    shortTermDebt?: SortOrder
    deferredRevenue?: SortOrder
    totalCurrentLiabs?: SortOrder
    longTermDebt?: SortOrder
    totalNonCurrentLiabs?: SortOrder
    totalLiabilities?: SortOrder
    retainedEarnings?: SortOrder
    capitalStock?: SortOrder
    totalEquity?: SortOrder
  }

  export type BalanceSheetMaxOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    cashAndEquivalents?: SortOrder
    accountsReceivable?: SortOrder
    inventory?: SortOrder
    prepaidExpenses?: SortOrder
    totalCurrentAssets?: SortOrder
    grossPPE?: SortOrder
    accumulatedDepreciation?: SortOrder
    netPPE?: SortOrder
    intangibleAssets?: SortOrder
    totalNonCurrentAssets?: SortOrder
    totalAssets?: SortOrder
    accountsPayable?: SortOrder
    accruedExpenses?: SortOrder
    taxesPayable?: SortOrder
    shortTermDebt?: SortOrder
    deferredRevenue?: SortOrder
    totalCurrentLiabs?: SortOrder
    longTermDebt?: SortOrder
    totalNonCurrentLiabs?: SortOrder
    totalLiabilities?: SortOrder
    retainedEarnings?: SortOrder
    capitalStock?: SortOrder
    totalEquity?: SortOrder
  }

  export type BalanceSheetMinOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    cashAndEquivalents?: SortOrder
    accountsReceivable?: SortOrder
    inventory?: SortOrder
    prepaidExpenses?: SortOrder
    totalCurrentAssets?: SortOrder
    grossPPE?: SortOrder
    accumulatedDepreciation?: SortOrder
    netPPE?: SortOrder
    intangibleAssets?: SortOrder
    totalNonCurrentAssets?: SortOrder
    totalAssets?: SortOrder
    accountsPayable?: SortOrder
    accruedExpenses?: SortOrder
    taxesPayable?: SortOrder
    shortTermDebt?: SortOrder
    deferredRevenue?: SortOrder
    totalCurrentLiabs?: SortOrder
    longTermDebt?: SortOrder
    totalNonCurrentLiabs?: SortOrder
    totalLiabilities?: SortOrder
    retainedEarnings?: SortOrder
    capitalStock?: SortOrder
    totalEquity?: SortOrder
  }

  export type BalanceSheetSumOrderByAggregateInput = {
    cashAndEquivalents?: SortOrder
    accountsReceivable?: SortOrder
    inventory?: SortOrder
    prepaidExpenses?: SortOrder
    totalCurrentAssets?: SortOrder
    grossPPE?: SortOrder
    accumulatedDepreciation?: SortOrder
    netPPE?: SortOrder
    intangibleAssets?: SortOrder
    totalNonCurrentAssets?: SortOrder
    totalAssets?: SortOrder
    accountsPayable?: SortOrder
    accruedExpenses?: SortOrder
    taxesPayable?: SortOrder
    shortTermDebt?: SortOrder
    deferredRevenue?: SortOrder
    totalCurrentLiabs?: SortOrder
    longTermDebt?: SortOrder
    totalNonCurrentLiabs?: SortOrder
    totalLiabilities?: SortOrder
    retainedEarnings?: SortOrder
    capitalStock?: SortOrder
    totalEquity?: SortOrder
  }

  export type CashFlowStatementCountOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    netIncome?: SortOrder
    depreciationAndAmort?: SortOrder
    changeInAR?: SortOrder
    changeInInventory?: SortOrder
    changeInPrepaid?: SortOrder
    changeInAP?: SortOrder
    changeInAccrued?: SortOrder
    changeInTaxesPayable?: SortOrder
    changeInDeferredRev?: SortOrder
    cashFromOperations?: SortOrder
    capitalExpenditures?: SortOrder
    cashFromInvesting?: SortOrder
    shortTermDebtIssued?: SortOrder
    longTermDebtIssued?: SortOrder
    equityIssued?: SortOrder
    dividendsPaid?: SortOrder
    cashFromFinancing?: SortOrder
    netChangeInCash?: SortOrder
    beginningCashBalance?: SortOrder
    endingCashBalance?: SortOrder
  }

  export type CashFlowStatementAvgOrderByAggregateInput = {
    netIncome?: SortOrder
    depreciationAndAmort?: SortOrder
    changeInAR?: SortOrder
    changeInInventory?: SortOrder
    changeInPrepaid?: SortOrder
    changeInAP?: SortOrder
    changeInAccrued?: SortOrder
    changeInTaxesPayable?: SortOrder
    changeInDeferredRev?: SortOrder
    cashFromOperations?: SortOrder
    capitalExpenditures?: SortOrder
    cashFromInvesting?: SortOrder
    shortTermDebtIssued?: SortOrder
    longTermDebtIssued?: SortOrder
    equityIssued?: SortOrder
    dividendsPaid?: SortOrder
    cashFromFinancing?: SortOrder
    netChangeInCash?: SortOrder
    beginningCashBalance?: SortOrder
    endingCashBalance?: SortOrder
  }

  export type CashFlowStatementMaxOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    netIncome?: SortOrder
    depreciationAndAmort?: SortOrder
    changeInAR?: SortOrder
    changeInInventory?: SortOrder
    changeInPrepaid?: SortOrder
    changeInAP?: SortOrder
    changeInAccrued?: SortOrder
    changeInTaxesPayable?: SortOrder
    changeInDeferredRev?: SortOrder
    cashFromOperations?: SortOrder
    capitalExpenditures?: SortOrder
    cashFromInvesting?: SortOrder
    shortTermDebtIssued?: SortOrder
    longTermDebtIssued?: SortOrder
    equityIssued?: SortOrder
    dividendsPaid?: SortOrder
    cashFromFinancing?: SortOrder
    netChangeInCash?: SortOrder
    beginningCashBalance?: SortOrder
    endingCashBalance?: SortOrder
  }

  export type CashFlowStatementMinOrderByAggregateInput = {
    id?: SortOrder
    financialStatementId?: SortOrder
    netIncome?: SortOrder
    depreciationAndAmort?: SortOrder
    changeInAR?: SortOrder
    changeInInventory?: SortOrder
    changeInPrepaid?: SortOrder
    changeInAP?: SortOrder
    changeInAccrued?: SortOrder
    changeInTaxesPayable?: SortOrder
    changeInDeferredRev?: SortOrder
    cashFromOperations?: SortOrder
    capitalExpenditures?: SortOrder
    cashFromInvesting?: SortOrder
    shortTermDebtIssued?: SortOrder
    longTermDebtIssued?: SortOrder
    equityIssued?: SortOrder
    dividendsPaid?: SortOrder
    cashFromFinancing?: SortOrder
    netChangeInCash?: SortOrder
    beginningCashBalance?: SortOrder
    endingCashBalance?: SortOrder
  }

  export type CashFlowStatementSumOrderByAggregateInput = {
    netIncome?: SortOrder
    depreciationAndAmort?: SortOrder
    changeInAR?: SortOrder
    changeInInventory?: SortOrder
    changeInPrepaid?: SortOrder
    changeInAP?: SortOrder
    changeInAccrued?: SortOrder
    changeInTaxesPayable?: SortOrder
    changeInDeferredRev?: SortOrder
    cashFromOperations?: SortOrder
    capitalExpenditures?: SortOrder
    cashFromInvesting?: SortOrder
    shortTermDebtIssued?: SortOrder
    longTermDebtIssued?: SortOrder
    equityIssued?: SortOrder
    dividendsPaid?: SortOrder
    cashFromFinancing?: SortOrder
    netChangeInCash?: SortOrder
    beginningCashBalance?: SortOrder
    endingCashBalance?: SortOrder
  }

  export type LaborItemCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    title?: SortOrder
    count?: SortOrder
    avgSalary?: SortOrder
    bonusRatio?: SortOrder
    benefitsRatio?: SortOrder
    severanceRatio?: SortOrder
    annualIncreaseRate?: SortOrder
    headcountByYear?: SortOrder
    salaryByYear?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaborItemAvgOrderByAggregateInput = {
    count?: SortOrder
    avgSalary?: SortOrder
    bonusRatio?: SortOrder
    benefitsRatio?: SortOrder
    severanceRatio?: SortOrder
    annualIncreaseRate?: SortOrder
  }

  export type LaborItemMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    title?: SortOrder
    count?: SortOrder
    avgSalary?: SortOrder
    bonusRatio?: SortOrder
    benefitsRatio?: SortOrder
    severanceRatio?: SortOrder
    annualIncreaseRate?: SortOrder
    headcountByYear?: SortOrder
    salaryByYear?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaborItemMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    title?: SortOrder
    count?: SortOrder
    avgSalary?: SortOrder
    bonusRatio?: SortOrder
    benefitsRatio?: SortOrder
    severanceRatio?: SortOrder
    annualIncreaseRate?: SortOrder
    headcountByYear?: SortOrder
    salaryByYear?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaborItemSumOrderByAggregateInput = {
    count?: SortOrder
    avgSalary?: SortOrder
    bonusRatio?: SortOrder
    benefitsRatio?: SortOrder
    severanceRatio?: SortOrder
    annualIncreaseRate?: SortOrder
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type CostItemCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    name?: SortOrder
    yearlyAmount?: SortOrder
    monthlyDistribution?: SortOrder
    isVariable?: SortOrder
    variableRatio?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    amountByYear?: SortOrder
  }

  export type CostItemAvgOrderByAggregateInput = {
    yearlyAmount?: SortOrder
    variableRatio?: SortOrder
  }

  export type CostItemMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    name?: SortOrder
    yearlyAmount?: SortOrder
    monthlyDistribution?: SortOrder
    isVariable?: SortOrder
    variableRatio?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    amountByYear?: SortOrder
  }

  export type CostItemMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    category?: SortOrder
    name?: SortOrder
    yearlyAmount?: SortOrder
    monthlyDistribution?: SortOrder
    isVariable?: SortOrder
    variableRatio?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    amountByYear?: SortOrder
  }

  export type CostItemSumOrderByAggregateInput = {
    yearlyAmount?: SortOrder
    variableRatio?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type ExchangeRateCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    rate?: SortOrder
    benchmarkDate?: SortOrder
    lastSync?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExchangeRateAvgOrderByAggregateInput = {
    rate?: SortOrder
  }

  export type ExchangeRateMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    rate?: SortOrder
    benchmarkDate?: SortOrder
    lastSync?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExchangeRateMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    rate?: SortOrder
    benchmarkDate?: SortOrder
    lastSync?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExchangeRateSumOrderByAggregateInput = {
    rate?: SortOrder
  }

  export type CompanyCreateNestedManyWithoutUserInput = {
    create?: XOR<CompanyCreateWithoutUserInput, CompanyUncheckedCreateWithoutUserInput> | CompanyCreateWithoutUserInput[] | CompanyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CompanyCreateOrConnectWithoutUserInput | CompanyCreateOrConnectWithoutUserInput[]
    createMany?: CompanyCreateManyUserInputEnvelope
    connect?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
  }

  export type CompanyUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<CompanyCreateWithoutUserInput, CompanyUncheckedCreateWithoutUserInput> | CompanyCreateWithoutUserInput[] | CompanyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CompanyCreateOrConnectWithoutUserInput | CompanyCreateOrConnectWithoutUserInput[]
    createMany?: CompanyCreateManyUserInputEnvelope
    connect?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type CompanyUpdateManyWithoutUserNestedInput = {
    create?: XOR<CompanyCreateWithoutUserInput, CompanyUncheckedCreateWithoutUserInput> | CompanyCreateWithoutUserInput[] | CompanyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CompanyCreateOrConnectWithoutUserInput | CompanyCreateOrConnectWithoutUserInput[]
    upsert?: CompanyUpsertWithWhereUniqueWithoutUserInput | CompanyUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: CompanyCreateManyUserInputEnvelope
    set?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
    disconnect?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
    delete?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
    connect?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
    update?: CompanyUpdateWithWhereUniqueWithoutUserInput | CompanyUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: CompanyUpdateManyWithWhereWithoutUserInput | CompanyUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: CompanyScalarWhereInput | CompanyScalarWhereInput[]
  }

  export type CompanyUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<CompanyCreateWithoutUserInput, CompanyUncheckedCreateWithoutUserInput> | CompanyCreateWithoutUserInput[] | CompanyUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CompanyCreateOrConnectWithoutUserInput | CompanyCreateOrConnectWithoutUserInput[]
    upsert?: CompanyUpsertWithWhereUniqueWithoutUserInput | CompanyUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: CompanyCreateManyUserInputEnvelope
    set?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
    disconnect?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
    delete?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
    connect?: CompanyWhereUniqueInput | CompanyWhereUniqueInput[]
    update?: CompanyUpdateWithWhereUniqueWithoutUserInput | CompanyUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: CompanyUpdateManyWithWhereWithoutUserInput | CompanyUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: CompanyScalarWhereInput | CompanyScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutCompaniesInput = {
    create?: XOR<UserCreateWithoutCompaniesInput, UserUncheckedCreateWithoutCompaniesInput>
    connectOrCreate?: UserCreateOrConnectWithoutCompaniesInput
    connect?: UserWhereUniqueInput
  }

  export type ProjectCreateNestedManyWithoutCompanyInput = {
    create?: XOR<ProjectCreateWithoutCompanyInput, ProjectUncheckedCreateWithoutCompanyInput> | ProjectCreateWithoutCompanyInput[] | ProjectUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutCompanyInput | ProjectCreateOrConnectWithoutCompanyInput[]
    createMany?: ProjectCreateManyCompanyInputEnvelope
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
  }

  export type ProjectUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<ProjectCreateWithoutCompanyInput, ProjectUncheckedCreateWithoutCompanyInput> | ProjectCreateWithoutCompanyInput[] | ProjectUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutCompanyInput | ProjectCreateOrConnectWithoutCompanyInput[]
    createMany?: ProjectCreateManyCompanyInputEnvelope
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutCompaniesNestedInput = {
    create?: XOR<UserCreateWithoutCompaniesInput, UserUncheckedCreateWithoutCompaniesInput>
    connectOrCreate?: UserCreateOrConnectWithoutCompaniesInput
    upsert?: UserUpsertWithoutCompaniesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCompaniesInput, UserUpdateWithoutCompaniesInput>, UserUncheckedUpdateWithoutCompaniesInput>
  }

  export type ProjectUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<ProjectCreateWithoutCompanyInput, ProjectUncheckedCreateWithoutCompanyInput> | ProjectCreateWithoutCompanyInput[] | ProjectUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutCompanyInput | ProjectCreateOrConnectWithoutCompanyInput[]
    upsert?: ProjectUpsertWithWhereUniqueWithoutCompanyInput | ProjectUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: ProjectCreateManyCompanyInputEnvelope
    set?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    disconnect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    delete?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    update?: ProjectUpdateWithWhereUniqueWithoutCompanyInput | ProjectUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: ProjectUpdateManyWithWhereWithoutCompanyInput | ProjectUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
  }

  export type ProjectUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<ProjectCreateWithoutCompanyInput, ProjectUncheckedCreateWithoutCompanyInput> | ProjectCreateWithoutCompanyInput[] | ProjectUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutCompanyInput | ProjectCreateOrConnectWithoutCompanyInput[]
    upsert?: ProjectUpsertWithWhereUniqueWithoutCompanyInput | ProjectUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: ProjectCreateManyCompanyInputEnvelope
    set?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    disconnect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    delete?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    update?: ProjectUpdateWithWhereUniqueWithoutCompanyInput | ProjectUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: ProjectUpdateManyWithWhereWithoutCompanyInput | ProjectUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
  }

  export type CostItemCreateNestedManyWithoutProjectInput = {
    create?: XOR<CostItemCreateWithoutProjectInput, CostItemUncheckedCreateWithoutProjectInput> | CostItemCreateWithoutProjectInput[] | CostItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutProjectInput | CostItemCreateOrConnectWithoutProjectInput[]
    createMany?: CostItemCreateManyProjectInputEnvelope
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
  }

  export type FinancialStatementCreateNestedManyWithoutProjectInput = {
    create?: XOR<FinancialStatementCreateWithoutProjectInput, FinancialStatementUncheckedCreateWithoutProjectInput> | FinancialStatementCreateWithoutProjectInput[] | FinancialStatementUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutProjectInput | FinancialStatementCreateOrConnectWithoutProjectInput[]
    createMany?: FinancialStatementCreateManyProjectInputEnvelope
    connect?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
  }

  export type LaborItemCreateNestedManyWithoutProjectInput = {
    create?: XOR<LaborItemCreateWithoutProjectInput, LaborItemUncheckedCreateWithoutProjectInput> | LaborItemCreateWithoutProjectInput[] | LaborItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: LaborItemCreateOrConnectWithoutProjectInput | LaborItemCreateOrConnectWithoutProjectInput[]
    createMany?: LaborItemCreateManyProjectInputEnvelope
    connect?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
  }

  export type ProductCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProductCreateWithoutProjectInput, ProductUncheckedCreateWithoutProjectInput> | ProductCreateWithoutProjectInput[] | ProductUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProductCreateOrConnectWithoutProjectInput | ProductCreateOrConnectWithoutProjectInput[]
    createMany?: ProductCreateManyProjectInputEnvelope
    connect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
  }

  export type CompanyCreateNestedOneWithoutProjectsInput = {
    create?: XOR<CompanyCreateWithoutProjectsInput, CompanyUncheckedCreateWithoutProjectsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutProjectsInput
    connect?: CompanyWhereUniqueInput
  }

  export type CostItemUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<CostItemCreateWithoutProjectInput, CostItemUncheckedCreateWithoutProjectInput> | CostItemCreateWithoutProjectInput[] | CostItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutProjectInput | CostItemCreateOrConnectWithoutProjectInput[]
    createMany?: CostItemCreateManyProjectInputEnvelope
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
  }

  export type FinancialStatementUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<FinancialStatementCreateWithoutProjectInput, FinancialStatementUncheckedCreateWithoutProjectInput> | FinancialStatementCreateWithoutProjectInput[] | FinancialStatementUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutProjectInput | FinancialStatementCreateOrConnectWithoutProjectInput[]
    createMany?: FinancialStatementCreateManyProjectInputEnvelope
    connect?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
  }

  export type LaborItemUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<LaborItemCreateWithoutProjectInput, LaborItemUncheckedCreateWithoutProjectInput> | LaborItemCreateWithoutProjectInput[] | LaborItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: LaborItemCreateOrConnectWithoutProjectInput | LaborItemCreateOrConnectWithoutProjectInput[]
    createMany?: LaborItemCreateManyProjectInputEnvelope
    connect?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
  }

  export type ProductUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProductCreateWithoutProjectInput, ProductUncheckedCreateWithoutProjectInput> | ProductCreateWithoutProjectInput[] | ProductUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProductCreateOrConnectWithoutProjectInput | ProductCreateOrConnectWithoutProjectInput[]
    createMany?: ProductCreateManyProjectInputEnvelope
    connect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
  }

  export type CostItemUpdateManyWithoutProjectNestedInput = {
    create?: XOR<CostItemCreateWithoutProjectInput, CostItemUncheckedCreateWithoutProjectInput> | CostItemCreateWithoutProjectInput[] | CostItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutProjectInput | CostItemCreateOrConnectWithoutProjectInput[]
    upsert?: CostItemUpsertWithWhereUniqueWithoutProjectInput | CostItemUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: CostItemCreateManyProjectInputEnvelope
    set?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    disconnect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    delete?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    update?: CostItemUpdateWithWhereUniqueWithoutProjectInput | CostItemUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: CostItemUpdateManyWithWhereWithoutProjectInput | CostItemUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
  }

  export type FinancialStatementUpdateManyWithoutProjectNestedInput = {
    create?: XOR<FinancialStatementCreateWithoutProjectInput, FinancialStatementUncheckedCreateWithoutProjectInput> | FinancialStatementCreateWithoutProjectInput[] | FinancialStatementUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutProjectInput | FinancialStatementCreateOrConnectWithoutProjectInput[]
    upsert?: FinancialStatementUpsertWithWhereUniqueWithoutProjectInput | FinancialStatementUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: FinancialStatementCreateManyProjectInputEnvelope
    set?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
    disconnect?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
    delete?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
    connect?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
    update?: FinancialStatementUpdateWithWhereUniqueWithoutProjectInput | FinancialStatementUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: FinancialStatementUpdateManyWithWhereWithoutProjectInput | FinancialStatementUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: FinancialStatementScalarWhereInput | FinancialStatementScalarWhereInput[]
  }

  export type LaborItemUpdateManyWithoutProjectNestedInput = {
    create?: XOR<LaborItemCreateWithoutProjectInput, LaborItemUncheckedCreateWithoutProjectInput> | LaborItemCreateWithoutProjectInput[] | LaborItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: LaborItemCreateOrConnectWithoutProjectInput | LaborItemCreateOrConnectWithoutProjectInput[]
    upsert?: LaborItemUpsertWithWhereUniqueWithoutProjectInput | LaborItemUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: LaborItemCreateManyProjectInputEnvelope
    set?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
    disconnect?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
    delete?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
    connect?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
    update?: LaborItemUpdateWithWhereUniqueWithoutProjectInput | LaborItemUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: LaborItemUpdateManyWithWhereWithoutProjectInput | LaborItemUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: LaborItemScalarWhereInput | LaborItemScalarWhereInput[]
  }

  export type ProductUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProductCreateWithoutProjectInput, ProductUncheckedCreateWithoutProjectInput> | ProductCreateWithoutProjectInput[] | ProductUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProductCreateOrConnectWithoutProjectInput | ProductCreateOrConnectWithoutProjectInput[]
    upsert?: ProductUpsertWithWhereUniqueWithoutProjectInput | ProductUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProductCreateManyProjectInputEnvelope
    set?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    disconnect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    delete?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    connect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    update?: ProductUpdateWithWhereUniqueWithoutProjectInput | ProductUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProductUpdateManyWithWhereWithoutProjectInput | ProductUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProductScalarWhereInput | ProductScalarWhereInput[]
  }

  export type CompanyUpdateOneRequiredWithoutProjectsNestedInput = {
    create?: XOR<CompanyCreateWithoutProjectsInput, CompanyUncheckedCreateWithoutProjectsInput>
    connectOrCreate?: CompanyCreateOrConnectWithoutProjectsInput
    upsert?: CompanyUpsertWithoutProjectsInput
    connect?: CompanyWhereUniqueInput
    update?: XOR<XOR<CompanyUpdateToOneWithWhereWithoutProjectsInput, CompanyUpdateWithoutProjectsInput>, CompanyUncheckedUpdateWithoutProjectsInput>
  }

  export type CostItemUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<CostItemCreateWithoutProjectInput, CostItemUncheckedCreateWithoutProjectInput> | CostItemCreateWithoutProjectInput[] | CostItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutProjectInput | CostItemCreateOrConnectWithoutProjectInput[]
    upsert?: CostItemUpsertWithWhereUniqueWithoutProjectInput | CostItemUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: CostItemCreateManyProjectInputEnvelope
    set?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    disconnect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    delete?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    update?: CostItemUpdateWithWhereUniqueWithoutProjectInput | CostItemUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: CostItemUpdateManyWithWhereWithoutProjectInput | CostItemUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
  }

  export type FinancialStatementUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<FinancialStatementCreateWithoutProjectInput, FinancialStatementUncheckedCreateWithoutProjectInput> | FinancialStatementCreateWithoutProjectInput[] | FinancialStatementUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutProjectInput | FinancialStatementCreateOrConnectWithoutProjectInput[]
    upsert?: FinancialStatementUpsertWithWhereUniqueWithoutProjectInput | FinancialStatementUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: FinancialStatementCreateManyProjectInputEnvelope
    set?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
    disconnect?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
    delete?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
    connect?: FinancialStatementWhereUniqueInput | FinancialStatementWhereUniqueInput[]
    update?: FinancialStatementUpdateWithWhereUniqueWithoutProjectInput | FinancialStatementUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: FinancialStatementUpdateManyWithWhereWithoutProjectInput | FinancialStatementUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: FinancialStatementScalarWhereInput | FinancialStatementScalarWhereInput[]
  }

  export type LaborItemUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<LaborItemCreateWithoutProjectInput, LaborItemUncheckedCreateWithoutProjectInput> | LaborItemCreateWithoutProjectInput[] | LaborItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: LaborItemCreateOrConnectWithoutProjectInput | LaborItemCreateOrConnectWithoutProjectInput[]
    upsert?: LaborItemUpsertWithWhereUniqueWithoutProjectInput | LaborItemUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: LaborItemCreateManyProjectInputEnvelope
    set?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
    disconnect?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
    delete?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
    connect?: LaborItemWhereUniqueInput | LaborItemWhereUniqueInput[]
    update?: LaborItemUpdateWithWhereUniqueWithoutProjectInput | LaborItemUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: LaborItemUpdateManyWithWhereWithoutProjectInput | LaborItemUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: LaborItemScalarWhereInput | LaborItemScalarWhereInput[]
  }

  export type ProductUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProductCreateWithoutProjectInput, ProductUncheckedCreateWithoutProjectInput> | ProductCreateWithoutProjectInput[] | ProductUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProductCreateOrConnectWithoutProjectInput | ProductCreateOrConnectWithoutProjectInput[]
    upsert?: ProductUpsertWithWhereUniqueWithoutProjectInput | ProductUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProductCreateManyProjectInputEnvelope
    set?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    disconnect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    delete?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    connect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    update?: ProductUpdateWithWhereUniqueWithoutProjectInput | ProductUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProductUpdateManyWithWhereWithoutProjectInput | ProductUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProductScalarWhereInput | ProductScalarWhereInput[]
  }

  export type ProjectCreateNestedOneWithoutProductsInput = {
    create?: XOR<ProjectCreateWithoutProductsInput, ProjectUncheckedCreateWithoutProductsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProductsInput
    connect?: ProjectWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProjectUpdateOneRequiredWithoutProductsNestedInput = {
    create?: XOR<ProjectCreateWithoutProductsInput, ProjectUncheckedCreateWithoutProductsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProductsInput
    upsert?: ProjectUpsertWithoutProductsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutProductsInput, ProjectUpdateWithoutProductsInput>, ProjectUncheckedUpdateWithoutProductsInput>
  }

  export type ProjectCreateNestedOneWithoutFinancialStatementsInput = {
    create?: XOR<ProjectCreateWithoutFinancialStatementsInput, ProjectUncheckedCreateWithoutFinancialStatementsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutFinancialStatementsInput
    connect?: ProjectWhereUniqueInput
  }

  export type IncomeStatementCreateNestedOneWithoutStatementInput = {
    create?: XOR<IncomeStatementCreateWithoutStatementInput, IncomeStatementUncheckedCreateWithoutStatementInput>
    connectOrCreate?: IncomeStatementCreateOrConnectWithoutStatementInput
    connect?: IncomeStatementWhereUniqueInput
  }

  export type BalanceSheetCreateNestedOneWithoutStatementInput = {
    create?: XOR<BalanceSheetCreateWithoutStatementInput, BalanceSheetUncheckedCreateWithoutStatementInput>
    connectOrCreate?: BalanceSheetCreateOrConnectWithoutStatementInput
    connect?: BalanceSheetWhereUniqueInput
  }

  export type CashFlowStatementCreateNestedOneWithoutStatementInput = {
    create?: XOR<CashFlowStatementCreateWithoutStatementInput, CashFlowStatementUncheckedCreateWithoutStatementInput>
    connectOrCreate?: CashFlowStatementCreateOrConnectWithoutStatementInput
    connect?: CashFlowStatementWhereUniqueInput
  }

  export type IncomeStatementUncheckedCreateNestedOneWithoutStatementInput = {
    create?: XOR<IncomeStatementCreateWithoutStatementInput, IncomeStatementUncheckedCreateWithoutStatementInput>
    connectOrCreate?: IncomeStatementCreateOrConnectWithoutStatementInput
    connect?: IncomeStatementWhereUniqueInput
  }

  export type BalanceSheetUncheckedCreateNestedOneWithoutStatementInput = {
    create?: XOR<BalanceSheetCreateWithoutStatementInput, BalanceSheetUncheckedCreateWithoutStatementInput>
    connectOrCreate?: BalanceSheetCreateOrConnectWithoutStatementInput
    connect?: BalanceSheetWhereUniqueInput
  }

  export type CashFlowStatementUncheckedCreateNestedOneWithoutStatementInput = {
    create?: XOR<CashFlowStatementCreateWithoutStatementInput, CashFlowStatementUncheckedCreateWithoutStatementInput>
    connectOrCreate?: CashFlowStatementCreateOrConnectWithoutStatementInput
    connect?: CashFlowStatementWhereUniqueInput
  }

  export type ProjectUpdateOneRequiredWithoutFinancialStatementsNestedInput = {
    create?: XOR<ProjectCreateWithoutFinancialStatementsInput, ProjectUncheckedCreateWithoutFinancialStatementsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutFinancialStatementsInput
    upsert?: ProjectUpsertWithoutFinancialStatementsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutFinancialStatementsInput, ProjectUpdateWithoutFinancialStatementsInput>, ProjectUncheckedUpdateWithoutFinancialStatementsInput>
  }

  export type IncomeStatementUpdateOneWithoutStatementNestedInput = {
    create?: XOR<IncomeStatementCreateWithoutStatementInput, IncomeStatementUncheckedCreateWithoutStatementInput>
    connectOrCreate?: IncomeStatementCreateOrConnectWithoutStatementInput
    upsert?: IncomeStatementUpsertWithoutStatementInput
    disconnect?: IncomeStatementWhereInput | boolean
    delete?: IncomeStatementWhereInput | boolean
    connect?: IncomeStatementWhereUniqueInput
    update?: XOR<XOR<IncomeStatementUpdateToOneWithWhereWithoutStatementInput, IncomeStatementUpdateWithoutStatementInput>, IncomeStatementUncheckedUpdateWithoutStatementInput>
  }

  export type BalanceSheetUpdateOneWithoutStatementNestedInput = {
    create?: XOR<BalanceSheetCreateWithoutStatementInput, BalanceSheetUncheckedCreateWithoutStatementInput>
    connectOrCreate?: BalanceSheetCreateOrConnectWithoutStatementInput
    upsert?: BalanceSheetUpsertWithoutStatementInput
    disconnect?: BalanceSheetWhereInput | boolean
    delete?: BalanceSheetWhereInput | boolean
    connect?: BalanceSheetWhereUniqueInput
    update?: XOR<XOR<BalanceSheetUpdateToOneWithWhereWithoutStatementInput, BalanceSheetUpdateWithoutStatementInput>, BalanceSheetUncheckedUpdateWithoutStatementInput>
  }

  export type CashFlowStatementUpdateOneWithoutStatementNestedInput = {
    create?: XOR<CashFlowStatementCreateWithoutStatementInput, CashFlowStatementUncheckedCreateWithoutStatementInput>
    connectOrCreate?: CashFlowStatementCreateOrConnectWithoutStatementInput
    upsert?: CashFlowStatementUpsertWithoutStatementInput
    disconnect?: CashFlowStatementWhereInput | boolean
    delete?: CashFlowStatementWhereInput | boolean
    connect?: CashFlowStatementWhereUniqueInput
    update?: XOR<XOR<CashFlowStatementUpdateToOneWithWhereWithoutStatementInput, CashFlowStatementUpdateWithoutStatementInput>, CashFlowStatementUncheckedUpdateWithoutStatementInput>
  }

  export type IncomeStatementUncheckedUpdateOneWithoutStatementNestedInput = {
    create?: XOR<IncomeStatementCreateWithoutStatementInput, IncomeStatementUncheckedCreateWithoutStatementInput>
    connectOrCreate?: IncomeStatementCreateOrConnectWithoutStatementInput
    upsert?: IncomeStatementUpsertWithoutStatementInput
    disconnect?: IncomeStatementWhereInput | boolean
    delete?: IncomeStatementWhereInput | boolean
    connect?: IncomeStatementWhereUniqueInput
    update?: XOR<XOR<IncomeStatementUpdateToOneWithWhereWithoutStatementInput, IncomeStatementUpdateWithoutStatementInput>, IncomeStatementUncheckedUpdateWithoutStatementInput>
  }

  export type BalanceSheetUncheckedUpdateOneWithoutStatementNestedInput = {
    create?: XOR<BalanceSheetCreateWithoutStatementInput, BalanceSheetUncheckedCreateWithoutStatementInput>
    connectOrCreate?: BalanceSheetCreateOrConnectWithoutStatementInput
    upsert?: BalanceSheetUpsertWithoutStatementInput
    disconnect?: BalanceSheetWhereInput | boolean
    delete?: BalanceSheetWhereInput | boolean
    connect?: BalanceSheetWhereUniqueInput
    update?: XOR<XOR<BalanceSheetUpdateToOneWithWhereWithoutStatementInput, BalanceSheetUpdateWithoutStatementInput>, BalanceSheetUncheckedUpdateWithoutStatementInput>
  }

  export type CashFlowStatementUncheckedUpdateOneWithoutStatementNestedInput = {
    create?: XOR<CashFlowStatementCreateWithoutStatementInput, CashFlowStatementUncheckedCreateWithoutStatementInput>
    connectOrCreate?: CashFlowStatementCreateOrConnectWithoutStatementInput
    upsert?: CashFlowStatementUpsertWithoutStatementInput
    disconnect?: CashFlowStatementWhereInput | boolean
    delete?: CashFlowStatementWhereInput | boolean
    connect?: CashFlowStatementWhereUniqueInput
    update?: XOR<XOR<CashFlowStatementUpdateToOneWithWhereWithoutStatementInput, CashFlowStatementUpdateWithoutStatementInput>, CashFlowStatementUncheckedUpdateWithoutStatementInput>
  }

  export type FinancialStatementCreateNestedOneWithoutIncomeStatementInput = {
    create?: XOR<FinancialStatementCreateWithoutIncomeStatementInput, FinancialStatementUncheckedCreateWithoutIncomeStatementInput>
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutIncomeStatementInput
    connect?: FinancialStatementWhereUniqueInput
  }

  export type FinancialStatementUpdateOneRequiredWithoutIncomeStatementNestedInput = {
    create?: XOR<FinancialStatementCreateWithoutIncomeStatementInput, FinancialStatementUncheckedCreateWithoutIncomeStatementInput>
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutIncomeStatementInput
    upsert?: FinancialStatementUpsertWithoutIncomeStatementInput
    connect?: FinancialStatementWhereUniqueInput
    update?: XOR<XOR<FinancialStatementUpdateToOneWithWhereWithoutIncomeStatementInput, FinancialStatementUpdateWithoutIncomeStatementInput>, FinancialStatementUncheckedUpdateWithoutIncomeStatementInput>
  }

  export type FinancialStatementCreateNestedOneWithoutBalanceSheetInput = {
    create?: XOR<FinancialStatementCreateWithoutBalanceSheetInput, FinancialStatementUncheckedCreateWithoutBalanceSheetInput>
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutBalanceSheetInput
    connect?: FinancialStatementWhereUniqueInput
  }

  export type FinancialStatementUpdateOneRequiredWithoutBalanceSheetNestedInput = {
    create?: XOR<FinancialStatementCreateWithoutBalanceSheetInput, FinancialStatementUncheckedCreateWithoutBalanceSheetInput>
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutBalanceSheetInput
    upsert?: FinancialStatementUpsertWithoutBalanceSheetInput
    connect?: FinancialStatementWhereUniqueInput
    update?: XOR<XOR<FinancialStatementUpdateToOneWithWhereWithoutBalanceSheetInput, FinancialStatementUpdateWithoutBalanceSheetInput>, FinancialStatementUncheckedUpdateWithoutBalanceSheetInput>
  }

  export type FinancialStatementCreateNestedOneWithoutCashFlowInput = {
    create?: XOR<FinancialStatementCreateWithoutCashFlowInput, FinancialStatementUncheckedCreateWithoutCashFlowInput>
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutCashFlowInput
    connect?: FinancialStatementWhereUniqueInput
  }

  export type FinancialStatementUpdateOneRequiredWithoutCashFlowNestedInput = {
    create?: XOR<FinancialStatementCreateWithoutCashFlowInput, FinancialStatementUncheckedCreateWithoutCashFlowInput>
    connectOrCreate?: FinancialStatementCreateOrConnectWithoutCashFlowInput
    upsert?: FinancialStatementUpsertWithoutCashFlowInput
    connect?: FinancialStatementWhereUniqueInput
    update?: XOR<XOR<FinancialStatementUpdateToOneWithWhereWithoutCashFlowInput, FinancialStatementUpdateWithoutCashFlowInput>, FinancialStatementUncheckedUpdateWithoutCashFlowInput>
  }

  export type ProjectCreateNestedOneWithoutLaborItemsInput = {
    create?: XOR<ProjectCreateWithoutLaborItemsInput, ProjectUncheckedCreateWithoutLaborItemsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutLaborItemsInput
    connect?: ProjectWhereUniqueInput
  }

  export type ProjectUpdateOneRequiredWithoutLaborItemsNestedInput = {
    create?: XOR<ProjectCreateWithoutLaborItemsInput, ProjectUncheckedCreateWithoutLaborItemsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutLaborItemsInput
    upsert?: ProjectUpsertWithoutLaborItemsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutLaborItemsInput, ProjectUpdateWithoutLaborItemsInput>, ProjectUncheckedUpdateWithoutLaborItemsInput>
  }

  export type ProjectCreateNestedOneWithoutCostItemsInput = {
    create?: XOR<ProjectCreateWithoutCostItemsInput, ProjectUncheckedCreateWithoutCostItemsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutCostItemsInput
    connect?: ProjectWhereUniqueInput
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProjectUpdateOneRequiredWithoutCostItemsNestedInput = {
    create?: XOR<ProjectCreateWithoutCostItemsInput, ProjectUncheckedCreateWithoutCostItemsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutCostItemsInput
    upsert?: ProjectUpsertWithoutCostItemsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutCostItemsInput, ProjectUpdateWithoutCostItemsInput>, ProjectUncheckedUpdateWithoutCostItemsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type CompanyCreateWithoutUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    projects?: ProjectCreateNestedManyWithoutCompanyInput
  }

  export type CompanyUncheckedCreateWithoutUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    projects?: ProjectUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type CompanyCreateOrConnectWithoutUserInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutUserInput, CompanyUncheckedCreateWithoutUserInput>
  }

  export type CompanyCreateManyUserInputEnvelope = {
    data: CompanyCreateManyUserInput | CompanyCreateManyUserInput[]
  }

  export type CompanyUpsertWithWhereUniqueWithoutUserInput = {
    where: CompanyWhereUniqueInput
    update: XOR<CompanyUpdateWithoutUserInput, CompanyUncheckedUpdateWithoutUserInput>
    create: XOR<CompanyCreateWithoutUserInput, CompanyUncheckedCreateWithoutUserInput>
  }

  export type CompanyUpdateWithWhereUniqueWithoutUserInput = {
    where: CompanyWhereUniqueInput
    data: XOR<CompanyUpdateWithoutUserInput, CompanyUncheckedUpdateWithoutUserInput>
  }

  export type CompanyUpdateManyWithWhereWithoutUserInput = {
    where: CompanyScalarWhereInput
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyWithoutUserInput>
  }

  export type CompanyScalarWhereInput = {
    AND?: CompanyScalarWhereInput | CompanyScalarWhereInput[]
    OR?: CompanyScalarWhereInput[]
    NOT?: CompanyScalarWhereInput | CompanyScalarWhereInput[]
    id?: StringFilter<"Company"> | string
    userId?: StringFilter<"Company"> | string
    name?: StringFilter<"Company"> | string
    createdAt?: DateTimeFilter<"Company"> | Date | string
    updatedAt?: DateTimeFilter<"Company"> | Date | string
  }

  export type UserCreateWithoutCompaniesInput = {
    id?: string
    email: string
    password?: string | null
    name?: string | null
    image?: string | null
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mustChangePassword?: boolean
  }

  export type UserUncheckedCreateWithoutCompaniesInput = {
    id?: string
    email: string
    password?: string | null
    name?: string | null
    image?: string | null
    role?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mustChangePassword?: boolean
  }

  export type UserCreateOrConnectWithoutCompaniesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCompaniesInput, UserUncheckedCreateWithoutCompaniesInput>
  }

  export type ProjectCreateWithoutCompanyInput = {
    id?: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemCreateNestedManyWithoutProjectInput
    financialStatements?: FinancialStatementCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemCreateNestedManyWithoutProjectInput
    products?: ProductCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutCompanyInput = {
    id?: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemUncheckedCreateNestedManyWithoutProjectInput
    financialStatements?: FinancialStatementUncheckedCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemUncheckedCreateNestedManyWithoutProjectInput
    products?: ProductUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutCompanyInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutCompanyInput, ProjectUncheckedCreateWithoutCompanyInput>
  }

  export type ProjectCreateManyCompanyInputEnvelope = {
    data: ProjectCreateManyCompanyInput | ProjectCreateManyCompanyInput[]
  }

  export type UserUpsertWithoutCompaniesInput = {
    update: XOR<UserUpdateWithoutCompaniesInput, UserUncheckedUpdateWithoutCompaniesInput>
    create: XOR<UserCreateWithoutCompaniesInput, UserUncheckedCreateWithoutCompaniesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCompaniesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCompaniesInput, UserUncheckedUpdateWithoutCompaniesInput>
  }

  export type UserUpdateWithoutCompaniesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
  }

  export type UserUncheckedUpdateWithoutCompaniesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProjectUpsertWithWhereUniqueWithoutCompanyInput = {
    where: ProjectWhereUniqueInput
    update: XOR<ProjectUpdateWithoutCompanyInput, ProjectUncheckedUpdateWithoutCompanyInput>
    create: XOR<ProjectCreateWithoutCompanyInput, ProjectUncheckedCreateWithoutCompanyInput>
  }

  export type ProjectUpdateWithWhereUniqueWithoutCompanyInput = {
    where: ProjectWhereUniqueInput
    data: XOR<ProjectUpdateWithoutCompanyInput, ProjectUncheckedUpdateWithoutCompanyInput>
  }

  export type ProjectUpdateManyWithWhereWithoutCompanyInput = {
    where: ProjectScalarWhereInput
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyWithoutCompanyInput>
  }

  export type ProjectScalarWhereInput = {
    AND?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
    OR?: ProjectScalarWhereInput[]
    NOT?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
    id?: StringFilter<"Project"> | string
    companyId?: StringFilter<"Project"> | string
    name?: StringFilter<"Project"> | string
    industry?: StringFilter<"Project"> | string
    stateData?: StringNullableFilter<"Project"> | string | null
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
  }

  export type CostItemCreateWithoutProjectInput = {
    id?: string
    category: string
    name: string
    yearlyAmount?: number
    monthlyDistribution: string
    isVariable?: boolean
    variableRatio?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    amountByYear?: string | null
  }

  export type CostItemUncheckedCreateWithoutProjectInput = {
    id?: string
    category: string
    name: string
    yearlyAmount?: number
    monthlyDistribution: string
    isVariable?: boolean
    variableRatio?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    amountByYear?: string | null
  }

  export type CostItemCreateOrConnectWithoutProjectInput = {
    where: CostItemWhereUniqueInput
    create: XOR<CostItemCreateWithoutProjectInput, CostItemUncheckedCreateWithoutProjectInput>
  }

  export type CostItemCreateManyProjectInputEnvelope = {
    data: CostItemCreateManyProjectInput | CostItemCreateManyProjectInput[]
  }

  export type FinancialStatementCreateWithoutProjectInput = {
    id?: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    incomeStatement?: IncomeStatementCreateNestedOneWithoutStatementInput
    balanceSheet?: BalanceSheetCreateNestedOneWithoutStatementInput
    cashFlow?: CashFlowStatementCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementUncheckedCreateWithoutProjectInput = {
    id?: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    incomeStatement?: IncomeStatementUncheckedCreateNestedOneWithoutStatementInput
    balanceSheet?: BalanceSheetUncheckedCreateNestedOneWithoutStatementInput
    cashFlow?: CashFlowStatementUncheckedCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementCreateOrConnectWithoutProjectInput = {
    where: FinancialStatementWhereUniqueInput
    create: XOR<FinancialStatementCreateWithoutProjectInput, FinancialStatementUncheckedCreateWithoutProjectInput>
  }

  export type FinancialStatementCreateManyProjectInputEnvelope = {
    data: FinancialStatementCreateManyProjectInput | FinancialStatementCreateManyProjectInput[]
  }

  export type LaborItemCreateWithoutProjectInput = {
    id?: string
    category: string
    title?: string
    count?: number
    avgSalary?: number
    bonusRatio?: number
    benefitsRatio?: number
    severanceRatio?: number
    annualIncreaseRate?: number
    headcountByYear?: string | null
    salaryByYear?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaborItemUncheckedCreateWithoutProjectInput = {
    id?: string
    category: string
    title?: string
    count?: number
    avgSalary?: number
    bonusRatio?: number
    benefitsRatio?: number
    severanceRatio?: number
    annualIncreaseRate?: number
    headcountByYear?: string | null
    salaryByYear?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaborItemCreateOrConnectWithoutProjectInput = {
    where: LaborItemWhereUniqueInput
    create: XOR<LaborItemCreateWithoutProjectInput, LaborItemUncheckedCreateWithoutProjectInput>
  }

  export type LaborItemCreateManyProjectInputEnvelope = {
    data: LaborItemCreateManyProjectInput | LaborItemCreateManyProjectInput[]
  }

  export type ProductCreateWithoutProjectInput = {
    id?: string
    name: string
    fixedBOM?: number
    variableBOM?: number
    multiplier?: number
    yearlyTargetQty?: number
    monthlyDistribution: string
    salesRatio?: number
    launchYear?: number
    discontinueYear?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUncheckedCreateWithoutProjectInput = {
    id?: string
    name: string
    fixedBOM?: number
    variableBOM?: number
    multiplier?: number
    yearlyTargetQty?: number
    monthlyDistribution: string
    salesRatio?: number
    launchYear?: number
    discontinueYear?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductCreateOrConnectWithoutProjectInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutProjectInput, ProductUncheckedCreateWithoutProjectInput>
  }

  export type ProductCreateManyProjectInputEnvelope = {
    data: ProductCreateManyProjectInput | ProductCreateManyProjectInput[]
  }

  export type CompanyCreateWithoutProjectsInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutCompaniesInput
  }

  export type CompanyUncheckedCreateWithoutProjectsInput = {
    id?: string
    userId: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CompanyCreateOrConnectWithoutProjectsInput = {
    where: CompanyWhereUniqueInput
    create: XOR<CompanyCreateWithoutProjectsInput, CompanyUncheckedCreateWithoutProjectsInput>
  }

  export type CostItemUpsertWithWhereUniqueWithoutProjectInput = {
    where: CostItemWhereUniqueInput
    update: XOR<CostItemUpdateWithoutProjectInput, CostItemUncheckedUpdateWithoutProjectInput>
    create: XOR<CostItemCreateWithoutProjectInput, CostItemUncheckedCreateWithoutProjectInput>
  }

  export type CostItemUpdateWithWhereUniqueWithoutProjectInput = {
    where: CostItemWhereUniqueInput
    data: XOR<CostItemUpdateWithoutProjectInput, CostItemUncheckedUpdateWithoutProjectInput>
  }

  export type CostItemUpdateManyWithWhereWithoutProjectInput = {
    where: CostItemScalarWhereInput
    data: XOR<CostItemUpdateManyMutationInput, CostItemUncheckedUpdateManyWithoutProjectInput>
  }

  export type CostItemScalarWhereInput = {
    AND?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
    OR?: CostItemScalarWhereInput[]
    NOT?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
    id?: StringFilter<"CostItem"> | string
    projectId?: StringFilter<"CostItem"> | string
    category?: StringFilter<"CostItem"> | string
    name?: StringFilter<"CostItem"> | string
    yearlyAmount?: FloatFilter<"CostItem"> | number
    monthlyDistribution?: StringFilter<"CostItem"> | string
    isVariable?: BoolFilter<"CostItem"> | boolean
    variableRatio?: FloatNullableFilter<"CostItem"> | number | null
    createdAt?: DateTimeFilter<"CostItem"> | Date | string
    updatedAt?: DateTimeFilter<"CostItem"> | Date | string
    amountByYear?: StringNullableFilter<"CostItem"> | string | null
  }

  export type FinancialStatementUpsertWithWhereUniqueWithoutProjectInput = {
    where: FinancialStatementWhereUniqueInput
    update: XOR<FinancialStatementUpdateWithoutProjectInput, FinancialStatementUncheckedUpdateWithoutProjectInput>
    create: XOR<FinancialStatementCreateWithoutProjectInput, FinancialStatementUncheckedCreateWithoutProjectInput>
  }

  export type FinancialStatementUpdateWithWhereUniqueWithoutProjectInput = {
    where: FinancialStatementWhereUniqueInput
    data: XOR<FinancialStatementUpdateWithoutProjectInput, FinancialStatementUncheckedUpdateWithoutProjectInput>
  }

  export type FinancialStatementUpdateManyWithWhereWithoutProjectInput = {
    where: FinancialStatementScalarWhereInput
    data: XOR<FinancialStatementUpdateManyMutationInput, FinancialStatementUncheckedUpdateManyWithoutProjectInput>
  }

  export type FinancialStatementScalarWhereInput = {
    AND?: FinancialStatementScalarWhereInput | FinancialStatementScalarWhereInput[]
    OR?: FinancialStatementScalarWhereInput[]
    NOT?: FinancialStatementScalarWhereInput | FinancialStatementScalarWhereInput[]
    id?: StringFilter<"FinancialStatement"> | string
    projectId?: StringFilter<"FinancialStatement"> | string
    year?: IntFilter<"FinancialStatement"> | number
    month?: IntFilter<"FinancialStatement"> | number
    createdAt?: DateTimeFilter<"FinancialStatement"> | Date | string
    updatedAt?: DateTimeFilter<"FinancialStatement"> | Date | string
  }

  export type LaborItemUpsertWithWhereUniqueWithoutProjectInput = {
    where: LaborItemWhereUniqueInput
    update: XOR<LaborItemUpdateWithoutProjectInput, LaborItemUncheckedUpdateWithoutProjectInput>
    create: XOR<LaborItemCreateWithoutProjectInput, LaborItemUncheckedCreateWithoutProjectInput>
  }

  export type LaborItemUpdateWithWhereUniqueWithoutProjectInput = {
    where: LaborItemWhereUniqueInput
    data: XOR<LaborItemUpdateWithoutProjectInput, LaborItemUncheckedUpdateWithoutProjectInput>
  }

  export type LaborItemUpdateManyWithWhereWithoutProjectInput = {
    where: LaborItemScalarWhereInput
    data: XOR<LaborItemUpdateManyMutationInput, LaborItemUncheckedUpdateManyWithoutProjectInput>
  }

  export type LaborItemScalarWhereInput = {
    AND?: LaborItemScalarWhereInput | LaborItemScalarWhereInput[]
    OR?: LaborItemScalarWhereInput[]
    NOT?: LaborItemScalarWhereInput | LaborItemScalarWhereInput[]
    id?: StringFilter<"LaborItem"> | string
    projectId?: StringFilter<"LaborItem"> | string
    category?: StringFilter<"LaborItem"> | string
    title?: StringFilter<"LaborItem"> | string
    count?: IntFilter<"LaborItem"> | number
    avgSalary?: FloatFilter<"LaborItem"> | number
    bonusRatio?: FloatFilter<"LaborItem"> | number
    benefitsRatio?: FloatFilter<"LaborItem"> | number
    severanceRatio?: FloatFilter<"LaborItem"> | number
    annualIncreaseRate?: FloatFilter<"LaborItem"> | number
    headcountByYear?: StringNullableFilter<"LaborItem"> | string | null
    salaryByYear?: StringNullableFilter<"LaborItem"> | string | null
    createdAt?: DateTimeFilter<"LaborItem"> | Date | string
    updatedAt?: DateTimeFilter<"LaborItem"> | Date | string
  }

  export type ProductUpsertWithWhereUniqueWithoutProjectInput = {
    where: ProductWhereUniqueInput
    update: XOR<ProductUpdateWithoutProjectInput, ProductUncheckedUpdateWithoutProjectInput>
    create: XOR<ProductCreateWithoutProjectInput, ProductUncheckedCreateWithoutProjectInput>
  }

  export type ProductUpdateWithWhereUniqueWithoutProjectInput = {
    where: ProductWhereUniqueInput
    data: XOR<ProductUpdateWithoutProjectInput, ProductUncheckedUpdateWithoutProjectInput>
  }

  export type ProductUpdateManyWithWhereWithoutProjectInput = {
    where: ProductScalarWhereInput
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyWithoutProjectInput>
  }

  export type ProductScalarWhereInput = {
    AND?: ProductScalarWhereInput | ProductScalarWhereInput[]
    OR?: ProductScalarWhereInput[]
    NOT?: ProductScalarWhereInput | ProductScalarWhereInput[]
    id?: StringFilter<"Product"> | string
    projectId?: StringFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    fixedBOM?: FloatFilter<"Product"> | number
    variableBOM?: FloatFilter<"Product"> | number
    multiplier?: FloatFilter<"Product"> | number
    yearlyTargetQty?: IntFilter<"Product"> | number
    monthlyDistribution?: StringFilter<"Product"> | string
    salesRatio?: FloatFilter<"Product"> | number
    launchYear?: IntFilter<"Product"> | number
    discontinueYear?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
  }

  export type CompanyUpsertWithoutProjectsInput = {
    update: XOR<CompanyUpdateWithoutProjectsInput, CompanyUncheckedUpdateWithoutProjectsInput>
    create: XOR<CompanyCreateWithoutProjectsInput, CompanyUncheckedCreateWithoutProjectsInput>
    where?: CompanyWhereInput
  }

  export type CompanyUpdateToOneWithWhereWithoutProjectsInput = {
    where?: CompanyWhereInput
    data: XOR<CompanyUpdateWithoutProjectsInput, CompanyUncheckedUpdateWithoutProjectsInput>
  }

  export type CompanyUpdateWithoutProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutCompaniesNestedInput
  }

  export type CompanyUncheckedUpdateWithoutProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectCreateWithoutProductsInput = {
    id?: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemCreateNestedManyWithoutProjectInput
    financialStatements?: FinancialStatementCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemCreateNestedManyWithoutProjectInput
    company: CompanyCreateNestedOneWithoutProjectsInput
  }

  export type ProjectUncheckedCreateWithoutProductsInput = {
    id?: string
    companyId: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemUncheckedCreateNestedManyWithoutProjectInput
    financialStatements?: FinancialStatementUncheckedCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutProductsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutProductsInput, ProjectUncheckedCreateWithoutProductsInput>
  }

  export type ProjectUpsertWithoutProductsInput = {
    update: XOR<ProjectUpdateWithoutProductsInput, ProjectUncheckedUpdateWithoutProductsInput>
    create: XOR<ProjectCreateWithoutProductsInput, ProjectUncheckedCreateWithoutProductsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutProductsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutProductsInput, ProjectUncheckedUpdateWithoutProductsInput>
  }

  export type ProjectUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUpdateManyWithoutProjectNestedInput
    financialStatements?: FinancialStatementUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUpdateManyWithoutProjectNestedInput
    company?: CompanyUpdateOneRequiredWithoutProjectsNestedInput
  }

  export type ProjectUncheckedUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUncheckedUpdateManyWithoutProjectNestedInput
    financialStatements?: FinancialStatementUncheckedUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutFinancialStatementsInput = {
    id?: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemCreateNestedManyWithoutProjectInput
    products?: ProductCreateNestedManyWithoutProjectInput
    company: CompanyCreateNestedOneWithoutProjectsInput
  }

  export type ProjectUncheckedCreateWithoutFinancialStatementsInput = {
    id?: string
    companyId: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemUncheckedCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemUncheckedCreateNestedManyWithoutProjectInput
    products?: ProductUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutFinancialStatementsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutFinancialStatementsInput, ProjectUncheckedCreateWithoutFinancialStatementsInput>
  }

  export type IncomeStatementCreateWithoutStatementInput = {
    id?: string
    revenue?: number
    cogsVariable?: number
    cogsFixed?: number
    grossProfit?: number
    sgaVariable?: number
    sgaFixed?: number
    depreciation?: number
    amortization?: number
    ebitda?: number
    operatingProfit?: number
    interestExpense?: number
    interestIncome?: number
    ebt?: number
    taxes?: number
    netIncome?: number
  }

  export type IncomeStatementUncheckedCreateWithoutStatementInput = {
    id?: string
    revenue?: number
    cogsVariable?: number
    cogsFixed?: number
    grossProfit?: number
    sgaVariable?: number
    sgaFixed?: number
    depreciation?: number
    amortization?: number
    ebitda?: number
    operatingProfit?: number
    interestExpense?: number
    interestIncome?: number
    ebt?: number
    taxes?: number
    netIncome?: number
  }

  export type IncomeStatementCreateOrConnectWithoutStatementInput = {
    where: IncomeStatementWhereUniqueInput
    create: XOR<IncomeStatementCreateWithoutStatementInput, IncomeStatementUncheckedCreateWithoutStatementInput>
  }

  export type BalanceSheetCreateWithoutStatementInput = {
    id?: string
    cashAndEquivalents?: number
    accountsReceivable?: number
    inventory?: number
    prepaidExpenses?: number
    totalCurrentAssets?: number
    grossPPE?: number
    accumulatedDepreciation?: number
    netPPE?: number
    intangibleAssets?: number
    totalNonCurrentAssets?: number
    totalAssets?: number
    accountsPayable?: number
    accruedExpenses?: number
    taxesPayable?: number
    shortTermDebt?: number
    deferredRevenue?: number
    totalCurrentLiabs?: number
    longTermDebt?: number
    totalNonCurrentLiabs?: number
    totalLiabilities?: number
    retainedEarnings?: number
    capitalStock?: number
    totalEquity?: number
  }

  export type BalanceSheetUncheckedCreateWithoutStatementInput = {
    id?: string
    cashAndEquivalents?: number
    accountsReceivable?: number
    inventory?: number
    prepaidExpenses?: number
    totalCurrentAssets?: number
    grossPPE?: number
    accumulatedDepreciation?: number
    netPPE?: number
    intangibleAssets?: number
    totalNonCurrentAssets?: number
    totalAssets?: number
    accountsPayable?: number
    accruedExpenses?: number
    taxesPayable?: number
    shortTermDebt?: number
    deferredRevenue?: number
    totalCurrentLiabs?: number
    longTermDebt?: number
    totalNonCurrentLiabs?: number
    totalLiabilities?: number
    retainedEarnings?: number
    capitalStock?: number
    totalEquity?: number
  }

  export type BalanceSheetCreateOrConnectWithoutStatementInput = {
    where: BalanceSheetWhereUniqueInput
    create: XOR<BalanceSheetCreateWithoutStatementInput, BalanceSheetUncheckedCreateWithoutStatementInput>
  }

  export type CashFlowStatementCreateWithoutStatementInput = {
    id?: string
    netIncome?: number
    depreciationAndAmort?: number
    changeInAR?: number
    changeInInventory?: number
    changeInPrepaid?: number
    changeInAP?: number
    changeInAccrued?: number
    changeInTaxesPayable?: number
    changeInDeferredRev?: number
    cashFromOperations?: number
    capitalExpenditures?: number
    cashFromInvesting?: number
    shortTermDebtIssued?: number
    longTermDebtIssued?: number
    equityIssued?: number
    dividendsPaid?: number
    cashFromFinancing?: number
    netChangeInCash?: number
    beginningCashBalance?: number
    endingCashBalance?: number
  }

  export type CashFlowStatementUncheckedCreateWithoutStatementInput = {
    id?: string
    netIncome?: number
    depreciationAndAmort?: number
    changeInAR?: number
    changeInInventory?: number
    changeInPrepaid?: number
    changeInAP?: number
    changeInAccrued?: number
    changeInTaxesPayable?: number
    changeInDeferredRev?: number
    cashFromOperations?: number
    capitalExpenditures?: number
    cashFromInvesting?: number
    shortTermDebtIssued?: number
    longTermDebtIssued?: number
    equityIssued?: number
    dividendsPaid?: number
    cashFromFinancing?: number
    netChangeInCash?: number
    beginningCashBalance?: number
    endingCashBalance?: number
  }

  export type CashFlowStatementCreateOrConnectWithoutStatementInput = {
    where: CashFlowStatementWhereUniqueInput
    create: XOR<CashFlowStatementCreateWithoutStatementInput, CashFlowStatementUncheckedCreateWithoutStatementInput>
  }

  export type ProjectUpsertWithoutFinancialStatementsInput = {
    update: XOR<ProjectUpdateWithoutFinancialStatementsInput, ProjectUncheckedUpdateWithoutFinancialStatementsInput>
    create: XOR<ProjectCreateWithoutFinancialStatementsInput, ProjectUncheckedCreateWithoutFinancialStatementsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutFinancialStatementsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutFinancialStatementsInput, ProjectUncheckedUpdateWithoutFinancialStatementsInput>
  }

  export type ProjectUpdateWithoutFinancialStatementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUpdateManyWithoutProjectNestedInput
    products?: ProductUpdateManyWithoutProjectNestedInput
    company?: CompanyUpdateOneRequiredWithoutProjectsNestedInput
  }

  export type ProjectUncheckedUpdateWithoutFinancialStatementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUncheckedUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUncheckedUpdateManyWithoutProjectNestedInput
    products?: ProductUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type IncomeStatementUpsertWithoutStatementInput = {
    update: XOR<IncomeStatementUpdateWithoutStatementInput, IncomeStatementUncheckedUpdateWithoutStatementInput>
    create: XOR<IncomeStatementCreateWithoutStatementInput, IncomeStatementUncheckedCreateWithoutStatementInput>
    where?: IncomeStatementWhereInput
  }

  export type IncomeStatementUpdateToOneWithWhereWithoutStatementInput = {
    where?: IncomeStatementWhereInput
    data: XOR<IncomeStatementUpdateWithoutStatementInput, IncomeStatementUncheckedUpdateWithoutStatementInput>
  }

  export type IncomeStatementUpdateWithoutStatementInput = {
    id?: StringFieldUpdateOperationsInput | string
    revenue?: FloatFieldUpdateOperationsInput | number
    cogsVariable?: FloatFieldUpdateOperationsInput | number
    cogsFixed?: FloatFieldUpdateOperationsInput | number
    grossProfit?: FloatFieldUpdateOperationsInput | number
    sgaVariable?: FloatFieldUpdateOperationsInput | number
    sgaFixed?: FloatFieldUpdateOperationsInput | number
    depreciation?: FloatFieldUpdateOperationsInput | number
    amortization?: FloatFieldUpdateOperationsInput | number
    ebitda?: FloatFieldUpdateOperationsInput | number
    operatingProfit?: FloatFieldUpdateOperationsInput | number
    interestExpense?: FloatFieldUpdateOperationsInput | number
    interestIncome?: FloatFieldUpdateOperationsInput | number
    ebt?: FloatFieldUpdateOperationsInput | number
    taxes?: FloatFieldUpdateOperationsInput | number
    netIncome?: FloatFieldUpdateOperationsInput | number
  }

  export type IncomeStatementUncheckedUpdateWithoutStatementInput = {
    id?: StringFieldUpdateOperationsInput | string
    revenue?: FloatFieldUpdateOperationsInput | number
    cogsVariable?: FloatFieldUpdateOperationsInput | number
    cogsFixed?: FloatFieldUpdateOperationsInput | number
    grossProfit?: FloatFieldUpdateOperationsInput | number
    sgaVariable?: FloatFieldUpdateOperationsInput | number
    sgaFixed?: FloatFieldUpdateOperationsInput | number
    depreciation?: FloatFieldUpdateOperationsInput | number
    amortization?: FloatFieldUpdateOperationsInput | number
    ebitda?: FloatFieldUpdateOperationsInput | number
    operatingProfit?: FloatFieldUpdateOperationsInput | number
    interestExpense?: FloatFieldUpdateOperationsInput | number
    interestIncome?: FloatFieldUpdateOperationsInput | number
    ebt?: FloatFieldUpdateOperationsInput | number
    taxes?: FloatFieldUpdateOperationsInput | number
    netIncome?: FloatFieldUpdateOperationsInput | number
  }

  export type BalanceSheetUpsertWithoutStatementInput = {
    update: XOR<BalanceSheetUpdateWithoutStatementInput, BalanceSheetUncheckedUpdateWithoutStatementInput>
    create: XOR<BalanceSheetCreateWithoutStatementInput, BalanceSheetUncheckedCreateWithoutStatementInput>
    where?: BalanceSheetWhereInput
  }

  export type BalanceSheetUpdateToOneWithWhereWithoutStatementInput = {
    where?: BalanceSheetWhereInput
    data: XOR<BalanceSheetUpdateWithoutStatementInput, BalanceSheetUncheckedUpdateWithoutStatementInput>
  }

  export type BalanceSheetUpdateWithoutStatementInput = {
    id?: StringFieldUpdateOperationsInput | string
    cashAndEquivalents?: FloatFieldUpdateOperationsInput | number
    accountsReceivable?: FloatFieldUpdateOperationsInput | number
    inventory?: FloatFieldUpdateOperationsInput | number
    prepaidExpenses?: FloatFieldUpdateOperationsInput | number
    totalCurrentAssets?: FloatFieldUpdateOperationsInput | number
    grossPPE?: FloatFieldUpdateOperationsInput | number
    accumulatedDepreciation?: FloatFieldUpdateOperationsInput | number
    netPPE?: FloatFieldUpdateOperationsInput | number
    intangibleAssets?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentAssets?: FloatFieldUpdateOperationsInput | number
    totalAssets?: FloatFieldUpdateOperationsInput | number
    accountsPayable?: FloatFieldUpdateOperationsInput | number
    accruedExpenses?: FloatFieldUpdateOperationsInput | number
    taxesPayable?: FloatFieldUpdateOperationsInput | number
    shortTermDebt?: FloatFieldUpdateOperationsInput | number
    deferredRevenue?: FloatFieldUpdateOperationsInput | number
    totalCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    longTermDebt?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    totalLiabilities?: FloatFieldUpdateOperationsInput | number
    retainedEarnings?: FloatFieldUpdateOperationsInput | number
    capitalStock?: FloatFieldUpdateOperationsInput | number
    totalEquity?: FloatFieldUpdateOperationsInput | number
  }

  export type BalanceSheetUncheckedUpdateWithoutStatementInput = {
    id?: StringFieldUpdateOperationsInput | string
    cashAndEquivalents?: FloatFieldUpdateOperationsInput | number
    accountsReceivable?: FloatFieldUpdateOperationsInput | number
    inventory?: FloatFieldUpdateOperationsInput | number
    prepaidExpenses?: FloatFieldUpdateOperationsInput | number
    totalCurrentAssets?: FloatFieldUpdateOperationsInput | number
    grossPPE?: FloatFieldUpdateOperationsInput | number
    accumulatedDepreciation?: FloatFieldUpdateOperationsInput | number
    netPPE?: FloatFieldUpdateOperationsInput | number
    intangibleAssets?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentAssets?: FloatFieldUpdateOperationsInput | number
    totalAssets?: FloatFieldUpdateOperationsInput | number
    accountsPayable?: FloatFieldUpdateOperationsInput | number
    accruedExpenses?: FloatFieldUpdateOperationsInput | number
    taxesPayable?: FloatFieldUpdateOperationsInput | number
    shortTermDebt?: FloatFieldUpdateOperationsInput | number
    deferredRevenue?: FloatFieldUpdateOperationsInput | number
    totalCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    longTermDebt?: FloatFieldUpdateOperationsInput | number
    totalNonCurrentLiabs?: FloatFieldUpdateOperationsInput | number
    totalLiabilities?: FloatFieldUpdateOperationsInput | number
    retainedEarnings?: FloatFieldUpdateOperationsInput | number
    capitalStock?: FloatFieldUpdateOperationsInput | number
    totalEquity?: FloatFieldUpdateOperationsInput | number
  }

  export type CashFlowStatementUpsertWithoutStatementInput = {
    update: XOR<CashFlowStatementUpdateWithoutStatementInput, CashFlowStatementUncheckedUpdateWithoutStatementInput>
    create: XOR<CashFlowStatementCreateWithoutStatementInput, CashFlowStatementUncheckedCreateWithoutStatementInput>
    where?: CashFlowStatementWhereInput
  }

  export type CashFlowStatementUpdateToOneWithWhereWithoutStatementInput = {
    where?: CashFlowStatementWhereInput
    data: XOR<CashFlowStatementUpdateWithoutStatementInput, CashFlowStatementUncheckedUpdateWithoutStatementInput>
  }

  export type CashFlowStatementUpdateWithoutStatementInput = {
    id?: StringFieldUpdateOperationsInput | string
    netIncome?: FloatFieldUpdateOperationsInput | number
    depreciationAndAmort?: FloatFieldUpdateOperationsInput | number
    changeInAR?: FloatFieldUpdateOperationsInput | number
    changeInInventory?: FloatFieldUpdateOperationsInput | number
    changeInPrepaid?: FloatFieldUpdateOperationsInput | number
    changeInAP?: FloatFieldUpdateOperationsInput | number
    changeInAccrued?: FloatFieldUpdateOperationsInput | number
    changeInTaxesPayable?: FloatFieldUpdateOperationsInput | number
    changeInDeferredRev?: FloatFieldUpdateOperationsInput | number
    cashFromOperations?: FloatFieldUpdateOperationsInput | number
    capitalExpenditures?: FloatFieldUpdateOperationsInput | number
    cashFromInvesting?: FloatFieldUpdateOperationsInput | number
    shortTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    longTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    equityIssued?: FloatFieldUpdateOperationsInput | number
    dividendsPaid?: FloatFieldUpdateOperationsInput | number
    cashFromFinancing?: FloatFieldUpdateOperationsInput | number
    netChangeInCash?: FloatFieldUpdateOperationsInput | number
    beginningCashBalance?: FloatFieldUpdateOperationsInput | number
    endingCashBalance?: FloatFieldUpdateOperationsInput | number
  }

  export type CashFlowStatementUncheckedUpdateWithoutStatementInput = {
    id?: StringFieldUpdateOperationsInput | string
    netIncome?: FloatFieldUpdateOperationsInput | number
    depreciationAndAmort?: FloatFieldUpdateOperationsInput | number
    changeInAR?: FloatFieldUpdateOperationsInput | number
    changeInInventory?: FloatFieldUpdateOperationsInput | number
    changeInPrepaid?: FloatFieldUpdateOperationsInput | number
    changeInAP?: FloatFieldUpdateOperationsInput | number
    changeInAccrued?: FloatFieldUpdateOperationsInput | number
    changeInTaxesPayable?: FloatFieldUpdateOperationsInput | number
    changeInDeferredRev?: FloatFieldUpdateOperationsInput | number
    cashFromOperations?: FloatFieldUpdateOperationsInput | number
    capitalExpenditures?: FloatFieldUpdateOperationsInput | number
    cashFromInvesting?: FloatFieldUpdateOperationsInput | number
    shortTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    longTermDebtIssued?: FloatFieldUpdateOperationsInput | number
    equityIssued?: FloatFieldUpdateOperationsInput | number
    dividendsPaid?: FloatFieldUpdateOperationsInput | number
    cashFromFinancing?: FloatFieldUpdateOperationsInput | number
    netChangeInCash?: FloatFieldUpdateOperationsInput | number
    beginningCashBalance?: FloatFieldUpdateOperationsInput | number
    endingCashBalance?: FloatFieldUpdateOperationsInput | number
  }

  export type FinancialStatementCreateWithoutIncomeStatementInput = {
    id?: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: ProjectCreateNestedOneWithoutFinancialStatementsInput
    balanceSheet?: BalanceSheetCreateNestedOneWithoutStatementInput
    cashFlow?: CashFlowStatementCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementUncheckedCreateWithoutIncomeStatementInput = {
    id?: string
    projectId: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    balanceSheet?: BalanceSheetUncheckedCreateNestedOneWithoutStatementInput
    cashFlow?: CashFlowStatementUncheckedCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementCreateOrConnectWithoutIncomeStatementInput = {
    where: FinancialStatementWhereUniqueInput
    create: XOR<FinancialStatementCreateWithoutIncomeStatementInput, FinancialStatementUncheckedCreateWithoutIncomeStatementInput>
  }

  export type FinancialStatementUpsertWithoutIncomeStatementInput = {
    update: XOR<FinancialStatementUpdateWithoutIncomeStatementInput, FinancialStatementUncheckedUpdateWithoutIncomeStatementInput>
    create: XOR<FinancialStatementCreateWithoutIncomeStatementInput, FinancialStatementUncheckedCreateWithoutIncomeStatementInput>
    where?: FinancialStatementWhereInput
  }

  export type FinancialStatementUpdateToOneWithWhereWithoutIncomeStatementInput = {
    where?: FinancialStatementWhereInput
    data: XOR<FinancialStatementUpdateWithoutIncomeStatementInput, FinancialStatementUncheckedUpdateWithoutIncomeStatementInput>
  }

  export type FinancialStatementUpdateWithoutIncomeStatementInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutFinancialStatementsNestedInput
    balanceSheet?: BalanceSheetUpdateOneWithoutStatementNestedInput
    cashFlow?: CashFlowStatementUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementUncheckedUpdateWithoutIncomeStatementInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    balanceSheet?: BalanceSheetUncheckedUpdateOneWithoutStatementNestedInput
    cashFlow?: CashFlowStatementUncheckedUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementCreateWithoutBalanceSheetInput = {
    id?: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: ProjectCreateNestedOneWithoutFinancialStatementsInput
    incomeStatement?: IncomeStatementCreateNestedOneWithoutStatementInput
    cashFlow?: CashFlowStatementCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementUncheckedCreateWithoutBalanceSheetInput = {
    id?: string
    projectId: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    incomeStatement?: IncomeStatementUncheckedCreateNestedOneWithoutStatementInput
    cashFlow?: CashFlowStatementUncheckedCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementCreateOrConnectWithoutBalanceSheetInput = {
    where: FinancialStatementWhereUniqueInput
    create: XOR<FinancialStatementCreateWithoutBalanceSheetInput, FinancialStatementUncheckedCreateWithoutBalanceSheetInput>
  }

  export type FinancialStatementUpsertWithoutBalanceSheetInput = {
    update: XOR<FinancialStatementUpdateWithoutBalanceSheetInput, FinancialStatementUncheckedUpdateWithoutBalanceSheetInput>
    create: XOR<FinancialStatementCreateWithoutBalanceSheetInput, FinancialStatementUncheckedCreateWithoutBalanceSheetInput>
    where?: FinancialStatementWhereInput
  }

  export type FinancialStatementUpdateToOneWithWhereWithoutBalanceSheetInput = {
    where?: FinancialStatementWhereInput
    data: XOR<FinancialStatementUpdateWithoutBalanceSheetInput, FinancialStatementUncheckedUpdateWithoutBalanceSheetInput>
  }

  export type FinancialStatementUpdateWithoutBalanceSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutFinancialStatementsNestedInput
    incomeStatement?: IncomeStatementUpdateOneWithoutStatementNestedInput
    cashFlow?: CashFlowStatementUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementUncheckedUpdateWithoutBalanceSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    incomeStatement?: IncomeStatementUncheckedUpdateOneWithoutStatementNestedInput
    cashFlow?: CashFlowStatementUncheckedUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementCreateWithoutCashFlowInput = {
    id?: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: ProjectCreateNestedOneWithoutFinancialStatementsInput
    incomeStatement?: IncomeStatementCreateNestedOneWithoutStatementInput
    balanceSheet?: BalanceSheetCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementUncheckedCreateWithoutCashFlowInput = {
    id?: string
    projectId: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    incomeStatement?: IncomeStatementUncheckedCreateNestedOneWithoutStatementInput
    balanceSheet?: BalanceSheetUncheckedCreateNestedOneWithoutStatementInput
  }

  export type FinancialStatementCreateOrConnectWithoutCashFlowInput = {
    where: FinancialStatementWhereUniqueInput
    create: XOR<FinancialStatementCreateWithoutCashFlowInput, FinancialStatementUncheckedCreateWithoutCashFlowInput>
  }

  export type FinancialStatementUpsertWithoutCashFlowInput = {
    update: XOR<FinancialStatementUpdateWithoutCashFlowInput, FinancialStatementUncheckedUpdateWithoutCashFlowInput>
    create: XOR<FinancialStatementCreateWithoutCashFlowInput, FinancialStatementUncheckedCreateWithoutCashFlowInput>
    where?: FinancialStatementWhereInput
  }

  export type FinancialStatementUpdateToOneWithWhereWithoutCashFlowInput = {
    where?: FinancialStatementWhereInput
    data: XOR<FinancialStatementUpdateWithoutCashFlowInput, FinancialStatementUncheckedUpdateWithoutCashFlowInput>
  }

  export type FinancialStatementUpdateWithoutCashFlowInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutFinancialStatementsNestedInput
    incomeStatement?: IncomeStatementUpdateOneWithoutStatementNestedInput
    balanceSheet?: BalanceSheetUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementUncheckedUpdateWithoutCashFlowInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    incomeStatement?: IncomeStatementUncheckedUpdateOneWithoutStatementNestedInput
    balanceSheet?: BalanceSheetUncheckedUpdateOneWithoutStatementNestedInput
  }

  export type ProjectCreateWithoutLaborItemsInput = {
    id?: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemCreateNestedManyWithoutProjectInput
    financialStatements?: FinancialStatementCreateNestedManyWithoutProjectInput
    products?: ProductCreateNestedManyWithoutProjectInput
    company: CompanyCreateNestedOneWithoutProjectsInput
  }

  export type ProjectUncheckedCreateWithoutLaborItemsInput = {
    id?: string
    companyId: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    costItems?: CostItemUncheckedCreateNestedManyWithoutProjectInput
    financialStatements?: FinancialStatementUncheckedCreateNestedManyWithoutProjectInput
    products?: ProductUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutLaborItemsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutLaborItemsInput, ProjectUncheckedCreateWithoutLaborItemsInput>
  }

  export type ProjectUpsertWithoutLaborItemsInput = {
    update: XOR<ProjectUpdateWithoutLaborItemsInput, ProjectUncheckedUpdateWithoutLaborItemsInput>
    create: XOR<ProjectCreateWithoutLaborItemsInput, ProjectUncheckedCreateWithoutLaborItemsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutLaborItemsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutLaborItemsInput, ProjectUncheckedUpdateWithoutLaborItemsInput>
  }

  export type ProjectUpdateWithoutLaborItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUpdateManyWithoutProjectNestedInput
    financialStatements?: FinancialStatementUpdateManyWithoutProjectNestedInput
    products?: ProductUpdateManyWithoutProjectNestedInput
    company?: CompanyUpdateOneRequiredWithoutProjectsNestedInput
  }

  export type ProjectUncheckedUpdateWithoutLaborItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUncheckedUpdateManyWithoutProjectNestedInput
    financialStatements?: FinancialStatementUncheckedUpdateManyWithoutProjectNestedInput
    products?: ProductUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutCostItemsInput = {
    id?: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    financialStatements?: FinancialStatementCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemCreateNestedManyWithoutProjectInput
    products?: ProductCreateNestedManyWithoutProjectInput
    company: CompanyCreateNestedOneWithoutProjectsInput
  }

  export type ProjectUncheckedCreateWithoutCostItemsInput = {
    id?: string
    companyId: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    financialStatements?: FinancialStatementUncheckedCreateNestedManyWithoutProjectInput
    laborItems?: LaborItemUncheckedCreateNestedManyWithoutProjectInput
    products?: ProductUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutCostItemsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutCostItemsInput, ProjectUncheckedCreateWithoutCostItemsInput>
  }

  export type ProjectUpsertWithoutCostItemsInput = {
    update: XOR<ProjectUpdateWithoutCostItemsInput, ProjectUncheckedUpdateWithoutCostItemsInput>
    create: XOR<ProjectCreateWithoutCostItemsInput, ProjectUncheckedCreateWithoutCostItemsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutCostItemsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutCostItemsInput, ProjectUncheckedUpdateWithoutCostItemsInput>
  }

  export type ProjectUpdateWithoutCostItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    financialStatements?: FinancialStatementUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUpdateManyWithoutProjectNestedInput
    products?: ProductUpdateManyWithoutProjectNestedInput
    company?: CompanyUpdateOneRequiredWithoutProjectsNestedInput
  }

  export type ProjectUncheckedUpdateWithoutCostItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    financialStatements?: FinancialStatementUncheckedUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUncheckedUpdateManyWithoutProjectNestedInput
    products?: ProductUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type CompanyCreateManyUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CompanyUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    projects?: ProjectUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    projects?: ProjectUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type CompanyUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectCreateManyCompanyInput = {
    id?: string
    name: string
    industry: string
    stateData?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProjectUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUpdateManyWithoutProjectNestedInput
    financialStatements?: FinancialStatementUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUpdateManyWithoutProjectNestedInput
    products?: ProductUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costItems?: CostItemUncheckedUpdateManyWithoutProjectNestedInput
    financialStatements?: FinancialStatementUncheckedUpdateManyWithoutProjectNestedInput
    laborItems?: LaborItemUncheckedUpdateManyWithoutProjectNestedInput
    products?: ProductUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateManyWithoutCompanyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    industry?: StringFieldUpdateOperationsInput | string
    stateData?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CostItemCreateManyProjectInput = {
    id?: string
    category: string
    name: string
    yearlyAmount?: number
    monthlyDistribution: string
    isVariable?: boolean
    variableRatio?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    amountByYear?: string | null
  }

  export type FinancialStatementCreateManyProjectInput = {
    id?: string
    year: number
    month?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaborItemCreateManyProjectInput = {
    id?: string
    category: string
    title?: string
    count?: number
    avgSalary?: number
    bonusRatio?: number
    benefitsRatio?: number
    severanceRatio?: number
    annualIncreaseRate?: number
    headcountByYear?: string | null
    salaryByYear?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductCreateManyProjectInput = {
    id?: string
    name: string
    fixedBOM?: number
    variableBOM?: number
    multiplier?: number
    yearlyTargetQty?: number
    monthlyDistribution: string
    salesRatio?: number
    launchYear?: number
    discontinueYear?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CostItemUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    yearlyAmount?: FloatFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    isVariable?: BoolFieldUpdateOperationsInput | boolean
    variableRatio?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    amountByYear?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CostItemUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    yearlyAmount?: FloatFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    isVariable?: BoolFieldUpdateOperationsInput | boolean
    variableRatio?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    amountByYear?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CostItemUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    yearlyAmount?: FloatFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    isVariable?: BoolFieldUpdateOperationsInput | boolean
    variableRatio?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    amountByYear?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FinancialStatementUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    incomeStatement?: IncomeStatementUpdateOneWithoutStatementNestedInput
    balanceSheet?: BalanceSheetUpdateOneWithoutStatementNestedInput
    cashFlow?: CashFlowStatementUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    incomeStatement?: IncomeStatementUncheckedUpdateOneWithoutStatementNestedInput
    balanceSheet?: BalanceSheetUncheckedUpdateOneWithoutStatementNestedInput
    cashFlow?: CashFlowStatementUncheckedUpdateOneWithoutStatementNestedInput
  }

  export type FinancialStatementUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    month?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaborItemUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    avgSalary?: FloatFieldUpdateOperationsInput | number
    bonusRatio?: FloatFieldUpdateOperationsInput | number
    benefitsRatio?: FloatFieldUpdateOperationsInput | number
    severanceRatio?: FloatFieldUpdateOperationsInput | number
    annualIncreaseRate?: FloatFieldUpdateOperationsInput | number
    headcountByYear?: NullableStringFieldUpdateOperationsInput | string | null
    salaryByYear?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaborItemUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    avgSalary?: FloatFieldUpdateOperationsInput | number
    bonusRatio?: FloatFieldUpdateOperationsInput | number
    benefitsRatio?: FloatFieldUpdateOperationsInput | number
    severanceRatio?: FloatFieldUpdateOperationsInput | number
    annualIncreaseRate?: FloatFieldUpdateOperationsInput | number
    headcountByYear?: NullableStringFieldUpdateOperationsInput | string | null
    salaryByYear?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaborItemUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    avgSalary?: FloatFieldUpdateOperationsInput | number
    bonusRatio?: FloatFieldUpdateOperationsInput | number
    benefitsRatio?: FloatFieldUpdateOperationsInput | number
    severanceRatio?: FloatFieldUpdateOperationsInput | number
    annualIncreaseRate?: FloatFieldUpdateOperationsInput | number
    headcountByYear?: NullableStringFieldUpdateOperationsInput | string | null
    salaryByYear?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    fixedBOM?: FloatFieldUpdateOperationsInput | number
    variableBOM?: FloatFieldUpdateOperationsInput | number
    multiplier?: FloatFieldUpdateOperationsInput | number
    yearlyTargetQty?: IntFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    salesRatio?: FloatFieldUpdateOperationsInput | number
    launchYear?: IntFieldUpdateOperationsInput | number
    discontinueYear?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    fixedBOM?: FloatFieldUpdateOperationsInput | number
    variableBOM?: FloatFieldUpdateOperationsInput | number
    multiplier?: FloatFieldUpdateOperationsInput | number
    yearlyTargetQty?: IntFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    salesRatio?: FloatFieldUpdateOperationsInput | number
    launchYear?: IntFieldUpdateOperationsInput | number
    discontinueYear?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    fixedBOM?: FloatFieldUpdateOperationsInput | number
    variableBOM?: FloatFieldUpdateOperationsInput | number
    multiplier?: FloatFieldUpdateOperationsInput | number
    yearlyTargetQty?: IntFieldUpdateOperationsInput | number
    monthlyDistribution?: StringFieldUpdateOperationsInput | string
    salesRatio?: FloatFieldUpdateOperationsInput | number
    launchYear?: IntFieldUpdateOperationsInput | number
    discontinueYear?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}