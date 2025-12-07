import { Repository } from 'typeorm';
import { MatriculaAluno } from './matricula.entity';
import { Aluno } from '../aluno/aluno.entity';
import { Turma } from '../turma/turma.entity';
import { PreRequisito } from '../prerequisito/prerequisito.entity';
import { SituacaoMatricula } from './enum/situacao-matricula.enum';
export declare class MatriculaService {
    private repo;
    private alunoRepo;
    private turmaRepo;
    private preRepo;
    constructor(repo: Repository<MatriculaAluno>, alunoRepo: Repository<Aluno>, turmaRepo: Repository<Turma>, preRepo: Repository<PreRequisito>);
    atualizaMatriculaDisciplina(alunoId: number, turmaId: number, situacao: SituacaoMatricula): Promise<void>;
    matricular(alunoId: number, turmaId: number): Promise<MatriculaAluno>;
    listPorAluno(alunoId: number): Promise<MatriculaAluno[]>;
}
