import { assertEquals } from '@std/assert';
import { TestShell } from './lib/test-shell.ts';

Deno.test('Conditional Command [[]]', async (t) => {
  // String tests
  await t.step('[[ -z "" ]] returns true (exit 0)', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ -z "" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ -z "hello" ]] returns false (exit 1)', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ -z "hello" ]]');
    assertEquals(result.exitCode, 1);
  });

  await t.step('[[ -n "hello" ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ -n "hello" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ -n "" ]] returns false', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ -n "" ]]');
    assertEquals(result.exitCode, 1);
  });

  // String comparison
  await t.step('[[ "foo" == "foo" ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "foo" == "foo" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ "foo" == "bar" ]] returns false', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "foo" == "bar" ]]');
    assertEquals(result.exitCode, 1);
  });

  await t.step('[[ "foo" != "bar" ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "foo" != "bar" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ "foo" != "foo" ]] returns false', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "foo" != "foo" ]]');
    assertEquals(result.exitCode, 1);
  });

  // Lexicographic comparison
  await t.step('[[ "a" < "b" ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "a" < "b" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ "b" > "a" ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "b" > "a" ]]');
    assertEquals(result.exitCode, 0);
  });

  // Numeric comparison
  await t.step('[[ 5 -eq 5 ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ 5 -eq 5 ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ 5 -ne 3 ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ 5 -ne 3 ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ 5 -lt 10 ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ 5 -lt 10 ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ 10 -gt 5 ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ 10 -gt 5 ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ 5 -le 5 ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ 5 -le 5 ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ 5 -ge 5 ]] returns true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ 5 -ge 5 ]]');
    assertEquals(result.exitCode, 0);
  });

  // Variable expansion
  await t.step('variable expansion in conditional', async () => {
    const shell = new TestShell();
    shell.setParams({ VAR: 'hello' });
    const result = await shell.runAndCapture('[[ -n "$VAR" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('empty variable with -z', async () => {
    const shell = new TestShell();
    shell.setParams({ VAR: '' });
    const result = await shell.runAndCapture('[[ -z "$VAR" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('unset variable with -z', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ -z "$UNSET_VAR" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('variable comparison', async () => {
    const shell = new TestShell();
    shell.setParams({ A: '10', B: '10' });
    const result = await shell.runAndCapture('[[ $A -eq $B ]]');
    assertEquals(result.exitCode, 0);
  });

  // Pattern matching with ==
  await t.step('[[ "hello" == h* ]] pattern matching', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "hello" == h* ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ "hello" == *lo ]] pattern matching', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "hello" == *lo ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ "hello" == *ell* ]] pattern matching', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "hello" == *ell* ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ "hello" != x* ]] pattern non-match', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "hello" != x* ]]');
    assertEquals(result.exitCode, 0);
  });

  // Regex matching
  await t.step('[[ "123" =~ ^[0-9]+$ ]] regex matching', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "123" =~ ^[0-9]+$ ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ "abc" =~ ^[0-9]+$ ]] regex non-match', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "abc" =~ ^[0-9]+$ ]]');
    assertEquals(result.exitCode, 1);
  });

  await t.step('[[ "hello world" =~ hello ]] regex partial match', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "hello world" =~ hello ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ =~ ]] sets BASH_REMATCH with capture groups', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture(`
      if [[ "2024:03:15" =~ ^([0-9]{4}):([0-9]{2}):([0-9]{2})$ ]]; then
        echo "\${BASH_REMATCH[0]} \${BASH_REMATCH[1]} \${BASH_REMATCH[2]} \${BASH_REMATCH[3]}"
      fi
    `);
    assertEquals(result.stdout, '2024:03:15 2024 03 15\n');
  });

  // Logical operators
  await t.step('[[ cond1 && cond2 ]] both true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "a" == "a" && "b" == "b" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ cond1 && cond2 ]] first false (short-circuit)', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "a" == "x" && "b" == "b" ]]');
    assertEquals(result.exitCode, 1);
  });

  await t.step('[[ cond1 || cond2 ]] first true (short-circuit)', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "a" == "a" || "x" == "y" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ cond1 || cond2 ]] first false, second true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "a" == "x" || "b" == "b" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ cond1 || cond2 ]] both false', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "a" == "x" || "b" == "y" ]]');
    assertEquals(result.exitCode, 1);
  });

  // Negation
  await t.step('[[ ! cond ]] negates true to false', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ ! "a" == "a" ]]');
    assertEquals(result.exitCode, 1);
  });

  await t.step('[[ ! cond ]] negates false to true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ ! "a" == "b" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('[[ ! -z "hello" ]] negates empty test', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ ! -z "hello" ]]');
    assertEquals(result.exitCode, 0);
  });

  // Integration with if statement
  await t.step('[[ ]] in if condition (true branch)', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('if [[ 1 -eq 1 ]]; then echo yes; fi');
    assertEquals(result.exitCode, 0);
    assertEquals(result.stdout, 'yes\n');
  });

  await t.step('[[ ]] in if condition (false branch)', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('if [[ 1 -eq 2 ]]; then echo yes; else echo no; fi');
    assertEquals(result.exitCode, 0);
    assertEquals(result.stdout, 'no\n');
  });

  // Integration with while loop
  await t.step('[[ ]] in while condition', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('i=0; while [[ $i -lt 3 ]]; do echo $i; i=$((i+1)); done');
    assertEquals(result.stdout, '0\n1\n2\n');
  });

  // Complex expressions
  await t.step('complex expression with && and ||', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "a" == "a" && "b" == "b" || "c" == "d" ]]');
    assertEquals(result.exitCode, 0);
  });

  // Edge cases
  await t.step('standalone non-empty word is true', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ hello ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('command substitution in conditional', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ "$(echo hello)" == "hello" ]]');
    assertEquals(result.exitCode, 0);
  });

  await t.step('arithmetic expansion in conditional', async () => {
    const shell = new TestShell();
    const result = await shell.runAndCapture('[[ $((2+3)) -eq 5 ]]');
    assertEquals(result.exitCode, 0);
  });
});

Deno.test('[[ ]] patterns and regular expressions as bash reads them', async (t) => {
  const run = async (script: string) => (await new TestShell().runAndCapture(script)).stdout;

  await t.step('quoted parts of a pattern match literally', async () => {
    assertEquals(
      await run('[[ "a*b" == "a*"b ]] && echo y; [[ axb == "a*"b ]] || echo n; p="a*"; [[ axb == $p ]] && echo y2; [[ axb == "$p" ]] || echo n2'),
      'y\nn\ny2\nn2\n',
    );
  });

  await t.step('extended patterns', async () => {
    assertEquals(await run('[[ foo.h == *.@(c|h) ]] && echo y; [[ abc != !(x*) ]] || echo y2'), 'y\ny2\n');
  });

  await t.step('=~ expands its variables and quotes what was quoted', async () => {
    assertEquals(await run('re="^a(b)"; [[ abc =~ $re ]] && echo "${BASH_REMATCH[1]}"; [[ abc =~ "a.c" ]] || echo literal'), 'b\nliteral\n');
  });

  await t.step('=~ knows POSIX classes', async () => {
    assertEquals(await run('[[ 1a =~ ^[[:digit:]]+[^[:space:]]$ ]] && echo y'), 'y\n');
  });
});

Deno.test('[[ ]] expands its words fully', async () => {
  const shell = new TestShell();
  const result = await shell.runAndCapture(
    'a=(x y); s=abc; [[ ${u:-d} == d ]] && echo 1; [[ ${a[1]} == y ]] && echo 2; [[ ${#s} == 3 ]] && echo 3; [[ ${s#a} == bc ]] && echo 4; [[ "${a[*]}" == "x y" ]] && echo 5',
  );
  assertEquals(result.stdout, '1\n2\n3\n4\n5\n');
});

Deno.test('[[ =~ ]] as bash reads the expression', async () => {
  const shell = new TestShell();
  const result = await shell.runAndCapture(
    `[[ abc =~ (b)c ]]; [[ x =~ y ]]; echo "[\${BASH_REMATCH[1]}]"; v="one two buckle"; [[ \${v} =~ (one two) ]] && echo m; [[ "\\\\" =~ [\\\\] ]] && echo b; [[ ']' =~ [']'] ]] && echo q; [[ "\\\\" =~ [^]"."] ]] && echo n`,
  );
  assertEquals(result.stdout, '[]\nm\nb\nq\nn\n');
});

Deno.test('[[ ]] file tests ask the host, as test does', async (t) => {
  class AskedShell extends TestShell {
    asked: string[] = [];

    override async testPath(ctx: Parameters<TestShell['testPath']>[0], path: string, op: string, other?: string): Promise<boolean> {
      this.asked.push([op, path, other].filter((part) => part !== undefined).join(' '));
      return op === 'FD_IS_TERMINAL' ? await (path === '1') : await super.testPath(ctx, path, op);
    }
  }

  await t.step('-e, -a and -f', async () => {
    const shell = new AskedShell();
    assertEquals((await shell.runAndCapture('[[ -e / ]] && [[ -a / ]] && ! [[ -f /nothing ]]')).exitCode, 0);
    assertEquals(shell.asked, ['EXISTS /', 'EXISTS /', 'REGULAR_FILE /nothing']);
  });

  await t.step('-t takes a descriptor number, spaces around it allowed, and is false of anything else', async () => {
    const shell = new AskedShell();
    const result = await shell.runAndCapture('[[ -t 1 ]]; echo $?; [[ -t " 1 " ]]; echo $?; [[ -t 2 ]]; echo $?; [[ -t one ]]; echo $?');
    assertEquals(result.stdout, '0\n0\n1\n1\n');
    assertEquals(shell.asked, ['FD_IS_TERMINAL 1', 'FD_IS_TERMINAL 1', 'FD_IS_TERMINAL 2']);
  });

  await t.step('-nt, -ot and -ef', async () => {
    const shell = new AskedShell();
    await shell.runAndCapture('[[ a -nt b ]]; [[ a -ot b ]]; [[ a -ef b ]]');
    assertEquals(shell.asked, ['NEWER_THAN a b', 'OLDER_THAN a b', 'SAME_DEVICE_AND_INODE a b']);
  });
});

Deno.test('a file test the host cannot answer is an error of its one command', async (t) => {
  class FailingShell extends TestShell {
    override async testPath(ctx: Parameters<TestShell['testPath']>[0], path: string, op: string): Promise<boolean> {
      if (path.startsWith('/broken')) throw new Error('connection terminated');
      return await super.testPath(ctx, path, op);
    }
  }
  const run = (script: string) => new FailingShell().runAndCapture(script);

  await t.step('[[ ]] is 2, negated or not, and the script goes on', async () => {
    const result = await run('[[ -e /broken ]]; echo $?; [[ ! -e /broken ]]; echo $?; [[ -e /broken || -e / ]] || echo no; [[ /broken -nt / ]]; echo $?');
    assertEquals(result.stdout, '2\n2\nno\n2\n');
    assertEquals(result.stderr, '[[: /broken: connection terminated\n'.repeat(4));
  });

  await t.step('cd and pushd are 1, and stay where they are', async () => {
    const result = await run('cd /; cd /broken; echo $? $PWD; pushd /broken; echo $? $PWD');
    assertEquals(result.stdout, '1 /\n1 /\n');
    assertEquals(result.stderr.split('connection terminated').length, 3);
  });

  await t.step('a pattern matches nothing there', async () => {
    assertEquals((await run('echo /broken*/x; echo on')).stdout, '/broken*/x\non\n');
  });
});
