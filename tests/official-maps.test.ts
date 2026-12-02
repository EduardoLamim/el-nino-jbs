import {expect,it} from 'vitest';
import {existsSync, readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
it('preserva o mapa de equipamentos homologado sem recompressão',()=>{
for(const [file,hash] of [
['operacoes-posicionamento-equipamentos.png','1abf53162582bc9aabb19bbeca90f74ba28eb10fb521b3e793b4c4225592a4aa']]) expect(createHash('sha256').update(readFileSync('public/assets/'+file)).digest('hex')).toBe(hash);
});

it('não publica a imagem da hierarquia',()=>{expect(existsSync('public/assets/fluxo-acionamento-el-nino.png')).toBe(false);});
