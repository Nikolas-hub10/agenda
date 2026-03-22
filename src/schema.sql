-- MariaDB Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema agendacontatos
-- -----------------------------------------------------

DROP SCHEMA IF EXISTS `agendacontatos`;

CREATE SCHEMA IF NOT EXISTS `agendacontatos` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `agendacontatos`;

-- -----------------------------------------------------
-- Table `agendacontatos`.`usuario`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `agendacontatos`.`contato`;
DROP TABLE IF EXISTS `agendacontatos`.`usuario`;

CREATE TABLE IF NOT EXISTS `agendacontatos`.`usuario` (
  `idusuario` INT(11) NOT NULL AUTO_INCREMENT,
  `nomeusuario` VARCHAR(150) NOT NULL,
  `emailusuario` VARCHAR(150) NOT NULL UNIQUE,
  `usuariosenha` VARCHAR(255) NOT NULL,
  `data_criacao` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `data_atualizacao` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`idusuario`),
  INDEX `idx_email` (`emailusuario` ASC)
)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `agendacontatos`.`contato`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `agendacontatos`.`contato` (
  `idcontato` INT(11) NOT NULL AUTO_INCREMENT,
  `nomecontato` VARCHAR(150) NOT NULL,
  `telefonecontato` VARCHAR(20) NULL,
  `emailcontato` VARCHAR(150) NULL,
  `enderecocontato` VARCHAR(255) NULL,
  `usuario_idusuario` INT(11) NOT NULL,
  `data_criacao` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `data_atualizacao` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`idcontato`),
  INDEX `fk_contato_usuario_idx` (`usuario_idusuario` ASC),
  INDEX `idx_nome` (`nomecontato` ASC),
  CONSTRAINT `fk_contato_usuario`
    FOREIGN KEY (`usuario_idusuario`)
    REFERENCES `agendacontatos`.`usuario` (`idusuario`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;