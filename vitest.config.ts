import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    setupFiles: ['test/setup/network.ts', 'test/setup/timing.ts'],
    include: ['test/**/*.test.ts'],
    exclude: ['**/node_modules/**', '**/dist/**', 'test/fixtures/**'],
    environment: 'node',
    // 期限按负载下的机器定，不按空载：机器各不相同，全量时又都在并行
    testTimeout: 30_000,
    hookTimeout: 30_000,
    expect: { poll: { timeout: 5_000 } },
    pool: 'forks',
    // 最多用一半的核：开满时测试自己就能把负载压到核数以上，带墙钟期限的用例会轮流超时
    maxWorkers: '50%',
    minWorkers: 1,
  },
  resolve: {
    // 用例与源码里的 `@aalis/*` 裸导入指向各包的源码，与用例经相对路径导入的是同一份模块
    alias: [{ find: /^@aalis\/([a-z0-9-]+)$/, replacement: `${import.meta.dirname}/packages/$1/src/index.ts` }],
  },
});
