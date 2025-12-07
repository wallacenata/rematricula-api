"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDisciplinaDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_disciplina_dto_1 = require("./create-disciplina.dto");
class UpdateDisciplinaDto extends (0, swagger_1.PartialType)(create_disciplina_dto_1.CreateDisciplinaDto) {
}
exports.UpdateDisciplinaDto = UpdateDisciplinaDto;
//# sourceMappingURL=update-disciplina.dto.js.map