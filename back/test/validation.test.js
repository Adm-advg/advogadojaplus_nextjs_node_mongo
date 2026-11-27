const test=require('node:test'),assert=require('node:assert/strict'),{validCpf,register,password}=require('../src/utils/validation');
test('CPF: dígitos verificadores e repetição',()=>{assert.equal(validCpf('52998224725'),true);assert.equal(validCpf('11111111111'),false);assert.equal(validCpf('52998224726'),false)});
test('cadastro administrativo público não permitido',()=>assert.equal(register.safeParse({accountType:'administrador'}).success,false));
test('senha: mínimo e limite bcrypt em bytes',()=>{assert.equal(password.safeParse('1234567').success,false);assert.equal(password.safeParse('a'.repeat(73)).success,false);assert.equal(password.safeParse('SenhaTeste123!').success,true)});
