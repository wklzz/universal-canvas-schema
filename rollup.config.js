import typescript from '@rollup/plugin-typescript';
import serve from 'rollup-plugin-serve';
import livereload from 'rollup-plugin-livereload';

const isDev = process.env.NODE_ENV === 'development';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/index.js',
      format: 'cjs',
      sourcemap: true
    },
    {
      file: 'dist/index.esm.js',
      format: 'esm',
      sourcemap: true
    }
  ],
  plugins: [
    typescript(),
    isDev && serve({
      port: 3000,  // 更改端口为3000
      contentBase: ['examples'],
      openPage: '/examples/index.html'
    }),
    isDev && livereload({
      watch: ['dist', 'examples']
    })
  ].filter(Boolean),
  external: ['zod']
};