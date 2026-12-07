// Generated from Lean compiler IR by formal/ExportBrowser.lean.
"use strict";
(() => {
const code = Object.create(null);
const tag = x => Array.isArray(x) ? x[0] : x;
function partial(fn, captured) {
  return (...args) => {
    const all = captured.concat(args);
    if (all.length < fn.length) return partial(fn, all);
    const value = fn(...all.slice(0, fn.length));
    return all.length === fn.length ? value : value(...all.slice(fn.length));
  };
}
code["Katazume.Reference.verdict"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_3, x_4);
  switch (tag(x_5)) {
  case 0: {
    const x_6 = code["Katazume.accept"](x_1, x_2, x_3, x_4);
    switch (tag(x_6)) {
    case 0: {
      const x_7 = 0;
      return x_7;
    }
    case 1: {
      const x_8 = code["Katazume.Reference.verdict._closed_0"]();
      return x_8;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_9 = x_5[1];
    function block_10(x_11, x_12) {
      function block_13(x_14) {
        return x_14;
      }
      switch (tag(x_12)) {
      case 0: {
        return block_13(x_11);
      }
      case 1: {
        const x_15 = [1, x_9];
        return block_13(x_15);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_16 = 1;
    switch (tag(x_16)) {
    case 0: {
      return block_10(x_5, x_16);
    }
    case 1: {
      return block_10(0, x_16);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Reference.0.Katazume.Reference.classify"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_3)) {
  case 14: {
    switch (tag(x_4)) {
    case 6: {
      const x_5 = x_3[1];
      const x_6 = x_4[2];
      const x_7 = 1;
      const x_8 = code["Nat.add"](x_1, x_7);
      const x_9 = 0;
      const x_10 = code["List.mapTR.loop._at_.Katazume.infer.spec_0"](x_1, x_2, x_9);
      const x_11 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_8, x_10, x_5, x_6);
      switch (tag(x_11)) {
      case 0: {
        return x_11;
      }
      case 1: {
        const x_12 = x_11[1];
        function block_13(x_14, x_15) {
          function block_16(x_17) {
            return x_17;
          }
          switch (tag(x_15)) {
          case 0: {
            return block_16(x_14);
          }
          case 1: {
            const x_18 = [1, x_12];
            return block_16(x_18);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_19 = 1;
        switch (tag(x_19)) {
        case 0: {
          return block_13(x_11, x_19);
        }
        case 1: {
          return block_13(0, x_19);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_20 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
      return x_20;
    }
    }
    throw Error('Invalid constructor');
  }
  case 15: {
    const x_21 = x_3[1];
    const x_22 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_21);
    switch (tag(x_22)) {
    case 0: {
      const x_23 = code["_private.Katazume.Reference.0.Katazume.Reference.tryConstraints"](x_1, x_2, x_3, x_4);
      return x_23;
    }
    case 1: {
      const x_24 = x_22[1];
      const x_25 = code["Katazume.infer"](x_1, x_2, x_24);
      switch (tag(x_25)) {
      case 0: {
        const x_26 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
        return x_26;
      }
      case 1: {
        const x_27 = x_25[1];
        function block_28(x_29, x_30) {
          switch (tag(x_27)) {
          case 6: {
            const x_31 = x_27[2];
            const x_32 = code["Katazume.Ty.decideInstance"](x_1, x_31, x_4);
            const x_33 = x_32;
            function block_34(x_35) {
              return x_35;
            }
            switch (tag(x_30)) {
            case 0: {
              x_29[1] = x_33;
              return block_34(x_29);
            }
            case 1: {
              const x_36 = [1, x_33];
              return block_34(x_36);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_37 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
            return x_37;
          }
          }
          throw Error('Invalid constructor');
        }
        const x_38 = 1;
        switch (tag(x_38)) {
        case 0: {
          return block_28(x_25, x_38);
        }
        case 1: {
          return block_28(0, x_38);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 13: {
    const x_39 = x_3[1];
    const x_40 = code["_private.Katazume.Reference.0.Katazume.Reference.classify._closed_0"]();
    const x_41 = [0, x_1, x_40];
    const x_42 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_39, x_41);
    switch (tag(x_42)) {
    case 0: {
      return x_42;
    }
    case 1: {
      const x_43 = x_42[1];
      function block_44(x_45, x_46) {
        function block_47(x_48) {
          return x_48;
        }
        switch (tag(x_46)) {
        case 0: {
          return block_47(x_45);
        }
        case 1: {
          const x_49 = [1, x_43];
          return block_47(x_49);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_50 = 1;
      switch (tag(x_50)) {
      case 0: {
        return block_44(x_42, x_50);
      }
      case 1: {
        return block_44(0, x_50);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    switch (tag(x_4)) {
    case 2: {
      const x_51 = x_3[1];
      const x_52 = x_4[2];
      const x_53 = x_4[3];
      const x_54 = [1, x_52, x_2];
      const x_55 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_54, x_51, x_53);
      switch (tag(x_55)) {
      case 0: {
        return x_55;
      }
      case 1: {
        const x_56 = x_55[1];
        function block_57(x_58, x_59) {
          function block_60(x_61) {
            return x_61;
          }
          switch (tag(x_59)) {
          case 0: {
            return block_60(x_58);
          }
          case 1: {
            const x_62 = [1, x_56];
            return block_60(x_62);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_63 = 1;
        switch (tag(x_63)) {
        case 0: {
          return block_57(x_55, x_63);
        }
        case 1: {
          return block_57(0, x_63);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_64 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
      return x_64;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    switch (tag(x_4)) {
    case 3: {
      const x_65 = x_3[1];
      const x_66 = x_3[2];
      const x_67 = x_4[2];
      const x_68 = x_4[3];
      const x_69 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_65, x_67);
      const x_70 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_66, x_68);
      const x_71 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg"](x_69, x_70);
      switch (tag(x_71)) {
      case 0: {
        return x_71;
      }
      case 1: {
        const x_72 = x_71[1];
        function block_73(x_74, x_75) {
          function block_76(x_77) {
            return x_77;
          }
          switch (tag(x_75)) {
          case 0: {
            return block_76(x_74);
          }
          case 1: {
            const x_78 = [1, x_72];
            return block_76(x_78);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_79 = 1;
        switch (tag(x_79)) {
        case 0: {
          return block_73(x_71, x_79);
        }
        case 1: {
          return block_73(0, x_79);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_80 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
      return x_80;
    }
    }
    throw Error('Invalid constructor');
  }
  case 9: {
    switch (tag(x_4)) {
    case 5: {
      const x_81 = x_3[1];
      const x_82 = x_4[2];
      const x_83 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_81, x_82);
      switch (tag(x_83)) {
      case 0: {
        return x_83;
      }
      case 1: {
        const x_84 = x_83[1];
        function block_85(x_86, x_87) {
          function block_88(x_89) {
            return x_89;
          }
          switch (tag(x_87)) {
          case 0: {
            return block_88(x_86);
          }
          case 1: {
            const x_90 = [1, x_84];
            return block_88(x_90);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_91 = 1;
        switch (tag(x_91)) {
        case 0: {
          return block_85(x_83, x_91);
        }
        case 1: {
          return block_85(0, x_91);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_92 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
      return x_92;
    }
    }
    throw Error('Invalid constructor');
  }
  case 10: {
    switch (tag(x_4)) {
    case 5: {
      const x_93 = x_3[1];
      const x_94 = x_4[3];
      const x_95 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_93, x_94);
      switch (tag(x_95)) {
      case 0: {
        return x_95;
      }
      case 1: {
        const x_96 = x_95[1];
        function block_97(x_98, x_99) {
          function block_100(x_101) {
            return x_101;
          }
          switch (tag(x_99)) {
          case 0: {
            return block_100(x_98);
          }
          case 1: {
            const x_102 = [1, x_96];
            return block_100(x_102);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_103 = 1;
        switch (tag(x_103)) {
        case 0: {
          return block_97(x_95, x_103);
        }
        case 1: {
          return block_97(0, x_103);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_104 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
      return x_104;
    }
    }
    throw Error('Invalid constructor');
  }
  case 11: {
    const x_105 = x_3[1];
    const x_106 = x_3[2];
    const x_107 = x_3[3];
    const x_108 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_105);
    switch (tag(x_108)) {
    case 0: {
      const x_109 = code["_private.Katazume.Reference.0.Katazume.Reference.tryConstraints"](x_1, x_2, x_3, x_4);
      return x_109;
    }
    case 1: {
      function block_110(x_111, x_112) {
        const x_113 = x_108[1];
        const x_114 = code["Katazume.infer"](x_1, x_2, x_113);
        switch (tag(x_114)) {
        case 0: {
          const x_115 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
          return x_115;
        }
        case 1: {
          const x_116 = x_114[1];
          switch (tag(x_116)) {
          case 5: {
            const x_117 = x_116[2];
            const x_118 = x_116[3];
            function block_119(x_120, x_121) {
              function block_122(x_123) {
                const x_124 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_106, x_123);
                function block_125(x_126) {
                  const x_127 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_107, x_126);
                  const x_128 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg"](x_124, x_127);
                  switch (tag(x_128)) {
                  case 0: {
                    return x_128;
                  }
                  case 1: {
                    const x_129 = x_128[1];
                    function block_130(x_131, x_132) {
                      function block_133(x_134) {
                        return x_134;
                      }
                      switch (tag(x_132)) {
                      case 0: {
                        return block_133(x_131);
                      }
                      case 1: {
                        const x_135 = [1, x_129];
                        return block_133(x_135);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_136 = 1;
                    switch (tag(x_136)) {
                    case 0: {
                      return block_130(x_128, x_136);
                    }
                    case 1: {
                      return block_130(0, x_136);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_112)) {
                case 0: {
                  x_111[0] = 2;
                  x_111[3] = x_4;
                  x_111[2] = x_118;
                  x_111[1] = x_1;
                  return block_125(x_111);
                }
                case 1: {
                  const x_137 = [2, x_1, x_118, x_4];
                  return block_125(x_137);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_121)) {
              case 0: {
                x_120[0] = 2;
                x_120[3] = x_4;
                x_120[1] = x_1;
                return block_122(x_120);
              }
              case 1: {
                const x_138 = [2, x_1, x_117, x_4];
                return block_122(x_138);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_139 = 1;
            switch (tag(x_139)) {
            case 0: {
              const x_140 = x_116[1];
              return block_119(x_116, x_139);
            }
            case 1: {
              return block_119(0, x_139);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_141 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
            return x_141;
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_142 = 1;
      switch (tag(x_142)) {
      case 0: {
        const x_143 = x_3[3];
        const x_144 = x_3[2];
        const x_145 = x_3[1];
        return block_110(x_3, x_142);
      }
      case 1: {
        return block_110(0, x_142);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_146 = x_3[1];
    const x_147 = x_3[2];
    const x_148 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_146);
    switch (tag(x_148)) {
    case 0: {
      const x_149 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_147);
      switch (tag(x_149)) {
      case 0: {
        const x_150 = code["_private.Katazume.Reference.0.Katazume.Reference.tryConstraints"](x_1, x_2, x_3, x_4);
        return x_150;
      }
      case 1: {
        const x_151 = x_149[1];
        const x_152 = code["Katazume.infer"](x_1, x_2, x_151);
        switch (tag(x_152)) {
        case 0: {
          const x_153 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
          return x_153;
        }
        case 1: {
          const x_154 = x_152[1];
          const x_155 = [2, x_1, x_154, x_4];
          const x_156 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_146, x_155);
          switch (tag(x_156)) {
          case 0: {
            switch (tag(x_156)) {
            case 0: {
              const x_157 = code["_private.Katazume.Reference.0.Katazume.Reference.tryConstraints"](x_1, x_2, x_3, x_4);
              return x_157;
            }
            case 1: {
              return x_156;
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            const x_158 = x_156[1];
            function block_159(x_160, x_161) {
              function block_162(x_163) {
                return x_163;
              }
              switch (tag(x_161)) {
              case 0: {
                return block_162(x_160);
              }
              case 1: {
                const x_164 = [1, x_158];
                return block_162(x_164);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_165 = 1;
            switch (tag(x_165)) {
            case 0: {
              return block_159(x_156, x_165);
            }
            case 1: {
              return block_159(0, x_165);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    case 1: {
      const x_166 = x_148[1];
      const x_167 = code["Katazume.infer"](x_1, x_2, x_166);
      switch (tag(x_167)) {
      case 0: {
        const x_168 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
        return x_168;
      }
      case 1: {
        const x_169 = x_167[1];
        function block_170(x_171, x_172) {
          switch (tag(x_169)) {
          case 2: {
            const x_173 = x_169[2];
            const x_174 = x_169[3];
            const x_175 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_174, x_4);
            switch (tag(x_175)) {
            case 0: {
              const x_176 = x_175;
              function block_177(x_178) {
                return x_178;
              }
              switch (tag(x_172)) {
              case 0: {
                x_171[1] = x_176;
                return block_177(x_171);
              }
              case 1: {
                const x_179 = [1, x_176];
                return block_177(x_179);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              const x_180 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_1, x_2, x_147, x_173);
              switch (tag(x_180)) {
              case 0: {
                return x_180;
              }
              case 1: {
                const x_181 = x_180[1];
                function block_182(x_183, x_184) {
                  function block_185(x_186) {
                    return x_186;
                  }
                  switch (tag(x_184)) {
                  case 0: {
                    return block_185(x_183);
                  }
                  case 1: {
                    const x_187 = [1, x_181];
                    return block_185(x_187);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_188 = 1;
                switch (tag(x_188)) {
                case 0: {
                  return block_182(x_180, x_188);
                }
                case 1: {
                  return block_182(0, x_188);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_189 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
            return x_189;
          }
          }
          throw Error('Invalid constructor');
        }
        const x_190 = 1;
        switch (tag(x_190)) {
        case 0: {
          return block_170(x_167, x_190);
        }
        case 1: {
          return block_170(0, x_190);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    const x_191 = x_3[1];
    const x_192 = x_3[2];
    const x_193 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_191);
    switch (tag(x_193)) {
    case 0: {
      const x_194 = 0;
      return x_194;
    }
    case 1: {
      const x_195 = x_193[1];
      const x_196 = code["Katazume.infer"](x_1, x_2, x_195);
      switch (tag(x_196)) {
      case 0: {
        const x_197 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
        return x_197;
      }
      case 1: {
        const x_198 = x_196[1];
        switch (tag(x_198)) {
        case 4: {
          const x_199 = x_198[2];
          const x_200 = 1;
          const x_201 = code["Nat.add"](x_1, x_200);
          const x_202 = 0;
          const x_203 = code["List.mapTR.loop._at_.Katazume.infer.spec_0"](x_1, x_2, x_202);
          const x_204 = code["Katazume.Ty.weaken"](x_1, x_4);
          const x_205 = [2, x_201, x_199, x_204];
          const x_206 = code["_private.Katazume.Reference.0.Katazume.Reference.classify"](x_201, x_203, x_192, x_205);
          switch (tag(x_206)) {
          case 0: {
            return x_206;
          }
          case 1: {
            const x_207 = x_206[1];
            function block_208(x_209, x_210) {
              function block_211(x_212) {
                return x_212;
              }
              switch (tag(x_210)) {
              case 0: {
                return block_211(x_209);
              }
              case 1: {
                const x_213 = [1, x_207];
                return block_211(x_213);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_214 = 1;
            switch (tag(x_214)) {
            case 0: {
              return block_208(x_206, x_214);
            }
            case 1: {
              return block_208(0, x_214);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_215 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
          return x_215;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    switch (tag(x_4)) {
    case 4: {
      const x_216 = x_3[1];
      const x_217 = x_4[2];
      function block_218(x_219, x_220) {
        const x_221 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_216);
        switch (tag(x_221)) {
        case 0: {
          function block_222(x_223) {
            const x_224 = code["_private.Katazume.Reference.0.Katazume.Reference.tryConstraints"](x_1, x_2, x_3, x_223);
            return x_224;
          }
          switch (tag(x_220)) {
          case 0: {
            x_219[1] = x_1;
            return block_222(x_219);
          }
          case 1: {
            const x_225 = [4, x_1, x_217];
            return block_222(x_225);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          const x_226 = x_221[1];
          function block_227(x_228, x_229) {
            const x_230 = code["_private.Katazume.Reference.0.Katazume.Reference.checkRigidPack._redArg"](x_1, x_226, x_2, x_217);
            const x_231 = x_230;
            function block_232(x_233) {
              return x_233;
            }
            switch (tag(x_229)) {
            case 0: {
              x_228[1] = x_231;
              return block_232(x_228);
            }
            case 1: {
              const x_234 = [1, x_231];
              return block_232(x_234);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_235 = 1;
          switch (tag(x_235)) {
          case 0: {
            return block_227(x_221, x_235);
          }
          case 1: {
            return block_227(0, x_235);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_236 = 1;
      switch (tag(x_236)) {
      case 0: {
        const x_237 = x_4[1];
        return block_218(x_4, x_236);
      }
      case 1: {
        return block_218(0, x_236);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_238 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
      return x_238;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_239 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_3);
    switch (tag(x_239)) {
    case 0: {
      const x_240 = code["_private.Katazume.Reference.0.Katazume.Reference.tryConstraints"](x_1, x_2, x_3, x_4);
      return x_240;
    }
    case 1: {
      const x_241 = x_239[1];
      function block_242(x_243, x_244) {
        const x_245 = partial(code["Katazume.instDecidableEqTy._boxed"], [x_1]);
        const x_246 = code["Katazume.infer"](x_1, x_2, x_241);
        function block_247(x_248) {
          const x_249 = code["Option.instDecidableEq._redArg"](x_245, x_246, x_248);
          const x_250 = x_249;
          const x_251 = [1, x_250];
          return x_251;
        }
        switch (tag(x_244)) {
        case 0: {
          x_243[1] = x_4;
          return block_247(x_243);
        }
        case 1: {
          const x_252 = [1, x_4];
          return block_247(x_252);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_253 = 1;
      switch (tag(x_253)) {
      case 0: {
        return block_242(x_239, x_253);
      }
      case 1: {
        return block_242(0, x_253);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Nat.add"] = (a, b) => a + b;
code["List.mapTR.loop._at_.Katazume.infer.spec_0"] = function(x_1, x_2, x_3) {
  switch (tag(x_2)) {
  case 0: {
    const x_4 = code["List.reverse._redArg"](x_3);
    return x_4;
  }
  case 1: {
    const x_5 = x_2[1];
    const x_6 = x_2[2];
    function block_7(x_8, x_9) {
      const x_10 = code["Katazume.Ty.weaken"](x_1, x_5);
      function block_11(x_12) {
        const x_13 = code["List.mapTR.loop._at_.Katazume.infer.spec_0"](x_1, x_6, x_12);
        return x_13;
      }
      switch (tag(x_9)) {
      case 0: {
        x_8[2] = x_3;
        x_8[1] = x_10;
        return block_11(x_8);
      }
      case 1: {
        const x_14 = [1, x_10, x_3];
        return block_11(x_14);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_15 = 1;
    switch (tag(x_15)) {
    case 0: {
      return block_7(x_2, x_15);
    }
    case 1: {
      return block_7(0, x_15);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["List.reverse._redArg"] = function(x_1) {
  const x_2 = 0;
  const x_3 = code["List.reverseAux._redArg"](x_1, x_2);
  return x_3;
};
code["List.reverseAux._redArg"] = function(x_1, x_2) {
  switch (tag(x_1)) {
  case 0: {
    return x_2;
  }
  case 1: {
    const x_3 = x_1[1];
    const x_4 = x_1[2];
    function block_5(x_6, x_7) {
      function block_8(x_9) {
        const x_10 = code["List.reverseAux._redArg"](x_4, x_9);
        return x_10;
      }
      switch (tag(x_7)) {
      case 0: {
        x_6[2] = x_2;
        return block_8(x_6);
      }
      case 1: {
        const x_11 = [1, x_3, x_2];
        return block_8(x_11);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_12 = 1;
    switch (tag(x_12)) {
    case 0: {
      return block_5(x_1, x_12);
    }
    case 1: {
      return block_5(0, x_12);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.weaken"] = function(x_1, x_2) {
  const x_3 = 1;
  const x_4 = code["Nat.add"](x_1, x_3);
  const x_5 = partial(code["Fin.succ._boxed"], [x_1]);
  const x_6 = code["Katazume.Ty.rename"](x_1, x_4, x_5, x_2);
  return x_6;
};
code["Fin.succ._boxed"] = function(x_1, x_2) {
  const x_3 = code["Fin.succ"](x_1, x_2);
  return x_3;
};
code["Fin.succ"] = function(x_1, x_2) {
  const x_3 = code["Fin.succ._redArg"](x_2);
  return x_3;
};
code["Fin.succ._redArg"] = function(x_1) {
  const x_2 = 1;
  const x_3 = code["Nat.add"](x_1, x_2);
  return x_3;
};
code["Katazume.Ty.rename"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_4)) {
  case 0: {
    const x_5 = x_4[2];
    function block_6(x_7, x_8) {
      function block_9(x_10) {
        return x_10;
      }
      switch (tag(x_8)) {
      case 0: {
        x_7[1] = x_2;
        return block_9(x_7);
      }
      case 1: {
        const x_11 = [0, x_2, x_5];
        return block_9(x_11);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_12 = 1;
    switch (tag(x_12)) {
    case 0: {
      const x_13 = x_4[1];
      return block_6(x_4, x_12);
    }
    case 1: {
      return block_6(0, x_12);
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_14 = x_4[2];
    function block_15(x_16, x_17) {
      const x_18 = x_3(x_14);
      function block_19(x_20) {
        return x_20;
      }
      switch (tag(x_17)) {
      case 0: {
        x_16[2] = x_18;
        x_16[1] = x_2;
        return block_19(x_16);
      }
      case 1: {
        const x_21 = [1, x_2, x_18];
        return block_19(x_21);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_22 = 1;
    switch (tag(x_22)) {
    case 0: {
      const x_23 = x_4[1];
      return block_15(x_4, x_22);
    }
    case 1: {
      return block_15(0, x_22);
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_24 = x_4[2];
    const x_25 = x_4[3];
    function block_26(x_27, x_28) {
      const x_29 = code["Katazume.Ty.rename"](x_1, x_2, x_3, x_24);
      const x_30 = code["Katazume.Ty.rename"](x_1, x_2, x_3, x_25);
      function block_31(x_32) {
        return x_32;
      }
      switch (tag(x_28)) {
      case 0: {
        x_27[3] = x_30;
        x_27[2] = x_29;
        x_27[1] = x_2;
        return block_31(x_27);
      }
      case 1: {
        const x_33 = [2, x_2, x_29, x_30];
        return block_31(x_33);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_34 = 1;
    switch (tag(x_34)) {
    case 0: {
      const x_35 = x_4[1];
      return block_26(x_4, x_34);
    }
    case 1: {
      return block_26(0, x_34);
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_36 = x_4[2];
    const x_37 = x_4[3];
    function block_38(x_39, x_40) {
      const x_41 = code["Katazume.Ty.rename"](x_1, x_2, x_3, x_36);
      const x_42 = code["Katazume.Ty.rename"](x_1, x_2, x_3, x_37);
      function block_43(x_44) {
        return x_44;
      }
      switch (tag(x_40)) {
      case 0: {
        x_39[3] = x_42;
        x_39[2] = x_41;
        x_39[1] = x_2;
        return block_43(x_39);
      }
      case 1: {
        const x_45 = [3, x_2, x_41, x_42];
        return block_43(x_45);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_46 = 1;
    switch (tag(x_46)) {
    case 0: {
      const x_47 = x_4[1];
      return block_38(x_4, x_46);
    }
    case 1: {
      return block_38(0, x_46);
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_48 = x_4[2];
    function block_49(x_50, x_51) {
      const x_52 = 1;
      const x_53 = code["Nat.add"](x_1, x_52);
      const x_54 = code["Nat.add"](x_2, x_52);
      const x_55 = partial(code["Katazume.Ty.under._boxed"], [x_1, x_2, x_3]);
      const x_56 = code["Katazume.Ty.rename"](x_53, x_54, x_55, x_48);
      function block_57(x_58) {
        return x_58;
      }
      switch (tag(x_51)) {
      case 0: {
        x_50[2] = x_56;
        x_50[1] = x_2;
        return block_57(x_50);
      }
      case 1: {
        const x_59 = [4, x_2, x_56];
        return block_57(x_59);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_60 = 1;
    switch (tag(x_60)) {
    case 0: {
      const x_61 = x_4[1];
      return block_49(x_4, x_60);
    }
    case 1: {
      return block_49(0, x_60);
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_62 = x_4[2];
    const x_63 = x_4[3];
    function block_64(x_65, x_66) {
      const x_67 = code["Katazume.Ty.rename"](x_1, x_2, x_3, x_62);
      const x_68 = code["Katazume.Ty.rename"](x_1, x_2, x_3, x_63);
      function block_69(x_70) {
        return x_70;
      }
      switch (tag(x_66)) {
      case 0: {
        x_65[3] = x_68;
        x_65[2] = x_67;
        x_65[1] = x_2;
        return block_69(x_65);
      }
      case 1: {
        const x_71 = [5, x_2, x_67, x_68];
        return block_69(x_71);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_72 = 1;
    switch (tag(x_72)) {
    case 0: {
      const x_73 = x_4[1];
      return block_64(x_4, x_72);
    }
    case 1: {
      return block_64(0, x_72);
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    const x_74 = x_4[2];
    function block_75(x_76, x_77) {
      const x_78 = 1;
      const x_79 = code["Nat.add"](x_1, x_78);
      const x_80 = code["Nat.add"](x_2, x_78);
      const x_81 = partial(code["Katazume.Ty.under._boxed"], [x_1, x_2, x_3]);
      const x_82 = code["Katazume.Ty.rename"](x_79, x_80, x_81, x_74);
      function block_83(x_84) {
        return x_84;
      }
      switch (tag(x_77)) {
      case 0: {
        x_76[2] = x_82;
        x_76[1] = x_2;
        return block_83(x_76);
      }
      case 1: {
        const x_85 = [6, x_2, x_82];
        return block_83(x_85);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_86 = 1;
    switch (tag(x_86)) {
    case 0: {
      const x_87 = x_4[1];
      return block_75(x_4, x_86);
    }
    case 1: {
      return block_75(0, x_86);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.under._boxed"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["Katazume.Ty.under"](x_1, x_2, x_3, x_4);
  return x_5;
};
code["Katazume.Ty.under"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["Katazume.Ty.under._redArg"](x_2, x_3, x_4);
  return x_5;
};
code["Katazume.Ty.under._redArg"] = function(x_1, x_2, x_3) {
  const x_4 = partial(code["Katazume.Ty.under._redArg._lam_0"], [x_2]);
  const x_5 = 1;
  const x_6 = code["Nat.add"](x_1, x_5);
  const x_7 = 0;
  const x_8 = code["Nat.mod"](x_7, x_6);
  const x_9 = code["Fin.cases._redArg"](x_8, x_4, x_3);
  return x_9;
};
code["Katazume.Ty.under._redArg._lam_0"] = function(x_1, x_2) {
  const x_3 = x_1(x_2);
  const x_4 = code["Fin.succ._redArg"](x_3);
  return x_4;
};
code["Nat.mod"] = (a, b) => b === 0 ? a : a % b;
code["Fin.cases._redArg"] = function(x_1, x_2, x_3) {
  const x_4 = partial(code["Fin.cases._redArg._lam_0._boxed"], [x_2]);
  const x_5 = code["Fin.induction.go._redArg"](x_1, x_4, x_3);
  return x_5;
};
code["Fin.cases._redArg._lam_0._boxed"] = function(x_1, x_2, x_3) {
  const x_4 = code["Fin.cases._redArg._lam_0"](x_1, x_2, x_3);
  return x_4;
};
code["Fin.cases._redArg._lam_0"] = function(x_1, x_2, x_3) {
  const x_4 = x_1(x_2);
  return x_4;
};
code["Fin.induction.go._redArg"] = function(x_1, x_2, x_3) {
  const x_4 = 0;
  const x_5 = code["Nat.decEq"](x_3, x_4);
  switch (tag(x_5)) {
  case 1: {
    return x_1;
  }
  case 0: {
    const x_6 = 1;
    const x_7 = code["Nat.sub"](x_3, x_6);
    const x_8 = code["Fin.induction.go._redArg"](x_1, x_2, x_7);
    const x_9 = x_2(x_7, x_8);
    return x_9;
  }
  }
  throw Error('Invalid constructor');
};
code["Nat.decEq"] = (a, b) => Number(a === b);
code["Nat.sub"] = (a, b) => Math.max(0, a - b);
code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"] = function() {
  const x_1 = 0;
  const x_2 = x_1;
  const x_3 = [1, x_2];
  return x_3;
};
code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 0: {
    const x_3 = x_2[1];
    function block_4(x_5, x_6) {
      const x_7 = [0, x_1, x_3];
      function block_8(x_9) {
        return x_9;
      }
      switch (tag(x_6)) {
      case 0: {
        x_5[0] = 1;
        x_5[1] = x_7;
        return block_8(x_5);
      }
      case 1: {
        const x_10 = [1, x_7];
        return block_8(x_10);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_11 = 1;
    switch (tag(x_11)) {
    case 0: {
      return block_4(x_2, x_11);
    }
    case 1: {
      return block_4(0, x_11);
    }
    }
    throw Error('Invalid constructor');
  }
  case 12: {
    const x_12 = [11, x_1];
    const x_13 = [1, x_12];
    return x_13;
  }
  case 2: {
    const x_14 = x_2[1];
    const x_15 = x_2[2];
    const x_16 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_14);
    switch (tag(x_16)) {
    case 0: {
      return x_16;
    }
    case 1: {
      const x_17 = x_16[1];
      const x_18 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_15);
      switch (tag(x_18)) {
      case 0: {
        return x_18;
      }
      case 1: {
        const x_19 = x_18[1];
        function block_20(x_21, x_22) {
          const x_23 = [2, x_1, x_17, x_19];
          function block_24(x_25) {
            return x_25;
          }
          switch (tag(x_22)) {
          case 0: {
            x_21[1] = x_23;
            return block_24(x_21);
          }
          case 1: {
            const x_26 = [1, x_23];
            return block_24(x_26);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_27 = 1;
        switch (tag(x_27)) {
        case 0: {
          return block_20(x_18, x_27);
        }
        case 1: {
          return block_20(0, x_27);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_28 = x_2[1];
    const x_29 = x_2[2];
    const x_30 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_28);
    switch (tag(x_30)) {
    case 0: {
      return x_30;
    }
    case 1: {
      const x_31 = x_30[1];
      const x_32 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_29);
      switch (tag(x_32)) {
      case 0: {
        return x_32;
      }
      case 1: {
        const x_33 = x_32[1];
        function block_34(x_35, x_36) {
          const x_37 = [3, x_1, x_31, x_33];
          function block_38(x_39) {
            return x_39;
          }
          switch (tag(x_36)) {
          case 0: {
            x_35[1] = x_37;
            return block_38(x_35);
          }
          case 1: {
            const x_40 = [1, x_37];
            return block_38(x_40);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_41 = 1;
        switch (tag(x_41)) {
        case 0: {
          return block_34(x_32, x_41);
        }
        case 1: {
          return block_34(0, x_41);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_42 = x_2[1];
    const x_43 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_42);
    switch (tag(x_43)) {
    case 0: {
      return x_43;
    }
    case 1: {
      const x_44 = x_43[1];
      function block_45(x_46, x_47) {
        const x_48 = [4, x_1, x_44];
        function block_49(x_50) {
          return x_50;
        }
        switch (tag(x_47)) {
        case 0: {
          x_46[1] = x_48;
          return block_49(x_46);
        }
        case 1: {
          const x_51 = [1, x_48];
          return block_49(x_51);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_52 = 1;
      switch (tag(x_52)) {
      case 0: {
        return block_45(x_43, x_52);
      }
      case 1: {
        return block_45(0, x_52);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_53 = x_2[1];
    const x_54 = code["_private.Katazume.Reference.0.Katazume.Reference.readRigid"](x_1, x_53);
    switch (tag(x_54)) {
    case 0: {
      return x_54;
    }
    case 1: {
      const x_55 = x_54[1];
      function block_56(x_57, x_58) {
        const x_59 = [5, x_1, x_55];
        function block_60(x_61) {
          return x_61;
        }
        switch (tag(x_58)) {
        case 0: {
          x_57[1] = x_59;
          return block_60(x_57);
        }
        case 1: {
          const x_62 = [1, x_59];
          return block_60(x_62);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_63 = 1;
      switch (tag(x_63)) {
      case 0: {
        return block_56(x_54, x_63);
      }
      case 1: {
        return block_56(0, x_63);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_64 = 0;
    return x_64;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Reference.0.Katazume.Reference.tryConstraints"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["Katazume.ConstraintPreview.propose"](x_1, x_2, x_3, x_4);
  switch (tag(x_5)) {
  case 0: {
    const x_6 = 0;
    return x_6;
  }
  case 1: {
    const x_7 = x_5[1];
    function block_8(x_9, x_10) {
      const x_11 = code["Katazume.erase"](x_1, x_7);
      const x_12 = code["Katazume.instDecidableEqDraft.decEq"](x_11, x_3);
      switch (tag(x_12)) {
      case 0: {
        const x_13 = 0;
        return x_13;
      }
      case 1: {
        const x_14 = partial(code["Katazume.instDecidableEqTy._boxed"], [x_1]);
        const x_15 = code["Katazume.infer"](x_1, x_2, x_7);
        function block_16(x_17) {
          const x_18 = code["Option.instDecidableEq._redArg"](x_14, x_15, x_17);
          switch (tag(x_18)) {
          case 0: {
            const x_19 = 0;
            return x_19;
          }
          case 1: {
            const x_20 = x_18;
            const x_21 = [1, x_20];
            return x_21;
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_10)) {
        case 0: {
          x_9[1] = x_4;
          return block_16(x_9);
        }
        case 1: {
          const x_22 = [1, x_4];
          return block_16(x_22);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_23 = 1;
    switch (tag(x_23)) {
    case 0: {
      return block_8(x_5, x_23);
    }
    case 1: {
      return block_8(0, x_23);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.ConstraintPreview.propose"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints"](x_1, x_2, x_3, x_4);
  switch (tag(x_5)) {
  case 0: {
    const x_6 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeElimination"](x_1, x_2, x_3, x_4);
    return x_6;
  }
  case 1: {
    return x_5;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints"] = function(x_1, x_2, x_3, x_4) {
  function block_5(x_6, x_7) {
    const x_8 = x_7[2];
    const x_9 = 2048;
    const x_10 = 0;
    const x_11 = code["Katazume.Constraints.solve"](x_1, x_9, x_10, x_8);
    switch (tag(x_11)) {
    case 0: {
      const x_12 = 0;
      return x_12;
    }
    case 1: {
      const x_13 = x_11[1];
      const x_14 = x_6(x_13);
      return x_14;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_15(x_16) {
    switch (tag(x_16)) {
    case 0: {
      const x_17 = 0;
      return x_17;
    }
    case 1: {
      const x_18 = x_16[1];
      const x_19 = x_18[1];
      const x_20 = x_18[2];
      return block_5(x_19, x_20);
    }
    }
    throw Error('Invalid constructor');
  }
  const x_21 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._closed_0"]();
  switch (tag(x_3)) {
  case 6: {
    switch (tag(x_4)) {
    case 4: {
      const x_22 = x_3[1];
      const x_23 = x_4[2];
      const x_24 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._closed_1"]();
      const x_25 = x_24[1];
      const x_26 = x_25[1];
      const x_27 = x_25[2];
      const x_28 = code["Katazume.Constraints.openFamily"](x_1, x_26, x_23);
      switch (tag(x_28)) {
      case 1: {
        const x_29 = x_28[1];
        const x_30 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain"](x_1, x_2, x_22, x_29, x_27);
        switch (tag(x_30)) {
        case 0: {
          return block_15(x_30);
        }
        case 1: {
          const x_31 = x_30[1];
          const x_32 = x_31[1];
          const x_33 = x_31[2];
          const x_34 = partial(code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._lam_1"], [x_26, x_1, x_32, x_23]);
          return block_5(x_34, x_33);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_35 = 0;
        return x_35;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_36 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._lam_0"](x_4, x_1, x_2, x_3, x_3, x_4, x_21);
      return block_15(x_36);
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_37 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._lam_0"](x_4, x_1, x_2, x_3, x_3, x_4, x_21);
    return block_15(x_37);
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Constraints.solve"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_4)) {
  case 0: {
    const x_5 = [1, x_3];
    return x_5;
  }
  case 1: {
    const x_6 = x_4[1];
    const x_7 = x_4[2];
    const x_8 = 0;
    const x_9 = code["Nat.decEq"](x_2, x_8);
    switch (tag(x_9)) {
    case 1: {
      const x_10 = 0;
      return x_10;
    }
    case 0: {
      const x_11 = x_6[1];
      const x_12 = x_6[2];
      const x_13 = 1;
      const x_14 = code["Nat.sub"](x_2, x_13);
      const x_15 = code["Nat.add"](x_14, x_13);
      const x_16 = code["_private.Katazume.Constraints.0.Katazume.Constraints.step"](x_1, x_15, x_3, x_11, x_12, x_7);
      switch (tag(x_16)) {
      case 0: {
        const x_17 = 0;
        return x_17;
      }
      case 1: {
        const x_18 = x_16[1];
        const x_19 = x_18[1];
        const x_20 = x_18[2];
        const x_21 = code["Katazume.Constraints.solve"](x_1, x_14, x_19, x_20);
        return x_21;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Constraints.0.Katazume.Constraints.step"] = function(x_1, x_2, x_3, x_4, x_5, x_6) {
  function block_7(x_8, x_9) {
    const x_10 = code["_private.Katazume.Constraints.0.Katazume.Constraints.bind?._redArg"](x_2, x_3, x_9, x_8);
    switch (tag(x_10)) {
    case 0: {
      const x_11 = 0;
      return x_11;
    }
    case 1: {
      const x_12 = x_10[1];
      function block_13(x_14, x_15) {
        const x_16 = [0, x_12, x_6];
        function block_17(x_18) {
          return x_18;
        }
        switch (tag(x_15)) {
        case 0: {
          x_14[1] = x_16;
          return block_17(x_14);
        }
        case 1: {
          const x_19 = [1, x_16];
          return block_17(x_19);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_20 = 1;
      switch (tag(x_20)) {
      case 0: {
        return block_13(x_10, x_20);
      }
      case 1: {
        return block_13(0, x_20);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  const x_21 = code["_private.Katazume.Constraints.0.Katazume.Constraints.head?._redArg"](x_3, x_2, x_4);
  switch (tag(x_21)) {
  case 0: {
    const x_22 = 0;
    return x_22;
  }
  case 1: {
    const x_23 = x_21[1];
    const x_24 = code["_private.Katazume.Constraints.0.Katazume.Constraints.head?._redArg"](x_3, x_2, x_5);
    switch (tag(x_24)) {
    case 0: {
      const x_25 = 0;
      return x_25;
    }
    case 1: {
      switch (tag(x_23)) {
      case 0: {
        const x_26 = x_24[1];
        const x_27 = x_23[1];
        const x_28 = code["_private.Katazume.Constraints.0.Katazume.Constraints.bind?._redArg"](x_2, x_3, x_27, x_26);
        switch (tag(x_28)) {
        case 0: {
          const x_29 = 0;
          return x_29;
        }
        case 1: {
          const x_30 = x_28[1];
          function block_31(x_32, x_33) {
            const x_34 = [0, x_30, x_6];
            function block_35(x_36) {
              return x_36;
            }
            switch (tag(x_33)) {
            case 0: {
              x_32[1] = x_34;
              return block_35(x_32);
            }
            case 1: {
              const x_37 = [1, x_34];
              return block_35(x_37);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_38 = 1;
          switch (tag(x_38)) {
          case 0: {
            return block_31(x_28, x_38);
          }
          case 1: {
            return block_31(0, x_38);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        const x_39 = x_24[1];
        function block_40(x_41, x_42) {
          switch (tag(x_39)) {
          case 0: {
            const x_43 = x_23[1];
            const x_44 = x_39[1];
            function block_45(x_46, x_47) {
              function block_48(x_49) {
                return block_7(x_49, x_44);
              }
              switch (tag(x_47)) {
              case 0: {
                x_46[0] = 1;
                x_46[1] = x_43;
                return block_48(x_46);
              }
              case 1: {
                const x_50 = [1, x_43];
                return block_48(x_50);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_51 = 1;
            switch (tag(x_51)) {
            case 0: {
              return block_45(x_39, x_51);
            }
            case 1: {
              return block_45(0, x_51);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            const x_52 = x_23[1];
            const x_53 = x_39[1];
            const x_54 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_52, x_53);
            switch (tag(x_54)) {
            case 0: {
              const x_55 = 0;
              return x_55;
            }
            case 1: {
              const x_56 = [0, x_3, x_6];
              function block_57(x_58) {
                return x_58;
              }
              switch (tag(x_42)) {
              case 0: {
                x_41[1] = x_56;
                return block_57(x_41);
              }
              case 1: {
                const x_59 = [1, x_56];
                return block_57(x_59);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_60 = 0;
            return x_60;
          }
          }
          throw Error('Invalid constructor');
        }
        const x_61 = 1;
        switch (tag(x_61)) {
        case 0: {
          return block_40(x_24, x_61);
        }
        case 1: {
          return block_40(0, x_61);
        }
        }
        throw Error('Invalid constructor');
      }
      case 2: {
        const x_62 = x_24[1];
        function block_63(x_64, x_65) {
          switch (tag(x_62)) {
          case 0: {
            const x_66 = x_23[3];
            const x_67 = x_23[1];
            const x_68 = x_23[2];
            function block_69(x_70, x_71) {
              const x_72 = x_62[1];
              function block_73(x_74) {
                return block_7(x_74, x_72);
              }
              switch (tag(x_71)) {
              case 0: {
                return block_73(x_70);
              }
              case 1: {
                const x_75 = [2, x_67, x_68];
                x_75[3] = x_66;
                return block_73(x_75);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_76 = 1;
            switch (tag(x_76)) {
            case 0: {
              return block_69(x_23, x_76);
            }
            case 1: {
              return block_69(0, x_76);
            }
            }
            throw Error('Invalid constructor');
          }
          case 2: {
            const x_77 = x_23[3];
            const x_78 = x_23[1];
            const x_79 = x_23[2];
            const x_80 = x_62[3];
            const x_81 = x_62[1];
            const x_82 = x_62[2];
            const x_83 = code["Katazume.Constraints.instDecidableEqShape"](x_77, x_80);
            switch (tag(x_83)) {
            case 0: {
              const x_84 = 0;
              return x_84;
            }
            case 1: {
              const x_85 = [0, x_78, x_81];
              const x_86 = [0, x_79, x_82];
              const x_87 = [1, x_86, x_6];
              const x_88 = [1, x_85, x_87];
              const x_89 = [0, x_3, x_88];
              function block_90(x_91) {
                return x_91;
              }
              switch (tag(x_65)) {
              case 0: {
                x_64[1] = x_89;
                return block_90(x_64);
              }
              case 1: {
                const x_92 = [1, x_89];
                return block_90(x_92);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_93 = 0;
            return x_93;
          }
          }
          throw Error('Invalid constructor');
        }
        const x_94 = 1;
        switch (tag(x_94)) {
        case 0: {
          return block_63(x_24, x_94);
        }
        case 1: {
          return block_63(0, x_94);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Constraints.0.Katazume.Constraints.bind?._redArg"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["_private.Katazume.Constraints.0.Katazume.Constraints.sameUnknown._redArg"](x_3, x_4);
  switch (tag(x_5)) {
  case 0: {
    const x_6 = 0;
    const x_7 = [1, x_4, x_6];
    const x_8 = code["_private.Katazume.Constraints.0.Katazume.Constraints.avoids._redArg"](x_2, x_3, x_1, x_7, x_6);
    switch (tag(x_8)) {
    case 0: {
      const x_9 = 0;
      return x_9;
    }
    case 1: {
      const x_10 = [0, x_3, x_4];
      const x_11 = [1, x_10, x_2];
      const x_12 = [1, x_11];
      return x_12;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_13 = [1, x_2];
    return x_13;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Constraints.0.Katazume.Constraints.sameUnknown._redArg"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 0: {
    const x_3 = x_2[1];
    const x_4 = code["Nat.decEq"](x_1, x_3);
    return x_4;
  }
  default: {
    const x_5 = 0;
    return x_5;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Constraints.0.Katazume.Constraints.avoids._redArg"] = function(x_1, x_2, x_3, x_4, x_5) {
  switch (tag(x_4)) {
  case 0: {
    const x_6 = 1;
    return x_6;
  }
  case 1: {
    const x_7 = x_4[1];
    const x_8 = x_4[2];
    function block_9(x_10, x_11) {
      const x_12 = 0;
      const x_13 = code["Nat.decEq"](x_3, x_12);
      switch (tag(x_13)) {
      case 1: {
        const x_14 = 0;
        return x_14;
      }
      case 0: {
        const x_15 = 1;
        const x_16 = code["Nat.sub"](x_3, x_15);
        switch (tag(x_7)) {
        case 0: {
          const x_17 = x_7[1];
          const x_18 = code["Nat.decEq"](x_2, x_17);
          switch (tag(x_18)) {
          case 0: {
            const x_19 = code["List.elem._at_.Lean.Meta.Occurrences.contains.spec_0"](x_17, x_5);
            switch (tag(x_19)) {
            case 0: {
              const x_20 = code["List.lookup._at_._private.Katazume.Constraints.0.Katazume.Constraints.head?.spec_0._redArg"](x_17, x_1);
              switch (tag(x_20)) {
              case 0: {
                const x_21 = code["_private.Katazume.Constraints.0.Katazume.Constraints.avoids._redArg"](x_1, x_2, x_16, x_8, x_5);
                return x_21;
              }
              case 1: {
                const x_22 = x_20[1];
                function block_23(x_24) {
                  const x_25 = [1, x_17, x_5];
                  const x_26 = code["_private.Katazume.Constraints.0.Katazume.Constraints.avoids._redArg"](x_1, x_2, x_16, x_24, x_25);
                  return x_26;
                }
                switch (tag(x_11)) {
                case 0: {
                  x_10[1] = x_22;
                  return block_23(x_10);
                }
                case 1: {
                  const x_27 = [1, x_22, x_8];
                  return block_23(x_27);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              const x_28 = code["_private.Katazume.Constraints.0.Katazume.Constraints.avoids._redArg"](x_1, x_2, x_16, x_8, x_5);
              return x_28;
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            return x_13;
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          const x_29 = code["_private.Katazume.Constraints.0.Katazume.Constraints.avoids._redArg"](x_1, x_2, x_16, x_8, x_5);
          return x_29;
        }
        case 2: {
          const x_30 = x_7[1];
          const x_31 = x_7[2];
          function block_32(x_33) {
            const x_34 = [1, x_30, x_33];
            const x_35 = code["_private.Katazume.Constraints.0.Katazume.Constraints.avoids._redArg"](x_1, x_2, x_16, x_34, x_5);
            return x_35;
          }
          switch (tag(x_11)) {
          case 0: {
            x_10[1] = x_31;
            return block_32(x_10);
          }
          case 1: {
            const x_36 = [1, x_31, x_8];
            return block_32(x_36);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_37 = 1;
    switch (tag(x_37)) {
    case 0: {
      return block_9(x_4, x_37);
    }
    case 1: {
      return block_9(0, x_37);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["List.elem._at_.Lean.Meta.Occurrences.contains.spec_0"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 0: {
    const x_3 = 0;
    return x_3;
  }
  case 1: {
    const x_4 = x_2[1];
    const x_5 = x_2[2];
    const x_6 = code["Nat.decEq"](x_1, x_4);
    switch (tag(x_6)) {
    case 0: {
      const x_7 = code["List.elem._at_.Lean.Meta.Occurrences.contains.spec_0"](x_1, x_5);
      return x_7;
    }
    case 1: {
      return x_6;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["List.lookup._at_._private.Katazume.Constraints.0.Katazume.Constraints.head?.spec_0._redArg"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 0: {
    const x_3 = 0;
    return x_3;
  }
  case 1: {
    const x_4 = x_2[1];
    const x_5 = x_2[2];
    const x_6 = x_4[1];
    const x_7 = x_4[2];
    const x_8 = code["Nat.decEq"](x_1, x_6);
    switch (tag(x_8)) {
    case 0: {
      const x_9 = code["List.lookup._at_._private.Katazume.Constraints.0.Katazume.Constraints.head?.spec_0._redArg"](x_1, x_5);
      return x_9;
    }
    case 1: {
      const x_10 = [1, x_7];
      return x_10;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Constraints.0.Katazume.Constraints.head?._redArg"] = function(x_1, x_2, x_3) {
  const x_4 = 0;
  const x_5 = code["Nat.decEq"](x_2, x_4);
  switch (tag(x_5)) {
  case 1: {
    const x_6 = 0;
    return x_6;
  }
  case 0: {
    switch (tag(x_3)) {
    case 0: {
      const x_7 = x_3[1];
      function block_8(x_9, x_10) {
        const x_11 = code["List.lookup._at_._private.Katazume.Constraints.0.Katazume.Constraints.head?.spec_0._redArg"](x_7, x_1);
        switch (tag(x_11)) {
        case 0: {
          function block_12(x_13) {
            const x_14 = [1, x_13];
            return x_14;
          }
          switch (tag(x_10)) {
          case 0: {
            return block_12(x_9);
          }
          case 1: {
            const x_15 = [0, x_7];
            return block_12(x_15);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          const x_16 = x_11[1];
          const x_17 = 1;
          const x_18 = code["Nat.sub"](x_2, x_17);
          const x_19 = code["_private.Katazume.Constraints.0.Katazume.Constraints.head?._redArg"](x_1, x_18, x_16);
          return x_19;
        }
        }
        throw Error('Invalid constructor');
      }
      const x_20 = 1;
      switch (tag(x_20)) {
      case 0: {
        return block_8(x_3, x_20);
      }
      case 1: {
        return block_8(0, x_20);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_21 = [1, x_3];
      return x_21;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.instDecidableEqTy.decEq"] = function(x_1, x_2, x_3) {
  switch (tag(x_2)) {
  case 0: {
    switch (tag(x_3)) {
    case 0: {
      const x_4 = x_2[2];
      const x_5 = x_3[2];
      const x_6 = code["String.decEq"](x_4, x_5);
      return x_6;
    }
    default: {
      const x_7 = 0;
      return x_7;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    switch (tag(x_3)) {
    case 0: {
      const x_8 = 0;
      return x_8;
    }
    case 1: {
      const x_9 = x_2[2];
      const x_10 = x_3[2];
      const x_11 = code["Nat.decEq"](x_9, x_10);
      return x_11;
    }
    default: {
      const x_12 = 0;
      return x_12;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    switch (tag(x_3)) {
    case 0: {
      const x_13 = 0;
      return x_13;
    }
    case 2: {
      const x_14 = x_2[2];
      const x_15 = x_2[3];
      const x_16 = x_3[2];
      const x_17 = x_3[3];
      const x_18 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_14, x_16);
      switch (tag(x_18)) {
      case 0: {
        return x_18;
      }
      case 1: {
        const x_19 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_15, x_17);
        return x_19;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_20 = 0;
      return x_20;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    switch (tag(x_3)) {
    case 0: {
      const x_21 = 0;
      return x_21;
    }
    case 3: {
      const x_22 = x_2[2];
      const x_23 = x_2[3];
      const x_24 = x_3[2];
      const x_25 = x_3[3];
      const x_26 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_22, x_24);
      switch (tag(x_26)) {
      case 0: {
        return x_26;
      }
      case 1: {
        const x_27 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_23, x_25);
        return x_27;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_28 = 0;
      return x_28;
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    switch (tag(x_3)) {
    case 0: {
      const x_29 = 0;
      return x_29;
    }
    case 4: {
      const x_30 = x_2[2];
      const x_31 = x_3[2];
      const x_32 = 1;
      const x_33 = code["Nat.add"](x_1, x_32);
      const x_34 = code["Katazume.instDecidableEqTy.decEq"](x_33, x_30, x_31);
      return x_34;
    }
    default: {
      const x_35 = 0;
      return x_35;
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    switch (tag(x_3)) {
    case 0: {
      const x_36 = 0;
      return x_36;
    }
    case 5: {
      const x_37 = x_2[2];
      const x_38 = x_2[3];
      const x_39 = x_3[2];
      const x_40 = x_3[3];
      const x_41 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_37, x_39);
      switch (tag(x_41)) {
      case 0: {
        return x_41;
      }
      case 1: {
        const x_42 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_38, x_40);
        return x_42;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_43 = 0;
      return x_43;
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    switch (tag(x_3)) {
    case 0: {
      const x_44 = 0;
      return x_44;
    }
    case 6: {
      const x_45 = x_2[2];
      const x_46 = x_3[2];
      const x_47 = 1;
      const x_48 = code["Nat.add"](x_1, x_47);
      const x_49 = code["Katazume.instDecidableEqTy.decEq"](x_48, x_45, x_46);
      return x_49;
    }
    default: {
      const x_50 = 0;
      return x_50;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["String.decEq"] = (a, b) => Number(a === b);
code["Katazume.Constraints.instDecidableEqShape"] = function(x_1, x_2) {
  const x_3 = code["Katazume.Constraints.Shape.ctorIdx"](x_1);
  const x_4 = code["Katazume.Constraints.Shape.ctorIdx"](x_2);
  const x_5 = code["Nat.decEq"](x_3, x_4);
  return x_5;
};
code["Katazume.Constraints.Shape.ctorIdx"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = 0;
    return x_2;
  }
  case 1: {
    const x_3 = 1;
    return x_3;
  }
  case 2: {
    const x_4 = 2;
    return x_4;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._closed_0"] = function() {
  const x_1 = 0;
  const x_2 = 0;
  const x_3 = [0, x_2, x_1];
  return x_3;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._closed_1"] = function() {
  const x_1 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._closed_0"]();
  const x_2 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.freshId._redArg"](x_1);
  return x_2;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.freshId._redArg"] = function(x_1) {
  const x_2 = x_1[1];
  const x_3 = x_1[2];
  function block_4(x_5, x_6) {
    const x_7 = 1;
    const x_8 = code["Nat.add"](x_2, x_7);
    function block_9(x_10) {
      const x_11 = [0, x_2, x_10];
      const x_12 = [1, x_11];
      return x_12;
    }
    switch (tag(x_6)) {
    case 0: {
      x_5[1] = x_8;
      return block_9(x_5);
    }
    case 1: {
      const x_13 = [0, x_8, x_3];
      return block_9(x_13);
    }
    }
    throw Error('Invalid constructor');
  }
  const x_14 = 1;
  switch (tag(x_14)) {
  case 0: {
    return block_4(x_1, x_14);
  }
  case 1: {
    return block_4(0, x_14);
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Constraints.openFamily"] = function(x_1, x_2, x_3) {
  switch (tag(x_3)) {
  case 2: {
    const x_4 = x_3[2];
    const x_5 = x_3[3];
    const x_6 = code["Katazume.Constraints.openFamily"](x_1, x_2, x_4);
    switch (tag(x_6)) {
    case 0: {
      return x_6;
    }
    case 1: {
      const x_7 = x_6[1];
      const x_8 = code["Katazume.Constraints.openFamily"](x_1, x_2, x_5);
      switch (tag(x_8)) {
      case 0: {
        return x_8;
      }
      case 1: {
        const x_9 = x_8[1];
        function block_10(x_11, x_12) {
          const x_13 = 0;
          const x_14 = [2, x_7, x_9];
          x_14[3] = x_13;
          function block_15(x_16) {
            return x_16;
          }
          switch (tag(x_12)) {
          case 0: {
            x_11[1] = x_14;
            return block_15(x_11);
          }
          case 1: {
            const x_17 = [1, x_14];
            return block_15(x_17);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_18 = 1;
        switch (tag(x_18)) {
        case 0: {
          return block_10(x_8, x_18);
        }
        case 1: {
          return block_10(0, x_18);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_19 = x_3[2];
    const x_20 = x_3[3];
    const x_21 = code["Katazume.Constraints.openFamily"](x_1, x_2, x_19);
    switch (tag(x_21)) {
    case 0: {
      return x_21;
    }
    case 1: {
      const x_22 = x_21[1];
      const x_23 = code["Katazume.Constraints.openFamily"](x_1, x_2, x_20);
      switch (tag(x_23)) {
      case 0: {
        return x_23;
      }
      case 1: {
        const x_24 = x_23[1];
        function block_25(x_26, x_27) {
          const x_28 = 1;
          const x_29 = [2, x_22, x_24];
          x_29[3] = x_28;
          function block_30(x_31) {
            return x_31;
          }
          switch (tag(x_27)) {
          case 0: {
            x_26[1] = x_29;
            return block_30(x_26);
          }
          case 1: {
            const x_32 = [1, x_29];
            return block_30(x_32);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_33 = 1;
        switch (tag(x_33)) {
        case 0: {
          return block_25(x_23, x_33);
        }
        case 1: {
          return block_25(0, x_33);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_34 = x_3[2];
    const x_35 = x_3[3];
    const x_36 = code["Katazume.Constraints.openFamily"](x_1, x_2, x_34);
    switch (tag(x_36)) {
    case 0: {
      return x_36;
    }
    case 1: {
      const x_37 = x_36[1];
      const x_38 = code["Katazume.Constraints.openFamily"](x_1, x_2, x_35);
      switch (tag(x_38)) {
      case 0: {
        return x_38;
      }
      case 1: {
        const x_39 = x_38[1];
        function block_40(x_41, x_42) {
          const x_43 = 2;
          const x_44 = [2, x_37, x_39];
          x_44[3] = x_43;
          function block_45(x_46) {
            return x_46;
          }
          switch (tag(x_42)) {
          case 0: {
            x_41[1] = x_44;
            return block_45(x_41);
          }
          case 1: {
            const x_47 = [1, x_44];
            return block_45(x_47);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_48 = 1;
        switch (tag(x_48)) {
        case 0: {
          return block_40(x_38, x_48);
        }
        case 1: {
          return block_40(0, x_48);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_49 = x_3[2];
    const x_50 = partial(code["Katazume.Constraints.openFamily._lam_0"], [x_1]);
    const x_51 = [0, x_2];
    const x_52 = [1, x_51];
    const x_53 = code["Fin.cases._redArg"](x_52, x_50, x_49);
    return x_53;
  }
  default: {
    const x_54 = code["Katazume.Ty.unweaken?"](x_1, x_3);
    switch (tag(x_54)) {
    case 0: {
      const x_55 = 0;
      return x_55;
    }
    case 1: {
      const x_56 = x_54[1];
      function block_57(x_58, x_59) {
        const x_60 = code["Katazume.Constraints.ground._redArg"](x_56);
        function block_61(x_62) {
          return x_62;
        }
        switch (tag(x_59)) {
        case 0: {
          x_58[1] = x_60;
          return block_61(x_58);
        }
        case 1: {
          const x_63 = [1, x_60];
          return block_61(x_63);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_64 = 1;
      switch (tag(x_64)) {
      case 0: {
        return block_57(x_54, x_64);
      }
      case 1: {
        return block_57(0, x_64);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Constraints.openFamily._lam_0"] = function(x_1, x_2) {
  const x_3 = [1, x_1, x_2];
  const x_4 = [1, x_3];
  const x_5 = [1, x_4];
  return x_5;
};
code["Katazume.Ty.unweaken?"] = function(x_1, x_2) {
  const x_3 = code["Katazume.Ty.unweaken?._closed_0"]();
  const x_4 = [0, x_1, x_3];
  const x_5 = code["Katazume.Ty.instantiate"](x_1, x_2, x_4);
  const x_6 = 1;
  const x_7 = code["Nat.add"](x_1, x_6);
  const x_8 = code["Katazume.Ty.weaken"](x_1, x_5);
  const x_9 = code["Katazume.instDecidableEqTy.decEq"](x_7, x_8, x_2);
  switch (tag(x_9)) {
  case 0: {
    const x_10 = 0;
    return x_10;
  }
  case 1: {
    const x_11 = [1, x_5];
    return x_11;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.unweaken?._closed_0"] = function() {
  const x_1 = "";
  return x_1;
};
code["Katazume.Ty.instantiate"] = function(x_1, x_2, x_3) {
  const x_4 = partial(code["Katazume.Ty.instantiate._lam_0"], [x_1]);
  const x_5 = partial(code["Katazume.Ty.instantiate._lam_1._boxed"], [x_3, x_4]);
  const x_6 = 1;
  const x_7 = code["Nat.add"](x_1, x_6);
  const x_8 = code["Katazume.Ty.subst"](x_7, x_1, x_5, x_2);
  return x_8;
};
code["Katazume.Ty.instantiate._lam_0"] = function(x_1, x_2) {
  const x_3 = [1, x_1, x_2];
  return x_3;
};
code["Katazume.Ty.instantiate._lam_1._boxed"] = function(x_1, x_2, x_3) {
  const x_4 = code["Katazume.Ty.instantiate._lam_1"](x_1, x_2, x_3);
  return x_4;
};
code["Katazume.Ty.instantiate._lam_1"] = function(x_1, x_2, x_3) {
  const x_4 = code["Fin.cases._redArg"](x_1, x_2, x_3);
  return x_4;
};
code["Katazume.Ty.subst"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_4)) {
  case 0: {
    const x_5 = x_4[2];
    function block_6(x_7, x_8) {
      function block_9(x_10) {
        return x_10;
      }
      switch (tag(x_8)) {
      case 0: {
        x_7[1] = x_2;
        return block_9(x_7);
      }
      case 1: {
        const x_11 = [0, x_2, x_5];
        return block_9(x_11);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_12 = 1;
    switch (tag(x_12)) {
    case 0: {
      const x_13 = x_4[1];
      return block_6(x_4, x_12);
    }
    case 1: {
      return block_6(0, x_12);
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_14 = x_4[2];
    const x_15 = x_3(x_14);
    return x_15;
  }
  case 2: {
    const x_16 = x_4[2];
    const x_17 = x_4[3];
    function block_18(x_19, x_20) {
      const x_21 = code["Katazume.Ty.subst"](x_1, x_2, x_3, x_16);
      const x_22 = code["Katazume.Ty.subst"](x_1, x_2, x_3, x_17);
      function block_23(x_24) {
        return x_24;
      }
      switch (tag(x_20)) {
      case 0: {
        x_19[3] = x_22;
        x_19[2] = x_21;
        x_19[1] = x_2;
        return block_23(x_19);
      }
      case 1: {
        const x_25 = [2, x_2, x_21, x_22];
        return block_23(x_25);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_26 = 1;
    switch (tag(x_26)) {
    case 0: {
      const x_27 = x_4[1];
      return block_18(x_4, x_26);
    }
    case 1: {
      return block_18(0, x_26);
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_28 = x_4[2];
    const x_29 = x_4[3];
    function block_30(x_31, x_32) {
      const x_33 = code["Katazume.Ty.subst"](x_1, x_2, x_3, x_28);
      const x_34 = code["Katazume.Ty.subst"](x_1, x_2, x_3, x_29);
      function block_35(x_36) {
        return x_36;
      }
      switch (tag(x_32)) {
      case 0: {
        x_31[3] = x_34;
        x_31[2] = x_33;
        x_31[1] = x_2;
        return block_35(x_31);
      }
      case 1: {
        const x_37 = [3, x_2, x_33, x_34];
        return block_35(x_37);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_38 = 1;
    switch (tag(x_38)) {
    case 0: {
      const x_39 = x_4[1];
      return block_30(x_4, x_38);
    }
    case 1: {
      return block_30(0, x_38);
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_40 = x_4[2];
    function block_41(x_42, x_43) {
      const x_44 = 1;
      const x_45 = code["Nat.add"](x_1, x_44);
      const x_46 = code["Nat.add"](x_2, x_44);
      const x_47 = partial(code["Katazume.Ty.underSubst._boxed"], [x_1, x_2, x_3]);
      const x_48 = code["Katazume.Ty.subst"](x_45, x_46, x_47, x_40);
      function block_49(x_50) {
        return x_50;
      }
      switch (tag(x_43)) {
      case 0: {
        x_42[2] = x_48;
        x_42[1] = x_2;
        return block_49(x_42);
      }
      case 1: {
        const x_51 = [4, x_2, x_48];
        return block_49(x_51);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_52 = 1;
    switch (tag(x_52)) {
    case 0: {
      const x_53 = x_4[1];
      return block_41(x_4, x_52);
    }
    case 1: {
      return block_41(0, x_52);
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_54 = x_4[2];
    const x_55 = x_4[3];
    function block_56(x_57, x_58) {
      const x_59 = code["Katazume.Ty.subst"](x_1, x_2, x_3, x_54);
      const x_60 = code["Katazume.Ty.subst"](x_1, x_2, x_3, x_55);
      function block_61(x_62) {
        return x_62;
      }
      switch (tag(x_58)) {
      case 0: {
        x_57[3] = x_60;
        x_57[2] = x_59;
        x_57[1] = x_2;
        return block_61(x_57);
      }
      case 1: {
        const x_63 = [5, x_2, x_59, x_60];
        return block_61(x_63);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_64 = 1;
    switch (tag(x_64)) {
    case 0: {
      const x_65 = x_4[1];
      return block_56(x_4, x_64);
    }
    case 1: {
      return block_56(0, x_64);
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    const x_66 = x_4[2];
    function block_67(x_68, x_69) {
      const x_70 = 1;
      const x_71 = code["Nat.add"](x_1, x_70);
      const x_72 = code["Nat.add"](x_2, x_70);
      const x_73 = partial(code["Katazume.Ty.underSubst._boxed"], [x_1, x_2, x_3]);
      const x_74 = code["Katazume.Ty.subst"](x_71, x_72, x_73, x_66);
      function block_75(x_76) {
        return x_76;
      }
      switch (tag(x_69)) {
      case 0: {
        x_68[2] = x_74;
        x_68[1] = x_2;
        return block_75(x_68);
      }
      case 1: {
        const x_77 = [6, x_2, x_74];
        return block_75(x_77);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_78 = 1;
    switch (tag(x_78)) {
    case 0: {
      const x_79 = x_4[1];
      return block_67(x_4, x_78);
    }
    case 1: {
      return block_67(0, x_78);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.underSubst._boxed"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["Katazume.Ty.underSubst"](x_1, x_2, x_3, x_4);
  return x_5;
};
code["Katazume.Ty.underSubst"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["Katazume.Ty.underSubst._redArg"](x_2, x_3, x_4);
  return x_5;
};
code["Katazume.Ty.underSubst._redArg"] = function(x_1, x_2, x_3) {
  const x_4 = partial(code["Katazume.Ty.underSubst._redArg._lam_0"], [x_2, x_1]);
  const x_5 = 1;
  const x_6 = code["Nat.add"](x_1, x_5);
  const x_7 = 0;
  const x_8 = code["Nat.mod"](x_7, x_6);
  const x_9 = [1, x_6, x_8];
  const x_10 = code["Fin.cases._redArg"](x_9, x_4, x_3);
  return x_10;
};
code["Katazume.Ty.underSubst._redArg._lam_0"] = function(x_1, x_2, x_3) {
  const x_4 = x_1(x_3);
  const x_5 = code["Katazume.Ty.weaken"](x_2, x_4);
  return x_5;
};
code["Katazume.Constraints.ground._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 2: {
    const x_2 = x_1[2];
    const x_3 = x_1[3];
    const x_4 = 0;
    const x_5 = code["Katazume.Constraints.ground._redArg"](x_2);
    const x_6 = code["Katazume.Constraints.ground._redArg"](x_3);
    const x_7 = [2, x_5, x_6];
    x_7[3] = x_4;
    return x_7;
  }
  case 3: {
    const x_8 = x_1[2];
    const x_9 = x_1[3];
    const x_10 = 1;
    const x_11 = code["Katazume.Constraints.ground._redArg"](x_8);
    const x_12 = code["Katazume.Constraints.ground._redArg"](x_9);
    const x_13 = [2, x_11, x_12];
    x_13[3] = x_10;
    return x_13;
  }
  case 5: {
    const x_14 = x_1[2];
    const x_15 = x_1[3];
    const x_16 = 2;
    const x_17 = code["Katazume.Constraints.ground._redArg"](x_14);
    const x_18 = code["Katazume.Constraints.ground._redArg"](x_15);
    const x_19 = [2, x_17, x_18];
    x_19[3] = x_16;
    return x_19;
  }
  default: {
    const x_20 = [1, x_1];
    return x_20;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain"] = function(x_1, x_2, x_3, x_4, x_5) {
  const x_6 = 0;
  const x_7 = code["List.mapTR.loop._at_._private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain.spec_0._redArg"](x_2, x_6);
  const x_8 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_7, x_3, x_5);
  switch (tag(x_8)) {
  case 0: {
    const x_9 = 0;
    return x_9;
  }
  case 1: {
    const x_10 = x_8[1];
    const x_11 = x_10[1];
    const x_12 = x_10[2];
    const x_13 = x_11[1];
    const x_14 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.equate._redArg"](x_13, x_4, x_12);
    const x_15 = x_14[1];
    function block_16(x_17, x_18) {
      const x_19 = x_15[2];
      function block_20(x_21, x_22) {
        const x_23 = partial(code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain._lam_0._boxed"], [x_1, x_3, x_11]);
        function block_24(x_25) {
          function block_26(x_27) {
            return x_27;
          }
          switch (tag(x_18)) {
          case 0: {
            x_17[1] = x_25;
            return block_26(x_17);
          }
          case 1: {
            const x_28 = [1, x_25];
            return block_26(x_28);
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_22)) {
        case 0: {
          x_21[1] = x_23;
          return block_24(x_21);
        }
        case 1: {
          const x_29 = [0, x_23, x_19];
          return block_24(x_29);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_30 = 1;
      switch (tag(x_30)) {
      case 0: {
        const x_31 = x_15[1];
        return block_20(x_15, x_30);
      }
      case 1: {
        return block_20(0, x_30);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_32 = 1;
    switch (tag(x_32)) {
    case 0: {
      return block_16(x_14, x_32);
    }
    case 1: {
      return block_16(0, x_32);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["List.mapTR.loop._at_._private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain.spec_0._redArg"] = function(x_1, x_2) {
  switch (tag(x_1)) {
  case 0: {
    const x_3 = code["List.reverse._redArg"](x_2);
    return x_3;
  }
  case 1: {
    const x_4 = x_1[1];
    const x_5 = x_1[2];
    function block_6(x_7, x_8) {
      const x_9 = code["Katazume.Constraints.ground._redArg"](x_4);
      const x_10 = [1, x_9];
      function block_11(x_12) {
        const x_13 = code["List.mapTR.loop._at_._private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain.spec_0._redArg"](x_5, x_12);
        return x_13;
      }
      switch (tag(x_8)) {
      case 0: {
        x_7[2] = x_2;
        x_7[1] = x_10;
        return block_11(x_7);
      }
      case 1: {
        const x_14 = [1, x_10, x_2];
        return block_11(x_14);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_15 = 1;
    switch (tag(x_15)) {
    case 0: {
      return block_6(x_1, x_15);
    }
    case 1: {
      return block_6(0, x_15);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"] = function(x_1, x_2, x_3, x_4) {
  function block_5(x_6, x_7, x_8) {
    const x_9 = 0;
    const x_10 = [1, x_7, x_9];
    const x_11 = 0;
    const x_12 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_8, x_10, x_11, x_11);
    const x_13 = [0, x_12, x_6];
    const x_14 = [1, x_13];
    return x_14;
  }
  function block_15(x_16, x_17) {
    const x_18 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_16, x_17);
    switch (tag(x_18)) {
    case 0: {
      return x_18;
    }
    case 1: {
      const x_19 = x_18[1];
      const x_20 = x_19[1];
      const x_21 = x_19[2];
      const x_22 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_21);
      switch (tag(x_22)) {
      case 0: {
        const x_23 = 0;
        return x_23;
      }
      case 1: {
        const x_24 = x_22[1];
        const x_25 = x_24[1];
        const x_26 = x_24[2];
        const x_27 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_26);
        switch (tag(x_27)) {
        case 0: {
          const x_28 = 0;
          return x_28;
        }
        case 1: {
          const x_29 = x_27[1];
          const x_30 = x_29[1];
          const x_31 = x_29[2];
          const x_32 = x_20[1];
          const x_33 = 1;
          const x_34 = [2, x_25, x_30];
          x_34[3] = x_33;
          const x_35 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.equate._redArg"](x_32, x_34, x_31);
          const x_36 = x_35[1];
          switch (tag(x_3)) {
          case 4: {
            const x_37 = x_36[2];
            return block_5(x_37, x_20, x_25);
          }
          default: {
            const x_38 = x_36[2];
            return block_5(x_38, x_20, x_30);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_3)) {
  case 0: {
    const x_39 = x_3[1];
    const x_40 = code["List.get?Internal._redArg"](x_2, x_39);
    switch (tag(x_40)) {
    case 0: {
      const x_41 = 0;
      return x_41;
    }
    case 1: {
      const x_42 = x_40[1];
      switch (tag(x_42)) {
      case 1: {
        const x_43 = x_42[1];
        function block_44(x_45, x_46) {
          const x_47 = 0;
          const x_48 = 0;
          const x_49 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_43, x_47, x_48, x_48);
          const x_50 = [0, x_49, x_4];
          function block_51(x_52) {
            return x_52;
          }
          switch (tag(x_46)) {
          case 0: {
            x_45[1] = x_50;
            return block_51(x_45);
          }
          case 1: {
            const x_53 = [1, x_50];
            return block_51(x_53);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_54 = 1;
        switch (tag(x_54)) {
        case 0: {
          return block_44(x_42, x_54);
        }
        case 1: {
          return block_44(0, x_54);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_55 = 0;
        return x_55;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_56 = x_3[1];
    const x_57 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_4);
    switch (tag(x_57)) {
    case 0: {
      const x_58 = 0;
      return x_58;
    }
    case 1: {
      const x_59 = x_57[1];
      function block_60(x_61, x_62) {
        const x_63 = x_59[1];
        const x_64 = x_59[2];
        function block_65(x_66, x_67) {
          function block_68(x_69) {
            function block_70(x_71) {
              const x_72 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_71, x_56, x_64);
              switch (tag(x_72)) {
              case 0: {
                return x_72;
              }
              case 1: {
                const x_73 = x_72[1];
                function block_74(x_75, x_76) {
                  const x_77 = x_73[1];
                  const x_78 = x_73[2];
                  function block_79(x_80, x_81) {
                    const x_82 = x_77[1];
                    const x_83 = 0;
                    const x_84 = [2, x_63, x_82];
                    x_84[3] = x_83;
                    const x_85 = 0;
                    const x_86 = [1, x_77, x_85];
                    const x_87 = 0;
                    const x_88 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_84, x_86, x_69, x_87);
                    function block_89(x_90) {
                      function block_91(x_92) {
                        return x_92;
                      }
                      switch (tag(x_76)) {
                      case 0: {
                        x_75[1] = x_90;
                        return block_91(x_75);
                      }
                      case 1: {
                        const x_93 = [1, x_90];
                        return block_91(x_93);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    switch (tag(x_81)) {
                    case 0: {
                      x_80[1] = x_88;
                      return block_89(x_80);
                    }
                    case 1: {
                      const x_94 = [0, x_88, x_78];
                      return block_89(x_94);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  const x_95 = 1;
                  switch (tag(x_95)) {
                  case 0: {
                    return block_79(x_73, x_95);
                  }
                  case 1: {
                    return block_79(0, x_95);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_96 = 1;
                switch (tag(x_96)) {
                case 0: {
                  return block_74(x_72, x_96);
                }
                case 1: {
                  return block_74(0, x_96);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_67)) {
            case 0: {
              x_66[0] = 1;
              x_66[2] = x_2;
              x_66[1] = x_69;
              return block_70(x_66);
            }
            case 1: {
              const x_97 = [1, x_69, x_2];
              return block_70(x_97);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_62)) {
          case 0: {
            x_61[1] = x_63;
            return block_68(x_61);
          }
          case 1: {
            const x_98 = [1, x_63];
            return block_68(x_98);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_99 = 1;
        switch (tag(x_99)) {
        case 0: {
          return block_65(x_59, x_99);
        }
        case 1: {
          return block_65(0, x_99);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_100 = 1;
      switch (tag(x_100)) {
      case 0: {
        return block_60(x_57, x_100);
      }
      case 1: {
        return block_60(0, x_100);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_101 = x_3[1];
    const x_102 = x_3[2];
    const x_103 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_101, x_4);
    switch (tag(x_103)) {
    case 0: {
      return x_103;
    }
    case 1: {
      const x_104 = x_103[1];
      const x_105 = x_104[1];
      const x_106 = x_104[2];
      const x_107 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_102, x_106);
      switch (tag(x_107)) {
      case 0: {
        return x_107;
      }
      case 1: {
        const x_108 = x_107[1];
        const x_109 = x_108[1];
        const x_110 = x_108[2];
        function block_111(x_112, x_113) {
          const x_114 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_110);
          switch (tag(x_114)) {
          case 0: {
            const x_115 = 0;
            return x_115;
          }
          case 1: {
            const x_116 = x_114[1];
            const x_117 = x_116[1];
            const x_118 = x_116[2];
            function block_119(x_120, x_121) {
              const x_122 = x_105[1];
              const x_123 = x_109[1];
              const x_124 = 0;
              const x_125 = [2, x_123, x_117];
              x_125[3] = x_124;
              const x_126 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.equate._redArg"](x_122, x_125, x_118);
              const x_127 = x_126[1];
              function block_128(x_129, x_130) {
                const x_131 = x_127[2];
                function block_132(x_133, x_134) {
                  const x_135 = 0;
                  function block_136(x_137) {
                    function block_138(x_139) {
                      const x_140 = 0;
                      const x_141 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_117, x_139, x_140, x_140);
                      function block_142(x_143) {
                        function block_144(x_145) {
                          return x_145;
                        }
                        switch (tag(x_130)) {
                        case 0: {
                          x_129[1] = x_143;
                          return block_144(x_129);
                        }
                        case 1: {
                          const x_146 = [1, x_143];
                          return block_144(x_146);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      switch (tag(x_134)) {
                      case 0: {
                        x_133[1] = x_141;
                        return block_142(x_133);
                      }
                      case 1: {
                        const x_147 = [0, x_141, x_131];
                        return block_142(x_147);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    switch (tag(x_113)) {
                    case 0: {
                      x_112[0] = 1;
                      x_112[2] = x_137;
                      x_112[1] = x_105;
                      return block_138(x_112);
                    }
                    case 1: {
                      const x_148 = [1, x_105, x_137];
                      return block_138(x_148);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_121)) {
                  case 0: {
                    x_120[0] = 1;
                    x_120[2] = x_135;
                    x_120[1] = x_109;
                    return block_136(x_120);
                  }
                  case 1: {
                    const x_149 = [1, x_109, x_135];
                    return block_136(x_149);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_150 = 1;
                switch (tag(x_150)) {
                case 0: {
                  const x_151 = x_127[1];
                  return block_132(x_127, x_150);
                }
                case 1: {
                  return block_132(0, x_150);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_152 = 1;
              switch (tag(x_152)) {
              case 0: {
                return block_128(x_126, x_152);
              }
              case 1: {
                return block_128(0, x_152);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_153 = 1;
            switch (tag(x_153)) {
            case 0: {
              return block_119(x_116, x_153);
            }
            case 1: {
              return block_119(0, x_153);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        const x_154 = 1;
        switch (tag(x_154)) {
        case 0: {
          return block_111(x_108, x_154);
        }
        case 1: {
          return block_111(0, x_154);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_155 = x_3[1];
    const x_156 = x_3[2];
    function block_157(x_158, x_159) {
      const x_160 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_155, x_4);
      switch (tag(x_160)) {
      case 0: {
        return x_160;
      }
      case 1: {
        const x_161 = x_160[1];
        const x_162 = x_161[1];
        const x_163 = x_161[2];
        function block_164(x_165, x_166) {
          const x_167 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_156, x_163);
          switch (tag(x_167)) {
          case 0: {
            return x_167;
          }
          case 1: {
            const x_168 = x_167[1];
            function block_169(x_170, x_171) {
              const x_172 = x_168[1];
              const x_173 = x_168[2];
              function block_174(x_175, x_176) {
                const x_177 = x_162[1];
                const x_178 = x_172[1];
                const x_179 = 1;
                const x_180 = [2, x_177, x_178];
                x_180[3] = x_179;
                const x_181 = 0;
                function block_182(x_183) {
                  function block_184(x_185) {
                    const x_186 = 0;
                    const x_187 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_180, x_185, x_186, x_186);
                    function block_188(x_189) {
                      function block_190(x_191) {
                        return x_191;
                      }
                      switch (tag(x_171)) {
                      case 0: {
                        x_170[1] = x_189;
                        return block_190(x_170);
                      }
                      case 1: {
                        const x_192 = [1, x_189];
                        return block_190(x_192);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    switch (tag(x_176)) {
                    case 0: {
                      x_175[1] = x_187;
                      return block_188(x_175);
                    }
                    case 1: {
                      const x_193 = [0, x_187, x_173];
                      return block_188(x_193);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_159)) {
                  case 0: {
                    x_158[0] = 1;
                    x_158[2] = x_183;
                    x_158[1] = x_162;
                    return block_184(x_158);
                  }
                  case 1: {
                    const x_194 = [1, x_162, x_183];
                    return block_184(x_194);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_166)) {
                case 0: {
                  x_165[0] = 1;
                  x_165[2] = x_181;
                  x_165[1] = x_172;
                  return block_182(x_165);
                }
                case 1: {
                  const x_195 = [1, x_172, x_181];
                  return block_182(x_195);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_196 = 1;
              switch (tag(x_196)) {
              case 0: {
                return block_174(x_168, x_196);
              }
              case 1: {
                return block_174(0, x_196);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_197 = 1;
            switch (tag(x_197)) {
            case 0: {
              return block_169(x_167, x_197);
            }
            case 1: {
              return block_169(0, x_197);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        const x_198 = 1;
        switch (tag(x_198)) {
        case 0: {
          return block_164(x_161, x_198);
        }
        case 1: {
          return block_164(0, x_198);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_199 = 1;
    switch (tag(x_199)) {
    case 0: {
      return block_157(x_3, x_199);
    }
    case 1: {
      return block_157(0, x_199);
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_200 = x_3[1];
    return block_15(x_200, x_4);
  }
  case 5: {
    const x_201 = x_3[1];
    return block_15(x_201, x_4);
  }
  case 8: {
    const x_202 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_4);
    switch (tag(x_202)) {
    case 0: {
      const x_203 = 0;
      return x_203;
    }
    case 1: {
      const x_204 = x_202[1];
      function block_205(x_206, x_207) {
        const x_208 = x_204[1];
        const x_209 = x_204[2];
        function block_210(x_211, x_212) {
          const x_213 = 0;
          const x_214 = 0;
          const x_215 = 0;
          const x_216 = [0, x_208, x_214, x_214, x_215];
          x_216[5] = x_213;
          function block_217(x_218) {
            function block_219(x_220) {
              return x_220;
            }
            switch (tag(x_207)) {
            case 0: {
              x_206[1] = x_218;
              return block_219(x_206);
            }
            case 1: {
              const x_221 = [1, x_218];
              return block_219(x_221);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_212)) {
          case 0: {
            x_211[1] = x_216;
            return block_217(x_211);
          }
          case 1: {
            const x_222 = [0, x_216, x_209];
            return block_217(x_222);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_223 = 1;
        switch (tag(x_223)) {
        case 0: {
          return block_210(x_204, x_223);
        }
        case 1: {
          return block_210(0, x_223);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_224 = 1;
      switch (tag(x_224)) {
      case 0: {
        return block_205(x_202, x_224);
      }
      case 1: {
        return block_205(0, x_224);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 9: {
    const x_225 = x_3[1];
    const x_226 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_225, x_4);
    switch (tag(x_226)) {
    case 0: {
      return x_226;
    }
    case 1: {
      const x_227 = x_226[1];
      const x_228 = x_227[1];
      const x_229 = x_227[2];
      function block_230(x_231, x_232) {
        const x_233 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_229);
        switch (tag(x_233)) {
        case 0: {
          const x_234 = 0;
          return x_234;
        }
        case 1: {
          const x_235 = x_233[1];
          function block_236(x_237, x_238) {
            const x_239 = x_235[1];
            const x_240 = x_235[2];
            function block_241(x_242, x_243) {
              const x_244 = x_228[1];
              const x_245 = 2;
              const x_246 = [2, x_244, x_239];
              x_246[3] = x_245;
              const x_247 = 0;
              function block_248(x_249) {
                const x_250 = 0;
                const x_251 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_246, x_249, x_250, x_250);
                function block_252(x_253) {
                  function block_254(x_255) {
                    return x_255;
                  }
                  switch (tag(x_238)) {
                  case 0: {
                    x_237[1] = x_253;
                    return block_254(x_237);
                  }
                  case 1: {
                    const x_256 = [1, x_253];
                    return block_254(x_256);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_243)) {
                case 0: {
                  x_242[1] = x_251;
                  return block_252(x_242);
                }
                case 1: {
                  const x_257 = [0, x_251, x_240];
                  return block_252(x_257);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_232)) {
              case 0: {
                x_231[0] = 1;
                x_231[2] = x_247;
                return block_248(x_231);
              }
              case 1: {
                const x_258 = [1, x_228, x_247];
                return block_248(x_258);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_259 = 1;
            switch (tag(x_259)) {
            case 0: {
              return block_241(x_235, x_259);
            }
            case 1: {
              return block_241(0, x_259);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_260 = 1;
          switch (tag(x_260)) {
          case 0: {
            return block_236(x_233, x_260);
          }
          case 1: {
            return block_236(0, x_260);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_261 = 1;
      switch (tag(x_261)) {
      case 0: {
        return block_230(x_227, x_261);
      }
      case 1: {
        return block_230(0, x_261);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 10: {
    const x_262 = x_3[1];
    const x_263 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_262, x_4);
    switch (tag(x_263)) {
    case 0: {
      return x_263;
    }
    case 1: {
      const x_264 = x_263[1];
      const x_265 = x_264[1];
      const x_266 = x_264[2];
      function block_267(x_268, x_269) {
        const x_270 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_266);
        switch (tag(x_270)) {
        case 0: {
          const x_271 = 0;
          return x_271;
        }
        case 1: {
          const x_272 = x_270[1];
          function block_273(x_274, x_275) {
            const x_276 = x_272[1];
            const x_277 = x_272[2];
            function block_278(x_279, x_280) {
              const x_281 = x_265[1];
              const x_282 = 2;
              const x_283 = [2, x_276, x_281];
              x_283[3] = x_282;
              const x_284 = 0;
              function block_285(x_286) {
                const x_287 = 0;
                const x_288 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_283, x_286, x_287, x_287);
                function block_289(x_290) {
                  function block_291(x_292) {
                    return x_292;
                  }
                  switch (tag(x_275)) {
                  case 0: {
                    x_274[1] = x_290;
                    return block_291(x_274);
                  }
                  case 1: {
                    const x_293 = [1, x_290];
                    return block_291(x_293);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_280)) {
                case 0: {
                  x_279[1] = x_288;
                  return block_289(x_279);
                }
                case 1: {
                  const x_294 = [0, x_288, x_277];
                  return block_289(x_294);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_269)) {
              case 0: {
                x_268[0] = 1;
                x_268[2] = x_284;
                return block_285(x_268);
              }
              case 1: {
                const x_295 = [1, x_265, x_284];
                return block_285(x_295);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_296 = 1;
            switch (tag(x_296)) {
            case 0: {
              return block_278(x_272, x_296);
            }
            case 1: {
              return block_278(0, x_296);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_297 = 1;
          switch (tag(x_297)) {
          case 0: {
            return block_273(x_270, x_297);
          }
          case 1: {
            return block_273(0, x_297);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_298 = 1;
      switch (tag(x_298)) {
      case 0: {
        return block_267(x_264, x_298);
      }
      case 1: {
        return block_267(0, x_298);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 11: {
    const x_299 = x_3[1];
    const x_300 = x_3[2];
    const x_301 = x_3[3];
    const x_302 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_299, x_4);
    switch (tag(x_302)) {
    case 0: {
      return x_302;
    }
    case 1: {
      const x_303 = x_302[1];
      const x_304 = x_303[1];
      const x_305 = x_303[2];
      const x_306 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_300, x_305);
      switch (tag(x_306)) {
      case 0: {
        return x_306;
      }
      case 1: {
        const x_307 = x_306[1];
        const x_308 = x_307[1];
        const x_309 = x_307[2];
        const x_310 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_301, x_309);
        switch (tag(x_310)) {
        case 0: {
          return x_310;
        }
        case 1: {
          const x_311 = x_310[1];
          const x_312 = x_311[1];
          const x_313 = x_311[2];
          const x_314 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_313);
          switch (tag(x_314)) {
          case 0: {
            const x_315 = 0;
            return x_315;
          }
          case 1: {
            const x_316 = x_314[1];
            const x_317 = x_316[1];
            const x_318 = x_316[2];
            const x_319 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_318);
            switch (tag(x_319)) {
            case 0: {
              const x_320 = 0;
              return x_320;
            }
            case 1: {
              const x_321 = x_319[1];
              const x_322 = x_321[1];
              const x_323 = x_321[2];
              const x_324 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_323);
              switch (tag(x_324)) {
              case 0: {
                const x_325 = 0;
                return x_325;
              }
              case 1: {
                const x_326 = x_324[1];
                const x_327 = x_326[1];
                const x_328 = x_326[2];
                function block_329(x_330, x_331) {
                  const x_332 = x_304[1];
                  const x_333 = 2;
                  const x_334 = [2, x_317, x_322];
                  x_334[3] = x_333;
                  const x_335 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.equate._redArg"](x_332, x_334, x_328);
                  const x_336 = x_335[1];
                  const x_337 = x_336[2];
                  function block_338(x_339, x_340) {
                    const x_341 = x_308[1];
                    const x_342 = 0;
                    const x_343 = [2, x_317, x_327];
                    x_343[3] = x_342;
                    const x_344 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.equate._redArg"](x_341, x_343, x_337);
                    const x_345 = x_344[1];
                    const x_346 = x_345[2];
                    function block_347(x_348, x_349) {
                      const x_350 = x_312[1];
                      const x_351 = [2, x_322, x_327];
                      x_351[3] = x_342;
                      const x_352 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.equate._redArg"](x_350, x_351, x_346);
                      const x_353 = x_352[1];
                      function block_354(x_355, x_356) {
                        const x_357 = x_353[2];
                        function block_358(x_359, x_360) {
                          const x_361 = 0;
                          function block_362(x_363) {
                            function block_364(x_365) {
                              function block_366(x_367) {
                                const x_368 = 0;
                                const x_369 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_327, x_367, x_368, x_368);
                                function block_370(x_371) {
                                  function block_372(x_373) {
                                    return x_373;
                                  }
                                  switch (tag(x_356)) {
                                  case 0: {
                                    x_355[1] = x_371;
                                    return block_372(x_355);
                                  }
                                  case 1: {
                                    const x_374 = [1, x_371];
                                    return block_372(x_374);
                                  }
                                  }
                                  throw Error('Invalid constructor');
                                }
                                switch (tag(x_360)) {
                                case 0: {
                                  x_359[1] = x_369;
                                  return block_370(x_359);
                                }
                                case 1: {
                                  const x_375 = [0, x_369, x_357];
                                  return block_370(x_375);
                                }
                                }
                                throw Error('Invalid constructor');
                              }
                              switch (tag(x_331)) {
                              case 0: {
                                x_330[0] = 1;
                                x_330[2] = x_365;
                                x_330[1] = x_304;
                                return block_366(x_330);
                              }
                              case 1: {
                                const x_376 = [1, x_304, x_365];
                                return block_366(x_376);
                              }
                              }
                              throw Error('Invalid constructor');
                            }
                            switch (tag(x_340)) {
                            case 0: {
                              x_339[0] = 1;
                              x_339[2] = x_363;
                              x_339[1] = x_308;
                              return block_364(x_339);
                            }
                            case 1: {
                              const x_377 = [1, x_308, x_363];
                              return block_364(x_377);
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          switch (tag(x_349)) {
                          case 0: {
                            x_348[0] = 1;
                            x_348[2] = x_361;
                            x_348[1] = x_312;
                            return block_362(x_348);
                          }
                          case 1: {
                            const x_378 = [1, x_312, x_361];
                            return block_362(x_378);
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        const x_379 = 1;
                        switch (tag(x_379)) {
                        case 0: {
                          const x_380 = x_353[1];
                          return block_358(x_353, x_379);
                        }
                        case 1: {
                          return block_358(0, x_379);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      const x_381 = 1;
                      switch (tag(x_381)) {
                      case 0: {
                        return block_354(x_352, x_381);
                      }
                      case 1: {
                        return block_354(0, x_381);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_382 = 1;
                    switch (tag(x_382)) {
                    case 0: {
                      const x_383 = x_345[1];
                      return block_347(x_345, x_382);
                    }
                    case 1: {
                      return block_347(0, x_382);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  const x_384 = 1;
                  switch (tag(x_384)) {
                  case 0: {
                    const x_385 = x_336[1];
                    return block_338(x_336, x_384);
                  }
                  case 1: {
                    return block_338(0, x_384);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_386 = 1;
                switch (tag(x_386)) {
                case 0: {
                  return block_329(x_326, x_386);
                }
                case 1: {
                  return block_329(0, x_386);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 12: {
    const x_387 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect._closed_0"]();
    const x_388 = [0, x_1, x_387];
    const x_389 = code["Katazume.Constraints.ground._redArg"](x_388);
    const x_390 = 0;
    const x_391 = 0;
    const x_392 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_389, x_390, x_391, x_391);
    const x_393 = [0, x_392, x_4];
    const x_394 = [1, x_393];
    return x_394;
  }
  case 13: {
    const x_395 = x_3[1];
    const x_396 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_395, x_4);
    switch (tag(x_396)) {
    case 0: {
      return x_396;
    }
    case 1: {
      const x_397 = x_396[1];
      const x_398 = x_397[1];
      const x_399 = x_397[2];
      function block_400(x_401, x_402) {
        const x_403 = x_398[1];
        const x_404 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect._closed_1"]();
        function block_405(x_406) {
          const x_407 = code["Katazume.Constraints.ground._redArg"](x_406);
          const x_408 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.equate._redArg"](x_403, x_407, x_399);
          const x_409 = x_408[1];
          const x_410 = x_409[2];
          function block_411(x_412, x_413) {
            const x_414 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"](x_410);
            switch (tag(x_414)) {
            case 0: {
              const x_415 = 0;
              return x_415;
            }
            case 1: {
              const x_416 = x_414[1];
              function block_417(x_418, x_419) {
                const x_420 = x_416[1];
                const x_421 = x_416[2];
                function block_422(x_423, x_424) {
                  const x_425 = 0;
                  function block_426(x_427) {
                    const x_428 = 0;
                    const x_429 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_420, x_427, x_428, x_428);
                    function block_430(x_431) {
                      function block_432(x_433) {
                        return x_433;
                      }
                      switch (tag(x_419)) {
                      case 0: {
                        x_418[1] = x_431;
                        return block_432(x_418);
                      }
                      case 1: {
                        const x_434 = [1, x_431];
                        return block_432(x_434);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    switch (tag(x_424)) {
                    case 0: {
                      x_423[1] = x_429;
                      return block_430(x_423);
                    }
                    case 1: {
                      const x_435 = [0, x_429, x_421];
                      return block_430(x_435);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_413)) {
                  case 0: {
                    x_412[0] = 1;
                    x_412[2] = x_425;
                    x_412[1] = x_398;
                    return block_426(x_412);
                  }
                  case 1: {
                    const x_436 = [1, x_398, x_425];
                    return block_426(x_436);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_437 = 1;
                switch (tag(x_437)) {
                case 0: {
                  return block_422(x_416, x_437);
                }
                case 1: {
                  return block_422(0, x_437);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_438 = 1;
              switch (tag(x_438)) {
              case 0: {
                return block_417(x_414, x_438);
              }
              case 1: {
                return block_417(0, x_438);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_439 = 1;
          switch (tag(x_439)) {
          case 0: {
            const x_440 = x_409[1];
            return block_411(x_409, x_439);
          }
          case 1: {
            return block_411(0, x_439);
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_402)) {
        case 0: {
          x_401[2] = x_404;
          x_401[1] = x_1;
          return block_405(x_401);
        }
        case 1: {
          const x_441 = [0, x_1, x_404];
          return block_405(x_441);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_442 = 1;
      switch (tag(x_442)) {
      case 0: {
        return block_400(x_397, x_442);
      }
      case 1: {
        return block_400(0, x_442);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 15: {
    const x_443 = x_3[1];
    const x_444 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_2, x_443, x_4);
    switch (tag(x_444)) {
    case 0: {
      return x_444;
    }
    case 1: {
      const x_445 = x_444[1];
      const x_446 = x_445[1];
      const x_447 = x_446[1];
      switch (tag(x_447)) {
      case 1: {
        const x_448 = x_447[1];
        function block_449(x_450, x_451) {
          switch (tag(x_448)) {
          case 6: {
            const x_452 = x_445[2];
            const x_453 = x_448[2];
            function block_454(x_455, x_456) {
              const x_457 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.freshId._redArg"](x_452);
              const x_458 = x_457[1];
              function block_459(x_460, x_461) {
                const x_462 = x_458[1];
                const x_463 = x_458[2];
                function block_464(x_465, x_466) {
                  const x_467 = code["Katazume.Constraints.openFamily"](x_1, x_462, x_453);
                  switch (tag(x_467)) {
                  case 1: {
                    const x_468 = x_467[1];
                    function block_469(x_470, x_471) {
                      const x_472 = 0;
                      function block_473(x_474) {
                        const x_475 = 0;
                        function block_476(x_477) {
                          function block_478(x_479) {
                            const x_480 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"](x_468, x_474, x_475, x_479);
                            function block_481(x_482) {
                              function block_483(x_484) {
                                return x_484;
                              }
                              switch (tag(x_461)) {
                              case 0: {
                                x_460[1] = x_482;
                                return block_483(x_460);
                              }
                              case 1: {
                                const x_485 = [1, x_482];
                                return block_483(x_485);
                              }
                              }
                              throw Error('Invalid constructor');
                            }
                            switch (tag(x_466)) {
                            case 0: {
                              x_465[1] = x_480;
                              return block_481(x_465);
                            }
                            case 1: {
                              const x_486 = [0, x_480, x_463];
                              return block_481(x_486);
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          switch (tag(x_471)) {
                          case 0: {
                            x_470[1] = x_477;
                            return block_478(x_470);
                          }
                          case 1: {
                            const x_487 = [1, x_477];
                            return block_478(x_487);
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        switch (tag(x_451)) {
                        case 0: {
                          x_450[0] = 0;
                          x_450[1] = x_462;
                          return block_476(x_450);
                        }
                        case 1: {
                          const x_488 = [0, x_462];
                          return block_476(x_488);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      switch (tag(x_456)) {
                      case 0: {
                        x_455[0] = 1;
                        x_455[2] = x_472;
                        x_455[1] = x_446;
                        return block_473(x_455);
                      }
                      case 1: {
                        const x_489 = [1, x_446, x_472];
                        return block_473(x_489);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_490 = 1;
                    switch (tag(x_490)) {
                    case 0: {
                      return block_469(x_467, x_490);
                    }
                    case 1: {
                      return block_469(0, x_490);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  default: {
                    const x_491 = 0;
                    return x_491;
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_492 = 1;
                switch (tag(x_492)) {
                case 0: {
                  return block_464(x_458, x_492);
                }
                case 1: {
                  return block_464(0, x_492);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_493 = 1;
              switch (tag(x_493)) {
              case 0: {
                return block_459(x_457, x_493);
              }
              case 1: {
                return block_459(0, x_493);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_494 = 1;
            switch (tag(x_494)) {
            case 0: {
              const x_495 = x_448[1];
              return block_454(x_448, x_494);
            }
            case 1: {
              return block_454(0, x_494);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_496 = 0;
            return x_496;
          }
          }
          throw Error('Invalid constructor');
        }
        const x_497 = 1;
        switch (tag(x_497)) {
        case 0: {
          return block_449(x_447, x_497);
        }
        case 1: {
          return block_449(0, x_497);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_498 = 0;
        return x_498;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_499 = 0;
    return x_499;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node._redArg"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["List.all._at_._private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node.spec_0"](x_2);
  const x_6 = [0, x_1, x_3, x_4, x_2];
  x_6[5] = x_5;
  return x_6;
};
code["List.all._at_._private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node.spec_0"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = 1;
    return x_2;
  }
  case 1: {
    const x_3 = x_1[1];
    const x_4 = x_3[5];
    switch (tag(x_4)) {
    case 0: {
      return x_4;
    }
    case 1: {
      const x_5 = x_1[2];
      const x_6 = code["List.all._at_._private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.node.spec_0"](x_5);
      return x_6;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.fresh._redArg"] = function(x_1) {
  const x_2 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.freshId._redArg"](x_1);
  const x_3 = x_2[1];
  function block_4(x_5, x_6) {
    const x_7 = x_3[1];
    const x_8 = x_3[2];
    function block_9(x_10, x_11) {
      const x_12 = [0, x_7];
      function block_13(x_14) {
        function block_15(x_16) {
          return x_16;
        }
        switch (tag(x_6)) {
        case 0: {
          x_5[1] = x_14;
          return block_15(x_5);
        }
        case 1: {
          const x_17 = [1, x_14];
          return block_15(x_17);
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_11)) {
      case 0: {
        x_10[1] = x_12;
        return block_13(x_10);
      }
      case 1: {
        const x_18 = [0, x_12, x_8];
        return block_13(x_18);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_19 = 1;
    switch (tag(x_19)) {
    case 0: {
      return block_9(x_3, x_19);
    }
    case 1: {
      return block_9(0, x_19);
    }
    }
    throw Error('Invalid constructor');
  }
  const x_20 = 1;
  switch (tag(x_20)) {
  case 0: {
    return block_4(x_2, x_20);
  }
  case 1: {
    return block_4(0, x_20);
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.equate._redArg"] = function(x_1, x_2, x_3) {
  const x_4 = x_3[1];
  const x_5 = x_3[2];
  function block_6(x_7, x_8) {
    const x_9 = 0;
    const x_10 = [0, x_1, x_2];
    const x_11 = [1, x_10, x_5];
    function block_12(x_13) {
      const x_14 = [0, x_9, x_13];
      const x_15 = [1, x_14];
      return x_15;
    }
    switch (tag(x_8)) {
    case 0: {
      x_7[2] = x_11;
      return block_12(x_7);
    }
    case 1: {
      const x_16 = [0, x_4, x_11];
      return block_12(x_16);
    }
    }
    throw Error('Invalid constructor');
  }
  const x_17 = 1;
  switch (tag(x_17)) {
  case 0: {
    return block_6(x_3, x_17);
  }
  case 1: {
    return block_6(0, x_17);
  }
  }
  throw Error('Invalid constructor');
};
code["List.get?Internal._redArg"] = function(x_1, x_2) {
  switch (tag(x_1)) {
  case 1: {
    const x_3 = x_1[1];
    const x_4 = x_1[2];
    const x_5 = 0;
    const x_6 = code["Nat.decEq"](x_2, x_5);
    switch (tag(x_6)) {
    case 1: {
      const x_7 = [1, x_3];
      return x_7;
    }
    case 0: {
      const x_8 = 1;
      const x_9 = code["Nat.sub"](x_2, x_8);
      const x_10 = code["List.get?Internal._redArg"](x_4, x_9);
      return x_10;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_11 = 0;
    return x_11;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect._closed_0"] = function() {
  const x_1 = "⊤";
  return x_1;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect._closed_1"] = function() {
  const x_1 = "⊥";
  return x_1;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain._lam_0._boxed"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain._lam_0"](x_1, x_2, x_3, x_4);
  return x_5;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain._lam_0"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_4, x_2, x_3);
  return x_5;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_3)) {
  case 15: {
    const x_5 = x_4[3];
    switch (tag(x_5)) {
    case 1: {
      const x_6 = x_4[4];
      switch (tag(x_6)) {
      case 1: {
        const x_7 = x_6[2];
        switch (tag(x_7)) {
        case 0: {
          const x_8 = x_3[1];
          const x_9 = x_5[1];
          const x_10 = x_6[1];
          const x_11 = 256;
          const x_12 = code["Katazume.Constraints.complete"](x_1, x_2, x_9, x_11);
          switch (tag(x_12)) {
          case 0: {
            const x_13 = 0;
            return x_13;
          }
          case 1: {
            const x_14 = x_12[1];
            const x_15 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_8, x_10);
            switch (tag(x_15)) {
            case 0: {
              return x_15;
            }
            case 1: {
              const x_16 = x_15[1];
              function block_17(x_18, x_19) {
                const x_20 = [14, x_1, x_14, x_16];
                function block_21(x_22) {
                  return x_22;
                }
                switch (tag(x_19)) {
                case 0: {
                  x_18[1] = x_20;
                  return block_21(x_18);
                }
                case 1: {
                  const x_23 = [1, x_20];
                  return block_21(x_23);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_24 = 1;
              switch (tag(x_24)) {
              case 0: {
                return block_17(x_15, x_24);
              }
              case 1: {
                return block_17(0, x_24);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_25 = 0;
          return x_25;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_26 = 0;
        return x_26;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_27 = 0;
      return x_27;
    }
    }
    throw Error('Invalid constructor');
  }
  case 0: {
    const x_28 = x_3[1];
    function block_29(x_30, x_31) {
      const x_32 = [0, x_1, x_28];
      function block_33(x_34) {
        return x_34;
      }
      switch (tag(x_31)) {
      case 0: {
        x_30[0] = 1;
        x_30[1] = x_32;
        return block_33(x_30);
      }
      case 1: {
        const x_35 = [1, x_32];
        return block_33(x_35);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_36 = 1;
    switch (tag(x_36)) {
    case 0: {
      return block_29(x_3, x_36);
    }
    case 1: {
      return block_29(0, x_36);
    }
    }
    throw Error('Invalid constructor');
  }
  case 12: {
    const x_37 = [11, x_1];
    const x_38 = [1, x_37];
    return x_38;
  }
  case 13: {
    const x_39 = x_4[4];
    switch (tag(x_39)) {
    case 1: {
      const x_40 = x_39[2];
      switch (tag(x_40)) {
      case 0: {
        const x_41 = x_3[1];
        const x_42 = x_4[1];
        const x_43 = x_39[1];
        const x_44 = 256;
        const x_45 = code["Katazume.Constraints.complete"](x_1, x_2, x_42, x_44);
        switch (tag(x_45)) {
        case 0: {
          const x_46 = 0;
          return x_46;
        }
        case 1: {
          const x_47 = x_45[1];
          const x_48 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_41, x_43);
          switch (tag(x_48)) {
          case 0: {
            return x_48;
          }
          case 1: {
            const x_49 = x_48[1];
            function block_50(x_51, x_52) {
              const x_53 = [12, x_1, x_47, x_49];
              function block_54(x_55) {
                return x_55;
              }
              switch (tag(x_52)) {
              case 0: {
                x_51[1] = x_53;
                return block_54(x_51);
              }
              case 1: {
                const x_56 = [1, x_53];
                return block_54(x_56);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_57 = 1;
            switch (tag(x_57)) {
            case 0: {
              return block_50(x_48, x_57);
            }
            case 1: {
              return block_50(0, x_57);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_58 = 0;
        return x_58;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_59 = 0;
      return x_59;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_60 = x_4[2];
    switch (tag(x_60)) {
    case 1: {
      const x_61 = x_4[4];
      switch (tag(x_61)) {
      case 1: {
        const x_62 = x_61[2];
        switch (tag(x_62)) {
        case 0: {
          const x_63 = x_3[1];
          const x_64 = x_60[1];
          const x_65 = x_61[1];
          const x_66 = 256;
          const x_67 = code["Katazume.Constraints.complete"](x_1, x_2, x_64, x_66);
          switch (tag(x_67)) {
          case 0: {
            const x_68 = 0;
            return x_68;
          }
          case 1: {
            const x_69 = x_67[1];
            const x_70 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_63, x_65);
            switch (tag(x_70)) {
            case 0: {
              return x_70;
            }
            case 1: {
              const x_71 = x_70[1];
              function block_72(x_73, x_74) {
                const x_75 = [1, x_1, x_69, x_71];
                function block_76(x_77) {
                  return x_77;
                }
                switch (tag(x_74)) {
                case 0: {
                  x_73[1] = x_75;
                  return block_76(x_73);
                }
                case 1: {
                  const x_78 = [1, x_75];
                  return block_76(x_78);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_79 = 1;
              switch (tag(x_79)) {
              case 0: {
                return block_72(x_70, x_79);
              }
              case 1: {
                return block_72(0, x_79);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_80 = 0;
          return x_80;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_81 = 0;
        return x_81;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_82 = 0;
      return x_82;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_83 = x_4[4];
    switch (tag(x_83)) {
    case 1: {
      const x_84 = x_83[2];
      switch (tag(x_84)) {
      case 1: {
        const x_85 = x_84[2];
        switch (tag(x_85)) {
        case 0: {
          const x_86 = x_3[1];
          const x_87 = x_3[2];
          const x_88 = x_83[1];
          const x_89 = x_84[1];
          const x_90 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_86, x_88);
          switch (tag(x_90)) {
          case 0: {
            return x_90;
          }
          case 1: {
            const x_91 = x_90[1];
            const x_92 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_87, x_89);
            switch (tag(x_92)) {
            case 0: {
              return x_92;
            }
            case 1: {
              const x_93 = x_92[1];
              function block_94(x_95, x_96) {
                const x_97 = [2, x_1, x_91, x_93];
                function block_98(x_99) {
                  return x_99;
                }
                switch (tag(x_96)) {
                case 0: {
                  x_95[1] = x_97;
                  return block_98(x_95);
                }
                case 1: {
                  const x_100 = [1, x_97];
                  return block_98(x_100);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_101 = 1;
              switch (tag(x_101)) {
              case 0: {
                return block_94(x_92, x_101);
              }
              case 1: {
                return block_94(0, x_101);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_102 = 0;
          return x_102;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_103 = 0;
        return x_103;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_104 = 0;
      return x_104;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_105 = x_4[4];
    switch (tag(x_105)) {
    case 1: {
      const x_106 = x_105[2];
      switch (tag(x_106)) {
      case 1: {
        const x_107 = x_106[2];
        switch (tag(x_107)) {
        case 0: {
          const x_108 = x_3[1];
          const x_109 = x_3[2];
          const x_110 = x_105[1];
          const x_111 = x_106[1];
          const x_112 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_108, x_110);
          switch (tag(x_112)) {
          case 0: {
            return x_112;
          }
          case 1: {
            const x_113 = x_112[1];
            const x_114 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_109, x_111);
            switch (tag(x_114)) {
            case 0: {
              return x_114;
            }
            case 1: {
              const x_115 = x_114[1];
              function block_116(x_117, x_118) {
                const x_119 = [3, x_1, x_113, x_115];
                function block_120(x_121) {
                  return x_121;
                }
                switch (tag(x_118)) {
                case 0: {
                  x_117[1] = x_119;
                  return block_120(x_117);
                }
                case 1: {
                  const x_122 = [1, x_119];
                  return block_120(x_122);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_123 = 1;
              switch (tag(x_123)) {
              case 0: {
                return block_116(x_114, x_123);
              }
              case 1: {
                return block_116(0, x_123);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_124 = 0;
          return x_124;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_125 = 0;
        return x_125;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_126 = 0;
      return x_126;
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_127 = x_4[4];
    switch (tag(x_127)) {
    case 1: {
      const x_128 = x_127[2];
      switch (tag(x_128)) {
      case 0: {
        const x_129 = x_3[1];
        const x_130 = x_127[1];
        function block_131(x_132, x_133) {
          const x_134 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_129, x_130);
          switch (tag(x_134)) {
          case 0: {
            return x_134;
          }
          case 1: {
            const x_135 = x_134[1];
            function block_136(x_137, x_138) {
              function block_139(x_140) {
                function block_141(x_142) {
                  return x_142;
                }
                switch (tag(x_138)) {
                case 0: {
                  x_137[1] = x_140;
                  return block_141(x_137);
                }
                case 1: {
                  const x_143 = [1, x_140];
                  return block_141(x_143);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_133)) {
              case 0: {
                x_132[0] = 4;
                x_132[2] = x_135;
                x_132[1] = x_1;
                return block_139(x_132);
              }
              case 1: {
                const x_144 = [4, x_1, x_135];
                return block_139(x_144);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_145 = 1;
            switch (tag(x_145)) {
            case 0: {
              return block_136(x_134, x_145);
            }
            case 1: {
              return block_136(0, x_145);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        const x_146 = 1;
        switch (tag(x_146)) {
        case 0: {
          const x_147 = x_127[2];
          return block_131(x_127, x_146);
        }
        case 1: {
          return block_131(0, x_146);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_148 = 0;
        return x_148;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_149 = 0;
      return x_149;
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_150 = x_4[4];
    switch (tag(x_150)) {
    case 1: {
      const x_151 = x_150[2];
      switch (tag(x_151)) {
      case 0: {
        const x_152 = x_3[1];
        const x_153 = x_150[1];
        function block_154(x_155, x_156) {
          const x_157 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_152, x_153);
          switch (tag(x_157)) {
          case 0: {
            return x_157;
          }
          case 1: {
            const x_158 = x_157[1];
            function block_159(x_160, x_161) {
              function block_162(x_163) {
                function block_164(x_165) {
                  return x_165;
                }
                switch (tag(x_161)) {
                case 0: {
                  x_160[1] = x_163;
                  return block_164(x_160);
                }
                case 1: {
                  const x_166 = [1, x_163];
                  return block_164(x_166);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_156)) {
              case 0: {
                x_155[0] = 5;
                x_155[2] = x_158;
                x_155[1] = x_1;
                return block_162(x_155);
              }
              case 1: {
                const x_167 = [5, x_1, x_158];
                return block_162(x_167);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_168 = 1;
            switch (tag(x_168)) {
            case 0: {
              return block_159(x_157, x_168);
            }
            case 1: {
              return block_159(0, x_168);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        const x_169 = 1;
        switch (tag(x_169)) {
        case 0: {
          const x_170 = x_150[2];
          return block_154(x_150, x_169);
        }
        case 1: {
          return block_154(0, x_169);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_171 = 0;
        return x_171;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_172 = 0;
      return x_172;
    }
    }
    throw Error('Invalid constructor');
  }
  case 9: {
    const x_173 = x_4[1];
    switch (tag(x_173)) {
    case 2: {
      const x_174 = x_173[3];
      switch (tag(x_174)) {
      case 2: {
        const x_175 = x_4[4];
        switch (tag(x_175)) {
        case 1: {
          const x_176 = x_175[2];
          switch (tag(x_176)) {
          case 0: {
            const x_177 = x_3[1];
            const x_178 = x_173[2];
            const x_179 = x_175[1];
            const x_180 = 256;
            const x_181 = code["Katazume.Constraints.complete"](x_1, x_2, x_178, x_180);
            switch (tag(x_181)) {
            case 0: {
              const x_182 = 0;
              return x_182;
            }
            case 1: {
              const x_183 = x_181[1];
              const x_184 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_177, x_179);
              switch (tag(x_184)) {
              case 0: {
                return x_184;
              }
              case 1: {
                const x_185 = x_184[1];
                function block_186(x_187, x_188) {
                  const x_189 = [8, x_1, x_183, x_185];
                  function block_190(x_191) {
                    return x_191;
                  }
                  switch (tag(x_188)) {
                  case 0: {
                    x_187[1] = x_189;
                    return block_190(x_187);
                  }
                  case 1: {
                    const x_192 = [1, x_189];
                    return block_190(x_192);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_193 = 1;
                switch (tag(x_193)) {
                case 0: {
                  return block_186(x_184, x_193);
                }
                case 1: {
                  return block_186(0, x_193);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_194 = 0;
            return x_194;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_195 = 0;
          return x_195;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_196 = 0;
        return x_196;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_197 = 0;
      return x_197;
    }
    }
    throw Error('Invalid constructor');
  }
  case 10: {
    const x_198 = x_4[1];
    switch (tag(x_198)) {
    case 2: {
      const x_199 = x_198[3];
      switch (tag(x_199)) {
      case 2: {
        const x_200 = x_4[4];
        switch (tag(x_200)) {
        case 1: {
          const x_201 = x_200[2];
          switch (tag(x_201)) {
          case 0: {
            const x_202 = x_3[1];
            const x_203 = x_198[1];
            const x_204 = x_200[1];
            const x_205 = 256;
            const x_206 = code["Katazume.Constraints.complete"](x_1, x_2, x_203, x_205);
            switch (tag(x_206)) {
            case 0: {
              const x_207 = 0;
              return x_207;
            }
            case 1: {
              const x_208 = x_206[1];
              const x_209 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_202, x_204);
              switch (tag(x_209)) {
              case 0: {
                return x_209;
              }
              case 1: {
                const x_210 = x_209[1];
                function block_211(x_212, x_213) {
                  const x_214 = [9, x_1, x_208, x_210];
                  function block_215(x_216) {
                    return x_216;
                  }
                  switch (tag(x_213)) {
                  case 0: {
                    x_212[1] = x_214;
                    return block_215(x_212);
                  }
                  case 1: {
                    const x_217 = [1, x_214];
                    return block_215(x_217);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_218 = 1;
                switch (tag(x_218)) {
                case 0: {
                  return block_211(x_209, x_218);
                }
                case 1: {
                  return block_211(0, x_218);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_219 = 0;
            return x_219;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_220 = 0;
          return x_220;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_221 = 0;
        return x_221;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_222 = 0;
      return x_222;
    }
    }
    throw Error('Invalid constructor');
  }
  case 11: {
    const x_223 = x_4[4];
    switch (tag(x_223)) {
    case 1: {
      const x_224 = x_223[2];
      switch (tag(x_224)) {
      case 1: {
        const x_225 = x_224[2];
        switch (tag(x_225)) {
        case 1: {
          const x_226 = x_225[2];
          switch (tag(x_226)) {
          case 0: {
            const x_227 = x_3[1];
            const x_228 = x_3[2];
            const x_229 = x_3[3];
            const x_230 = x_223[1];
            const x_231 = x_224[1];
            const x_232 = x_225[1];
            const x_233 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_227, x_230);
            switch (tag(x_233)) {
            case 0: {
              return x_233;
            }
            case 1: {
              const x_234 = x_233[1];
              const x_235 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_228, x_231);
              switch (tag(x_235)) {
              case 0: {
                return x_235;
              }
              case 1: {
                const x_236 = x_235[1];
                const x_237 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.annotate"](x_1, x_2, x_229, x_232);
                switch (tag(x_237)) {
                case 0: {
                  return x_237;
                }
                case 1: {
                  const x_238 = x_237[1];
                  function block_239(x_240, x_241) {
                    const x_242 = [10, x_1, x_234, x_236, x_238];
                    function block_243(x_244) {
                      return x_244;
                    }
                    switch (tag(x_241)) {
                    case 0: {
                      x_240[1] = x_242;
                      return block_243(x_240);
                    }
                    case 1: {
                      const x_245 = [1, x_242];
                      return block_243(x_245);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  const x_246 = 1;
                  switch (tag(x_246)) {
                  case 0: {
                    return block_239(x_237, x_246);
                  }
                  case 1: {
                    return block_239(0, x_246);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_247 = 0;
            return x_247;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_248 = 0;
          return x_248;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_249 = 0;
        return x_249;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_250 = 0;
      return x_250;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_251 = 0;
    return x_251;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Constraints.complete"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["Katazume.Constraints.complete._closed_0"]();
  const x_6 = [0, x_1, x_5];
  const x_7 = [1, x_6];
  const x_8 = code["_private.Katazume.Constraints.0.Katazume.Constraints.readType"](x_1, x_2, x_7, x_4, x_4, x_3);
  switch (tag(x_8)) {
  case 0: {
    const x_9 = 0;
    return x_9;
  }
  case 1: {
    const x_10 = x_8[1];
    function block_11(x_12, x_13) {
      const x_14 = x_10[1];
      function block_15(x_16) {
        return x_16;
      }
      switch (tag(x_13)) {
      case 0: {
        x_12[1] = x_14;
        return block_15(x_12);
      }
      case 1: {
        const x_17 = [1, x_14];
        return block_15(x_17);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_18 = 1;
    switch (tag(x_18)) {
    case 0: {
      return block_11(x_8, x_18);
    }
    case 1: {
      return block_11(0, x_18);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Constraints.complete._closed_0"] = function() {
  const x_1 = "⊤";
  return x_1;
};
code["_private.Katazume.Constraints.0.Katazume.Constraints.readType"] = function(x_1, x_2, x_3, x_4, x_5, x_6) {
  const x_7 = 0;
  const x_8 = code["Nat.decEq"](x_4, x_7);
  switch (tag(x_8)) {
  case 1: {
    const x_9 = 0;
    return x_9;
  }
  case 0: {
    const x_10 = code["Nat.decEq"](x_5, x_7);
    switch (tag(x_10)) {
    case 1: {
      const x_11 = 0;
      return x_11;
    }
    case 0: {
      const x_12 = 1;
      const x_13 = code["Nat.sub"](x_4, x_12);
      const x_14 = code["Nat.sub"](x_5, x_12);
      switch (tag(x_6)) {
      case 0: {
        const x_15 = x_6[1];
        const x_16 = code["List.lookup._at_._private.Katazume.Constraints.0.Katazume.Constraints.head?.spec_0._redArg"](x_15, x_2);
        switch (tag(x_16)) {
        case 0: {
          switch (tag(x_3)) {
          case 0: {
            const x_17 = 0;
            return x_17;
          }
          case 1: {
            const x_18 = x_3[1];
            function block_19(x_20, x_21) {
              const x_22 = [0, x_18, x_14];
              function block_23(x_24) {
                return x_24;
              }
              switch (tag(x_21)) {
              case 0: {
                x_20[1] = x_22;
                return block_23(x_20);
              }
              case 1: {
                const x_25 = [1, x_22];
                return block_23(x_25);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_26 = 1;
            switch (tag(x_26)) {
            case 0: {
              return block_19(x_3, x_26);
            }
            case 1: {
              return block_19(0, x_26);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          const x_27 = x_16[1];
          const x_28 = code["_private.Katazume.Constraints.0.Katazume.Constraints.readType"](x_1, x_2, x_3, x_13, x_14, x_27);
          return x_28;
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        const x_29 = x_6[1];
        function block_30(x_31, x_32) {
          const x_33 = [0, x_29, x_14];
          function block_34(x_35) {
            return x_35;
          }
          switch (tag(x_32)) {
          case 0: {
            x_31[1] = x_33;
            return block_34(x_31);
          }
          case 1: {
            const x_36 = [1, x_33];
            return block_34(x_36);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_37 = 1;
        switch (tag(x_37)) {
        case 0: {
          return block_30(x_6, x_37);
        }
        case 1: {
          return block_30(0, x_37);
        }
        }
        throw Error('Invalid constructor');
      }
      case 2: {
        const x_38 = x_6[3];
        const x_39 = x_6[1];
        const x_40 = x_6[2];
        const x_41 = code["_private.Katazume.Constraints.0.Katazume.Constraints.readType"](x_1, x_2, x_3, x_13, x_14, x_39);
        switch (tag(x_41)) {
        case 0: {
          return x_41;
        }
        case 1: {
          const x_42 = x_41[1];
          const x_43 = x_42[1];
          const x_44 = x_42[2];
          const x_45 = code["_private.Katazume.Constraints.0.Katazume.Constraints.readType"](x_1, x_2, x_3, x_13, x_44, x_40);
          switch (tag(x_45)) {
          case 0: {
            return x_45;
          }
          case 1: {
            const x_46 = x_45[1];
            function block_47(x_48, x_49) {
              const x_50 = x_46[1];
              const x_51 = x_46[2];
              function block_52(x_53, x_54) {
                const x_55 = code["Katazume.Constraints.Shape.build"](x_1, x_38, x_43, x_50);
                function block_56(x_57) {
                  function block_58(x_59) {
                    return x_59;
                  }
                  switch (tag(x_49)) {
                  case 0: {
                    x_48[1] = x_57;
                    return block_58(x_48);
                  }
                  case 1: {
                    const x_60 = [1, x_57];
                    return block_58(x_60);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_54)) {
                case 0: {
                  x_53[1] = x_55;
                  return block_56(x_53);
                }
                case 1: {
                  const x_61 = [0, x_55, x_51];
                  return block_56(x_61);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_62 = 1;
              switch (tag(x_62)) {
              case 0: {
                return block_52(x_46, x_62);
              }
              case 1: {
                return block_52(0, x_62);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_63 = 1;
            switch (tag(x_63)) {
            case 0: {
              return block_47(x_45, x_63);
            }
            case 1: {
              return block_47(0, x_63);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Constraints.Shape.build"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_2)) {
  case 0: {
    const x_5 = [2, x_1, x_3, x_4];
    return x_5;
  }
  case 1: {
    const x_6 = [3, x_1, x_3, x_4];
    return x_6;
  }
  case 2: {
    const x_7 = [5, x_1, x_3, x_4];
    return x_7;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._lam_1"] = function(x_1, x_2, x_3, x_4, x_5) {
  const x_6 = [0, x_1];
  const x_7 = 256;
  const x_8 = code["Katazume.Constraints.complete"](x_2, x_5, x_6, x_7);
  switch (tag(x_8)) {
  case 0: {
    const x_9 = 0;
    return x_9;
  }
  case 1: {
    const x_10 = x_8[1];
    const x_11 = x_3(x_5);
    switch (tag(x_11)) {
    case 0: {
      return x_11;
    }
    case 1: {
      const x_12 = x_11[1];
      function block_13(x_14, x_15) {
        const x_16 = [6, x_2, x_4, x_10, x_12];
        function block_17(x_18) {
          return x_18;
        }
        switch (tag(x_15)) {
        case 0: {
          x_14[1] = x_16;
          return block_17(x_14);
        }
        case 1: {
          const x_19 = [1, x_16];
          return block_17(x_19);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_20 = 1;
      switch (tag(x_20)) {
      case 0: {
        return block_13(x_11, x_20);
      }
      case 1: {
        return block_13(0, x_20);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeConstraints._lam_0"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7) {
  const x_8 = code["Katazume.Constraints.ground._redArg"](x_1);
  const x_9 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.constrain"](x_2, x_3, x_4, x_8, x_7);
  return x_9;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.proposeElimination"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_3)) {
  case 2: {
    const x_5 = x_3[1];
    switch (tag(x_5)) {
    case 15: {
      const x_6 = x_3[2];
      const x_7 = x_5[1];
      function block_8(x_9, x_10) {
        function block_11(x_12) {
          const x_13 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.specializeHead"](x_1, x_2, x_7, x_12);
          switch (tag(x_13)) {
          case 0: {
            const x_14 = 0;
            return x_14;
          }
          case 1: {
            const x_15 = x_13[1];
            const x_16 = x_15[2];
            switch (tag(x_16)) {
            case 2: {
              const x_17 = x_15[1];
              const x_18 = x_16[2];
              const x_19 = x_16[3];
              function block_20(x_21, x_22) {
                const x_23 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_19, x_4);
                switch (tag(x_23)) {
                case 0: {
                  const x_24 = 0;
                  return x_24;
                }
                case 1: {
                  const x_25 = code["Katazume.accept"](x_1, x_2, x_6, x_18);
                  switch (tag(x_25)) {
                  case 0: {
                    return x_25;
                  }
                  case 1: {
                    const x_26 = x_25[1];
                    function block_27(x_28, x_29) {
                      function block_30(x_31) {
                        function block_32(x_33) {
                          return x_33;
                        }
                        switch (tag(x_29)) {
                        case 0: {
                          x_28[1] = x_31;
                          return block_32(x_28);
                        }
                        case 1: {
                          const x_34 = [1, x_31];
                          return block_32(x_34);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      switch (tag(x_22)) {
                      case 0: {
                        x_21[3] = x_26;
                        x_21[2] = x_17;
                        x_21[1] = x_1;
                        return block_30(x_21);
                      }
                      case 1: {
                        const x_35 = [2, x_1, x_17, x_26];
                        return block_30(x_35);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_36 = 1;
                    switch (tag(x_36)) {
                    case 0: {
                      return block_27(x_25, x_36);
                    }
                    case 1: {
                      return block_27(0, x_36);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              const x_37 = 1;
              switch (tag(x_37)) {
              case 0: {
                const x_38 = x_16[1];
                return block_20(x_16, x_37);
              }
              case 1: {
                return block_20(0, x_37);
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              const x_39 = 0;
              return x_39;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_10)) {
        case 0: {
          x_9[0] = 1;
          x_9[1] = x_4;
          return block_11(x_9);
        }
        case 1: {
          const x_40 = [1, x_4];
          return block_11(x_40);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_41 = 1;
      switch (tag(x_41)) {
      case 0: {
        return block_8(x_5, x_41);
      }
      case 1: {
        return block_8(0, x_41);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_42 = 0;
      return x_42;
    }
    }
    throw Error('Invalid constructor');
  }
  case 11: {
    const x_43 = x_3[1];
    switch (tag(x_43)) {
    case 15: {
      const x_44 = x_3[2];
      const x_45 = x_3[3];
      function block_46(x_47, x_48) {
        const x_49 = x_43[1];
        const x_50 = 0;
        const x_51 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.specializeHead"](x_1, x_2, x_49, x_50);
        switch (tag(x_51)) {
        case 0: {
          return x_50;
        }
        case 1: {
          const x_52 = x_51[1];
          const x_53 = x_52[2];
          switch (tag(x_53)) {
          case 5: {
            const x_54 = x_52[1];
            const x_55 = x_53[2];
            const x_56 = x_53[3];
            function block_57(x_58, x_59) {
              function block_60(x_61) {
                const x_62 = code["Katazume.accept"](x_1, x_2, x_44, x_61);
                switch (tag(x_62)) {
                case 0: {
                  return x_62;
                }
                case 1: {
                  const x_63 = x_62[1];
                  function block_64(x_65) {
                    const x_66 = code["Katazume.accept"](x_1, x_2, x_45, x_65);
                    switch (tag(x_66)) {
                    case 0: {
                      return x_66;
                    }
                    case 1: {
                      const x_67 = x_66[1];
                      function block_68(x_69, x_70) {
                        const x_71 = [10, x_1, x_54, x_63, x_67];
                        function block_72(x_73) {
                          return x_73;
                        }
                        switch (tag(x_70)) {
                        case 0: {
                          x_69[1] = x_71;
                          return block_72(x_69);
                        }
                        case 1: {
                          const x_74 = [1, x_71];
                          return block_72(x_74);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      const x_75 = 1;
                      switch (tag(x_75)) {
                      case 0: {
                        return block_68(x_66, x_75);
                      }
                      case 1: {
                        return block_68(0, x_75);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_48)) {
                  case 0: {
                    x_47[0] = 2;
                    x_47[3] = x_4;
                    x_47[2] = x_56;
                    x_47[1] = x_1;
                    return block_64(x_47);
                  }
                  case 1: {
                    const x_76 = [2, x_1, x_56, x_4];
                    return block_64(x_76);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_59)) {
              case 0: {
                x_58[0] = 2;
                x_58[3] = x_4;
                x_58[1] = x_1;
                return block_60(x_58);
              }
              case 1: {
                const x_77 = [2, x_1, x_55, x_4];
                return block_60(x_77);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_78 = 1;
            switch (tag(x_78)) {
            case 0: {
              const x_79 = x_53[1];
              return block_57(x_53, x_78);
            }
            case 1: {
              return block_57(0, x_78);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            return x_50;
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_80 = 1;
      switch (tag(x_80)) {
      case 0: {
        const x_81 = x_3[1];
        return block_46(x_3, x_80);
      }
      case 1: {
        return block_46(0, x_80);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_82 = 0;
      return x_82;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_83 = 0;
    return x_83;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.specializeHead"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = 0;
  const x_6 = code["Katazume.elaborate"](x_1, x_2, x_3, x_5);
  switch (tag(x_6)) {
  case 0: {
    return x_5;
  }
  case 1: {
    const x_7 = x_6[1];
    const x_8 = x_7[1];
    switch (tag(x_8)) {
    case 6: {
      const x_9 = x_7[2];
      function block_10(x_11, x_12) {
        const x_13 = x_8[2];
        function block_14(x_15, x_16) {
          function block_17(x_18) {
            switch (tag(x_9)) {
            case 0: {
              return x_5;
            }
            case 1: {
              const x_19 = x_9[1];
              function block_20(x_21, x_22) {
                function block_23(x_24) {
                  const x_25 = code["Katazume.Ty.instantiate"](x_1, x_13, x_18);
                  function block_26(x_27) {
                    function block_28(x_29) {
                      return x_29;
                    }
                    switch (tag(x_22)) {
                    case 0: {
                      x_21[1] = x_27;
                      return block_28(x_21);
                    }
                    case 1: {
                      const x_30 = [1, x_27];
                      return block_28(x_30);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_16)) {
                  case 0: {
                    x_15[0] = 0;
                    x_15[2] = x_25;
                    x_15[1] = x_24;
                    return block_26(x_15);
                  }
                  case 1: {
                    const x_31 = [0, x_24, x_25];
                    return block_26(x_31);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_12)) {
                case 0: {
                  x_11[0] = 14;
                  x_11[3] = x_19;
                  x_11[2] = x_18;
                  x_11[1] = x_1;
                  return block_23(x_11);
                }
                case 1: {
                  const x_32 = [14, x_1, x_18, x_19];
                  return block_23(x_32);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_33 = 1;
              switch (tag(x_33)) {
              case 0: {
                return block_20(x_9, x_33);
              }
              case 1: {
                return block_20(0, x_33);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_13)) {
          case 2: {
            switch (tag(x_4)) {
            case 1: {
              const x_34 = x_13[3];
              const x_35 = x_4[1];
              const x_36 = code["Katazume.Ty.instanceArgument"](x_1, x_34, x_35);
              return block_17(x_36);
            }
            default: {
              const x_37 = x_13[2];
              const x_38 = x_13[3];
              const x_39 = 1;
              const x_40 = code["Nat.add"](x_1, x_39);
              const x_41 = [2, x_40, x_37, x_38];
              const x_42 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.specializeHead._lam_0"](x_1, x_41, x_4);
              return block_17(x_42);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_43 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.specializeHead._lam_0"](x_1, x_13, x_4);
            return block_17(x_43);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_44 = 1;
        switch (tag(x_44)) {
        case 0: {
          const x_45 = x_8[1];
          return block_14(x_8, x_44);
        }
        case 1: {
          return block_14(0, x_44);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_46 = 1;
      switch (tag(x_46)) {
      case 0: {
        const x_47 = x_7[3];
        const x_48 = x_7[1];
        return block_10(x_7, x_46);
      }
      case 1: {
        return block_10(0, x_46);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      return x_5;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.elaborate"] = function(x_1, x_2, x_3, x_4) {
  function block_5(x_6) {
    switch (tag(x_4)) {
    case 1: {
      const x_7 = x_4[1];
      function block_8(x_9, x_10) {
        const x_11 = x_6[1];
        const x_12 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_11, x_7);
        switch (tag(x_12)) {
        case 0: {
          function block_13(x_14, x_15) {
            function block_16(x_17) {
              function block_18(x_19) {
                return x_19;
              }
              switch (tag(x_10)) {
              case 0: {
                x_9[0] = 0;
                x_9[1] = x_17;
                return block_18(x_9);
              }
              case 1: {
                const x_20 = [0, x_17];
                return block_18(x_20);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_15)) {
            case 0: {
              x_14[0] = 7;
              x_14[3] = x_11;
              x_14[2] = x_7;
              x_14[1] = x_1;
              return block_16(x_14);
            }
            case 1: {
              const x_21 = [7, x_1, x_7, x_11];
              return block_16(x_21);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_22 = 1;
          switch (tag(x_22)) {
          case 0: {
            const x_23 = x_6[3];
            const x_24 = x_6[2];
            const x_25 = x_6[1];
            return block_13(x_6, x_22);
          }
          case 1: {
            return block_13(0, x_22);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          function block_26(x_27) {
            return x_27;
          }
          switch (tag(x_10)) {
          case 0: {
            x_9[1] = x_6;
            return block_26(x_9);
          }
          case 1: {
            const x_28 = [1, x_6];
            return block_26(x_28);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_29 = 1;
      switch (tag(x_29)) {
      case 0: {
        return block_8(x_4, x_29);
      }
      case 1: {
        return block_8(0, x_29);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_30 = [1, x_6];
      return x_30;
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_3)) {
  case 0: {
    const x_31 = x_3[1];
    function block_32(x_33, x_34) {
      const x_35 = code["List.get?Internal._redArg"](x_2, x_31);
      switch (tag(x_35)) {
      case 1: {
        const x_36 = x_35[1];
        function block_37(x_38, x_39) {
          const x_40 = [0, x_1, x_31];
          function block_41(x_42) {
            const x_43 = 0;
            const x_44 = [0, x_36, x_42, x_43];
            return block_5(x_44);
          }
          switch (tag(x_39)) {
          case 0: {
            x_38[1] = x_40;
            return block_41(x_38);
          }
          case 1: {
            const x_45 = [1, x_40];
            return block_41(x_45);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_46 = 1;
        switch (tag(x_46)) {
        case 0: {
          return block_37(x_35, x_46);
        }
        case 1: {
          return block_37(0, x_46);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        function block_47(x_48) {
          const x_49 = [0, x_48];
          return x_49;
        }
        switch (tag(x_34)) {
        case 0: {
          return block_47(x_33);
        }
        case 1: {
          const x_50 = [0, x_31];
          return block_47(x_50);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_51 = 1;
    switch (tag(x_51)) {
    case 0: {
      return block_32(x_3, x_51);
    }
    case 1: {
      return block_32(0, x_51);
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    switch (tag(x_4)) {
    case 1: {
      const x_52 = x_4[1];
      switch (tag(x_52)) {
      case 2: {
        const x_53 = x_3[1];
        function block_54(x_55, x_56) {
          const x_57 = x_52[2];
          const x_58 = x_52[3];
          const x_59 = [1, x_57, x_2];
          function block_60(x_61) {
            const x_62 = code["Katazume.elaborate"](x_1, x_59, x_53, x_61);
            switch (tag(x_62)) {
            case 0: {
              const x_63 = x_62[1];
              function block_64(x_65, x_66) {
                const x_67 = 0;
                const x_68 = [5, x_67, x_63];
                function block_69(x_70) {
                  return x_70;
                }
                switch (tag(x_66)) {
                case 0: {
                  x_65[1] = x_68;
                  return block_69(x_65);
                }
                case 1: {
                  const x_71 = [0, x_68];
                  return block_69(x_71);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_72 = 1;
              switch (tag(x_72)) {
              case 0: {
                return block_64(x_62, x_72);
              }
              case 1: {
                return block_64(0, x_72);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              switch (tag(x_62)) {
              case 0: {
                return x_62;
              }
              case 1: {
                const x_73 = x_62[1];
                const x_74 = x_73[2];
                const x_75 = x_73[3];
                function block_76(x_77, x_78) {
                  function block_79(x_80) {
                    function block_81(x_82) {
                      return block_5(x_82);
                    }
                    switch (tag(x_78)) {
                    case 0: {
                      x_77[2] = x_80;
                      x_77[1] = x_52;
                      return block_81(x_77);
                    }
                    case 1: {
                      const x_83 = [0, x_52, x_80, x_75];
                      return block_81(x_83);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_74)) {
                  case 0: {
                    return block_79(x_74);
                  }
                  case 1: {
                    const x_84 = x_74[1];
                    function block_85(x_86, x_87) {
                      const x_88 = [1, x_1, x_57, x_84];
                      function block_89(x_90) {
                        return block_79(x_90);
                      }
                      switch (tag(x_87)) {
                      case 0: {
                        x_86[1] = x_88;
                        return block_89(x_86);
                      }
                      case 1: {
                        const x_91 = [1, x_88];
                        return block_89(x_91);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_92 = 1;
                    switch (tag(x_92)) {
                    case 0: {
                      return block_85(x_74, x_92);
                    }
                    case 1: {
                      return block_85(0, x_92);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_93 = 1;
                switch (tag(x_93)) {
                case 0: {
                  const x_94 = x_73[1];
                  return block_76(x_73, x_93);
                }
                case 1: {
                  return block_76(0, x_93);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_56)) {
          case 0: {
            x_55[1] = x_58;
            return block_60(x_55);
          }
          case 1: {
            const x_95 = [1, x_58];
            return block_60(x_95);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_96 = 1;
        switch (tag(x_96)) {
        case 0: {
          return block_54(x_3, x_96);
        }
        case 1: {
          return block_54(0, x_96);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        function block_97(x_98, x_99) {
          const x_100 = [2, x_1, x_52];
          function block_101(x_102) {
            return x_102;
          }
          switch (tag(x_99)) {
          case 0: {
            x_98[0] = 0;
            x_98[1] = x_100;
            return block_101(x_98);
          }
          case 1: {
            const x_103 = [0, x_100];
            return block_101(x_103);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_104 = 1;
        switch (tag(x_104)) {
        case 0: {
          const x_105 = x_4[1];
          return block_97(x_4, x_104);
        }
        case 1: {
          return block_97(0, x_104);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_106 = code["Katazume.elaborate._closed_0"]();
      return x_106;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_107 = x_3[1];
    switch (tag(x_107)) {
    case 1: {
      const x_108 = x_3[2];
      function block_109(x_110, x_111) {
        const x_112 = x_107[1];
        const x_113 = 0;
        const x_114 = code["Katazume.elaborate"](x_1, x_2, x_108, x_113);
        switch (tag(x_114)) {
        case 0: {
          const x_115 = x_114[1];
          function block_116(x_117, x_118) {
            const x_119 = 1;
            function block_120(x_121) {
              function block_122(x_123) {
                return x_123;
              }
              switch (tag(x_118)) {
              case 0: {
                x_117[1] = x_121;
                return block_122(x_117);
              }
              case 1: {
                const x_124 = [0, x_121];
                return block_122(x_124);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_111)) {
            case 0: {
              x_110[0] = 5;
              x_110[2] = x_115;
              x_110[1] = x_119;
              return block_120(x_110);
            }
            case 1: {
              const x_125 = [5, x_119, x_115];
              return block_120(x_125);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_126 = 1;
          switch (tag(x_126)) {
          case 0: {
            return block_116(x_114, x_126);
          }
          case 1: {
            return block_116(0, x_126);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          switch (tag(x_114)) {
          case 0: {
            return x_114;
          }
          case 1: {
            const x_127 = x_114[1];
            const x_128 = x_127[1];
            function block_129(x_130) {
              const x_131 = code["Katazume.elaborate"](x_1, x_130, x_112, x_4);
              switch (tag(x_131)) {
              case 0: {
                const x_132 = x_131[1];
                function block_133(x_134, x_135) {
                  const x_136 = 0;
                  const x_137 = [5, x_136, x_132];
                  const x_138 = [5, x_136, x_137];
                  function block_139(x_140) {
                    return x_140;
                  }
                  switch (tag(x_135)) {
                  case 0: {
                    x_134[1] = x_138;
                    return block_139(x_134);
                  }
                  case 1: {
                    const x_141 = [0, x_138];
                    return block_139(x_141);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_142 = 1;
                switch (tag(x_142)) {
                case 0: {
                  return block_133(x_131, x_142);
                }
                case 1: {
                  return block_133(0, x_142);
                }
                }
                throw Error('Invalid constructor');
              }
              case 1: {
                switch (tag(x_131)) {
                case 0: {
                  return x_131;
                }
                case 1: {
                  const x_143 = x_131[1];
                  const x_144 = x_143[1];
                  const x_145 = partial(code["Katazume.elaborate._lam_0"], [x_1, x_128]);
                  const x_146 = code["_private.Katazume.Editor.0.Katazume.combine._redArg"](x_145, x_144, x_143, x_127);
                  return block_5(x_146);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_111)) {
            case 0: {
              x_110[0] = 1;
              x_110[2] = x_2;
              x_110[1] = x_128;
              return block_129(x_110);
            }
            case 1: {
              const x_147 = [1, x_128, x_2];
              return block_129(x_147);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_148 = 1;
      switch (tag(x_148)) {
      case 0: {
        const x_149 = x_3[1];
        return block_109(x_3, x_148);
      }
      case 1: {
        return block_109(0, x_148);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_150 = x_3[2];
      function block_151(x_152, x_153) {
        const x_154 = 0;
        const x_155 = code["Katazume.elaborate"](x_1, x_2, x_107, x_154);
        switch (tag(x_155)) {
        case 0: {
          const x_156 = x_155[1];
          function block_157(x_158, x_159) {
            const x_160 = 0;
            function block_161(x_162) {
              function block_163(x_164) {
                return x_164;
              }
              switch (tag(x_159)) {
              case 0: {
                x_158[1] = x_162;
                return block_163(x_158);
              }
              case 1: {
                const x_165 = [0, x_162];
                return block_163(x_165);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_153)) {
            case 0: {
              x_152[0] = 5;
              x_152[2] = x_156;
              x_152[1] = x_160;
              return block_161(x_152);
            }
            case 1: {
              const x_166 = [5, x_160, x_156];
              return block_161(x_166);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_167 = 1;
          switch (tag(x_167)) {
          case 0: {
            return block_157(x_155, x_167);
          }
          case 1: {
            return block_157(0, x_167);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          switch (tag(x_155)) {
          case 0: {
            return x_155;
          }
          case 1: {
            const x_168 = x_155[1];
            function block_169(x_170, x_171) {
              const x_172 = x_168[1];
              switch (tag(x_172)) {
              case 2: {
                const x_173 = x_172[2];
                const x_174 = x_172[3];
                const x_175 = [1, x_173];
                const x_176 = code["Katazume.elaborate"](x_1, x_2, x_150, x_175);
                switch (tag(x_176)) {
                case 0: {
                  const x_177 = x_176[1];
                  function block_178(x_179, x_180) {
                    const x_181 = 1;
                    function block_182(x_183) {
                      function block_184(x_185) {
                        return x_185;
                      }
                      switch (tag(x_180)) {
                      case 0: {
                        x_179[1] = x_183;
                        return block_184(x_179);
                      }
                      case 1: {
                        const x_186 = [0, x_183];
                        return block_184(x_186);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    switch (tag(x_153)) {
                    case 0: {
                      x_152[0] = 5;
                      x_152[2] = x_177;
                      x_152[1] = x_181;
                      return block_182(x_152);
                    }
                    case 1: {
                      const x_187 = [5, x_181, x_177];
                      return block_182(x_187);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  const x_188 = 1;
                  switch (tag(x_188)) {
                  case 0: {
                    return block_178(x_176, x_188);
                  }
                  case 1: {
                    return block_178(0, x_188);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                case 1: {
                  switch (tag(x_176)) {
                  case 0: {
                    return x_176;
                  }
                  case 1: {
                    const x_189 = x_176[1];
                    const x_190 = partial(code["Katazume.elaborate._lam_1"], [x_1]);
                    const x_191 = code["_private.Katazume.Editor.0.Katazume.combine._redArg"](x_190, x_174, x_168, x_189);
                    return block_5(x_191);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                const x_192 = 0;
                function block_193(x_194) {
                  const x_195 = [5, x_192, x_194];
                  function block_196(x_197) {
                    return x_197;
                  }
                  switch (tag(x_171)) {
                  case 0: {
                    x_170[0] = 0;
                    x_170[1] = x_195;
                    return block_196(x_170);
                  }
                  case 1: {
                    const x_198 = [0, x_195];
                    return block_196(x_198);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_153)) {
                case 0: {
                  x_152[2] = x_172;
                  x_152[1] = x_1;
                  return block_193(x_152);
                }
                case 1: {
                  const x_199 = [2, x_1, x_172];
                  return block_193(x_199);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            const x_200 = 1;
            switch (tag(x_200)) {
            case 0: {
              return block_169(x_155, x_200);
            }
            case 1: {
              return block_169(0, x_200);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_201 = 1;
      switch (tag(x_201)) {
      case 0: {
        const x_202 = x_3[1];
        return block_151(x_3, x_201);
      }
      case 1: {
        return block_151(0, x_201);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_203 = x_3[1];
    const x_204 = x_3[2];
    function block_205(x_206, x_207) {
      const x_208 = partial(code["Katazume.elaborate._lam_2"], [x_1]);
      function block_209(x_210, x_211) {
        const x_212 = code["Katazume.elaborate"](x_1, x_2, x_203, x_210);
        switch (tag(x_212)) {
        case 0: {
          const x_213 = x_212[1];
          function block_214(x_215, x_216) {
            const x_217 = 0;
            function block_218(x_219) {
              function block_220(x_221) {
                return x_221;
              }
              switch (tag(x_216)) {
              case 0: {
                x_215[1] = x_219;
                return block_220(x_215);
              }
              case 1: {
                const x_222 = [0, x_219];
                return block_220(x_222);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_207)) {
            case 0: {
              x_206[0] = 5;
              x_206[2] = x_213;
              x_206[1] = x_217;
              return block_218(x_206);
            }
            case 1: {
              const x_223 = [5, x_217, x_213];
              return block_218(x_223);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_224 = 1;
          switch (tag(x_224)) {
          case 0: {
            return block_214(x_212, x_224);
          }
          case 1: {
            return block_214(0, x_224);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          switch (tag(x_212)) {
          case 0: {
            return x_212;
          }
          case 1: {
            const x_225 = x_212[1];
            const x_226 = code["Katazume.elaborate"](x_1, x_2, x_204, x_211);
            switch (tag(x_226)) {
            case 0: {
              const x_227 = x_226[1];
              function block_228(x_229, x_230) {
                const x_231 = 1;
                function block_232(x_233) {
                  function block_234(x_235) {
                    return x_235;
                  }
                  switch (tag(x_230)) {
                  case 0: {
                    x_229[1] = x_233;
                    return block_234(x_229);
                  }
                  case 1: {
                    const x_236 = [0, x_233];
                    return block_234(x_236);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_207)) {
                case 0: {
                  x_206[0] = 5;
                  x_206[2] = x_227;
                  x_206[1] = x_231;
                  return block_232(x_206);
                }
                case 1: {
                  const x_237 = [5, x_231, x_227];
                  return block_232(x_237);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_238 = 1;
              switch (tag(x_238)) {
              case 0: {
                return block_228(x_226, x_238);
              }
              case 1: {
                return block_228(0, x_238);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              switch (tag(x_226)) {
              case 0: {
                return x_226;
              }
              case 1: {
                const x_239 = x_226[1];
                const x_240 = x_225[1];
                const x_241 = x_239[1];
                const x_242 = [3, x_1, x_240, x_241];
                const x_243 = code["_private.Katazume.Editor.0.Katazume.combine._redArg"](x_208, x_242, x_225, x_239);
                return block_5(x_243);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_4)) {
      case 0: {
        return block_209(x_4, x_4);
      }
      case 1: {
        const x_244 = x_4[1];
        switch (tag(x_244)) {
        case 3: {
          const x_245 = x_244[2];
          const x_246 = x_244[3];
          const x_247 = [1, x_245];
          const x_248 = [1, x_246];
          return block_209(x_247, x_248);
        }
        default: {
          function block_249(x_250, x_251) {
            const x_252 = [3, x_1, x_244];
            function block_253(x_254) {
              return x_254;
            }
            switch (tag(x_251)) {
            case 0: {
              x_250[0] = 0;
              x_250[1] = x_252;
              return block_253(x_250);
            }
            case 1: {
              const x_255 = [0, x_252];
              return block_253(x_255);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_256 = 1;
          switch (tag(x_256)) {
          case 0: {
            const x_257 = x_4[1];
            return block_249(x_4, x_256);
          }
          case 1: {
            return block_249(0, x_256);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_258 = 1;
    switch (tag(x_258)) {
    case 0: {
      return block_205(x_3, x_258);
    }
    case 1: {
      return block_205(0, x_258);
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_259 = x_3[1];
    const x_260 = 0;
    const x_261 = code["Katazume.elaborate"](x_1, x_2, x_259, x_260);
    switch (tag(x_261)) {
    case 0: {
      const x_262 = x_261[1];
      function block_263(x_264, x_265) {
        const x_266 = 0;
        const x_267 = [5, x_266, x_262];
        function block_268(x_269) {
          return x_269;
        }
        switch (tag(x_265)) {
        case 0: {
          x_264[1] = x_267;
          return block_268(x_264);
        }
        case 1: {
          const x_270 = [0, x_267];
          return block_268(x_270);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_271 = 1;
      switch (tag(x_271)) {
      case 0: {
        return block_263(x_261, x_271);
      }
      case 1: {
        return block_263(0, x_271);
      }
      }
      throw Error('Invalid constructor');
    }
    case 1: {
      switch (tag(x_261)) {
      case 0: {
        return x_261;
      }
      case 1: {
        const x_272 = x_261[1];
        function block_273(x_274, x_275) {
          const x_276 = x_272[1];
          switch (tag(x_276)) {
          case 3: {
            const x_277 = x_272[2];
            const x_278 = x_272[3];
            function block_279(x_280, x_281) {
              const x_282 = x_276[2];
              function block_283(x_284) {
                function block_285(x_286) {
                  return block_5(x_286);
                }
                switch (tag(x_281)) {
                case 0: {
                  x_280[2] = x_284;
                  x_280[1] = x_282;
                  return block_285(x_280);
                }
                case 1: {
                  const x_287 = [0, x_282, x_284, x_278];
                  return block_285(x_287);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_277)) {
              case 0: {
                return block_283(x_277);
              }
              case 1: {
                const x_288 = x_277[1];
                function block_289(x_290, x_291) {
                  const x_292 = [4, x_1, x_288];
                  function block_293(x_294) {
                    return block_283(x_294);
                  }
                  switch (tag(x_291)) {
                  case 0: {
                    x_290[1] = x_292;
                    return block_293(x_290);
                  }
                  case 1: {
                    const x_295 = [1, x_292];
                    return block_293(x_295);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_296 = 1;
                switch (tag(x_296)) {
                case 0: {
                  return block_289(x_277, x_296);
                }
                case 1: {
                  return block_289(0, x_296);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            const x_297 = 1;
            switch (tag(x_297)) {
            case 0: {
              const x_298 = x_272[1];
              return block_279(x_272, x_297);
            }
            case 1: {
              return block_279(0, x_297);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_299 = 0;
            const x_300 = [3, x_1, x_276];
            const x_301 = [5, x_299, x_300];
            function block_302(x_303) {
              return x_303;
            }
            switch (tag(x_275)) {
            case 0: {
              x_274[0] = 0;
              x_274[1] = x_301;
              return block_302(x_274);
            }
            case 1: {
              const x_304 = [0, x_301];
              return block_302(x_304);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        const x_305 = 1;
        switch (tag(x_305)) {
        case 0: {
          return block_273(x_261, x_305);
        }
        case 1: {
          return block_273(0, x_305);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_306 = x_3[1];
    const x_307 = 0;
    const x_308 = code["Katazume.elaborate"](x_1, x_2, x_306, x_307);
    switch (tag(x_308)) {
    case 0: {
      const x_309 = x_308[1];
      function block_310(x_311, x_312) {
        const x_313 = 0;
        const x_314 = [5, x_313, x_309];
        function block_315(x_316) {
          return x_316;
        }
        switch (tag(x_312)) {
        case 0: {
          x_311[1] = x_314;
          return block_315(x_311);
        }
        case 1: {
          const x_317 = [0, x_314];
          return block_315(x_317);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_318 = 1;
      switch (tag(x_318)) {
      case 0: {
        return block_310(x_308, x_318);
      }
      case 1: {
        return block_310(0, x_318);
      }
      }
      throw Error('Invalid constructor');
    }
    case 1: {
      switch (tag(x_308)) {
      case 0: {
        return x_308;
      }
      case 1: {
        const x_319 = x_308[1];
        function block_320(x_321, x_322) {
          const x_323 = x_319[1];
          switch (tag(x_323)) {
          case 3: {
            const x_324 = x_319[2];
            const x_325 = x_319[3];
            function block_326(x_327, x_328) {
              const x_329 = x_323[3];
              function block_330(x_331) {
                function block_332(x_333) {
                  return block_5(x_333);
                }
                switch (tag(x_328)) {
                case 0: {
                  x_327[2] = x_331;
                  x_327[1] = x_329;
                  return block_332(x_327);
                }
                case 1: {
                  const x_334 = [0, x_329, x_331, x_325];
                  return block_332(x_334);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_324)) {
              case 0: {
                return block_330(x_324);
              }
              case 1: {
                const x_335 = x_324[1];
                function block_336(x_337, x_338) {
                  const x_339 = [5, x_1, x_335];
                  function block_340(x_341) {
                    return block_330(x_341);
                  }
                  switch (tag(x_338)) {
                  case 0: {
                    x_337[1] = x_339;
                    return block_340(x_337);
                  }
                  case 1: {
                    const x_342 = [1, x_339];
                    return block_340(x_342);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_343 = 1;
                switch (tag(x_343)) {
                case 0: {
                  return block_336(x_324, x_343);
                }
                case 1: {
                  return block_336(0, x_343);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            const x_344 = 1;
            switch (tag(x_344)) {
            case 0: {
              const x_345 = x_319[1];
              return block_326(x_319, x_344);
            }
            case 1: {
              return block_326(0, x_344);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_346 = 0;
            const x_347 = [3, x_1, x_323];
            const x_348 = [5, x_346, x_347];
            function block_349(x_350) {
              return x_350;
            }
            switch (tag(x_322)) {
            case 0: {
              x_321[0] = 0;
              x_321[1] = x_348;
              return block_349(x_321);
            }
            case 1: {
              const x_351 = [0, x_348];
              return block_349(x_351);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        const x_352 = 1;
        switch (tag(x_352)) {
        case 0: {
          return block_320(x_308, x_352);
        }
        case 1: {
          return block_320(0, x_352);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    switch (tag(x_4)) {
    case 1: {
      const x_353 = x_4[1];
      switch (tag(x_353)) {
      case 4: {
        const x_354 = x_3[1];
        const x_355 = x_353[2];
        const x_356 = 0;
        const x_357 = code["Katazume.elaborate"](x_1, x_2, x_354, x_356);
        switch (tag(x_357)) {
        case 0: {
          function block_358(x_359, x_360) {
            const x_361 = x_357[1];
            function block_362(x_363, x_364) {
              const x_365 = 0;
              function block_366(x_367) {
                function block_368(x_369) {
                  return x_369;
                }
                switch (tag(x_364)) {
                case 0: {
                  x_363[1] = x_367;
                  return block_368(x_363);
                }
                case 1: {
                  const x_370 = [0, x_367];
                  return block_368(x_370);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_360)) {
              case 0: {
                x_359[0] = 5;
                x_359[2] = x_361;
                x_359[1] = x_365;
                return block_366(x_359);
              }
              case 1: {
                const x_371 = [5, x_365, x_361];
                return block_366(x_371);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_372 = 1;
            switch (tag(x_372)) {
            case 0: {
              return block_362(x_357, x_372);
            }
            case 1: {
              return block_362(0, x_372);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_373 = 1;
          switch (tag(x_373)) {
          case 0: {
            const x_374 = x_353[2];
            const x_375 = x_353[1];
            return block_358(x_353, x_373);
          }
          case 1: {
            return block_358(0, x_373);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          switch (tag(x_357)) {
          case 0: {
            return x_357;
          }
          case 1: {
            const x_376 = x_357[1];
            function block_377(x_378, x_379) {
              const x_380 = x_376[1];
              const x_381 = x_376[2];
              const x_382 = x_376[3];
              function block_383(x_384, x_385) {
                function block_386(x_387) {
                  function block_388(x_389) {
                    return block_5(x_389);
                  }
                  switch (tag(x_385)) {
                  case 0: {
                    x_384[2] = x_387;
                    x_384[1] = x_353;
                    return block_388(x_384);
                  }
                  case 1: {
                    const x_390 = [0, x_353, x_387, x_382];
                    return block_388(x_390);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_391 = 1;
                const x_392 = code["Nat.add"](x_1, x_391);
                const x_393 = 0;
                const x_394 = code["Nat.mod"](x_393, x_392);
                const x_395 = code["Katazume.Ty.witnessCandidate"](x_392, x_1, x_394, x_355, x_380);
                switch (tag(x_395)) {
                case 1: {
                  const x_396 = x_395[1];
                  const x_397 = code["Katazume.Ty.instantiate"](x_1, x_355, x_396);
                  const x_398 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_397, x_380);
                  switch (tag(x_398)) {
                  case 0: {
                    function block_399(x_400, x_401) {
                      const x_402 = [7, x_1, x_397, x_380];
                      function block_403(x_404) {
                        function block_405(x_406) {
                          return x_406;
                        }
                        switch (tag(x_379)) {
                        case 0: {
                          x_378[0] = 0;
                          x_378[1] = x_404;
                          return block_405(x_378);
                        }
                        case 1: {
                          const x_407 = [0, x_404];
                          return block_405(x_407);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      switch (tag(x_401)) {
                      case 0: {
                        x_400[0] = 5;
                        x_400[2] = x_402;
                        x_400[1] = x_393;
                        return block_403(x_400);
                      }
                      case 1: {
                        const x_408 = [5, x_393, x_402];
                        return block_403(x_408);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_409 = 1;
                    switch (tag(x_409)) {
                    case 0: {
                      const x_410 = x_353[2];
                      const x_411 = x_353[1];
                      return block_399(x_353, x_409);
                    }
                    case 1: {
                      return block_399(0, x_409);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  case 1: {
                    switch (tag(x_381)) {
                    case 0: {
                      return block_386(x_381);
                    }
                    case 1: {
                      const x_412 = x_381[1];
                      function block_413(x_414, x_415) {
                        const x_416 = [6, x_1, x_355, x_396, x_412];
                        function block_417(x_418) {
                          return block_386(x_418);
                        }
                        switch (tag(x_415)) {
                        case 0: {
                          x_414[1] = x_416;
                          return block_417(x_414);
                        }
                        case 1: {
                          const x_419 = [1, x_416];
                          return block_417(x_419);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      const x_420 = 1;
                      switch (tag(x_420)) {
                      case 0: {
                        return block_413(x_381, x_420);
                      }
                      case 1: {
                        return block_413(0, x_420);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                default: {
                  const x_421 = code["Katazume.elaborate._closed_0"]();
                  return x_421;
                }
                }
                throw Error('Invalid constructor');
              }
              const x_422 = 1;
              switch (tag(x_422)) {
              case 0: {
                return block_383(x_376, x_422);
              }
              case 1: {
                return block_383(0, x_422);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_423 = 1;
            switch (tag(x_423)) {
            case 0: {
              return block_377(x_357, x_423);
            }
            case 1: {
              return block_377(0, x_423);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        function block_424(x_425, x_426) {
          const x_427 = [4, x_1, x_353];
          function block_428(x_429) {
            return x_429;
          }
          switch (tag(x_426)) {
          case 0: {
            x_425[0] = 0;
            x_425[1] = x_427;
            return block_428(x_425);
          }
          case 1: {
            const x_430 = [0, x_427];
            return block_428(x_430);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_431 = 1;
        switch (tag(x_431)) {
        case 0: {
          const x_432 = x_4[1];
          return block_424(x_4, x_431);
        }
        case 1: {
          return block_424(0, x_431);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_433 = code["Katazume.elaborate._closed_0"]();
      return x_433;
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    const x_434 = x_3[1];
    const x_435 = x_3[2];
    function block_436(x_437, x_438) {
      const x_439 = 0;
      const x_440 = code["Katazume.elaborate"](x_1, x_2, x_434, x_439);
      switch (tag(x_440)) {
      case 0: {
        const x_441 = x_440[1];
        function block_442(x_443, x_444) {
          const x_445 = 0;
          function block_446(x_447) {
            function block_448(x_449) {
              return x_449;
            }
            switch (tag(x_444)) {
            case 0: {
              x_443[1] = x_447;
              return block_448(x_443);
            }
            case 1: {
              const x_450 = [0, x_447];
              return block_448(x_450);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_438)) {
          case 0: {
            x_437[0] = 5;
            x_437[2] = x_441;
            x_437[1] = x_445;
            return block_446(x_437);
          }
          case 1: {
            const x_451 = [5, x_445, x_441];
            return block_446(x_451);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_452 = 1;
        switch (tag(x_452)) {
        case 0: {
          return block_442(x_440, x_452);
        }
        case 1: {
          return block_442(0, x_452);
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        switch (tag(x_440)) {
        case 0: {
          return x_440;
        }
        case 1: {
          const x_453 = x_440[1];
          function block_454(x_455, x_456) {
            const x_457 = x_453[1];
            switch (tag(x_457)) {
            case 4: {
              switch (tag(x_4)) {
              case 1: {
                const x_458 = x_453[2];
                const x_459 = x_453[3];
                function block_460(x_461, x_462) {
                  const x_463 = x_457[2];
                  const x_464 = x_4[1];
                  const x_465 = 1;
                  const x_466 = code["Nat.add"](x_1, x_465);
                  const x_467 = 0;
                  const x_468 = code["List.mapTR.loop._at_.Katazume.infer.spec_0"](x_1, x_2, x_467);
                  const x_469 = code["Katazume.Ty.weaken"](x_1, x_464);
                  function block_470(x_471) {
                    const x_472 = [1, x_471];
                    const x_473 = code["Katazume.elaborate"](x_466, x_468, x_435, x_472);
                    switch (tag(x_473)) {
                    case 0: {
                      const x_474 = x_473[1];
                      function block_475(x_476, x_477) {
                        const x_478 = [6, x_1, x_463, x_474];
                        function block_479(x_480) {
                          return x_480;
                        }
                        switch (tag(x_477)) {
                        case 0: {
                          x_476[1] = x_478;
                          return block_479(x_476);
                        }
                        case 1: {
                          const x_481 = [0, x_478];
                          return block_479(x_481);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      const x_482 = 1;
                      switch (tag(x_482)) {
                      case 0: {
                        return block_475(x_473, x_482);
                      }
                      case 1: {
                        return block_475(0, x_482);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    case 1: {
                      switch (tag(x_473)) {
                      case 0: {
                        return x_473;
                      }
                      case 1: {
                        const x_483 = x_473[1];
                        function block_484(x_485) {
                          const x_486 = x_483[3];
                          function block_487(x_488, x_489) {
                            const x_490 = code["List.appendTR._redArg"](x_459, x_486);
                            function block_491(x_492) {
                              return block_5(x_492);
                            }
                            switch (tag(x_489)) {
                            case 0: {
                              x_488[3] = x_490;
                              x_488[2] = x_485;
                              x_488[1] = x_464;
                              return block_491(x_488);
                            }
                            case 1: {
                              const x_493 = [0, x_464, x_485, x_490];
                              return block_491(x_493);
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          const x_494 = 1;
                          switch (tag(x_494)) {
                          case 0: {
                            const x_495 = x_483[2];
                            const x_496 = x_483[1];
                            return block_487(x_483, x_494);
                          }
                          case 1: {
                            return block_487(0, x_494);
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        switch (tag(x_458)) {
                        case 0: {
                          return block_484(x_458);
                        }
                        case 1: {
                          const x_497 = x_483[2];
                          switch (tag(x_497)) {
                          case 0: {
                            return block_484(x_497);
                          }
                          case 1: {
                            const x_498 = x_458[1];
                            const x_499 = x_497[1];
                            function block_500(x_501, x_502) {
                              const x_503 = [7, x_1, x_464, x_498, x_499];
                              function block_504(x_505) {
                                return block_484(x_505);
                              }
                              switch (tag(x_502)) {
                              case 0: {
                                x_501[1] = x_503;
                                return block_504(x_501);
                              }
                              case 1: {
                                const x_506 = [1, x_503];
                                return block_504(x_506);
                              }
                              }
                              throw Error('Invalid constructor');
                            }
                            const x_507 = 1;
                            switch (tag(x_507)) {
                            case 0: {
                              return block_500(x_497, x_507);
                            }
                            case 1: {
                              return block_500(0, x_507);
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_462)) {
                  case 0: {
                    x_461[0] = 2;
                    x_461[3] = x_469;
                    x_461[2] = x_463;
                    x_461[1] = x_466;
                    return block_470(x_461);
                  }
                  case 1: {
                    const x_508 = [2, x_466, x_463, x_469];
                    return block_470(x_508);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_509 = 1;
                switch (tag(x_509)) {
                case 0: {
                  const x_510 = x_453[1];
                  return block_460(x_453, x_509);
                }
                case 1: {
                  return block_460(0, x_509);
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                const x_511 = code["Katazume.elaborate._closed_0"]();
                return x_511;
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              const x_512 = 0;
              function block_513(x_514) {
                const x_515 = [5, x_512, x_514];
                function block_516(x_517) {
                  return x_517;
                }
                switch (tag(x_456)) {
                case 0: {
                  x_455[0] = 0;
                  x_455[1] = x_515;
                  return block_516(x_455);
                }
                case 1: {
                  const x_518 = [0, x_515];
                  return block_516(x_518);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_438)) {
              case 0: {
                x_437[0] = 4;
                x_437[2] = x_457;
                x_437[1] = x_1;
                return block_513(x_437);
              }
              case 1: {
                const x_519 = [4, x_1, x_457];
                return block_513(x_519);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_520 = 1;
          switch (tag(x_520)) {
          case 0: {
            return block_454(x_440, x_520);
          }
          case 1: {
            return block_454(0, x_520);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_521 = 1;
    switch (tag(x_521)) {
    case 0: {
      return block_436(x_3, x_521);
    }
    case 1: {
      return block_436(0, x_521);
    }
    }
    throw Error('Invalid constructor');
  }
  case 8: {
    switch (tag(x_4)) {
    case 1: {
      const x_522 = x_3[1];
      const x_523 = x_4[1];
      const x_524 = 0;
      const x_525 = [0, x_1, x_522, x_2, x_523];
      const x_526 = 0;
      const x_527 = [1, x_525, x_526];
      const x_528 = [0, x_523, x_524, x_527];
      return block_5(x_528);
    }
    default: {
      const x_529 = code["Katazume.elaborate._closed_0"]();
      return x_529;
    }
    }
    throw Error('Invalid constructor');
  }
  case 9: {
    switch (tag(x_4)) {
    case 1: {
      const x_530 = x_4[1];
      switch (tag(x_530)) {
      case 5: {
        const x_531 = x_3[1];
        function block_532(x_533, x_534) {
          const x_535 = x_530[2];
          const x_536 = x_530[3];
          function block_537(x_538) {
            const x_539 = code["Katazume.elaborate"](x_1, x_2, x_531, x_538);
            switch (tag(x_539)) {
            case 0: {
              const x_540 = x_539[1];
              function block_541(x_542, x_543) {
                const x_544 = 0;
                const x_545 = [5, x_544, x_540];
                function block_546(x_547) {
                  return x_547;
                }
                switch (tag(x_543)) {
                case 0: {
                  x_542[1] = x_545;
                  return block_546(x_542);
                }
                case 1: {
                  const x_548 = [0, x_545];
                  return block_546(x_548);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_549 = 1;
              switch (tag(x_549)) {
              case 0: {
                return block_541(x_539, x_549);
              }
              case 1: {
                return block_541(0, x_549);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              switch (tag(x_539)) {
              case 0: {
                return x_539;
              }
              case 1: {
                const x_550 = x_539[1];
                const x_551 = x_550[2];
                const x_552 = x_550[3];
                function block_553(x_554, x_555) {
                  function block_556(x_557) {
                    function block_558(x_559) {
                      return block_5(x_559);
                    }
                    switch (tag(x_555)) {
                    case 0: {
                      x_554[2] = x_557;
                      x_554[1] = x_530;
                      return block_558(x_554);
                    }
                    case 1: {
                      const x_560 = [0, x_530, x_557, x_552];
                      return block_558(x_560);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_551)) {
                  case 0: {
                    return block_556(x_551);
                  }
                  case 1: {
                    const x_561 = x_551[1];
                    function block_562(x_563, x_564) {
                      const x_565 = [8, x_1, x_536, x_561];
                      function block_566(x_567) {
                        return block_556(x_567);
                      }
                      switch (tag(x_564)) {
                      case 0: {
                        x_563[1] = x_565;
                        return block_566(x_563);
                      }
                      case 1: {
                        const x_568 = [1, x_565];
                        return block_566(x_568);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_569 = 1;
                    switch (tag(x_569)) {
                    case 0: {
                      return block_562(x_551, x_569);
                    }
                    case 1: {
                      return block_562(0, x_569);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_570 = 1;
                switch (tag(x_570)) {
                case 0: {
                  const x_571 = x_550[1];
                  return block_553(x_550, x_570);
                }
                case 1: {
                  return block_553(0, x_570);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_534)) {
          case 0: {
            x_533[0] = 1;
            x_533[1] = x_535;
            return block_537(x_533);
          }
          case 1: {
            const x_572 = [1, x_535];
            return block_537(x_572);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_573 = 1;
        switch (tag(x_573)) {
        case 0: {
          return block_532(x_3, x_573);
        }
        case 1: {
          return block_532(0, x_573);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        function block_574(x_575, x_576) {
          const x_577 = [8, x_1, x_530];
          function block_578(x_579) {
            return x_579;
          }
          switch (tag(x_576)) {
          case 0: {
            x_575[0] = 0;
            x_575[1] = x_577;
            return block_578(x_575);
          }
          case 1: {
            const x_580 = [0, x_577];
            return block_578(x_580);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_581 = 1;
        switch (tag(x_581)) {
        case 0: {
          const x_582 = x_4[1];
          return block_574(x_4, x_581);
        }
        case 1: {
          return block_574(0, x_581);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_583 = code["Katazume.elaborate._closed_0"]();
      return x_583;
    }
    }
    throw Error('Invalid constructor');
  }
  case 10: {
    switch (tag(x_4)) {
    case 1: {
      const x_584 = x_4[1];
      switch (tag(x_584)) {
      case 5: {
        const x_585 = x_3[1];
        function block_586(x_587, x_588) {
          const x_589 = x_584[2];
          const x_590 = x_584[3];
          function block_591(x_592) {
            const x_593 = code["Katazume.elaborate"](x_1, x_2, x_585, x_592);
            switch (tag(x_593)) {
            case 0: {
              const x_594 = x_593[1];
              function block_595(x_596, x_597) {
                const x_598 = 0;
                const x_599 = [5, x_598, x_594];
                function block_600(x_601) {
                  return x_601;
                }
                switch (tag(x_597)) {
                case 0: {
                  x_596[1] = x_599;
                  return block_600(x_596);
                }
                case 1: {
                  const x_602 = [0, x_599];
                  return block_600(x_602);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_603 = 1;
              switch (tag(x_603)) {
              case 0: {
                return block_595(x_593, x_603);
              }
              case 1: {
                return block_595(0, x_603);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              switch (tag(x_593)) {
              case 0: {
                return x_593;
              }
              case 1: {
                const x_604 = x_593[1];
                const x_605 = x_604[2];
                const x_606 = x_604[3];
                function block_607(x_608, x_609) {
                  function block_610(x_611) {
                    function block_612(x_613) {
                      return block_5(x_613);
                    }
                    switch (tag(x_609)) {
                    case 0: {
                      x_608[2] = x_611;
                      x_608[1] = x_584;
                      return block_612(x_608);
                    }
                    case 1: {
                      const x_614 = [0, x_584, x_611, x_606];
                      return block_612(x_614);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_605)) {
                  case 0: {
                    return block_610(x_605);
                  }
                  case 1: {
                    const x_615 = x_605[1];
                    function block_616(x_617, x_618) {
                      const x_619 = [9, x_1, x_589, x_615];
                      function block_620(x_621) {
                        return block_610(x_621);
                      }
                      switch (tag(x_618)) {
                      case 0: {
                        x_617[1] = x_619;
                        return block_620(x_617);
                      }
                      case 1: {
                        const x_622 = [1, x_619];
                        return block_620(x_622);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_623 = 1;
                    switch (tag(x_623)) {
                    case 0: {
                      return block_616(x_605, x_623);
                    }
                    case 1: {
                      return block_616(0, x_623);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_624 = 1;
                switch (tag(x_624)) {
                case 0: {
                  const x_625 = x_604[1];
                  return block_607(x_604, x_624);
                }
                case 1: {
                  return block_607(0, x_624);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_588)) {
          case 0: {
            x_587[0] = 1;
            x_587[1] = x_590;
            return block_591(x_587);
          }
          case 1: {
            const x_626 = [1, x_590];
            return block_591(x_626);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_627 = 1;
        switch (tag(x_627)) {
        case 0: {
          return block_586(x_3, x_627);
        }
        case 1: {
          return block_586(0, x_627);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        function block_628(x_629, x_630) {
          const x_631 = [8, x_1, x_584];
          function block_632(x_633) {
            return x_633;
          }
          switch (tag(x_630)) {
          case 0: {
            x_629[0] = 0;
            x_629[1] = x_631;
            return block_632(x_629);
          }
          case 1: {
            const x_634 = [0, x_631];
            return block_632(x_634);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_635 = 1;
        switch (tag(x_635)) {
        case 0: {
          const x_636 = x_4[1];
          return block_628(x_4, x_635);
        }
        case 1: {
          return block_628(0, x_635);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_637 = code["Katazume.elaborate._closed_0"]();
      return x_637;
    }
    }
    throw Error('Invalid constructor');
  }
  case 11: {
    switch (tag(x_4)) {
    case 1: {
      const x_638 = x_3[1];
      const x_639 = x_3[2];
      const x_640 = x_3[3];
      const x_641 = x_4[1];
      const x_642 = 0;
      const x_643 = code["Katazume.elaborate"](x_1, x_2, x_638, x_642);
      switch (tag(x_643)) {
      case 0: {
        const x_644 = x_643[1];
        function block_645(x_646, x_647) {
          const x_648 = 0;
          const x_649 = [5, x_648, x_644];
          function block_650(x_651) {
            return x_651;
          }
          switch (tag(x_647)) {
          case 0: {
            x_646[1] = x_649;
            return block_650(x_646);
          }
          case 1: {
            const x_652 = [0, x_649];
            return block_650(x_652);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_653 = 1;
        switch (tag(x_653)) {
        case 0: {
          return block_645(x_643, x_653);
        }
        case 1: {
          return block_645(0, x_653);
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        switch (tag(x_643)) {
        case 0: {
          return x_643;
        }
        case 1: {
          const x_654 = x_643[1];
          function block_655(x_656, x_657) {
            const x_658 = x_654[1];
            switch (tag(x_658)) {
            case 5: {
              const x_659 = x_654[2];
              const x_660 = x_654[3];
              function block_661(x_662, x_663) {
                const x_664 = x_658[2];
                const x_665 = x_658[3];
                function block_666(x_667, x_668) {
                  function block_669(x_670) {
                    const x_671 = [1, x_670];
                    const x_672 = code["Katazume.elaborate"](x_1, x_2, x_639, x_671);
                    switch (tag(x_672)) {
                    case 0: {
                      const x_673 = x_672[1];
                      function block_674(x_675, x_676) {
                        const x_677 = 1;
                        const x_678 = [5, x_677, x_673];
                        function block_679(x_680) {
                          return x_680;
                        }
                        switch (tag(x_676)) {
                        case 0: {
                          x_675[1] = x_678;
                          return block_679(x_675);
                        }
                        case 1: {
                          const x_681 = [0, x_678];
                          return block_679(x_681);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      const x_682 = 1;
                      switch (tag(x_682)) {
                      case 0: {
                        return block_674(x_672, x_682);
                      }
                      case 1: {
                        return block_674(0, x_682);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    case 1: {
                      switch (tag(x_672)) {
                      case 0: {
                        return x_672;
                      }
                      case 1: {
                        const x_683 = x_672[1];
                        function block_684(x_685) {
                          const x_686 = [1, x_685];
                          const x_687 = code["Katazume.elaborate"](x_1, x_2, x_640, x_686);
                          switch (tag(x_687)) {
                          case 0: {
                            const x_688 = x_687[1];
                            function block_689(x_690, x_691) {
                              const x_692 = 2;
                              const x_693 = [5, x_692, x_688];
                              function block_694(x_695) {
                                return x_695;
                              }
                              switch (tag(x_691)) {
                              case 0: {
                                x_690[1] = x_693;
                                return block_694(x_690);
                              }
                              case 1: {
                                const x_696 = [0, x_693];
                                return block_694(x_696);
                              }
                              }
                              throw Error('Invalid constructor');
                            }
                            const x_697 = 1;
                            switch (tag(x_697)) {
                            case 0: {
                              return block_689(x_687, x_697);
                            }
                            case 1: {
                              return block_689(0, x_697);
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          case 1: {
                            switch (tag(x_687)) {
                            case 0: {
                              return x_687;
                            }
                            case 1: {
                              const x_698 = x_687[1];
                              function block_699(x_700) {
                                const x_701 = x_683[3];
                                const x_702 = x_698[3];
                                function block_703(x_704, x_705) {
                                  const x_706 = code["List.appendTR._redArg"](x_660, x_701);
                                  const x_707 = code["List.appendTR._redArg"](x_706, x_702);
                                  function block_708(x_709) {
                                    return block_5(x_709);
                                  }
                                  switch (tag(x_705)) {
                                  case 0: {
                                    x_704[3] = x_707;
                                    x_704[2] = x_700;
                                    x_704[1] = x_641;
                                    return block_708(x_704);
                                  }
                                  case 1: {
                                    const x_710 = [0, x_641, x_700, x_707];
                                    return block_708(x_710);
                                  }
                                  }
                                  throw Error('Invalid constructor');
                                }
                                const x_711 = 1;
                                switch (tag(x_711)) {
                                case 0: {
                                  const x_712 = x_698[2];
                                  const x_713 = x_698[1];
                                  return block_703(x_698, x_711);
                                }
                                case 1: {
                                  return block_703(0, x_711);
                                }
                                }
                                throw Error('Invalid constructor');
                              }
                              switch (tag(x_659)) {
                              case 0: {
                                return block_699(x_659);
                              }
                              case 1: {
                                const x_714 = x_683[2];
                                switch (tag(x_714)) {
                                case 0: {
                                  return block_699(x_714);
                                }
                                case 1: {
                                  const x_715 = x_698[2];
                                  switch (tag(x_715)) {
                                  case 0: {
                                    return block_699(x_715);
                                  }
                                  case 1: {
                                    const x_716 = x_659[1];
                                    const x_717 = x_714[1];
                                    const x_718 = x_715[1];
                                    function block_719(x_720, x_721) {
                                      const x_722 = [10, x_1, x_716, x_717, x_718];
                                      function block_723(x_724) {
                                        return block_699(x_724);
                                      }
                                      switch (tag(x_721)) {
                                      case 0: {
                                        x_720[1] = x_722;
                                        return block_723(x_720);
                                      }
                                      case 1: {
                                        const x_725 = [1, x_722];
                                        return block_723(x_725);
                                      }
                                      }
                                      throw Error('Invalid constructor');
                                    }
                                    const x_726 = 1;
                                    switch (tag(x_726)) {
                                    case 0: {
                                      return block_719(x_715, x_726);
                                    }
                                    case 1: {
                                      return block_719(0, x_726);
                                    }
                                    }
                                    throw Error('Invalid constructor');
                                  }
                                  }
                                  throw Error('Invalid constructor');
                                }
                                }
                                throw Error('Invalid constructor');
                              }
                              }
                              throw Error('Invalid constructor');
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        switch (tag(x_663)) {
                        case 0: {
                          x_662[0] = 2;
                          x_662[3] = x_641;
                          x_662[2] = x_665;
                          x_662[1] = x_1;
                          return block_684(x_662);
                        }
                        case 1: {
                          const x_727 = [2, x_1, x_665, x_641];
                          return block_684(x_727);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_668)) {
                  case 0: {
                    x_667[0] = 2;
                    x_667[3] = x_641;
                    x_667[1] = x_1;
                    return block_669(x_667);
                  }
                  case 1: {
                    const x_728 = [2, x_1, x_664, x_641];
                    return block_669(x_728);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_729 = 1;
                switch (tag(x_729)) {
                case 0: {
                  const x_730 = x_658[1];
                  return block_666(x_658, x_729);
                }
                case 1: {
                  return block_666(0, x_729);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_731 = 1;
              switch (tag(x_731)) {
              case 0: {
                const x_732 = x_654[1];
                return block_661(x_654, x_731);
              }
              case 1: {
                return block_661(0, x_731);
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              const x_733 = 0;
              const x_734 = [8, x_1, x_658];
              const x_735 = [5, x_733, x_734];
              function block_736(x_737) {
                return x_737;
              }
              switch (tag(x_657)) {
              case 0: {
                x_656[0] = 0;
                x_656[1] = x_735;
                return block_736(x_656);
              }
              case 1: {
                const x_738 = [0, x_735];
                return block_736(x_738);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_739 = 1;
          switch (tag(x_739)) {
          case 0: {
            return block_655(x_643, x_739);
          }
          case 1: {
            return block_655(0, x_739);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_740 = code["Katazume.elaborate._closed_0"]();
      return x_740;
    }
    }
    throw Error('Invalid constructor');
  }
  case 12: {
    const x_741 = code["Katazume.elaborate._closed_1"]();
    const x_742 = [0, x_1, x_741];
    const x_743 = [11, x_1];
    const x_744 = [1, x_743];
    const x_745 = 0;
    const x_746 = [0, x_742, x_744, x_745];
    return block_5(x_746);
  }
  case 13: {
    switch (tag(x_4)) {
    case 1: {
      const x_747 = x_3[1];
      function block_748(x_749, x_750) {
        const x_751 = x_4[1];
        const x_752 = code["Katazume.elaborate._closed_2"]();
        const x_753 = [0, x_1, x_752];
        function block_754(x_755) {
          const x_756 = code["Katazume.elaborate"](x_1, x_2, x_747, x_755);
          switch (tag(x_756)) {
          case 0: {
            const x_757 = x_756[1];
            function block_758(x_759, x_760) {
              const x_761 = 0;
              const x_762 = [5, x_761, x_757];
              function block_763(x_764) {
                return x_764;
              }
              switch (tag(x_760)) {
              case 0: {
                x_759[1] = x_762;
                return block_763(x_759);
              }
              case 1: {
                const x_765 = [0, x_762];
                return block_763(x_765);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_766 = 1;
            switch (tag(x_766)) {
            case 0: {
              return block_758(x_756, x_766);
            }
            case 1: {
              return block_758(0, x_766);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            switch (tag(x_756)) {
            case 0: {
              return x_756;
            }
            case 1: {
              const x_767 = x_756[1];
              const x_768 = x_767[2];
              const x_769 = x_767[3];
              function block_770(x_771, x_772) {
                function block_773(x_774) {
                  function block_775(x_776) {
                    return block_5(x_776);
                  }
                  switch (tag(x_772)) {
                  case 0: {
                    x_771[2] = x_774;
                    x_771[1] = x_751;
                    return block_775(x_771);
                  }
                  case 1: {
                    const x_777 = [0, x_751, x_774, x_769];
                    return block_775(x_777);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_768)) {
                case 0: {
                  return block_773(x_768);
                }
                case 1: {
                  const x_778 = x_768[1];
                  function block_779(x_780, x_781) {
                    const x_782 = [12, x_1, x_751, x_778];
                    function block_783(x_784) {
                      return block_773(x_784);
                    }
                    switch (tag(x_781)) {
                    case 0: {
                      x_780[1] = x_782;
                      return block_783(x_780);
                    }
                    case 1: {
                      const x_785 = [1, x_782];
                      return block_783(x_785);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  const x_786 = 1;
                  switch (tag(x_786)) {
                  case 0: {
                    return block_779(x_768, x_786);
                  }
                  case 1: {
                    return block_779(0, x_786);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              const x_787 = 1;
              switch (tag(x_787)) {
              case 0: {
                const x_788 = x_767[1];
                return block_770(x_767, x_787);
              }
              case 1: {
                return block_770(0, x_787);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_750)) {
        case 0: {
          x_749[0] = 1;
          x_749[1] = x_753;
          return block_754(x_749);
        }
        case 1: {
          const x_789 = [1, x_753];
          return block_754(x_789);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_790 = 1;
      switch (tag(x_790)) {
      case 0: {
        return block_748(x_3, x_790);
      }
      case 1: {
        return block_748(0, x_790);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_791 = code["Katazume.elaborate._closed_0"]();
      return x_791;
    }
    }
    throw Error('Invalid constructor');
  }
  case 14: {
    switch (tag(x_4)) {
    case 1: {
      const x_792 = x_4[1];
      switch (tag(x_792)) {
      case 6: {
        const x_793 = x_3[1];
        function block_794(x_795, x_796) {
          const x_797 = x_792[2];
          const x_798 = 1;
          const x_799 = code["Nat.add"](x_1, x_798);
          const x_800 = 0;
          const x_801 = code["List.mapTR.loop._at_.Katazume.infer.spec_0"](x_1, x_2, x_800);
          function block_802(x_803) {
            const x_804 = code["Katazume.elaborate"](x_799, x_801, x_793, x_803);
            switch (tag(x_804)) {
            case 0: {
              function block_805(x_806, x_807) {
                const x_808 = x_804[1];
                function block_809(x_810, x_811) {
                  const x_812 = 0;
                  function block_813(x_814) {
                    function block_815(x_816) {
                      return x_816;
                    }
                    switch (tag(x_811)) {
                    case 0: {
                      x_810[1] = x_814;
                      return block_815(x_810);
                    }
                    case 1: {
                      const x_817 = [0, x_814];
                      return block_815(x_817);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_807)) {
                  case 0: {
                    x_806[0] = 5;
                    x_806[2] = x_808;
                    x_806[1] = x_812;
                    return block_813(x_806);
                  }
                  case 1: {
                    const x_818 = [5, x_812, x_808];
                    return block_813(x_818);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_819 = 1;
                switch (tag(x_819)) {
                case 0: {
                  return block_809(x_804, x_819);
                }
                case 1: {
                  return block_809(0, x_819);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_820 = 1;
              switch (tag(x_820)) {
              case 0: {
                const x_821 = x_792[2];
                const x_822 = x_792[1];
                return block_805(x_792, x_820);
              }
              case 1: {
                return block_805(0, x_820);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              switch (tag(x_804)) {
              case 0: {
                return x_804;
              }
              case 1: {
                const x_823 = x_804[1];
                const x_824 = x_823[2];
                const x_825 = x_823[3];
                function block_826(x_827, x_828) {
                  function block_829(x_830) {
                    function block_831(x_832) {
                      return block_5(x_832);
                    }
                    switch (tag(x_828)) {
                    case 0: {
                      x_827[2] = x_830;
                      x_827[1] = x_792;
                      return block_831(x_827);
                    }
                    case 1: {
                      const x_833 = [0, x_792, x_830, x_825];
                      return block_831(x_833);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_824)) {
                  case 0: {
                    return block_829(x_824);
                  }
                  case 1: {
                    const x_834 = x_824[1];
                    function block_835(x_836, x_837) {
                      const x_838 = [13, x_1, x_834];
                      function block_839(x_840) {
                        return block_829(x_840);
                      }
                      switch (tag(x_837)) {
                      case 0: {
                        x_836[1] = x_838;
                        return block_839(x_836);
                      }
                      case 1: {
                        const x_841 = [1, x_838];
                        return block_839(x_841);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_842 = 1;
                    switch (tag(x_842)) {
                    case 0: {
                      return block_835(x_824, x_842);
                    }
                    case 1: {
                      return block_835(0, x_842);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_843 = 1;
                switch (tag(x_843)) {
                case 0: {
                  const x_844 = x_823[1];
                  return block_826(x_823, x_843);
                }
                case 1: {
                  return block_826(0, x_843);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_796)) {
          case 0: {
            x_795[0] = 1;
            x_795[1] = x_797;
            return block_802(x_795);
          }
          case 1: {
            const x_845 = [1, x_797];
            return block_802(x_845);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_846 = 1;
        switch (tag(x_846)) {
        case 0: {
          return block_794(x_3, x_846);
        }
        case 1: {
          return block_794(0, x_846);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        function block_847(x_848, x_849) {
          const x_850 = [10, x_1, x_792];
          function block_851(x_852) {
            return x_852;
          }
          switch (tag(x_849)) {
          case 0: {
            x_848[0] = 0;
            x_848[1] = x_850;
            return block_851(x_848);
          }
          case 1: {
            const x_853 = [0, x_850];
            return block_851(x_853);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_854 = 1;
        switch (tag(x_854)) {
        case 0: {
          const x_855 = x_4[1];
          return block_847(x_4, x_854);
        }
        case 1: {
          return block_847(0, x_854);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_856 = code["Katazume.elaborate._closed_0"]();
      return x_856;
    }
    }
    throw Error('Invalid constructor');
  }
  case 15: {
    switch (tag(x_4)) {
    case 1: {
      const x_857 = x_3[1];
      const x_858 = x_4[1];
      const x_859 = 0;
      const x_860 = code["Katazume.elaborate"](x_1, x_2, x_857, x_859);
      switch (tag(x_860)) {
      case 0: {
        const x_861 = x_860[1];
        function block_862(x_863, x_864) {
          const x_865 = 0;
          const x_866 = [5, x_865, x_861];
          function block_867(x_868) {
            return x_868;
          }
          switch (tag(x_864)) {
          case 0: {
            x_863[1] = x_866;
            return block_867(x_863);
          }
          case 1: {
            const x_869 = [0, x_866];
            return block_867(x_869);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_870 = 1;
        switch (tag(x_870)) {
        case 0: {
          return block_862(x_860, x_870);
        }
        case 1: {
          return block_862(0, x_870);
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        switch (tag(x_860)) {
        case 0: {
          return x_860;
        }
        case 1: {
          const x_871 = x_860[1];
          function block_872(x_873, x_874) {
            const x_875 = x_871[1];
            const x_876 = x_871[2];
            const x_877 = x_871[3];
            function block_878(x_879, x_880) {
              function block_881(x_882) {
                function block_883(x_884) {
                  return block_5(x_884);
                }
                switch (tag(x_880)) {
                case 0: {
                  x_879[2] = x_882;
                  x_879[1] = x_858;
                  return block_883(x_879);
                }
                case 1: {
                  const x_885 = [0, x_858, x_882, x_877];
                  return block_883(x_885);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_875)) {
              case 6: {
                const x_886 = x_875[2];
                const x_887 = code["Katazume.Ty.instanceArgument"](x_1, x_886, x_858);
                const x_888 = code["Katazume.Ty.instantiate"](x_1, x_886, x_887);
                const x_889 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_888, x_858);
                switch (tag(x_889)) {
                case 0: {
                  const x_890 = [11, x_1, x_875, x_858];
                  function block_891(x_892) {
                    return x_892;
                  }
                  switch (tag(x_874)) {
                  case 0: {
                    x_873[0] = 0;
                    x_873[1] = x_890;
                    return block_891(x_873);
                  }
                  case 1: {
                    const x_893 = [0, x_890];
                    return block_891(x_893);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                case 1: {
                  switch (tag(x_876)) {
                  case 0: {
                    return block_881(x_876);
                  }
                  case 1: {
                    const x_894 = x_876[1];
                    function block_895(x_896, x_897) {
                      const x_898 = [14, x_1, x_887, x_894];
                      function block_899(x_900) {
                        return block_881(x_900);
                      }
                      switch (tag(x_897)) {
                      case 0: {
                        x_896[1] = x_898;
                        return block_899(x_896);
                      }
                      case 1: {
                        const x_901 = [1, x_898];
                        return block_899(x_901);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    const x_902 = 1;
                    switch (tag(x_902)) {
                    case 0: {
                      return block_895(x_876, x_902);
                    }
                    case 1: {
                      return block_895(0, x_902);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                const x_903 = 0;
                const x_904 = [10, x_1, x_875];
                const x_905 = [5, x_903, x_904];
                function block_906(x_907) {
                  return x_907;
                }
                switch (tag(x_874)) {
                case 0: {
                  x_873[0] = 0;
                  x_873[1] = x_905;
                  return block_906(x_873);
                }
                case 1: {
                  const x_908 = [0, x_905];
                  return block_906(x_908);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            const x_909 = 1;
            switch (tag(x_909)) {
            case 0: {
              return block_878(x_871, x_909);
            }
            case 1: {
              return block_878(0, x_909);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_910 = 1;
          switch (tag(x_910)) {
          case 0: {
            return block_872(x_860, x_910);
          }
          case 1: {
            return block_872(0, x_910);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_911 = code["Katazume.elaborate._closed_0"]();
      return x_911;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.elaborate._closed_0"] = function() {
  const x_1 = 1;
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.elaborate._lam_0"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = [1, x_1, x_2, x_3];
  const x_6 = [2, x_1, x_5, x_4];
  return x_6;
};
code["_private.Katazume.Editor.0.Katazume.combine._redArg"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = x_3[2];
  const x_6 = x_3[3];
  function block_7(x_8) {
    const x_9 = x_4[3];
    function block_10(x_11, x_12) {
      const x_13 = code["List.appendTR._redArg"](x_6, x_9);
      function block_14(x_15) {
        return x_15;
      }
      switch (tag(x_12)) {
      case 0: {
        x_11[3] = x_13;
        x_11[2] = x_8;
        x_11[1] = x_2;
        return block_14(x_11);
      }
      case 1: {
        const x_16 = [0, x_2, x_8, x_13];
        return block_14(x_16);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_17 = 1;
    switch (tag(x_17)) {
    case 0: {
      const x_18 = x_4[2];
      const x_19 = x_4[1];
      return block_10(x_4, x_17);
    }
    case 1: {
      return block_10(0, x_17);
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_5)) {
  case 0: {
    return block_7(x_5);
  }
  case 1: {
    const x_20 = x_4[2];
    switch (tag(x_20)) {
    case 0: {
      return block_7(x_20);
    }
    case 1: {
      const x_21 = x_5[1];
      const x_22 = x_20[1];
      function block_23(x_24, x_25) {
        const x_26 = x_1(x_21, x_22);
        function block_27(x_28) {
          return block_7(x_28);
        }
        switch (tag(x_25)) {
        case 0: {
          x_24[1] = x_26;
          return block_27(x_24);
        }
        case 1: {
          const x_29 = [1, x_26];
          return block_27(x_29);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_30 = 1;
      switch (tag(x_30)) {
      case 0: {
        return block_23(x_20, x_30);
      }
      case 1: {
        return block_23(0, x_30);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["List.appendTR._redArg"] = function(x_1, x_2) {
  const x_3 = code["List.reverse._redArg"](x_1);
  const x_4 = code["List.reverseAux._redArg"](x_3, x_2);
  return x_4;
};
code["Katazume.elaborate._lam_1"] = function(x_1, x_2, x_3) {
  const x_4 = [2, x_1, x_2, x_3];
  return x_4;
};
code["Katazume.elaborate._lam_2"] = function(x_1, x_2, x_3) {
  const x_4 = [3, x_1, x_2, x_3];
  return x_4;
};
code["Katazume.Ty.witnessCandidate"] = function(x_1, x_2, x_3, x_4, x_5) {
  function block_6(x_7, x_8, x_9, x_10) {
    const x_11 = code["Katazume.Ty.witnessCandidate"](x_1, x_2, x_3, x_7, x_9);
    switch (tag(x_11)) {
    case 0: {
      const x_12 = code["Katazume.Ty.witnessCandidate"](x_1, x_2, x_3, x_8, x_10);
      return x_12;
    }
    case 1: {
      return x_11;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_13(x_14, x_15) {
    const x_16 = 1;
    const x_17 = code["Nat.add"](x_1, x_16);
    const x_18 = code["Nat.add"](x_2, x_16);
    const x_19 = code["Fin.succ._redArg"](x_3);
    const x_20 = code["Katazume.Ty.witnessCandidate"](x_17, x_18, x_19, x_14, x_15);
    switch (tag(x_20)) {
    case 0: {
      return x_20;
    }
    case 1: {
      const x_21 = x_20[1];
      const x_22 = code["Katazume.Ty.unweaken?"](x_2, x_21);
      return x_22;
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_4)) {
  case 1: {
    const x_23 = x_4[2];
    const x_24 = code["Nat.decEq"](x_23, x_3);
    switch (tag(x_24)) {
    case 0: {
      const x_25 = 0;
      return x_25;
    }
    case 1: {
      const x_26 = [1, x_5];
      return x_26;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    switch (tag(x_5)) {
    case 2: {
      const x_27 = x_4[2];
      const x_28 = x_4[3];
      const x_29 = x_5[2];
      const x_30 = x_5[3];
      return block_6(x_27, x_28, x_29, x_30);
    }
    default: {
      const x_31 = 0;
      return x_31;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    switch (tag(x_5)) {
    case 3: {
      const x_32 = x_4[2];
      const x_33 = x_4[3];
      const x_34 = x_5[2];
      const x_35 = x_5[3];
      return block_6(x_32, x_33, x_34, x_35);
    }
    default: {
      const x_36 = 0;
      return x_36;
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    switch (tag(x_5)) {
    case 5: {
      const x_37 = x_4[2];
      const x_38 = x_4[3];
      const x_39 = x_5[2];
      const x_40 = x_5[3];
      return block_6(x_37, x_38, x_39, x_40);
    }
    default: {
      const x_41 = 0;
      return x_41;
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    switch (tag(x_5)) {
    case 6: {
      const x_42 = x_4[2];
      const x_43 = x_5[2];
      return block_13(x_42, x_43);
    }
    default: {
      const x_44 = 0;
      return x_44;
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    switch (tag(x_5)) {
    case 4: {
      const x_45 = x_4[2];
      const x_46 = x_5[2];
      return block_13(x_45, x_46);
    }
    default: {
      const x_47 = 0;
      return x_47;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_48 = 0;
    return x_48;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.elaborate._closed_1"] = function() {
  const x_1 = "⊤";
  return x_1;
};
code["Katazume.elaborate._closed_2"] = function() {
  const x_1 = "⊥";
  return x_1;
};
code["Katazume.Ty.instanceArgument"] = function(x_1, x_2, x_3) {
  const x_4 = 1;
  const x_5 = code["Nat.add"](x_1, x_4);
  const x_6 = 0;
  const x_7 = code["Nat.mod"](x_6, x_5);
  const x_8 = code["Katazume.Ty.witnessCandidate"](x_5, x_1, x_7, x_2, x_3);
  switch (tag(x_8)) {
  case 0: {
    const x_9 = code["Katazume.Ty.unitTy._closed_0"]();
    const x_10 = [0, x_1, x_9];
    return x_10;
  }
  case 1: {
    const x_11 = x_8[1];
    return x_11;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.unitTy._closed_0"] = function() {
  const x_1 = "⊤";
  return x_1;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.specializeHead._lam_0"] = function(x_1, x_2, x_3) {
  const x_4 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect._closed_0"]();
  const x_5 = [0, x_1, x_4];
  return x_5;
};
code["Katazume.accept"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = [1, x_4];
  const x_6 = code["Katazume.elaborate"](x_1, x_2, x_3, x_5);
  switch (tag(x_6)) {
  case 0: {
    const x_7 = 0;
    return x_7;
  }
  case 1: {
    const x_8 = x_6[1];
    const x_9 = x_8[2];
    switch (tag(x_9)) {
    case 0: {
      return x_9;
    }
    case 1: {
      const x_10 = x_9[1];
      const x_11 = code["Katazume.erase"](x_1, x_10);
      const x_12 = code["Katazume.instDecidableEqDraft.decEq"](x_11, x_3);
      switch (tag(x_12)) {
      case 0: {
        const x_13 = 0;
        return x_13;
      }
      case 1: {
        const x_14 = partial(code["Katazume.instDecidableEqTy._boxed"], [x_1]);
        const x_15 = code["Katazume.infer"](x_1, x_2, x_10);
        const x_16 = code["Option.instDecidableEq._redArg"](x_14, x_15, x_5);
        switch (tag(x_16)) {
        case 0: {
          const x_17 = 0;
          return x_17;
        }
        case 1: {
          return x_9;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.erase"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 0: {
    const x_3 = x_2[2];
    const x_4 = [0, x_3];
    return x_4;
  }
  case 1: {
    const x_5 = x_2[3];
    const x_6 = code["Katazume.erase"](x_1, x_5);
    const x_7 = [1, x_6];
    return x_7;
  }
  case 2: {
    const x_8 = x_2[2];
    const x_9 = x_2[3];
    const x_10 = code["Katazume.erase"](x_1, x_8);
    const x_11 = code["Katazume.erase"](x_1, x_9);
    const x_12 = [2, x_10, x_11];
    return x_12;
  }
  case 3: {
    const x_13 = x_2[2];
    const x_14 = x_2[3];
    const x_15 = code["Katazume.erase"](x_1, x_13);
    const x_16 = code["Katazume.erase"](x_1, x_14);
    const x_17 = [3, x_15, x_16];
    return x_17;
  }
  case 4: {
    const x_18 = x_2[2];
    const x_19 = code["Katazume.erase"](x_1, x_18);
    const x_20 = [4, x_19];
    return x_20;
  }
  case 5: {
    const x_21 = x_2[2];
    const x_22 = code["Katazume.erase"](x_1, x_21);
    const x_23 = [5, x_22];
    return x_23;
  }
  case 6: {
    const x_24 = x_2[4];
    const x_25 = code["Katazume.erase"](x_1, x_24);
    const x_26 = [6, x_25];
    return x_26;
  }
  case 7: {
    const x_27 = x_2[3];
    const x_28 = x_2[4];
    const x_29 = code["Katazume.erase"](x_1, x_27);
    const x_30 = 1;
    const x_31 = code["Nat.add"](x_1, x_30);
    const x_32 = code["Katazume.erase"](x_31, x_28);
    const x_33 = [7, x_29, x_32];
    return x_33;
  }
  case 8: {
    const x_34 = x_2[3];
    const x_35 = code["Katazume.erase"](x_1, x_34);
    const x_36 = [9, x_35];
    return x_36;
  }
  case 9: {
    const x_37 = x_2[3];
    const x_38 = code["Katazume.erase"](x_1, x_37);
    const x_39 = [10, x_38];
    return x_39;
  }
  case 10: {
    const x_40 = x_2[2];
    const x_41 = x_2[3];
    const x_42 = x_2[4];
    const x_43 = code["Katazume.erase"](x_1, x_40);
    const x_44 = code["Katazume.erase"](x_1, x_41);
    const x_45 = code["Katazume.erase"](x_1, x_42);
    const x_46 = [11, x_43, x_44, x_45];
    return x_46;
  }
  case 11: {
    const x_47 = 12;
    return x_47;
  }
  case 12: {
    const x_48 = x_2[3];
    const x_49 = code["Katazume.erase"](x_1, x_48);
    const x_50 = [13, x_49];
    return x_50;
  }
  case 13: {
    const x_51 = x_2[2];
    const x_52 = 1;
    const x_53 = code["Nat.add"](x_1, x_52);
    const x_54 = code["Katazume.erase"](x_53, x_51);
    const x_55 = [14, x_54];
    return x_55;
  }
  case 14: {
    const x_56 = x_2[3];
    const x_57 = code["Katazume.erase"](x_1, x_56);
    const x_58 = [15, x_57];
    return x_58;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.instDecidableEqDraft.decEq"] = function(x_1, x_2) {
  const x_3 = code["Katazume.Draft.ctorIdx"](x_1);
  const x_4 = code["Katazume.Draft.ctorIdx"](x_2);
  const x_5 = code["Nat.decEq"](x_3, x_4);
  switch (tag(x_5)) {
  case 0: {
    return x_5;
  }
  case 1: {
    switch (tag(x_1)) {
    case 0: {
      const x_6 = x_1[1];
      const x_7 = x_2[1];
      const x_8 = code["Nat.decEq"](x_6, x_7);
      return x_8;
    }
    case 2: {
      const x_9 = x_1[1];
      const x_10 = x_1[2];
      const x_11 = x_2[1];
      const x_12 = x_2[2];
      const x_13 = code["Katazume.instDecidableEqDraft.decEq"](x_9, x_11);
      switch (tag(x_13)) {
      case 0: {
        return x_13;
      }
      case 1: {
        const x_14 = code["Katazume.instDecidableEqDraft.decEq"](x_10, x_12);
        return x_14;
      }
      }
      throw Error('Invalid constructor');
    }
    case 3: {
      const x_15 = x_1[1];
      const x_16 = x_1[2];
      const x_17 = x_2[1];
      const x_18 = x_2[2];
      const x_19 = code["Katazume.instDecidableEqDraft.decEq"](x_15, x_17);
      switch (tag(x_19)) {
      case 0: {
        return x_19;
      }
      case 1: {
        const x_20 = code["Katazume.instDecidableEqDraft.decEq"](x_16, x_18);
        return x_20;
      }
      }
      throw Error('Invalid constructor');
    }
    case 7: {
      const x_21 = x_1[1];
      const x_22 = x_1[2];
      const x_23 = x_2[1];
      const x_24 = x_2[2];
      const x_25 = code["Katazume.instDecidableEqDraft.decEq"](x_21, x_23);
      switch (tag(x_25)) {
      case 0: {
        return x_25;
      }
      case 1: {
        const x_26 = code["Katazume.instDecidableEqDraft.decEq"](x_22, x_24);
        return x_26;
      }
      }
      throw Error('Invalid constructor');
    }
    case 8: {
      const x_27 = x_1[1];
      const x_28 = x_2[1];
      const x_29 = code["Nat.decEq"](x_27, x_28);
      return x_29;
    }
    case 11: {
      const x_30 = x_1[1];
      const x_31 = x_1[2];
      const x_32 = x_1[3];
      const x_33 = x_2[1];
      const x_34 = x_2[2];
      const x_35 = x_2[3];
      const x_36 = code["Katazume.instDecidableEqDraft.decEq"](x_30, x_33);
      switch (tag(x_36)) {
      case 0: {
        return x_36;
      }
      case 1: {
        const x_37 = code["Katazume.instDecidableEqDraft.decEq"](x_31, x_34);
        switch (tag(x_37)) {
        case 0: {
          return x_37;
        }
        case 1: {
          const x_38 = code["Katazume.instDecidableEqDraft.decEq"](x_32, x_35);
          return x_38;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    case 12: {
      return x_5;
    }
    default: {
      const x_39 = x_1[1];
      const x_40 = x_2[1];
      const x_41 = code["Katazume.instDecidableEqDraft.decEq"](x_39, x_40);
      return x_41;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Draft.ctorIdx"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = 0;
    return x_2;
  }
  case 1: {
    const x_3 = 1;
    return x_3;
  }
  case 2: {
    const x_4 = 2;
    return x_4;
  }
  case 3: {
    const x_5 = 3;
    return x_5;
  }
  case 4: {
    const x_6 = 4;
    return x_6;
  }
  case 5: {
    const x_7 = 5;
    return x_7;
  }
  case 6: {
    const x_8 = 6;
    return x_8;
  }
  case 7: {
    const x_9 = 7;
    return x_9;
  }
  case 8: {
    const x_10 = 8;
    return x_10;
  }
  case 9: {
    const x_11 = 9;
    return x_11;
  }
  case 10: {
    const x_12 = 10;
    return x_12;
  }
  case 11: {
    const x_13 = 11;
    return x_13;
  }
  case 12: {
    const x_14 = 12;
    return x_14;
  }
  case 13: {
    const x_15 = 13;
    return x_15;
  }
  case 14: {
    const x_16 = 14;
    return x_16;
  }
  case 15: {
    const x_17 = 15;
    return x_17;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.instDecidableEqTy._boxed"] = function(x_1, x_2, x_3) {
  const x_4 = code["Katazume.instDecidableEqTy"](x_1, x_2, x_3);
  const x_5 = x_4;
  return x_5;
};
code["Katazume.instDecidableEqTy"] = function(x_1, x_2, x_3) {
  const x_4 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_2, x_3);
  return x_4;
};
code["Katazume.infer"] = function(x_1, x_2, x_3) {
  switch (tag(x_3)) {
  case 0: {
    const x_4 = x_3[2];
    const x_5 = code["List.get?Internal._redArg"](x_2, x_4);
    return x_5;
  }
  case 1: {
    const x_6 = x_3[2];
    const x_7 = x_3[3];
    function block_8(x_9, x_10) {
      const x_11 = [1, x_6, x_2];
      const x_12 = code["Katazume.infer"](x_1, x_11, x_7);
      switch (tag(x_12)) {
      case 0: {
        return x_12;
      }
      case 1: {
        const x_13 = x_12[1];
        function block_14(x_15, x_16) {
          function block_17(x_18) {
            function block_19(x_20) {
              return x_20;
            }
            switch (tag(x_16)) {
            case 0: {
              x_15[1] = x_18;
              return block_19(x_15);
            }
            case 1: {
              const x_21 = [1, x_18];
              return block_19(x_21);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_10)) {
          case 0: {
            x_9[0] = 2;
            x_9[3] = x_13;
            x_9[1] = x_1;
            return block_17(x_9);
          }
          case 1: {
            const x_22 = [2, x_1, x_6, x_13];
            return block_17(x_22);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_23 = 1;
        switch (tag(x_23)) {
        case 0: {
          return block_14(x_12, x_23);
        }
        case 1: {
          return block_14(0, x_23);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_24 = 1;
    switch (tag(x_24)) {
    case 0: {
      const x_25 = x_3[1];
      return block_8(x_3, x_24);
    }
    case 1: {
      return block_8(0, x_24);
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_26 = x_3[2];
    const x_27 = x_3[3];
    const x_28 = code["Katazume.infer"](x_1, x_2, x_26);
    switch (tag(x_28)) {
    case 0: {
      return x_28;
    }
    case 1: {
      const x_29 = x_28[1];
      const x_30 = code["Katazume.infer"](x_1, x_2, x_27);
      switch (tag(x_30)) {
      case 0: {
        return x_30;
      }
      case 1: {
        const x_31 = x_30[1];
        const x_32 = code["Katazume.appResult"](x_1, x_29, x_31);
        return x_32;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_33 = x_3[2];
    const x_34 = x_3[3];
    function block_35(x_36, x_37) {
      const x_38 = code["Katazume.infer"](x_1, x_2, x_33);
      switch (tag(x_38)) {
      case 0: {
        return x_38;
      }
      case 1: {
        const x_39 = x_38[1];
        const x_40 = code["Katazume.infer"](x_1, x_2, x_34);
        switch (tag(x_40)) {
        case 0: {
          return x_40;
        }
        case 1: {
          const x_41 = x_40[1];
          function block_42(x_43, x_44) {
            function block_45(x_46) {
              function block_47(x_48) {
                return x_48;
              }
              switch (tag(x_44)) {
              case 0: {
                x_43[1] = x_46;
                return block_47(x_43);
              }
              case 1: {
                const x_49 = [1, x_46];
                return block_47(x_49);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_37)) {
            case 0: {
              x_36[3] = x_41;
              x_36[2] = x_39;
              x_36[1] = x_1;
              return block_45(x_36);
            }
            case 1: {
              const x_50 = [3, x_1, x_39, x_41];
              return block_45(x_50);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_51 = 1;
          switch (tag(x_51)) {
          case 0: {
            return block_42(x_40, x_51);
          }
          case 1: {
            return block_42(0, x_51);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_52 = 1;
    switch (tag(x_52)) {
    case 0: {
      const x_53 = x_3[1];
      return block_35(x_3, x_52);
    }
    case 1: {
      return block_35(0, x_52);
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_54 = x_3[2];
    const x_55 = code["Katazume.infer"](x_1, x_2, x_54);
    switch (tag(x_55)) {
    case 0: {
      return x_55;
    }
    case 1: {
      const x_56 = x_55[1];
      const x_57 = code["Katazume.leftType._redArg"](x_56);
      return x_57;
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_58 = x_3[2];
    const x_59 = code["Katazume.infer"](x_1, x_2, x_58);
    switch (tag(x_59)) {
    case 0: {
      return x_59;
    }
    case 1: {
      const x_60 = x_59[1];
      const x_61 = code["Katazume.rightType._redArg"](x_60);
      return x_61;
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    const x_62 = x_3[2];
    const x_63 = x_3[3];
    const x_64 = x_3[4];
    const x_65 = code["Katazume.infer"](x_1, x_2, x_64);
    switch (tag(x_65)) {
    case 0: {
      return x_65;
    }
    case 1: {
      const x_66 = x_65[1];
      function block_67(x_68, x_69) {
        const x_70 = code["Katazume.Ty.instantiate"](x_1, x_62, x_63);
        const x_71 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_66, x_70);
        switch (tag(x_71)) {
        case 0: {
          const x_72 = 0;
          return x_72;
        }
        case 1: {
          const x_73 = [4, x_1, x_62];
          function block_74(x_75) {
            return x_75;
          }
          switch (tag(x_69)) {
          case 0: {
            x_68[1] = x_73;
            return block_74(x_68);
          }
          case 1: {
            const x_76 = [1, x_73];
            return block_74(x_76);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_77 = 1;
      switch (tag(x_77)) {
      case 0: {
        return block_67(x_65, x_77);
      }
      case 1: {
        return block_67(0, x_77);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    const x_78 = x_3[2];
    const x_79 = x_3[3];
    const x_80 = x_3[4];
    const x_81 = code["Katazume.infer"](x_1, x_2, x_79);
    switch (tag(x_81)) {
    case 0: {
      return x_81;
    }
    case 1: {
      const x_82 = x_81[1];
      const x_83 = 1;
      const x_84 = code["Nat.add"](x_1, x_83);
      const x_85 = 0;
      const x_86 = code["List.mapTR.loop._at_.Katazume.infer.spec_0"](x_1, x_2, x_85);
      const x_87 = code["Katazume.infer"](x_84, x_86, x_80);
      switch (tag(x_87)) {
      case 0: {
        return x_87;
      }
      case 1: {
        const x_88 = x_87[1];
        const x_89 = code["_private.Katazume.Core.0.Katazume.unpackResult"](x_1, x_82, x_88, x_78);
        return x_89;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 8: {
    const x_90 = x_3[2];
    const x_91 = x_3[3];
    function block_92(x_93, x_94) {
      const x_95 = code["Katazume.infer"](x_1, x_2, x_91);
      switch (tag(x_95)) {
      case 0: {
        return x_95;
      }
      case 1: {
        const x_96 = x_95[1];
        function block_97(x_98, x_99) {
          function block_100(x_101) {
            function block_102(x_103) {
              return x_103;
            }
            switch (tag(x_99)) {
            case 0: {
              x_98[1] = x_101;
              return block_102(x_98);
            }
            case 1: {
              const x_104 = [1, x_101];
              return block_102(x_104);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_94)) {
          case 0: {
            x_93[0] = 5;
            x_93[3] = x_90;
            x_93[2] = x_96;
            x_93[1] = x_1;
            return block_100(x_93);
          }
          case 1: {
            const x_105 = [5, x_1, x_96, x_90];
            return block_100(x_105);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_106 = 1;
        switch (tag(x_106)) {
        case 0: {
          return block_97(x_95, x_106);
        }
        case 1: {
          return block_97(0, x_106);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_107 = 1;
    switch (tag(x_107)) {
    case 0: {
      const x_108 = x_3[1];
      return block_92(x_3, x_107);
    }
    case 1: {
      return block_92(0, x_107);
    }
    }
    throw Error('Invalid constructor');
  }
  case 9: {
    const x_109 = x_3[2];
    const x_110 = x_3[3];
    function block_111(x_112, x_113) {
      const x_114 = code["Katazume.infer"](x_1, x_2, x_110);
      switch (tag(x_114)) {
      case 0: {
        return x_114;
      }
      case 1: {
        const x_115 = x_114[1];
        function block_116(x_117, x_118) {
          function block_119(x_120) {
            function block_121(x_122) {
              return x_122;
            }
            switch (tag(x_118)) {
            case 0: {
              x_117[1] = x_120;
              return block_121(x_117);
            }
            case 1: {
              const x_123 = [1, x_120];
              return block_121(x_123);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_113)) {
          case 0: {
            x_112[0] = 5;
            x_112[3] = x_115;
            x_112[1] = x_1;
            return block_119(x_112);
          }
          case 1: {
            const x_124 = [5, x_1, x_109, x_115];
            return block_119(x_124);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_125 = 1;
        switch (tag(x_125)) {
        case 0: {
          return block_116(x_114, x_125);
        }
        case 1: {
          return block_116(0, x_125);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_126 = 1;
    switch (tag(x_126)) {
    case 0: {
      const x_127 = x_3[1];
      return block_111(x_3, x_126);
    }
    case 1: {
      return block_111(0, x_126);
    }
    }
    throw Error('Invalid constructor');
  }
  case 10: {
    const x_128 = x_3[2];
    const x_129 = x_3[3];
    const x_130 = x_3[4];
    const x_131 = code["Katazume.infer"](x_1, x_2, x_128);
    switch (tag(x_131)) {
    case 0: {
      return x_131;
    }
    case 1: {
      const x_132 = x_131[1];
      const x_133 = code["Katazume.infer"](x_1, x_2, x_129);
      switch (tag(x_133)) {
      case 0: {
        return x_133;
      }
      case 1: {
        const x_134 = x_133[1];
        const x_135 = code["Katazume.infer"](x_1, x_2, x_130);
        switch (tag(x_135)) {
        case 0: {
          return x_135;
        }
        case 1: {
          const x_136 = x_135[1];
          const x_137 = code["_private.Katazume.Core.0.Katazume.casesResult"](x_1, x_132, x_134, x_136);
          return x_137;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 11: {
    function block_138(x_139, x_140) {
      const x_141 = code["Katazume.infer._closed_0"]();
      const x_142 = [0, x_1, x_141];
      function block_143(x_144) {
        return x_144;
      }
      switch (tag(x_140)) {
      case 0: {
        x_139[0] = 1;
        x_139[1] = x_142;
        return block_143(x_139);
      }
      case 1: {
        const x_145 = [1, x_142];
        return block_143(x_145);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_146 = 1;
    switch (tag(x_146)) {
    case 0: {
      const x_147 = x_3[1];
      return block_138(x_3, x_146);
    }
    case 1: {
      return block_138(0, x_146);
    }
    }
    throw Error('Invalid constructor');
  }
  case 12: {
    const x_148 = x_3[2];
    const x_149 = x_3[3];
    const x_150 = partial(code["Katazume.instDecidableEqTy._boxed"], [x_1]);
    const x_151 = code["Katazume.infer"](x_1, x_2, x_149);
    const x_152 = code["Katazume.infer._closed_1"]();
    const x_153 = [0, x_1, x_152];
    const x_154 = [1, x_153];
    const x_155 = code["Option.instDecidableEq._redArg"](x_150, x_151, x_154);
    switch (tag(x_155)) {
    case 0: {
      const x_156 = 0;
      return x_156;
    }
    case 1: {
      const x_157 = [1, x_148];
      return x_157;
    }
    }
    throw Error('Invalid constructor');
  }
  case 13: {
    const x_158 = x_3[2];
    function block_159(x_160, x_161) {
      const x_162 = 1;
      const x_163 = code["Nat.add"](x_1, x_162);
      const x_164 = 0;
      const x_165 = code["List.mapTR.loop._at_.Katazume.infer.spec_0"](x_1, x_2, x_164);
      const x_166 = code["Katazume.infer"](x_163, x_165, x_158);
      switch (tag(x_166)) {
      case 0: {
        return x_166;
      }
      case 1: {
        const x_167 = x_166[1];
        function block_168(x_169, x_170) {
          function block_171(x_172) {
            function block_173(x_174) {
              return x_174;
            }
            switch (tag(x_170)) {
            case 0: {
              x_169[1] = x_172;
              return block_173(x_169);
            }
            case 1: {
              const x_175 = [1, x_172];
              return block_173(x_175);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_161)) {
          case 0: {
            x_160[0] = 6;
            x_160[2] = x_167;
            x_160[1] = x_1;
            return block_171(x_160);
          }
          case 1: {
            const x_176 = [6, x_1, x_167];
            return block_171(x_176);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_177 = 1;
        switch (tag(x_177)) {
        case 0: {
          return block_168(x_166, x_177);
        }
        case 1: {
          return block_168(0, x_177);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_178 = 1;
    switch (tag(x_178)) {
    case 0: {
      const x_179 = x_3[1];
      return block_159(x_3, x_178);
    }
    case 1: {
      return block_159(0, x_178);
    }
    }
    throw Error('Invalid constructor');
  }
  case 14: {
    const x_180 = x_3[2];
    const x_181 = x_3[3];
    const x_182 = code["Katazume.infer"](x_1, x_2, x_181);
    switch (tag(x_182)) {
    case 0: {
      return x_182;
    }
    case 1: {
      const x_183 = x_182[1];
      const x_184 = code["_private.Katazume.Core.0.Katazume.instanceType"](x_1, x_180, x_183);
      return x_184;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.appResult"] = function(x_1, x_2, x_3) {
  switch (tag(x_2)) {
  case 2: {
    const x_4 = x_2[2];
    const x_5 = x_2[3];
    const x_6 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_3, x_4);
    switch (tag(x_6)) {
    case 0: {
      const x_7 = 0;
      return x_7;
    }
    case 1: {
      const x_8 = [1, x_5];
      return x_8;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_9 = 0;
    return x_9;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.leftType._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 3: {
    const x_2 = x_1[2];
    const x_3 = [1, x_2];
    return x_3;
  }
  default: {
    const x_4 = 0;
    return x_4;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.rightType._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 3: {
    const x_2 = x_1[3];
    const x_3 = [1, x_2];
    return x_3;
  }
  default: {
    const x_4 = 0;
    return x_4;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Core.0.Katazume.unpackResult"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_2)) {
  case 4: {
    const x_5 = x_2[2];
    const x_6 = 1;
    const x_7 = code["Nat.add"](x_1, x_6);
    const x_8 = code["Katazume.Ty.weaken"](x_1, x_4);
    const x_9 = [2, x_7, x_5, x_8];
    const x_10 = code["Katazume.instDecidableEqTy.decEq"](x_7, x_3, x_9);
    switch (tag(x_10)) {
    case 0: {
      const x_11 = 0;
      return x_11;
    }
    case 1: {
      const x_12 = [1, x_4];
      return x_12;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_13 = 0;
    return x_13;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Core.0.Katazume.casesResult"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_2)) {
  case 5: {
    switch (tag(x_3)) {
    case 2: {
      const x_5 = x_2[2];
      const x_6 = x_2[3];
      const x_7 = x_3[2];
      const x_8 = x_3[3];
      function block_9(x_10, x_11) {
        const x_12 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_5, x_7);
        switch (tag(x_12)) {
        case 0: {
          const x_13 = 0;
          return x_13;
        }
        case 1: {
          function block_14(x_15) {
            const x_16 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_4, x_15);
            switch (tag(x_16)) {
            case 0: {
              const x_17 = 0;
              return x_17;
            }
            case 1: {
              const x_18 = [1, x_8];
              return x_18;
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_11)) {
          case 0: {
            x_10[2] = x_6;
            x_10[1] = x_1;
            return block_14(x_10);
          }
          case 1: {
            const x_19 = [2, x_1, x_6, x_8];
            return block_14(x_19);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_20 = 1;
      switch (tag(x_20)) {
      case 0: {
        const x_21 = x_3[1];
        return block_9(x_3, x_20);
      }
      case 1: {
        return block_9(0, x_20);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_22 = 0;
      return x_22;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_23 = 0;
    return x_23;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.infer._closed_0"] = function() {
  const x_1 = "⊤";
  return x_1;
};
code["Katazume.infer._closed_1"] = function() {
  const x_1 = "⊥";
  return x_1;
};
code["Option.instDecidableEq._redArg"] = function(x_1, x_2, x_3) {
  switch (tag(x_2)) {
  case 0: {
    switch (tag(x_3)) {
    case 0: {
      const x_4 = 1;
      return x_4;
    }
    case 1: {
      const x_5 = 0;
      return x_5;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    switch (tag(x_3)) {
    case 0: {
      const x_6 = 0;
      return x_6;
    }
    case 1: {
      const x_7 = x_2[1];
      const x_8 = x_3[1];
      const x_9 = x_1(x_7, x_8);
      const x_10 = x_9;
      return x_10;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Core.0.Katazume.instanceType"] = function(x_1, x_2, x_3) {
  switch (tag(x_3)) {
  case 6: {
    const x_4 = x_3[2];
    const x_5 = code["Katazume.Ty.instantiate"](x_1, x_4, x_2);
    const x_6 = [1, x_5];
    return x_6;
  }
  default: {
    const x_7 = 0;
    return x_7;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.decideInstance"] = function(x_1, x_2, x_3) {
  const x_4 = code["Katazume.Ty.instanceArgument"](x_1, x_2, x_3);
  const x_5 = code["Katazume.Ty.instantiate"](x_1, x_2, x_4);
  const x_6 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_5, x_3);
  return x_6;
};
code["_private.Katazume.Reference.0.Katazume.Reference.classify._closed_0"] = function() {
  const x_1 = "⊥";
  return x_1;
};
code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg"] = function(x_1, x_2) {
  function block_3() {
    const x_4 = code["_private.Katazume.Reference.0.Katazume.Reference.both._redArg._closed_0"]();
    return x_4;
  }
  switch (tag(x_1)) {
  case 1: {
    const x_5 = x_1[1];
    function block_6(x_7, x_8) {
      const x_9 = x_5;
      switch (tag(x_9)) {
      case 0: {
        function block_10(x_11) {
          return x_11;
        }
        switch (tag(x_8)) {
        case 0: {
          return block_10(x_7);
        }
        case 1: {
          const x_12 = [1, x_5];
          return block_10(x_12);
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        switch (tag(x_2)) {
        case 1: {
          const x_13 = x_2[1];
          function block_14(x_15, x_16) {
            const x_17 = x_13;
            switch (tag(x_17)) {
            case 0: {
              return block_3();
            }
            case 1: {
              function block_18(x_19) {
                return x_19;
              }
              switch (tag(x_16)) {
              case 0: {
                return block_18(x_15);
              }
              case 1: {
                const x_20 = [1, x_13];
                return block_18(x_20);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_21 = 1;
          switch (tag(x_21)) {
          case 0: {
            return block_14(x_2, x_21);
          }
          case 1: {
            return block_14(0, x_21);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_22 = 0;
          return x_22;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_23 = 1;
    switch (tag(x_23)) {
    case 0: {
      return block_6(x_1, x_23);
    }
    case 1: {
      return block_6(0, x_23);
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    switch (tag(x_2)) {
    case 1: {
      const x_24 = x_2[1];
      const x_25 = x_24;
      switch (tag(x_25)) {
      case 0: {
        return block_3();
      }
      case 1: {
        const x_26 = 0;
        return x_26;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_27 = 0;
      return x_27;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Reference.0.Katazume.Reference.checkRigidPack._redArg"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["Katazume.infer"](x_1, x_3, x_2);
  switch (tag(x_5)) {
  case 0: {
    const x_6 = 0;
    return x_6;
  }
  case 1: {
    const x_7 = x_5[1];
    const x_8 = code["Katazume.Ty.decideInstance"](x_1, x_4, x_7);
    return x_8;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Reference.verdict._closed_0"] = function() {
  const x_1 = 1;
  const x_2 = x_1;
  const x_3 = [1, x_2];
  return x_3;
};
code["Katazume.checkCandidate"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = 0;
  const x_6 = code["Katazume.erase"](x_5, x_3);
  const x_7 = code["Katazume.instDecidableEqDraft.decEq"](x_6, x_2);
  switch (tag(x_7)) {
  case 0: {
    return x_7;
  }
  case 1: {
    const x_8 = code["Katazume.checkCandidate._closed_0"]();
    const x_9 = code["Katazume.infer"](x_5, x_1, x_3);
    const x_10 = [1, x_4];
    const x_11 = code["Option.instDecidableEq._redArg"](x_8, x_9, x_10);
    return x_11;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.checkCandidate._closed_0"] = function() {
  const x_1 = 0;
  const x_2 = partial(code["Katazume.instDecidableEqTy._boxed"], [x_1]);
  return x_2;
};
code["Katazume.Puzzle.accepts"] = function(x_1, x_2, x_3, x_4) {
  function block_5(x_6) {
    const x_7 = x_6[1];
    const x_8 = code["Katazume.Puzzle.same"](x_1, x_3, x_7);
    switch (tag(x_8)) {
    case 0: {
      return x_8;
    }
    case 1: {
      const x_9 = 0;
      const x_10 = code["Katazume.Puzzle.check"](x_1, x_2, x_9, x_4);
      return x_10;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_11(x_12) {
    switch (tag(x_12)) {
    case 0: {
      return x_12;
    }
    case 1: {
      const x_13 = code["List.lengthTR._redArg"](x_2);
      const x_14 = 0;
      const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_13, x_14, x_4);
      switch (tag(x_15)) {
      case 0: {
        return x_15;
      }
      case 1: {
        const x_16 = x_4[1];
        return block_5(x_16);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  const x_17 = code["List.lengthTR._redArg"](x_2);
  const x_18 = code["List.all._at_.Katazume.Puzzle.accepts.spec_0"](x_17, x_2);
  switch (tag(x_18)) {
  case 0: {
    return block_11(x_18);
  }
  case 1: {
    const x_19 = 0;
    const x_20 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.wellScoped"](x_19, x_17, x_3);
    return block_11(x_20);
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Puzzle.same"] = function(x_1, x_2, x_3) {
  const x_4 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_2);
  const x_5 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_3);
  const x_6 = code["Katazume.Puzzle.instDecidableEqExpr.decEq"](x_4, x_5);
  return x_6;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 2: {
    const x_3 = x_2[1];
    const x_4 = x_2[2];
    function block_5() {
      const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_3);
      const x_7 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_4);
      const x_8 = code["Katazume.Puzzle.indexApp"](x_6, x_7);
      return x_8;
    }
    switch (tag(x_3)) {
    case 2: {
      const x_9 = x_3[1];
      switch (tag(x_9)) {
      case 0: {
        const x_10 = x_3[2];
        const x_11 = x_9[1];
        const x_12 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal._closed_0"]();
        const x_13 = code["String.decEq"](x_11, x_12);
        switch (tag(x_13)) {
        case 0: {
          return block_5();
        }
        case 1: {
          const x_14 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_10);
          const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_4);
          switch (tag(x_1)) {
          case 0: {
            const x_16 = code["Katazume.Puzzle.binary"](x_12, x_14, x_15);
            return x_16;
          }
          case 1: {
            const x_17 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal"](x_14, x_15);
            return x_17;
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        return block_5();
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      return block_5();
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_18 = x_2[1];
    function block_19(x_20, x_21) {
      const x_22 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_18);
      function block_23(x_24) {
        return x_24;
      }
      switch (tag(x_21)) {
      case 0: {
        x_20[1] = x_22;
        return block_23(x_20);
      }
      case 1: {
        const x_25 = [3, x_22];
        return block_23(x_25);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_26 = 1;
    switch (tag(x_26)) {
    case 0: {
      return block_19(x_2, x_26);
    }
    case 1: {
      return block_19(0, x_26);
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    return x_2;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Puzzle.indexApp"] = function(x_1, x_2) {
  switch (tag(x_1)) {
  case 0: {
    const x_3 = x_1[1];
    const x_4 = code["Katazume.Puzzle.indexApp._closed_0"]();
    const x_5 = code["String.decEq"](x_3, x_4);
    switch (tag(x_5)) {
    case 0: {
      const x_6 = code["Katazume.Puzzle.indexApp._closed_1"]();
      const x_7 = code["String.decEq"](x_3, x_6);
      switch (tag(x_7)) {
      case 0: {
        const x_8 = [2, x_1, x_2];
        return x_8;
      }
      case 1: {
        switch (tag(x_2)) {
        case 2: {
          const x_9 = x_2[1];
          switch (tag(x_9)) {
          case 2: {
            const x_10 = x_9[1];
            function block_11(x_12, x_13) {
              switch (tag(x_10)) {
              case 0: {
                const x_14 = x_2[2];
                const x_15 = x_10[1];
                const x_16 = code["Katazume.Puzzle.indexApp._closed_2"]();
                const x_17 = code["String.decEq"](x_15, x_16);
                switch (tag(x_17)) {
                case 0: {
                  function block_18(x_19) {
                    return x_19;
                  }
                  switch (tag(x_13)) {
                  case 0: {
                    x_12[2] = x_2;
                    x_12[1] = x_1;
                    return block_18(x_12);
                  }
                  case 1: {
                    const x_20 = [2, x_1, x_2];
                    return block_18(x_20);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                case 1: {
                  return x_14;
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                function block_21(x_22) {
                  return x_22;
                }
                switch (tag(x_13)) {
                case 0: {
                  x_12[2] = x_2;
                  x_12[1] = x_1;
                  return block_21(x_12);
                }
                case 1: {
                  const x_23 = [2, x_1, x_2];
                  return block_21(x_23);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            const x_24 = 1;
            switch (tag(x_24)) {
            case 0: {
              const x_25 = x_9[2];
              return block_11(x_9, x_24);
            }
            case 1: {
              return block_11(0, x_24);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_26 = [2, x_1, x_2];
            return x_26;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_27 = [2, x_1, x_2];
          return x_27;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    case 1: {
      switch (tag(x_2)) {
      case 2: {
        const x_28 = x_2[1];
        switch (tag(x_28)) {
        case 2: {
          const x_29 = x_28[1];
          switch (tag(x_29)) {
          case 0: {
            const x_30 = x_28[2];
            function block_31(x_32, x_33) {
              const x_34 = x_29[1];
              const x_35 = code["Katazume.Puzzle.indexApp._closed_2"]();
              const x_36 = code["String.decEq"](x_34, x_35);
              switch (tag(x_36)) {
              case 0: {
                function block_37(x_38) {
                  return x_38;
                }
                switch (tag(x_33)) {
                case 0: {
                  x_32[2] = x_2;
                  x_32[1] = x_1;
                  return block_37(x_32);
                }
                case 1: {
                  const x_39 = [2, x_1, x_2];
                  return block_37(x_39);
                }
                }
                throw Error('Invalid constructor');
              }
              case 1: {
                return x_30;
              }
              }
              throw Error('Invalid constructor');
            }
            const x_40 = 1;
            switch (tag(x_40)) {
            case 0: {
              const x_41 = x_28[1];
              return block_31(x_28, x_40);
            }
            case 1: {
              return block_31(0, x_40);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            function block_42(x_43, x_44) {
              function block_45(x_46) {
                return x_46;
              }
              switch (tag(x_44)) {
              case 0: {
                x_43[2] = x_2;
                x_43[1] = x_1;
                return block_45(x_43);
              }
              case 1: {
                const x_47 = [2, x_1, x_2];
                return block_45(x_47);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_48 = 1;
            switch (tag(x_48)) {
            case 0: {
              const x_49 = x_28[2];
              const x_50 = x_28[1];
              return block_42(x_28, x_48);
            }
            case 1: {
              return block_42(0, x_48);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_51 = [2, x_1, x_2];
          return x_51;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_52 = [2, x_1, x_2];
        return x_52;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_53 = x_1[1];
    switch (tag(x_53)) {
    case 0: {
      const x_54 = x_1[2];
      const x_55 = x_53[1];
      const x_56 = code["Katazume.Puzzle.indexApp._closed_3"]();
      const x_57 = code["String.decEq"](x_55, x_56);
      switch (tag(x_57)) {
      case 0: {
        const x_58 = [2, x_1, x_2];
        return x_58;
      }
      case 1: {
        switch (tag(x_54)) {
        case 2: {
          const x_59 = x_54[1];
          function block_60(x_61, x_62) {
            switch (tag(x_59)) {
            case 0: {
              const x_63 = x_59[1];
              const x_64 = code["Katazume.Puzzle.indexApp._closed_4"]();
              const x_65 = code["String.decEq"](x_63, x_64);
              switch (tag(x_65)) {
              case 0: {
                function block_66(x_67) {
                  return x_67;
                }
                switch (tag(x_62)) {
                case 0: {
                  x_61[2] = x_2;
                  x_61[1] = x_1;
                  return block_66(x_61);
                }
                case 1: {
                  const x_68 = [2, x_1, x_2];
                  return block_66(x_68);
                }
                }
                throw Error('Invalid constructor');
              }
              case 1: {
                return x_2;
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              function block_69(x_70) {
                return x_70;
              }
              switch (tag(x_62)) {
              case 0: {
                x_61[2] = x_2;
                x_61[1] = x_1;
                return block_69(x_61);
              }
              case 1: {
                const x_71 = [2, x_1, x_2];
                return block_69(x_71);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_72 = 1;
          switch (tag(x_72)) {
          case 0: {
            const x_73 = x_54[2];
            return block_60(x_54, x_72);
          }
          case 1: {
            return block_60(0, x_72);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_74 = [2, x_1, x_2];
          return x_74;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_75 = [2, x_1, x_2];
      return x_75;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_76 = [2, x_1, x_2];
    return x_76;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Puzzle.indexApp._closed_0"] = function() {
  const x_1 = "predicate:fst";
  return x_1;
};
code["Katazume.Puzzle.indexApp._closed_1"] = function() {
  const x_1 = "predicate:snd";
  return x_1;
};
code["Katazume.Puzzle.indexApp._closed_2"] = function() {
  const x_1 = "predicate:pair";
  return x_1;
};
code["Katazume.Puzzle.indexApp._closed_3"] = function() {
  const x_1 = "predicate:rewrite";
  return x_1;
};
code["Katazume.Puzzle.indexApp._closed_4"] = function() {
  const x_1 = "predicate:refl";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal._closed_0"] = function() {
  const x_1 = "add";
  return x_1;
};
code["Katazume.Puzzle.binary"] = function(x_1, x_2, x_3) {
  const x_4 = [0, x_1];
  const x_5 = [2, x_4, x_2];
  const x_6 = [2, x_5, x_3];
  return x_6;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal"] = function(x_1, x_2) {
  function block_3(x_4) {
    const x_5 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal._closed_0"]();
    const x_6 = code["Katazume.Puzzle.binary"](x_5, x_1, x_4);
    return x_6;
  }
  switch (tag(x_2)) {
  case 0: {
    const x_7 = x_2[1];
    const x_8 = code["Katazume.Puzzle.zero._closed_0"]();
    const x_9 = code["String.decEq"](x_7, x_8);
    switch (tag(x_9)) {
    case 0: {
      return block_3(x_2);
    }
    case 1: {
      return x_1;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_10 = x_2[1];
    switch (tag(x_10)) {
    case 0: {
      const x_11 = x_2[2];
      const x_12 = x_10[1];
      const x_13 = code["Katazume.Puzzle.succ._closed_0"]();
      const x_14 = code["String.decEq"](x_12, x_13);
      switch (tag(x_14)) {
      case 0: {
        return block_3(x_2);
      }
      case 1: {
        const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal"](x_1, x_11);
        const x_16 = code["Katazume.Puzzle.succ"](x_15);
        return x_16;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      return block_3(x_2);
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    return block_3(x_2);
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Puzzle.zero._closed_0"] = function() {
  const x_1 = "zero";
  return x_1;
};
code["Katazume.Puzzle.succ._closed_0"] = function() {
  const x_1 = "succ";
  return x_1;
};
code["Katazume.Puzzle.succ"] = function(x_1) {
  const x_2 = code["Katazume.Puzzle.succ._closed_1"]();
  const x_3 = [2, x_2, x_1];
  return x_3;
};
code["Katazume.Puzzle.succ._closed_1"] = function() {
  const x_1 = code["Katazume.Puzzle.succ._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Puzzle.instDecidableEqExpr.decEq"] = function(x_1, x_2) {
  switch (tag(x_1)) {
  case 0: {
    switch (tag(x_2)) {
    case 0: {
      const x_3 = x_1[1];
      const x_4 = x_2[1];
      const x_5 = code["String.decEq"](x_3, x_4);
      return x_5;
    }
    default: {
      const x_6 = 0;
      return x_6;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    switch (tag(x_2)) {
    case 1: {
      const x_7 = x_1[1];
      const x_8 = x_2[1];
      const x_9 = code["Nat.decEq"](x_7, x_8);
      return x_9;
    }
    default: {
      const x_10 = 0;
      return x_10;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    switch (tag(x_2)) {
    case 2: {
      const x_11 = x_1[1];
      const x_12 = x_1[2];
      const x_13 = x_2[1];
      const x_14 = x_2[2];
      const x_15 = code["Katazume.Puzzle.instDecidableEqExpr.decEq"](x_11, x_13);
      switch (tag(x_15)) {
      case 0: {
        return x_15;
      }
      case 1: {
        const x_16 = code["Katazume.Puzzle.instDecidableEqExpr.decEq"](x_12, x_14);
        return x_16;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_17 = 0;
      return x_17;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    switch (tag(x_2)) {
    case 3: {
      const x_18 = x_1[1];
      const x_19 = x_2[1];
      const x_20 = code["Katazume.Puzzle.instDecidableEqExpr.decEq"](x_18, x_19);
      return x_20;
    }
    default: {
      const x_21 = 0;
      return x_21;
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    switch (tag(x_2)) {
    case 4: {
      const x_22 = x_1[1];
      const x_23 = x_2[1];
      const x_24 = code["Nat.decEq"](x_22, x_23);
      return x_24;
    }
    default: {
      const x_25 = 0;
      return x_25;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Puzzle.check"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_4)) {
  case 0: {
    const x_5 = x_4[1];
    const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.leafRule"](x_1, x_2, x_3, x_5);
    return x_6;
  }
  case 1: {
    const x_7 = x_4[1];
    const x_8 = x_4[2];
    const x_9 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule"](x_1, x_7, x_8);
    switch (tag(x_9)) {
    case 0: {
      return x_9;
    }
    case 1: {
      const x_10 = 0;
      const x_11 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.childCtx"](x_3, x_7, x_10);
      const x_12 = code["Katazume.Puzzle.check"](x_1, x_2, x_11, x_8);
      return x_12;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_13 = x_4[1];
    const x_14 = x_4[2];
    const x_15 = x_4[3];
    function block_16(x_17) {
      switch (tag(x_17)) {
      case 0: {
        return x_17;
      }
      case 1: {
        const x_18 = 1;
        const x_19 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.childCtx"](x_3, x_13, x_18);
        const x_20 = code["Katazume.Puzzle.check"](x_1, x_2, x_19, x_15);
        return x_20;
      }
      }
      throw Error('Invalid constructor');
    }
    const x_21 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule"](x_1, x_13, x_14, x_15);
    switch (tag(x_21)) {
    case 0: {
      return block_16(x_21);
    }
    case 1: {
      const x_22 = 0;
      const x_23 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.childCtx"](x_3, x_13, x_22);
      const x_24 = code["Katazume.Puzzle.check"](x_1, x_2, x_23, x_14);
      return block_16(x_24);
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_25 = x_4[1];
    const x_26 = x_4[2];
    const x_27 = x_4[3];
    const x_28 = x_4[4];
    function block_29(x_30) {
      switch (tag(x_30)) {
      case 0: {
        return x_30;
      }
      case 1: {
        const x_31 = code["Katazume.Puzzle.check"](x_1, x_2, x_3, x_27);
        switch (tag(x_31)) {
        case 0: {
          return x_31;
        }
        case 1: {
          const x_32 = code["Katazume.Puzzle.check"](x_1, x_2, x_3, x_28);
          return x_32;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    function block_33(x_34, x_35, x_36) {
      const x_37 = x_36[1];
      const x_38 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.ternaryRule"](x_1, x_25, x_35, x_34, x_37);
      switch (tag(x_38)) {
      case 0: {
        return block_29(x_38);
      }
      case 1: {
        const x_39 = code["Katazume.Puzzle.check"](x_1, x_2, x_3, x_26);
        return block_29(x_39);
      }
      }
      throw Error('Invalid constructor');
    }
    function block_40(x_41, x_42) {
      const x_43 = x_42[1];
      const x_44 = x_28[1];
      return block_33(x_43, x_41, x_44);
    }
    function block_45(x_46) {
      const x_47 = x_46[1];
      const x_48 = x_27[1];
      return block_40(x_47, x_48);
    }
    const x_49 = x_26[1];
    return block_45(x_49);
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.leafRule"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = x_4[4];
  switch (tag(x_5)) {
  case 0: {
    const x_6 = x_4[1];
    const x_7 = x_4[2];
    const x_8 = code["List.get?Internal._redArg"](x_2, x_7);
    switch (tag(x_8)) {
    case 0: {
      const x_9 = 0;
      return x_9;
    }
    case 1: {
      const x_10 = x_8[1];
      const x_11 = code["Katazume.Puzzle.same"](x_1, x_6, x_10);
      return x_11;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_12 = x_4[1];
    const x_13 = x_4[2];
    const x_14 = code["List.get?Internal._redArg"](x_3, x_13);
    switch (tag(x_14)) {
    case 0: {
      const x_15 = 0;
      return x_15;
    }
    case 1: {
      const x_16 = x_14[1];
      switch (tag(x_16)) {
      case 0: {
        const x_17 = 0;
        return x_17;
      }
      case 1: {
        const x_18 = x_16[1];
        const x_19 = 0;
        const x_20 = 1;
        const x_21 = code["Nat.add"](x_13, x_20);
        const x_22 = code["Katazume.Puzzle.shift"](x_18, x_19, x_21);
        const x_23 = code["Katazume.Puzzle.same"](x_1, x_12, x_22);
        return x_23;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_24 = x_4[1];
    const x_25 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.leafRule._closed_1"]();
    const x_26 = code["Katazume.Puzzle.same"](x_1, x_24, x_25);
    return x_26;
  }
  case 3: {
    const x_27 = x_4[1];
    const x_28 = code["Katazume.Puzzle.natTy"]();
    const x_29 = code["Katazume.Puzzle.same"](x_1, x_27, x_28);
    return x_29;
  }
  default: {
    const x_30 = 0;
    return x_30;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Puzzle.shift"] = function(x_1, x_2, x_3) {
  switch (tag(x_1)) {
  case 1: {
    const x_4 = x_1[1];
    const x_5 = code["Nat.decLt"](x_4, x_2);
    switch (tag(x_5)) {
    case 0: {
      function block_6(x_7, x_8) {
        const x_9 = code["Nat.add"](x_4, x_3);
        function block_10(x_11) {
          return x_11;
        }
        switch (tag(x_8)) {
        case 0: {
          x_7[1] = x_9;
          return block_10(x_7);
        }
        case 1: {
          const x_12 = [1, x_9];
          return block_10(x_12);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_13 = 1;
      switch (tag(x_13)) {
      case 0: {
        const x_14 = x_1[1];
        return block_6(x_1, x_13);
      }
      case 1: {
        return block_6(0, x_13);
      }
      }
      throw Error('Invalid constructor');
    }
    case 1: {
      return x_1;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_15 = x_1[1];
    const x_16 = x_1[2];
    function block_17(x_18, x_19) {
      const x_20 = code["Katazume.Puzzle.shift"](x_15, x_2, x_3);
      const x_21 = code["Katazume.Puzzle.shift"](x_16, x_2, x_3);
      function block_22(x_23) {
        return x_23;
      }
      switch (tag(x_19)) {
      case 0: {
        x_18[2] = x_21;
        x_18[1] = x_20;
        return block_22(x_18);
      }
      case 1: {
        const x_24 = [2, x_20, x_21];
        return block_22(x_24);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_25 = 1;
    switch (tag(x_25)) {
    case 0: {
      return block_17(x_1, x_25);
    }
    case 1: {
      return block_17(0, x_25);
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_26 = x_1[1];
    function block_27(x_28, x_29) {
      const x_30 = 1;
      const x_31 = code["Nat.add"](x_2, x_30);
      const x_32 = code["Katazume.Puzzle.shift"](x_26, x_31, x_3);
      function block_33(x_34) {
        return x_34;
      }
      switch (tag(x_29)) {
      case 0: {
        x_28[1] = x_32;
        return block_33(x_28);
      }
      case 1: {
        const x_35 = [3, x_32];
        return block_33(x_35);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_36 = 1;
    switch (tag(x_36)) {
    case 0: {
      return block_27(x_1, x_36);
    }
    case 1: {
      return block_27(0, x_36);
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    return x_1;
  }
  }
  throw Error('Invalid constructor');
};
code["Nat.decLt"] = (a, b) => Number(a < b);
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.leafRule._closed_1"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.leafRule._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.leafRule._closed_0"] = function() {
  const x_1 = "type:⊤";
  return x_1;
};
code["Katazume.Puzzle.natTy"] = function() {
  const x_1 = code["Katazume.Puzzle.natTy._closed_1"]();
  return x_1;
};
code["Katazume.Puzzle.natTy._closed_1"] = function() {
  const x_1 = code["Katazume.Puzzle.natTy._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Puzzle.natTy._closed_0"] = function() {
  const x_1 = "type:ℕ";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule"] = function(x_1, x_2, x_3) {
  function block_4(x_5, x_6) {
    switch (tag(x_6)) {
    case 0: {
      return x_6;
    }
    case 1: {
      const x_7 = 16000;
      const x_8 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_3);
      const x_9 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_8);
      switch (tag(x_9)) {
      case 0: {
        const x_10 = 0;
        return x_10;
      }
      case 1: {
        const x_11 = x_9[1];
        const x_12 = x_2[1];
        const x_13 = code["Katazume.Puzzle.equality"](x_5, x_11, x_11);
        const x_14 = code["Katazume.Puzzle.same"](x_1, x_12, x_13);
        return x_14;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_15(x_16) {
    const x_17 = x_2[4];
    switch (tag(x_17)) {
    case 4: {
      const x_18 = x_2[1];
      switch (tag(x_18)) {
      case 2: {
        const x_19 = x_18[1];
        switch (tag(x_19)) {
        case 2: {
          const x_20 = x_19[1];
          switch (tag(x_20)) {
          case 0: {
            const x_21 = x_16[1];
            const x_22 = x_18[2];
            const x_23 = x_20[1];
            const x_24 = code["Katazume.Puzzle.piTy._closed_0"]();
            const x_25 = code["String.decEq"](x_23, x_24);
            switch (tag(x_25)) {
            case 0: {
              return x_25;
            }
            case 1: {
              switch (tag(x_22)) {
              case 3: {
                const x_26 = x_22[1];
                const x_27 = code["Katazume.Puzzle.same"](x_1, x_21, x_26);
                return x_27;
              }
              default: {
                const x_28 = 0;
                return x_28;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_29 = 0;
            return x_29;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_30 = 0;
          return x_30;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_31 = 0;
        return x_31;
      }
      }
      throw Error('Invalid constructor');
    }
    case 15: {
      const x_32 = x_2[1];
      switch (tag(x_32)) {
      case 2: {
        const x_33 = x_32[1];
        switch (tag(x_33)) {
        case 0: {
          const x_34 = x_16[1];
          const x_35 = x_32[2];
          const x_36 = x_33[1];
          const x_37 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_0"]();
          const x_38 = code["String.decEq"](x_36, x_37);
          switch (tag(x_38)) {
          case 0: {
            return x_38;
          }
          case 1: {
            switch (tag(x_35)) {
            case 3: {
              const x_39 = x_35[1];
              const x_40 = code["Katazume.Puzzle.same"](x_1, x_34, x_39);
              return x_40;
            }
            default: {
              const x_41 = 0;
              return x_41;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_42 = 0;
          return x_42;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_43 = 0;
        return x_43;
      }
      }
      throw Error('Invalid constructor');
    }
    case 16: {
      const x_44 = x_16[1];
      switch (tag(x_44)) {
      case 2: {
        const x_45 = x_44[1];
        switch (tag(x_45)) {
        case 0: {
          const x_46 = x_2[1];
          const x_47 = x_2[3];
          const x_48 = x_44[2];
          const x_49 = x_45[1];
          const x_50 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_0"]();
          const x_51 = code["String.decEq"](x_49, x_50);
          switch (tag(x_51)) {
          case 0: {
            return x_51;
          }
          case 1: {
            switch (tag(x_48)) {
            case 3: {
              const x_52 = x_48[1];
              const x_53 = 0;
              const x_54 = code["Katazume.Puzzle.subst"](x_52, x_47, x_53);
              const x_55 = code["Katazume.Puzzle.same"](x_1, x_46, x_54);
              return x_55;
            }
            default: {
              const x_56 = 0;
              return x_56;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_57 = 0;
          return x_57;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_58 = 0;
        return x_58;
      }
      }
      throw Error('Invalid constructor');
    }
    case 13: {
      const x_59 = x_2[1];
      switch (tag(x_59)) {
      case 2: {
        const x_60 = x_59[1];
        switch (tag(x_60)) {
        case 0: {
          const x_61 = x_16[1];
          const x_62 = x_2[3];
          const x_63 = x_59[2];
          const x_64 = x_60[1];
          const x_65 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_1"]();
          const x_66 = code["String.decEq"](x_64, x_65);
          switch (tag(x_66)) {
          case 0: {
            return x_66;
          }
          case 1: {
            switch (tag(x_63)) {
            case 3: {
              const x_67 = x_63[1];
              const x_68 = 0;
              const x_69 = code["Katazume.Puzzle.subst"](x_67, x_62, x_68);
              const x_70 = code["Katazume.Puzzle.same"](x_1, x_61, x_69);
              return x_70;
            }
            default: {
              const x_71 = 0;
              return x_71;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_72 = 0;
          return x_72;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_73 = 0;
        return x_73;
      }
      }
      throw Error('Invalid constructor');
    }
    case 7: {
      const x_74 = x_16[1];
      switch (tag(x_74)) {
      case 2: {
        const x_75 = x_74[1];
        switch (tag(x_75)) {
        case 2: {
          const x_76 = x_75[1];
          switch (tag(x_76)) {
          case 0: {
            const x_77 = x_2[1];
            const x_78 = x_75[2];
            const x_79 = x_76[1];
            const x_80 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_2"]();
            const x_81 = code["String.decEq"](x_79, x_80);
            switch (tag(x_81)) {
            case 0: {
              return x_81;
            }
            case 1: {
              const x_82 = code["Katazume.Puzzle.same"](x_1, x_77, x_78);
              return x_82;
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_83 = 0;
            return x_83;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_84 = 0;
          return x_84;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_85 = 0;
        return x_85;
      }
      }
      throw Error('Invalid constructor');
    }
    case 8: {
      const x_86 = x_16[1];
      switch (tag(x_86)) {
      case 2: {
        const x_87 = x_86[1];
        switch (tag(x_87)) {
        case 2: {
          const x_88 = x_87[1];
          switch (tag(x_88)) {
          case 0: {
            const x_89 = x_2[1];
            const x_90 = x_86[2];
            const x_91 = x_88[1];
            const x_92 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_2"]();
            const x_93 = code["String.decEq"](x_91, x_92);
            switch (tag(x_93)) {
            case 0: {
              return x_93;
            }
            case 1: {
              const x_94 = code["Katazume.Puzzle.same"](x_1, x_89, x_90);
              return x_94;
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_95 = 0;
            return x_95;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_96 = 0;
          return x_96;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_97 = 0;
        return x_97;
      }
      }
      throw Error('Invalid constructor');
    }
    case 9: {
      const x_98 = x_2[1];
      switch (tag(x_98)) {
      case 2: {
        const x_99 = x_98[1];
        switch (tag(x_99)) {
        case 2: {
          const x_100 = x_99[1];
          switch (tag(x_100)) {
          case 0: {
            const x_101 = x_16[1];
            const x_102 = x_99[2];
            const x_103 = x_100[1];
            const x_104 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_3"]();
            const x_105 = code["String.decEq"](x_103, x_104);
            switch (tag(x_105)) {
            case 0: {
              return x_105;
            }
            case 1: {
              const x_106 = code["Katazume.Puzzle.same"](x_1, x_101, x_102);
              return x_106;
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_107 = 0;
            return x_107;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_108 = 0;
          return x_108;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_109 = 0;
        return x_109;
      }
      }
      throw Error('Invalid constructor');
    }
    case 10: {
      const x_110 = x_2[1];
      switch (tag(x_110)) {
      case 2: {
        const x_111 = x_110[1];
        switch (tag(x_111)) {
        case 2: {
          const x_112 = x_111[1];
          switch (tag(x_112)) {
          case 0: {
            const x_113 = x_16[1];
            const x_114 = x_110[2];
            const x_115 = x_112[1];
            const x_116 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_3"]();
            const x_117 = code["String.decEq"](x_115, x_116);
            switch (tag(x_117)) {
            case 0: {
              return x_117;
            }
            case 1: {
              const x_118 = code["Katazume.Puzzle.same"](x_1, x_113, x_114);
              return x_118;
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_119 = 0;
            return x_119;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_120 = 0;
          return x_120;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_121 = 0;
        return x_121;
      }
      }
      throw Error('Invalid constructor');
    }
    case 12: {
      const x_122 = x_16[1];
      const x_123 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_5"]();
      const x_124 = code["Katazume.Puzzle.same"](x_1, x_122, x_123);
      return x_124;
    }
    case 21: {
      const x_125 = x_16[1];
      const x_126 = x_2[1];
      const x_127 = code["Katazume.Puzzle.natTy"]();
      const x_128 = code["Katazume.Puzzle.same"](x_1, x_125, x_127);
      switch (tag(x_128)) {
      case 0: {
        return x_128;
      }
      case 1: {
        const x_129 = code["Katazume.Puzzle.same"](x_1, x_126, x_127);
        return x_129;
      }
      }
      throw Error('Invalid constructor');
    }
    case 19: {
      const x_130 = x_16[1];
      const x_131 = code["Katazume.Puzzle.natTy"]();
      const x_132 = code["Katazume.Puzzle.same"](x_1, x_130, x_131);
      switch (tag(x_132)) {
      case 0: {
        const x_133 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_7"]();
        const x_134 = code["Katazume.Puzzle.same"](x_1, x_130, x_133);
        return block_4(x_130, x_134);
      }
      case 1: {
        return block_4(x_130, x_132);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_135 = 0;
      return x_135;
    }
    }
    throw Error('Invalid constructor');
  }
  const x_136 = x_3[1];
  return block_15(x_136);
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = x_1[1];
    function block_3(x_4, x_5) {
      const x_6 = x_2[4];
      switch (tag(x_6)) {
      case 0: {
        const x_7 = x_2[2];
        function block_8(x_9) {
          return x_9;
        }
        switch (tag(x_5)) {
        case 0: {
          x_4[0] = 4;
          x_4[1] = x_7;
          return block_8(x_4);
        }
        case 1: {
          const x_10 = [4, x_7];
          return block_8(x_10);
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        const x_11 = x_2[2];
        function block_12(x_13) {
          return x_13;
        }
        switch (tag(x_5)) {
        case 0: {
          x_4[0] = 1;
          x_4[1] = x_11;
          return block_12(x_4);
        }
        case 1: {
          const x_14 = [1, x_11];
          return block_12(x_14);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol"](x_6);
        return x_15;
      }
      }
      throw Error('Invalid constructor');
    }
    const x_16 = 1;
    switch (tag(x_16)) {
    case 0: {
      return block_3(x_1, x_16);
    }
    case 1: {
      return block_3(0, x_16);
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_17 = x_1[1];
    const x_18 = x_17[4];
    switch (tag(x_18)) {
    case 4: {
      const x_19 = x_1[2];
      const x_20 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_19);
      const x_21 = [3, x_20];
      return x_21;
    }
    case 15: {
      const x_22 = x_1[2];
      function block_23(x_24, x_25) {
        const x_26 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol"](x_18);
        const x_27 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_22);
        const x_28 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree._closed_1"]();
        const x_29 = 0;
        const x_30 = code["Katazume.Puzzle.subst"](x_27, x_28, x_29);
        function block_31(x_32) {
          return x_32;
        }
        switch (tag(x_25)) {
        case 0: {
          x_24[0] = 2;
          x_24[2] = x_30;
          x_24[1] = x_26;
          return block_31(x_24);
        }
        case 1: {
          const x_33 = [2, x_26, x_30];
          return block_31(x_33);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_34 = 1;
      switch (tag(x_34)) {
      case 0: {
        const x_35 = x_1[1];
        return block_23(x_1, x_34);
      }
      case 1: {
        return block_23(0, x_34);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_36 = x_1[2];
      function block_37(x_38, x_39) {
        const x_40 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol"](x_18);
        const x_41 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_36);
        function block_42(x_43) {
          return x_43;
        }
        switch (tag(x_39)) {
        case 0: {
          x_38[0] = 2;
          x_38[2] = x_41;
          x_38[1] = x_40;
          return block_42(x_38);
        }
        case 1: {
          const x_44 = [2, x_40, x_41];
          return block_42(x_44);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_45 = 1;
      switch (tag(x_45)) {
      case 0: {
        const x_46 = x_1[1];
        return block_37(x_1, x_45);
      }
      case 1: {
        return block_37(0, x_45);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_47 = x_1[1];
    const x_48 = x_1[2];
    const x_49 = x_1[3];
    const x_50 = x_47[4];
    const x_51 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_49);
    const x_52 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol"](x_50);
    const x_53 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_48);
    const x_54 = [2, x_52, x_53];
    const x_55 = 14;
    const x_56 = code["Katazume.Puzzle.instDecidableEqOp"](x_50, x_55);
    switch (tag(x_56)) {
    case 0: {
      const x_57 = [2, x_54, x_51];
      return x_57;
    }
    case 1: {
      const x_58 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree._closed_1"]();
      const x_59 = 0;
      const x_60 = code["Katazume.Puzzle.subst"](x_51, x_58, x_59);
      const x_61 = [2, x_54, x_60];
      return x_61;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_62 = x_1[1];
    const x_63 = x_1[2];
    const x_64 = x_1[3];
    const x_65 = x_1[4];
    const x_66 = x_62[4];
    const x_67 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol"](x_66);
    const x_68 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_63);
    const x_69 = [2, x_67, x_68];
    const x_70 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_64);
    const x_71 = [2, x_69, x_70];
    const x_72 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_65);
    const x_73 = [2, x_71, x_72];
    return x_73;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol"] = function(x_1) {
  switch (tag(x_1)) {
  case 2: {
    const x_2 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_1"]();
    return x_2;
  }
  case 3: {
    const x_3 = code["Katazume.Puzzle.zero._closed_1"]();
    return x_3;
  }
  case 4: {
    const x_4 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_3"]();
    return x_4;
  }
  case 5: {
    const x_5 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_5"]();
    return x_5;
  }
  case 6: {
    const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_6"]();
    return x_6;
  }
  case 7: {
    const x_7 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_4"]();
    return x_7;
  }
  case 8: {
    const x_8 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_3"]();
    return x_8;
  }
  case 9: {
    const x_9 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_8"]();
    return x_9;
  }
  case 10: {
    const x_10 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_10"]();
    return x_10;
  }
  case 11: {
    const x_11 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_12"]();
    return x_11;
  }
  case 12: {
    const x_12 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_14"]();
    return x_12;
  }
  case 13: {
    const x_13 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_16"]();
    return x_13;
  }
  case 14: {
    const x_14 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_18"]();
    return x_14;
  }
  case 15: {
    const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_20"]();
    return x_15;
  }
  case 16: {
    const x_16 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_22"]();
    return x_16;
  }
  case 17: {
    const x_17 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_24"]();
    return x_17;
  }
  case 18: {
    const x_18 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_26"]();
    return x_18;
  }
  case 19: {
    const x_19 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_27"]();
    return x_19;
  }
  case 20: {
    const x_20 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_7"]();
    return x_20;
  }
  case 21: {
    const x_21 = code["Katazume.Puzzle.succ._closed_1"]();
    return x_21;
  }
  case 22: {
    const x_22 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_28"]();
    return x_22;
  }
  case 23: {
    const x_23 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_30"]();
    return x_23;
  }
  default: {
    const x_24 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_32"]();
    return x_24;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_1"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_0"] = function() {
  const x_1 = "predicate:unit";
  return x_1;
};
code["Katazume.Puzzle.zero._closed_1"] = function() {
  const x_1 = code["Katazume.Puzzle.zero._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_3"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_2"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_2"] = function() {
  const x_1 = "predicate:lambda";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_5"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_4"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_4"] = function() {
  const x_1 = "predicate:apply";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_6"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_2"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_2"] = function() {
  const x_1 = "predicate:pair";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_4"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_0"] = function() {
  const x_1 = "predicate:fst";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_3"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_1"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_1"] = function() {
  const x_1 = "predicate:snd";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_8"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_7"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_7"] = function() {
  const x_1 = "predicate:inl";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_10"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_9"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_9"] = function() {
  const x_1 = "predicate:inr";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_12"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_11"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_11"] = function() {
  const x_1 = "predicate:cases";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_14"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_13"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_13"] = function() {
  const x_1 = "predicate:absurd";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_16"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_15"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_15"] = function() {
  const x_1 = "predicate:pack";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_18"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_17"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_17"] = function() {
  const x_1 = "predicate:unpack";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_20"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_19"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_19"] = function() {
  const x_1 = "predicate:poly";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_22"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_21"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_21"] = function() {
  const x_1 = "predicate:inst";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_24"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_23"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_23"] = function() {
  const x_1 = "predicate:witness";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_26"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_25"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_25"] = function() {
  const x_1 = "predicate:openWitness";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_27"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_6"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_6"] = function() {
  const x_1 = "predicate:refl";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_7"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_5"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexApp.match_1.splitter._redArg._closed_5"] = function() {
  const x_1 = "predicate:rewrite";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_28"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_30"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_29"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_29"] = function() {
  const x_1 = "predicate:induction";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_32"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_31"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_31"] = function() {
  const x_1 = "invalid";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree._closed_1"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree._closed_0"] = function() {
  const x_1 = "erased";
  return x_1;
};
code["Katazume.Puzzle.subst"] = function(x_1, x_2, x_3) {
  switch (tag(x_1)) {
  case 1: {
    const x_4 = x_1[1];
    const x_5 = code["Nat.decEq"](x_4, x_3);
    switch (tag(x_5)) {
    case 0: {
      const x_6 = code["Nat.decLt"](x_4, x_3);
      switch (tag(x_6)) {
      case 0: {
        function block_7(x_8, x_9) {
          const x_10 = 1;
          const x_11 = code["Nat.sub"](x_4, x_10);
          function block_12(x_13) {
            return x_13;
          }
          switch (tag(x_9)) {
          case 0: {
            x_8[1] = x_11;
            return block_12(x_8);
          }
          case 1: {
            const x_14 = [1, x_11];
            return block_12(x_14);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_15 = 1;
        switch (tag(x_15)) {
        case 0: {
          const x_16 = x_1[1];
          return block_7(x_1, x_15);
        }
        case 1: {
          return block_7(0, x_15);
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        return x_1;
      }
      }
      throw Error('Invalid constructor');
    }
    case 1: {
      const x_17 = 0;
      const x_18 = code["Katazume.Puzzle.shift"](x_2, x_17, x_3);
      return x_18;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_19 = x_1[1];
    const x_20 = x_1[2];
    function block_21(x_22, x_23) {
      const x_24 = code["Katazume.Puzzle.subst"](x_19, x_2, x_3);
      const x_25 = code["Katazume.Puzzle.subst"](x_20, x_2, x_3);
      function block_26(x_27) {
        return x_27;
      }
      switch (tag(x_23)) {
      case 0: {
        x_22[2] = x_25;
        x_22[1] = x_24;
        return block_26(x_22);
      }
      case 1: {
        const x_28 = [2, x_24, x_25];
        return block_26(x_28);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_29 = 1;
    switch (tag(x_29)) {
    case 0: {
      return block_21(x_1, x_29);
    }
    case 1: {
      return block_21(0, x_29);
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_30 = x_1[1];
    function block_31(x_32, x_33) {
      const x_34 = 1;
      const x_35 = code["Nat.add"](x_3, x_34);
      const x_36 = code["Katazume.Puzzle.subst"](x_30, x_2, x_35);
      function block_37(x_38) {
        return x_38;
      }
      switch (tag(x_33)) {
      case 0: {
        x_32[1] = x_36;
        return block_37(x_32);
      }
      case 1: {
        const x_39 = [3, x_36];
        return block_37(x_39);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_40 = 1;
    switch (tag(x_40)) {
    case 0: {
      return block_31(x_1, x_40);
    }
    case 1: {
      return block_31(0, x_40);
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    return x_1;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Puzzle.instDecidableEqOp"] = function(x_1, x_2) {
  const x_3 = code["Katazume.Puzzle.Op.ctorIdx"](x_1);
  const x_4 = code["Katazume.Puzzle.Op.ctorIdx"](x_2);
  const x_5 = code["Nat.decEq"](x_3, x_4);
  return x_5;
};
code["Katazume.Puzzle.Op.ctorIdx"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = 0;
    return x_2;
  }
  case 1: {
    const x_3 = 1;
    return x_3;
  }
  case 2: {
    const x_4 = 2;
    return x_4;
  }
  case 3: {
    const x_5 = 3;
    return x_5;
  }
  case 4: {
    const x_6 = 4;
    return x_6;
  }
  case 5: {
    const x_7 = 5;
    return x_7;
  }
  case 6: {
    const x_8 = 6;
    return x_8;
  }
  case 7: {
    const x_9 = 7;
    return x_9;
  }
  case 8: {
    const x_10 = 8;
    return x_10;
  }
  case 9: {
    const x_11 = 9;
    return x_11;
  }
  case 10: {
    const x_12 = 10;
    return x_12;
  }
  case 11: {
    const x_13 = 11;
    return x_13;
  }
  case 12: {
    const x_14 = 12;
    return x_14;
  }
  case 13: {
    const x_15 = 13;
    return x_15;
  }
  case 14: {
    const x_16 = 14;
    return x_16;
  }
  case 15: {
    const x_17 = 15;
    return x_17;
  }
  case 16: {
    const x_18 = 16;
    return x_18;
  }
  case 17: {
    const x_19 = 17;
    return x_19;
  }
  case 18: {
    const x_20 = 18;
    return x_20;
  }
  case 19: {
    const x_21 = 19;
    return x_21;
  }
  case 20: {
    const x_22 = 20;
    return x_22;
  }
  case 21: {
    const x_23 = 21;
    return x_23;
  }
  case 22: {
    const x_24 = 22;
    return x_24;
  }
  case 23: {
    const x_25 = 23;
    return x_25;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"] = function(x_1, x_2) {
  const x_3 = 0;
  const x_4 = code["Nat.decEq"](x_1, x_3);
  switch (tag(x_4)) {
  case 1: {
    const x_5 = 0;
    return x_5;
  }
  case 0: {
    const x_6 = 1;
    const x_7 = code["Nat.sub"](x_1, x_6);
    switch (tag(x_2)) {
    case 3: {
      const x_8 = x_2[1];
      function block_9(x_10, x_11) {
        const x_12 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_8);
        switch (tag(x_12)) {
        case 0: {
          return x_12;
        }
        case 1: {
          const x_13 = x_12[1];
          function block_14(x_15, x_16) {
            function block_17(x_18) {
              function block_19(x_20) {
                return x_20;
              }
              switch (tag(x_16)) {
              case 0: {
                x_15[1] = x_18;
                return block_19(x_15);
              }
              case 1: {
                const x_21 = [1, x_18];
                return block_19(x_21);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_11)) {
            case 0: {
              x_10[1] = x_13;
              return block_17(x_10);
            }
            case 1: {
              const x_22 = [3, x_13];
              return block_17(x_22);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_23 = 1;
          switch (tag(x_23)) {
          case 0: {
            return block_14(x_12, x_23);
          }
          case 1: {
            return block_14(0, x_23);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_24 = 1;
      switch (tag(x_24)) {
      case 0: {
        return block_9(x_2, x_24);
      }
      case 1: {
        return block_9(0, x_24);
      }
      }
      throw Error('Invalid constructor');
    }
    case 2: {
      const x_25 = x_2[1];
      const x_26 = x_2[2];
      const x_27 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_25);
      switch (tag(x_27)) {
      case 0: {
        return x_27;
      }
      case 1: {
        const x_28 = x_27[1];
        const x_29 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_26);
        switch (tag(x_29)) {
        case 0: {
          return x_29;
        }
        case 1: {
          const x_30 = x_29[1];
          function block_31(x_32, x_33) {
            function block_34() {
              const x_35 = code["Katazume.Puzzle.indexApp"](x_28, x_30);
              function block_36(x_37) {
                return x_37;
              }
              switch (tag(x_33)) {
              case 0: {
                x_32[1] = x_35;
                return block_36(x_32);
              }
              case 1: {
                const x_38 = [1, x_35];
                return block_36(x_38);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_28)) {
            case 2: {
              const x_39 = x_28[1];
              switch (tag(x_39)) {
              case 0: {
                const x_40 = x_28[2];
                const x_41 = x_39[1];
                const x_42 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_4"]();
                const x_43 = code["String.decEq"](x_41, x_42);
                switch (tag(x_43)) {
                case 0: {
                  return block_34();
                }
                case 1: {
                  switch (tag(x_40)) {
                  case 3: {
                    const x_44 = x_40[1];
                    const x_45 = code["Katazume.Puzzle.subst"](x_44, x_30, x_3);
                    const x_46 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_45);
                    return x_46;
                  }
                  default: {
                    return block_34();
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              case 2: {
                const x_47 = x_39[1];
                switch (tag(x_47)) {
                case 0: {
                  const x_48 = x_28[2];
                  const x_49 = x_39[2];
                  const x_50 = x_47[1];
                  const x_51 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_11"]();
                  const x_52 = code["String.decEq"](x_50, x_51);
                  switch (tag(x_52)) {
                  case 0: {
                    return block_34();
                  }
                  case 1: {
                    switch (tag(x_49)) {
                    case 2: {
                      const x_53 = x_49[1];
                      switch (tag(x_53)) {
                      case 0: {
                        const x_54 = x_49[2];
                        const x_55 = x_53[1];
                        const x_56 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_7"]();
                        const x_57 = code["String.decEq"](x_55, x_56);
                        switch (tag(x_57)) {
                        case 0: {
                          const x_58 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_9"]();
                          const x_59 = code["String.decEq"](x_55, x_58);
                          switch (tag(x_59)) {
                          case 0: {
                            return block_34();
                          }
                          case 1: {
                            const x_60 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_4"]();
                            const x_61 = code["Katazume.Puzzle.binary"](x_60, x_30, x_54);
                            const x_62 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_61);
                            return x_62;
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        case 1: {
                          const x_63 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_4"]();
                          const x_64 = code["Katazume.Puzzle.binary"](x_63, x_48, x_54);
                          const x_65 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_64);
                          return x_65;
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      default: {
                        return block_34();
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    default: {
                      return block_34();
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                default: {
                  return block_34();
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                return block_34();
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              return block_34();
            }
            }
            throw Error('Invalid constructor');
          }
          const x_66 = 1;
          switch (tag(x_66)) {
          case 0: {
            return block_31(x_29, x_66);
          }
          case 1: {
            return block_31(0, x_66);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_67 = [1, x_2];
      return x_67;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Puzzle.equality"] = function(x_1, x_2, x_3) {
  const x_4 = code["Katazume.Puzzle.equality._closed_0"]();
  const x_5 = code["Katazume.Puzzle.binary"](x_4, x_1, x_2);
  const x_6 = [2, x_5, x_3];
  return x_6;
};
code["Katazume.Puzzle.equality._closed_0"] = function() {
  const x_1 = "eq";
  return x_1;
};
code["Katazume.Puzzle.piTy._closed_0"] = function() {
  const x_1 = "pi";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_0"] = function() {
  const x_1 = "forall";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_1"] = function() {
  const x_1 = "exists";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_2"] = function() {
  const x_1 = "prod";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_3"] = function() {
  const x_1 = "sum";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_5"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_4"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_4"] = function() {
  const x_1 = "type:⊥";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_7"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_6"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_6"] = function() {
  const x_1 = "type:D";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.childCtx"] = function(x_1, x_2, x_3) {
  function block_4() {
    const x_5 = 0;
    const x_6 = [1, x_5, x_1];
    return x_6;
  }
  const x_7 = x_2[4];
  switch (tag(x_7)) {
  case 4: {
    const x_8 = x_2[1];
    switch (tag(x_8)) {
    case 2: {
      const x_9 = x_8[1];
      switch (tag(x_9)) {
      case 2: {
        const x_10 = x_9[1];
        switch (tag(x_10)) {
        case 0: {
          const x_11 = x_8[2];
          const x_12 = x_9[2];
          function block_13(x_14, x_15) {
            const x_16 = x_10[1];
            const x_17 = code["Katazume.Puzzle.piTy._closed_0"]();
            const x_18 = code["String.decEq"](x_16, x_17);
            switch (tag(x_18)) {
            case 0: {
              return x_1;
            }
            case 1: {
              switch (tag(x_11)) {
              case 3: {
                function block_19(x_20, x_21) {
                  const x_22 = 0;
                  const x_23 = code["Nat.decEq"](x_3, x_22);
                  switch (tag(x_23)) {
                  case 0: {
                    return x_1;
                  }
                  case 1: {
                    function block_24(x_25) {
                      function block_26(x_27) {
                        return x_27;
                      }
                      switch (tag(x_15)) {
                      case 0: {
                        x_14[0] = 1;
                        x_14[2] = x_1;
                        x_14[1] = x_25;
                        return block_26(x_14);
                      }
                      case 1: {
                        const x_28 = [1, x_25, x_1];
                        return block_26(x_28);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    switch (tag(x_21)) {
                    case 0: {
                      x_20[0] = 1;
                      x_20[1] = x_12;
                      return block_24(x_20);
                    }
                    case 1: {
                      const x_29 = [1, x_12];
                      return block_24(x_29);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_30 = 1;
                switch (tag(x_30)) {
                case 0: {
                  const x_31 = x_11[1];
                  return block_19(x_11, x_30);
                }
                case 1: {
                  return block_19(0, x_30);
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                return x_1;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_32 = 1;
          switch (tag(x_32)) {
          case 0: {
            const x_33 = x_9[1];
            return block_13(x_9, x_32);
          }
          case 1: {
            return block_13(0, x_32);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          return x_1;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        return x_1;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      return x_1;
    }
    }
    throw Error('Invalid constructor');
  }
  case 15: {
    const x_34 = 0;
    const x_35 = code["Nat.decEq"](x_3, x_34);
    switch (tag(x_35)) {
    case 0: {
      return x_1;
    }
    case 1: {
      return block_4();
    }
    }
    throw Error('Invalid constructor');
  }
  case 14: {
    const x_36 = 1;
    const x_37 = code["Nat.decEq"](x_3, x_36);
    switch (tag(x_37)) {
    case 0: {
      return x_1;
    }
    case 1: {
      return block_4();
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    return x_1;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule"] = function(x_1, x_2, x_3, x_4) {
  function block_5(x_6) {
    switch (tag(x_6)) {
    case 0: {
      return x_6;
    }
    case 1: {
      const x_7 = x_2[1];
      const x_8 = code["Katazume.Puzzle.natTy"]();
      const x_9 = code["Katazume.Puzzle.same"](x_1, x_7, x_8);
      return x_9;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_10(x_11, x_12, x_13) {
    switch (tag(x_13)) {
    case 0: {
      return x_13;
    }
    case 1: {
      const x_14 = code["Katazume.Puzzle.inductionStep"](x_12);
      const x_15 = code["Katazume.Puzzle.same"](x_1, x_11, x_14);
      return x_15;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_16(x_17, x_18) {
    const x_19 = x_2[4];
    switch (tag(x_19)) {
    case 5: {
      switch (tag(x_17)) {
      case 2: {
        const x_20 = x_17[1];
        switch (tag(x_20)) {
        case 2: {
          const x_21 = x_20[1];
          switch (tag(x_21)) {
          case 0: {
            const x_22 = x_18[1];
            const x_23 = x_2[1];
            const x_24 = x_17[2];
            const x_25 = x_20[2];
            const x_26 = x_21[1];
            const x_27 = code["Katazume.Puzzle.piTy._closed_0"]();
            const x_28 = code["String.decEq"](x_26, x_27);
            switch (tag(x_28)) {
            case 0: {
              return x_28;
            }
            case 1: {
              switch (tag(x_24)) {
              case 3: {
                const x_29 = x_24[1];
                const x_30 = code["Katazume.Puzzle.same"](x_1, x_25, x_22);
                switch (tag(x_30)) {
                case 0: {
                  return x_30;
                }
                case 1: {
                  const x_31 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.instanceMatches"](x_1, x_29, x_4, x_23);
                  return x_31;
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                const x_32 = 0;
                return x_32;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_33 = 0;
            return x_33;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_34 = 0;
          return x_34;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_35 = 0;
        return x_35;
      }
      }
      throw Error('Invalid constructor');
    }
    case 6: {
      const x_36 = x_18[1];
      const x_37 = x_2[1];
      const x_38 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_2"]();
      const x_39 = code["Katazume.Puzzle.binary"](x_38, x_17, x_36);
      const x_40 = code["Katazume.Puzzle.same"](x_1, x_37, x_39);
      return x_40;
    }
    case 14: {
      switch (tag(x_17)) {
      case 2: {
        const x_41 = x_17[1];
        switch (tag(x_41)) {
        case 0: {
          const x_42 = x_18[1];
          const x_43 = x_2[1];
          const x_44 = x_17[2];
          const x_45 = x_41[1];
          const x_46 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_1"]();
          const x_47 = code["String.decEq"](x_45, x_46);
          switch (tag(x_47)) {
          case 0: {
            return x_47;
          }
          case 1: {
            switch (tag(x_44)) {
            case 3: {
              const x_48 = x_44[1];
              const x_49 = 0;
              const x_50 = 1;
              const x_51 = code["Katazume.Puzzle.shift"](x_43, x_49, x_50);
              const x_52 = code["Katazume.Puzzle.arrow"](x_48, x_51);
              const x_53 = code["Katazume.Puzzle.same"](x_1, x_42, x_52);
              return x_53;
            }
            default: {
              const x_54 = 0;
              return x_54;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_55 = 0;
          return x_55;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_56 = 0;
        return x_56;
      }
      }
      throw Error('Invalid constructor');
    }
    case 17: {
      const x_57 = x_2[1];
      switch (tag(x_57)) {
      case 2: {
        const x_58 = x_57[1];
        switch (tag(x_58)) {
        case 2: {
          const x_59 = x_58[1];
          switch (tag(x_59)) {
          case 0: {
            const x_60 = x_18[1];
            const x_61 = x_57[2];
            const x_62 = x_58[2];
            const x_63 = x_59[1];
            const x_64 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_0"]();
            const x_65 = code["String.decEq"](x_63, x_64);
            switch (tag(x_65)) {
            case 0: {
              return x_65;
            }
            case 1: {
              switch (tag(x_61)) {
              case 3: {
                const x_66 = x_61[1];
                const x_67 = code["Katazume.Puzzle.same"](x_1, x_17, x_62);
                switch (tag(x_67)) {
                case 0: {
                  return x_67;
                }
                case 1: {
                  const x_68 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.instanceMatches"](x_1, x_66, x_3, x_60);
                  return x_68;
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                const x_69 = 0;
                return x_69;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_70 = 0;
            return x_70;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_71 = 0;
          return x_71;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_72 = 0;
        return x_72;
      }
      }
      throw Error('Invalid constructor');
    }
    case 18: {
      switch (tag(x_17)) {
      case 2: {
        const x_73 = x_17[1];
        switch (tag(x_73)) {
        case 2: {
          const x_74 = x_73[1];
          switch (tag(x_74)) {
          case 0: {
            const x_75 = x_18[1];
            const x_76 = x_2[1];
            const x_77 = x_17[2];
            const x_78 = x_73[2];
            const x_79 = x_74[1];
            const x_80 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_0"]();
            const x_81 = code["String.decEq"](x_79, x_80);
            switch (tag(x_81)) {
            case 0: {
              return x_81;
            }
            case 1: {
              switch (tag(x_77)) {
              case 3: {
                const x_82 = x_77[1];
                const x_83 = code["Katazume.Puzzle.witnessHandler"](x_78, x_82, x_76);
                const x_84 = code["Katazume.Puzzle.same"](x_1, x_75, x_83);
                return x_84;
              }
              default: {
                const x_85 = 0;
                return x_85;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_86 = 0;
            return x_86;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_87 = 0;
          return x_87;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_88 = 0;
        return x_88;
      }
      }
      throw Error('Invalid constructor');
    }
    case 20: {
      const x_89 = x_18[1];
      const x_90 = x_2[1];
      const x_91 = x_2[2];
      const x_92 = code["Katazume.Puzzle.rewriteResult"](x_1, x_17, x_89, x_91);
      switch (tag(x_92)) {
      case 0: {
        const x_93 = 0;
        return x_93;
      }
      case 1: {
        const x_94 = x_92[1];
        const x_95 = code["Katazume.Puzzle.same"](x_1, x_90, x_94);
        return x_95;
      }
      }
      throw Error('Invalid constructor');
    }
    case 22: {
      const x_96 = x_18[1];
      const x_97 = code["Katazume.Puzzle.natTy"]();
      const x_98 = code["Katazume.Puzzle.same"](x_1, x_17, x_97);
      switch (tag(x_98)) {
      case 0: {
        return block_5(x_98);
      }
      case 1: {
        const x_99 = code["Katazume.Puzzle.same"](x_1, x_96, x_97);
        return block_5(x_99);
      }
      }
      throw Error('Invalid constructor');
    }
    case 23: {
      const x_100 = x_2[1];
      switch (tag(x_100)) {
      case 2: {
        const x_101 = x_100[1];
        switch (tag(x_101)) {
        case 2: {
          const x_102 = x_101[1];
          switch (tag(x_102)) {
          case 0: {
            const x_103 = x_18[1];
            const x_104 = x_100[2];
            const x_105 = x_101[2];
            const x_106 = x_102[1];
            const x_107 = code["Katazume.Puzzle.piTy._closed_0"]();
            const x_108 = code["String.decEq"](x_106, x_107);
            switch (tag(x_108)) {
            case 0: {
              return x_108;
            }
            case 1: {
              switch (tag(x_104)) {
              case 3: {
                const x_109 = x_104[1];
                const x_110 = code["Katazume.Puzzle.natTy"]();
                const x_111 = code["Katazume.Puzzle.same"](x_1, x_105, x_110);
                switch (tag(x_111)) {
                case 0: {
                  return block_10(x_103, x_109, x_111);
                }
                case 1: {
                  const x_112 = code["Katazume.Puzzle.zero"]();
                  const x_113 = 0;
                  const x_114 = code["Katazume.Puzzle.subst"](x_109, x_112, x_113);
                  const x_115 = code["Katazume.Puzzle.same"](x_1, x_17, x_114);
                  return block_10(x_103, x_109, x_115);
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                const x_116 = 0;
                return x_116;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_117 = 0;
            return x_117;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_118 = 0;
          return x_118;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_119 = 0;
        return x_119;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_120 = 0;
      return x_120;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_121(x_122) {
    const x_123 = x_122[1];
    const x_124 = x_4[1];
    return block_16(x_123, x_124);
  }
  const x_125 = x_3[1];
  return block_121(x_125);
};
code["Katazume.Puzzle.inductionStep"] = function(x_1) {
  const x_2 = 1;
  const x_3 = code["Katazume.Puzzle.shift"](x_1, x_2, x_2);
  const x_4 = 0;
  const x_5 = code["Katazume.Puzzle.inductionStep._closed_1"]();
  const x_6 = code["Katazume.Puzzle.subst"](x_3, x_5, x_4);
  const x_7 = code["Katazume.Puzzle.natTy"]();
  const x_8 = code["Katazume.Puzzle.arrow"](x_1, x_6);
  const x_9 = code["Katazume.Puzzle.piTy"](x_7, x_8);
  return x_9;
};
code["Katazume.Puzzle.inductionStep._closed_1"] = function() {
  const x_1 = code["Katazume.Puzzle.inductionStep._closed_0"]();
  const x_2 = code["Katazume.Puzzle.succ"](x_1);
  return x_2;
};
code["Katazume.Puzzle.inductionStep._closed_0"] = function() {
  const x_1 = 0;
  const x_2 = [1, x_1];
  return x_2;
};
code["Katazume.Puzzle.arrow"] = function(x_1, x_2) {
  const x_3 = 0;
  const x_4 = 1;
  const x_5 = code["Katazume.Puzzle.shift"](x_2, x_3, x_4);
  const x_6 = code["Katazume.Puzzle.piTy"](x_1, x_5);
  return x_6;
};
code["Katazume.Puzzle.piTy"] = function(x_1, x_2) {
  const x_3 = code["Katazume.Puzzle.piTy._closed_0"]();
  const x_4 = [3, x_2];
  const x_5 = code["Katazume.Puzzle.binary"](x_3, x_1, x_4);
  return x_5;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.instanceMatches"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = 0;
  const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.uses"](x_5, x_2);
  switch (tag(x_6)) {
  case 0: {
    const x_7 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree._closed_1"]();
    const x_8 = code["Katazume.Puzzle.subst"](x_2, x_7, x_5);
    const x_9 = code["Katazume.Puzzle.same"](x_1, x_4, x_8);
    return x_9;
  }
  case 1: {
    const x_10 = 16000;
    const x_11 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree"](x_3);
    const x_12 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_10, x_11);
    switch (tag(x_12)) {
    case 0: {
      const x_13 = 0;
      return x_13;
    }
    case 1: {
      const x_14 = x_12[1];
      const x_15 = code["Katazume.Puzzle.subst"](x_2, x_14, x_5);
      const x_16 = code["Katazume.Puzzle.same"](x_1, x_4, x_15);
      return x_16;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.uses"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 1: {
    const x_3 = x_2[1];
    const x_4 = code["Nat.decEq"](x_3, x_1);
    return x_4;
  }
  case 2: {
    const x_5 = x_2[1];
    const x_6 = x_2[2];
    const x_7 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.uses"](x_1, x_5);
    switch (tag(x_7)) {
    case 0: {
      const x_8 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.uses"](x_1, x_6);
      return x_8;
    }
    case 1: {
      return x_7;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_9 = x_2[1];
    const x_10 = 1;
    const x_11 = code["Nat.add"](x_1, x_10);
    const x_12 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.uses"](x_11, x_9);
    return x_12;
  }
  default: {
    const x_13 = 0;
    return x_13;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_0"] = function() {
  const x_1 = "sigma";
  return x_1;
};
code["Katazume.Puzzle.witnessHandler"] = function(x_1, x_2, x_3) {
  const x_4 = 0;
  const x_5 = 1;
  const x_6 = code["Katazume.Puzzle.shift"](x_3, x_4, x_5);
  const x_7 = code["Katazume.Puzzle.arrow"](x_2, x_6);
  const x_8 = code["Katazume.Puzzle.piTy"](x_1, x_7);
  return x_8;
};
code["Katazume.Puzzle.rewriteResult"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_2)) {
  case 2: {
    const x_5 = x_2[1];
    switch (tag(x_5)) {
    case 2: {
      const x_6 = x_5[1];
      switch (tag(x_6)) {
      case 2: {
        const x_7 = x_6[1];
        switch (tag(x_7)) {
        case 0: {
          const x_8 = x_2[2];
          const x_9 = x_5[2];
          const x_10 = x_7[1];
          function block_11(x_12, x_13) {
            const x_14 = code["Katazume.Puzzle.equality._closed_0"]();
            const x_15 = code["String.decEq"](x_10, x_14);
            switch (tag(x_15)) {
            case 0: {
              const x_16 = 0;
              return x_16;
            }
            case 1: {
              const x_17 = 0;
              const x_18 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.replaceAt"](x_1, x_9, x_8, x_4, x_3, x_17);
              const x_19 = x_18[1];
              const x_20 = x_18[2];
              const x_21 = code["Nat.decLe"](x_4, x_20);
              switch (tag(x_21)) {
              case 0: {
                const x_22 = 0;
                return x_22;
              }
              case 1: {
                function block_23(x_24) {
                  return x_24;
                }
                switch (tag(x_13)) {
                case 0: {
                  x_12[0] = 1;
                  x_12[1] = x_19;
                  return block_23(x_12);
                }
                case 1: {
                  const x_25 = [1, x_19];
                  return block_23(x_25);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_26 = 1;
          switch (tag(x_26)) {
          case 0: {
            return block_11(x_7, x_26);
          }
          case 1: {
            return block_11(0, x_26);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_27 = 0;
          return x_27;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_28 = 0;
        return x_28;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_29 = 0;
      return x_29;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_30 = 0;
    return x_30;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.replaceAt"] = function(x_1, x_2, x_3, x_4, x_5, x_6) {
  function block_7(x_8) {
    const x_9 = 1;
    const x_10 = code["Nat.add"](x_6, x_9);
    const x_11 = [0, x_8, x_10];
    return x_11;
  }
  function block_12(x_13) {
    switch (tag(x_13)) {
    case 0: {
      return block_7(x_5);
    }
    case 1: {
      return block_7(x_3);
    }
    }
    throw Error('Invalid constructor');
  }
  const x_14 = code["Katazume.Puzzle.same"](x_1, x_5, x_2);
  switch (tag(x_14)) {
  case 0: {
    switch (tag(x_5)) {
    case 2: {
      const x_15 = x_5[1];
      const x_16 = x_5[2];
      function block_17(x_18, x_19) {
        const x_20 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.replaceAt"](x_1, x_2, x_3, x_4, x_15, x_6);
        const x_21 = x_20[1];
        const x_22 = x_20[2];
        const x_23 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.replaceAt"](x_1, x_2, x_3, x_4, x_16, x_22);
        const x_24 = x_23[1];
        const x_25 = x_23[2];
        function block_26(x_27, x_28) {
          function block_29(x_30) {
            function block_31(x_32) {
              return x_32;
            }
            switch (tag(x_28)) {
            case 0: {
              x_27[1] = x_30;
              return block_31(x_27);
            }
            case 1: {
              const x_33 = [0, x_30, x_25];
              return block_31(x_33);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_19)) {
          case 0: {
            x_18[2] = x_24;
            x_18[1] = x_21;
            return block_29(x_18);
          }
          case 1: {
            const x_34 = [2, x_21, x_24];
            return block_29(x_34);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_35 = 1;
        switch (tag(x_35)) {
        case 0: {
          return block_26(x_23, x_35);
        }
        case 1: {
          return block_26(0, x_35);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_36 = 1;
      switch (tag(x_36)) {
      case 0: {
        return block_17(x_5, x_36);
      }
      case 1: {
        return block_17(0, x_36);
      }
      }
      throw Error('Invalid constructor');
    }
    case 3: {
      const x_37 = x_5[1];
      function block_38(x_39, x_40) {
        const x_41 = 0;
        const x_42 = 1;
        const x_43 = code["Katazume.Puzzle.shift"](x_2, x_41, x_42);
        const x_44 = code["Katazume.Puzzle.shift"](x_3, x_41, x_42);
        const x_45 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.replaceAt"](x_1, x_43, x_44, x_4, x_37, x_6);
        const x_46 = x_45[1];
        const x_47 = x_45[2];
        function block_48(x_49, x_50) {
          function block_51(x_52) {
            function block_53(x_54) {
              return x_54;
            }
            switch (tag(x_50)) {
            case 0: {
              x_49[1] = x_52;
              return block_53(x_49);
            }
            case 1: {
              const x_55 = [0, x_52, x_47];
              return block_53(x_55);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_40)) {
          case 0: {
            x_39[1] = x_46;
            return block_51(x_39);
          }
          case 1: {
            const x_56 = [3, x_46];
            return block_51(x_56);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_57 = 1;
        switch (tag(x_57)) {
        case 0: {
          return block_48(x_45, x_57);
        }
        case 1: {
          return block_48(0, x_57);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_58 = 1;
      switch (tag(x_58)) {
      case 0: {
        return block_38(x_5, x_58);
      }
      case 1: {
        return block_38(0, x_58);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_59 = [0, x_5, x_6];
      return x_59;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_60 = 0;
    const x_61 = code["Nat.decEq"](x_4, x_60);
    switch (tag(x_61)) {
    case 0: {
      const x_62 = 1;
      const x_63 = code["Nat.add"](x_6, x_62);
      const x_64 = code["Nat.decEq"](x_4, x_63);
      return block_12(x_64);
    }
    case 1: {
      return block_12(x_61);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Nat.decLe"] = (a, b) => Number(a <= b);
code["Katazume.Puzzle.zero"] = function() {
  const x_1 = code["Katazume.Puzzle.zero._closed_1"]();
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.ternaryRule"] = function(x_1, x_2, x_3, x_4, x_5) {
  const x_6 = x_2[4];
  switch (tag(x_6)) {
  case 11: {
    switch (tag(x_3)) {
    case 2: {
      const x_7 = x_3[1];
      switch (tag(x_7)) {
      case 2: {
        const x_8 = x_7[1];
        switch (tag(x_8)) {
        case 0: {
          const x_9 = x_2[1];
          const x_10 = x_3[2];
          const x_11 = x_7[2];
          const x_12 = x_8[1];
          const x_13 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_3"]();
          const x_14 = code["String.decEq"](x_12, x_13);
          switch (tag(x_14)) {
          case 0: {
            return x_14;
          }
          case 1: {
            const x_15 = code["Katazume.Puzzle.arrow"](x_11, x_9);
            const x_16 = code["Katazume.Puzzle.same"](x_1, x_4, x_15);
            switch (tag(x_16)) {
            case 0: {
              return x_16;
            }
            case 1: {
              const x_17 = code["Katazume.Puzzle.arrow"](x_10, x_9);
              const x_18 = code["Katazume.Puzzle.same"](x_1, x_5, x_17);
              return x_18;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_19 = 0;
          return x_19;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_20 = 0;
        return x_20;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_21 = 0;
      return x_21;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_22 = 0;
    return x_22;
  }
  }
  throw Error('Invalid constructor');
};
code["List.lengthTR._redArg"] = function(x_1) {
  const x_2 = 0;
  const x_3 = code["List.lengthTRAux._redArg"](x_1, x_2);
  return x_3;
};
code["List.lengthTRAux._redArg"] = function(x_1, x_2) {
  switch (tag(x_1)) {
  case 0: {
    return x_2;
  }
  case 1: {
    const x_3 = x_1[2];
    const x_4 = 1;
    const x_5 = code["Nat.add"](x_2, x_4);
    const x_6 = code["List.lengthTRAux._redArg"](x_3, x_5);
    return x_6;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"] = function(x_1, x_2, x_3) {
  switch (tag(x_3)) {
  case 0: {
    const x_4 = x_3[1];
    const x_5 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.stepScoped"](x_2, x_1, x_4);
    return x_5;
  }
  case 1: {
    const x_6 = x_3[1];
    const x_7 = x_3[2];
    function block_8(x_9) {
      switch (tag(x_9)) {
      case 0: {
        const x_10 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_1, x_2, x_7);
        return x_10;
      }
      case 1: {
        const x_11 = 1;
        const x_12 = code["Nat.add"](x_2, x_11);
        const x_13 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_1, x_12, x_7);
        return x_13;
      }
      }
      throw Error('Invalid constructor');
    }
    const x_14 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.stepScoped"](x_2, x_1, x_6);
    switch (tag(x_14)) {
    case 0: {
      return x_14;
    }
    case 1: {
      const x_15 = x_6[4];
      const x_16 = 4;
      const x_17 = code["Katazume.Puzzle.instDecidableEqOp"](x_15, x_16);
      switch (tag(x_17)) {
      case 0: {
        const x_18 = 15;
        const x_19 = code["Katazume.Puzzle.instDecidableEqOp"](x_15, x_18);
        return block_8(x_19);
      }
      case 1: {
        return block_8(x_17);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_20 = x_3[1];
    const x_21 = x_3[2];
    const x_22 = x_3[3];
    function block_23(x_24) {
      switch (tag(x_24)) {
      case 0: {
        return x_24;
      }
      case 1: {
        const x_25 = x_20[4];
        const x_26 = 14;
        const x_27 = code["Katazume.Puzzle.instDecidableEqOp"](x_25, x_26);
        switch (tag(x_27)) {
        case 0: {
          const x_28 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_1, x_2, x_22);
          return x_28;
        }
        case 1: {
          const x_29 = 1;
          const x_30 = code["Nat.add"](x_2, x_29);
          const x_31 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_1, x_30, x_22);
          return x_31;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_32 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.stepScoped"](x_2, x_1, x_20);
    switch (tag(x_32)) {
    case 0: {
      return block_23(x_32);
    }
    case 1: {
      const x_33 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_1, x_2, x_21);
      return block_23(x_33);
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_34 = x_3[1];
    const x_35 = x_3[2];
    const x_36 = x_3[3];
    const x_37 = x_3[4];
    function block_38(x_39) {
      switch (tag(x_39)) {
      case 0: {
        return x_39;
      }
      case 1: {
        const x_40 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_1, x_2, x_36);
        switch (tag(x_40)) {
        case 0: {
          return x_40;
        }
        case 1: {
          const x_41 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_1, x_2, x_37);
          return x_41;
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_42 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.stepScoped"](x_2, x_1, x_34);
    switch (tag(x_42)) {
    case 0: {
      return block_38(x_42);
    }
    case 1: {
      const x_43 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.treeScoped"](x_1, x_2, x_35);
      return block_38(x_43);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.stepScoped"] = function(x_1, x_2, x_3) {
  const x_4 = x_3[1];
  const x_5 = x_3[3];
  const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.wellScoped"](x_1, x_2, x_4);
  switch (tag(x_6)) {
  case 0: {
    return x_6;
  }
  case 1: {
    const x_7 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.wellScoped"](x_1, x_2, x_5);
    return x_7;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.wellScoped"] = function(x_1, x_2, x_3) {
  switch (tag(x_3)) {
  case 0: {
    const x_4 = 1;
    return x_4;
  }
  case 1: {
    const x_5 = x_3[1];
    const x_6 = code["Nat.decLt"](x_5, x_1);
    return x_6;
  }
  case 2: {
    const x_7 = x_3[1];
    const x_8 = x_3[2];
    const x_9 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.wellScoped"](x_1, x_2, x_7);
    switch (tag(x_9)) {
    case 0: {
      return x_9;
    }
    case 1: {
      const x_10 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.wellScoped"](x_1, x_2, x_8);
      return x_10;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_11 = x_3[1];
    const x_12 = 1;
    const x_13 = code["Nat.add"](x_1, x_12);
    const x_14 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.wellScoped"](x_13, x_2, x_11);
    return x_14;
  }
  case 4: {
    const x_15 = x_3[1];
    const x_16 = code["Nat.decLt"](x_15, x_2);
    return x_16;
  }
  }
  throw Error('Invalid constructor');
};
code["List.all._at_.Katazume.Puzzle.accepts.spec_0"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 0: {
    const x_3 = 1;
    return x_3;
  }
  case 1: {
    const x_4 = x_2[1];
    const x_5 = x_2[2];
    const x_6 = 0;
    const x_7 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.wellScoped"](x_6, x_1, x_4);
    switch (tag(x_7)) {
    case 0: {
      return x_7;
    }
    case 1: {
      const x_8 = code["List.all._at_.Katazume.Puzzle.accepts.spec_0"](x_1, x_5);
      return x_8;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Dependent.check"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = 0;
  const x_6 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_5, x_4, x_3);
  return x_6;
};
code["Katazume.Dependent.checkIn"] = function(x_1, x_2, x_3, x_4, x_5) {
  switch (tag(x_4)) {
  case 0: {
    const x_6 = x_4[1];
    const x_7 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_6);
    switch (tag(x_7)) {
    case 0: {
      const x_8 = 0;
      return x_8;
    }
    case 1: {
      const x_9 = x_7[1];
      const x_10 = code["Katazume.Puzzle.same"](x_1, x_5, x_9);
      return x_10;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    switch (tag(x_5)) {
    case 2: {
      const x_11 = x_5[1];
      switch (tag(x_11)) {
      case 2: {
        const x_12 = x_11[1];
        switch (tag(x_12)) {
        case 0: {
          const x_13 = x_4[1];
          const x_14 = x_5[2];
          const x_15 = x_11[2];
          function block_16(x_17, x_18) {
            const x_19 = x_12[1];
            const x_20 = code["_private.Katazume.Dependent.0.Katazume.Dependent.binaryType.match_1.splitter._redArg._closed_0"]();
            const x_21 = code["String.decEq"](x_19, x_20);
            switch (tag(x_21)) {
            case 0: {
              return x_21;
            }
            case 1: {
              switch (tag(x_14)) {
              case 3: {
                const x_22 = x_14[1];
                function block_23(x_24) {
                  const x_25 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_24, x_13, x_22);
                  return x_25;
                }
                switch (tag(x_18)) {
                case 0: {
                  x_17[0] = 1;
                  x_17[2] = x_3;
                  x_17[1] = x_15;
                  return block_23(x_17);
                }
                case 1: {
                  const x_26 = [1, x_15, x_3];
                  return block_23(x_26);
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                const x_27 = 0;
                return x_27;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_28 = 1;
          switch (tag(x_28)) {
          case 0: {
            const x_29 = x_11[1];
            return block_16(x_11, x_28);
          }
          case 1: {
            return block_16(0, x_28);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_30 = 0;
          return x_30;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_31 = 0;
        return x_31;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_32 = 0;
      return x_32;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    switch (tag(x_5)) {
    case 2: {
      const x_33 = x_5[1];
      switch (tag(x_33)) {
      case 2: {
        const x_34 = x_33[1];
        switch (tag(x_34)) {
        case 0: {
          const x_35 = x_4[1];
          const x_36 = x_4[2];
          const x_37 = x_5[2];
          const x_38 = x_33[2];
          const x_39 = x_34[1];
          const x_40 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_1"]();
          const x_41 = code["String.decEq"](x_39, x_40);
          switch (tag(x_41)) {
          case 0: {
            return x_41;
          }
          case 1: {
            const x_42 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_35, x_38);
            switch (tag(x_42)) {
            case 0: {
              return x_42;
            }
            case 1: {
              const x_43 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_36, x_37);
              return x_43;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_44 = 0;
          return x_44;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_45 = 0;
        return x_45;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_46 = 0;
      return x_46;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    switch (tag(x_5)) {
    case 2: {
      const x_47 = x_5[1];
      switch (tag(x_47)) {
      case 2: {
        const x_48 = x_47[1];
        switch (tag(x_48)) {
        case 0: {
          const x_49 = x_4[1];
          const x_50 = x_4[2];
          const x_51 = x_5[2];
          const x_52 = x_47[2];
          const x_53 = x_48[1];
          const x_54 = code["Katazume.Dependent.checkIn._closed_0"]();
          const x_55 = code["String.decEq"](x_53, x_54);
          switch (tag(x_55)) {
          case 0: {
            return x_55;
          }
          case 1: {
            switch (tag(x_51)) {
            case 3: {
              const x_56 = x_51[1];
              const x_57 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_49);
              switch (tag(x_57)) {
              case 0: {
                const x_58 = 0;
                return x_58;
              }
              case 1: {
                const x_59 = x_57[1];
                const x_60 = code["Katazume.Puzzle.same"](x_1, x_52, x_59);
                switch (tag(x_60)) {
                case 0: {
                  return x_60;
                }
                case 1: {
                  const x_61 = code["Katazume.Dependent.Term.index"](x_49);
                  const x_62 = 0;
                  const x_63 = code["Katazume.Puzzle.subst"](x_56, x_61, x_62);
                  const x_64 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_50, x_63);
                  return x_64;
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              const x_65 = 0;
              return x_65;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_66 = 0;
          return x_66;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_67 = 0;
        return x_67;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_68 = 0;
      return x_68;
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_69 = x_4[1];
    const x_70 = x_4[2];
    const x_71 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_69);
    switch (tag(x_71)) {
    case 1: {
      const x_72 = x_71[1];
      switch (tag(x_72)) {
      case 2: {
        const x_73 = x_72[1];
        switch (tag(x_73)) {
        case 2: {
          const x_74 = x_73[1];
          switch (tag(x_74)) {
          case 0: {
            const x_75 = x_72[2];
            const x_76 = x_73[2];
            const x_77 = x_74[1];
            const x_78 = code["Katazume.Dependent.checkIn._closed_0"]();
            const x_79 = code["String.decEq"](x_77, x_78);
            switch (tag(x_79)) {
            case 0: {
              return x_79;
            }
            case 1: {
              switch (tag(x_75)) {
              case 3: {
                const x_80 = x_75[1];
                const x_81 = code["Katazume.Puzzle.witnessHandler"](x_76, x_80, x_5);
                const x_82 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_70, x_81);
                return x_82;
              }
              default: {
                const x_83 = 0;
                return x_83;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_84 = 0;
            return x_84;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_85 = 0;
          return x_85;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_86 = 0;
        return x_86;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_87 = 0;
      return x_87;
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    switch (tag(x_5)) {
    case 2: {
      const x_88 = x_5[1];
      switch (tag(x_88)) {
      case 2: {
        const x_89 = x_88[1];
        switch (tag(x_89)) {
        case 0: {
          const x_90 = x_4[1];
          const x_91 = x_4[2];
          const x_92 = x_5[2];
          const x_93 = x_88[2];
          const x_94 = x_89[1];
          const x_95 = code["_private.Katazume.Dependent.0.Katazume.Dependent.binaryType.match_1.splitter._redArg._closed_0"]();
          const x_96 = code["String.decEq"](x_94, x_95);
          switch (tag(x_96)) {
          case 0: {
            return x_96;
          }
          case 1: {
            switch (tag(x_92)) {
            case 3: {
              const x_97 = x_92[1];
              function block_98(x_99) {
                switch (tag(x_99)) {
                case 0: {
                  return x_99;
                }
                case 1: {
                  const x_100 = code["Katazume.Puzzle.inductionStep"](x_97);
                  const x_101 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_91, x_100);
                  return x_101;
                }
                }
                throw Error('Invalid constructor');
              }
              const x_102 = code["Katazume.Puzzle.natTy"]();
              const x_103 = code["Katazume.Puzzle.same"](x_1, x_93, x_102);
              switch (tag(x_103)) {
              case 0: {
                return block_98(x_103);
              }
              case 1: {
                const x_104 = code["Katazume.Puzzle.zero"]();
                const x_105 = 0;
                const x_106 = code["Katazume.Puzzle.subst"](x_97, x_104, x_105);
                const x_107 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_90, x_106);
                return block_98(x_107);
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              const x_108 = 0;
              return x_108;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_109 = 0;
          return x_109;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_110 = 0;
        return x_110;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_111 = 0;
      return x_111;
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    const x_112 = x_4[1];
    const x_113 = x_4[2];
    const x_114 = x_4[3];
    const x_115 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_112);
    switch (tag(x_115)) {
    case 1: {
      const x_116 = x_115[1];
      switch (tag(x_116)) {
      case 2: {
        const x_117 = x_116[1];
        switch (tag(x_117)) {
        case 2: {
          const x_118 = x_117[1];
          switch (tag(x_118)) {
          case 0: {
            const x_119 = x_116[2];
            const x_120 = x_117[2];
            const x_121 = x_118[1];
            const x_122 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult.match_1.splitter._redArg._closed_0"]();
            const x_123 = code["String.decEq"](x_121, x_122);
            switch (tag(x_123)) {
            case 0: {
              return x_123;
            }
            case 1: {
              const x_124 = code["Katazume.Puzzle.arrow"](x_120, x_5);
              const x_125 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_113, x_124);
              switch (tag(x_125)) {
              case 0: {
                return x_125;
              }
              case 1: {
                const x_126 = code["Katazume.Puzzle.arrow"](x_119, x_5);
                const x_127 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_114, x_126);
                return x_127;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_128 = 0;
            return x_128;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_129 = 0;
          return x_129;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_130 = 0;
        return x_130;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_131 = 0;
      return x_131;
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    switch (tag(x_5)) {
    case 2: {
      const x_132 = x_5[1];
      switch (tag(x_132)) {
      case 2: {
        const x_133 = x_132[1];
        switch (tag(x_133)) {
        case 0: {
          const x_134 = x_4[1];
          const x_135 = x_132[2];
          const x_136 = x_133[1];
          const x_137 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult.match_1.splitter._redArg._closed_0"]();
          const x_138 = code["String.decEq"](x_136, x_137);
          switch (tag(x_138)) {
          case 0: {
            return x_138;
          }
          case 1: {
            const x_139 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_134, x_135);
            return x_139;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_140 = 0;
          return x_140;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_141 = 0;
        return x_141;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_142 = 0;
      return x_142;
    }
    }
    throw Error('Invalid constructor');
  }
  case 8: {
    switch (tag(x_5)) {
    case 2: {
      const x_143 = x_5[1];
      switch (tag(x_143)) {
      case 2: {
        const x_144 = x_143[1];
        switch (tag(x_144)) {
        case 0: {
          const x_145 = x_4[1];
          const x_146 = x_5[2];
          const x_147 = x_144[1];
          const x_148 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult.match_1.splitter._redArg._closed_0"]();
          const x_149 = code["String.decEq"](x_147, x_148);
          switch (tag(x_149)) {
          case 0: {
            return x_149;
          }
          case 1: {
            const x_150 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_145, x_146);
            return x_150;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_151 = 0;
          return x_151;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_152 = 0;
        return x_152;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_153 = 0;
      return x_153;
    }
    }
    throw Error('Invalid constructor');
  }
  case 9: {
    const x_154 = x_4[1];
    const x_155 = code["Katazume.Dependent.checkIn._closed_2"]();
    const x_156 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_154, x_155);
    return x_156;
  }
  case 10: {
    const x_157 = x_4[1];
    const x_158 = x_4[2];
    const x_159 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_157);
    switch (tag(x_159)) {
    case 1: {
      const x_160 = x_159[1];
      switch (tag(x_160)) {
      case 2: {
        const x_161 = x_160[1];
        switch (tag(x_161)) {
        case 2: {
          const x_162 = x_161[1];
          switch (tag(x_162)) {
          case 0: {
            const x_163 = x_160[2];
            const x_164 = x_161[2];
            const x_165 = x_162[1];
            const x_166 = code["_private.Katazume.Dependent.0.Katazume.Dependent.binaryType.match_1.splitter._redArg._closed_0"]();
            const x_167 = code["String.decEq"](x_165, x_166);
            switch (tag(x_167)) {
            case 0: {
              return x_167;
            }
            case 1: {
              switch (tag(x_163)) {
              case 3: {
                const x_168 = x_163[1];
                const x_169 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_158, x_164);
                switch (tag(x_169)) {
                case 0: {
                  return x_169;
                }
                case 1: {
                  const x_170 = code["Katazume.Dependent.Body.index"](x_158);
                  const x_171 = 0;
                  const x_172 = code["Katazume.Puzzle.subst"](x_168, x_170, x_171);
                  const x_173 = code["Katazume.Puzzle.same"](x_1, x_5, x_172);
                  return x_173;
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                const x_174 = 0;
                return x_174;
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_175 = 0;
            return x_175;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_176 = 0;
          return x_176;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_177 = 0;
        return x_177;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_178 = 0;
      return x_178;
    }
    }
    throw Error('Invalid constructor');
  }
  case 11: {
    const x_179 = x_4[1];
    const x_180 = code["Katazume.Dependent.checkIn"](x_1, x_2, x_3, x_179, x_5);
    return x_180;
  }
  case 12: {
    const x_181 = x_4[1];
    const x_182 = x_4[2];
    function block_183(x_184, x_185) {
      const x_186 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_182);
      switch (tag(x_186)) {
      case 0: {
        const x_187 = 0;
        return x_187;
      }
      case 1: {
        const x_188 = x_186[1];
        function block_189(x_190) {
          const x_191 = code["Katazume.Dependent.Term.index"](x_182);
          const x_192 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult"](x_1, x_2, x_190, x_191, x_181, x_5);
          return x_192;
        }
        switch (tag(x_185)) {
        case 0: {
          x_184[0] = 1;
          x_184[2] = x_3;
          x_184[1] = x_188;
          return block_189(x_184);
        }
        case 1: {
          const x_193 = [1, x_188, x_3];
          return block_189(x_193);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_194 = 1;
    switch (tag(x_194)) {
    case 0: {
      return block_183(x_4, x_194);
    }
    case 1: {
      return block_183(0, x_194);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Dependent.infer"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_4)) {
  case 0: {
    const x_5 = x_4[1];
    const x_6 = code["List.get?Internal._redArg"](x_2, x_5);
    return x_6;
  }
  case 1: {
    const x_7 = x_4[1];
    const x_8 = code["_private.Katazume.Dependent.0.Katazume.Dependent.lookup"](x_3, x_7);
    return x_8;
  }
  case 2: {
    const x_9 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_0"]();
    return x_9;
  }
  case 3: {
    const x_10 = x_4[2];
    const x_11 = x_4[1];
    const x_12 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_11);
    switch (tag(x_12)) {
    case 0: {
      return x_12;
    }
    case 1: {
      const x_13 = x_12[1];
      const x_14 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType"](x_1, x_10, x_11, x_13);
      return x_14;
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_15 = x_4[3];
    const x_16 = x_4[1];
    const x_17 = x_4[2];
    const x_18 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_16);
    switch (tag(x_18)) {
    case 0: {
      return x_18;
    }
    case 1: {
      const x_19 = x_18[1];
      const x_20 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_17);
      switch (tag(x_20)) {
      case 0: {
        return x_20;
      }
      case 1: {
        const x_21 = x_20[1];
        const x_22 = code["_private.Katazume.Dependent.0.Katazume.Dependent.binaryType"](x_1, x_15, x_17, x_19, x_21);
        return x_22;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_23 = x_4[1];
    const x_24 = x_4[2];
    const x_25 = x_4[3];
    const x_26 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_24);
    switch (tag(x_26)) {
    case 0: {
      return x_26;
    }
    case 1: {
      const x_27 = x_26[1];
      const x_28 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_25);
      switch (tag(x_28)) {
      case 0: {
        return x_28;
      }
      case 1: {
        const x_29 = x_28[1];
        const x_30 = code["Katazume.Puzzle.rewriteResult"](x_1, x_27, x_29, x_23);
        return x_30;
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    const x_31 = x_4[1];
    const x_32 = x_4[2];
    function block_33(x_34, x_35) {
      const x_36 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_32);
      switch (tag(x_36)) {
      case 0: {
        return x_36;
      }
      case 1: {
        const x_37 = x_36[1];
        function block_38(x_39) {
          const x_40 = code["Katazume.Dependent.infer"](x_1, x_2, x_39, x_31);
          switch (tag(x_40)) {
          case 0: {
            return x_40;
          }
          case 1: {
            const x_41 = x_40[1];
            function block_42(x_43, x_44) {
              const x_45 = code["Katazume.Dependent.Term.index"](x_32);
              const x_46 = 0;
              const x_47 = code["Katazume.Puzzle.subst"](x_41, x_45, x_46);
              function block_48(x_49) {
                return x_49;
              }
              switch (tag(x_44)) {
              case 0: {
                x_43[1] = x_47;
                return block_48(x_43);
              }
              case 1: {
                const x_50 = [1, x_47];
                return block_48(x_50);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_51 = 1;
            switch (tag(x_51)) {
            case 0: {
              return block_42(x_40, x_51);
            }
            case 1: {
              return block_42(0, x_51);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_35)) {
        case 0: {
          x_34[0] = 1;
          x_34[2] = x_3;
          x_34[1] = x_37;
          return block_38(x_34);
        }
        case 1: {
          const x_52 = [1, x_37, x_3];
          return block_38(x_52);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_53 = 1;
    switch (tag(x_53)) {
    case 0: {
      return block_33(x_4, x_53);
    }
    case 1: {
      return block_33(0, x_53);
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    const x_54 = code["Katazume.Dependent.infer._closed_2"]();
    return x_54;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.lookup"] = function(x_1, x_2) {
  const x_3 = code["List.get?Internal._redArg"](x_1, x_2);
  switch (tag(x_3)) {
  case 0: {
    return x_3;
  }
  case 1: {
    const x_4 = x_3[1];
    function block_5(x_6, x_7) {
      const x_8 = 0;
      const x_9 = 1;
      const x_10 = code["Nat.add"](x_2, x_9);
      const x_11 = code["Katazume.Puzzle.shift"](x_4, x_8, x_10);
      function block_12(x_13) {
        return x_13;
      }
      switch (tag(x_7)) {
      case 0: {
        x_6[1] = x_11;
        return block_12(x_6);
      }
      case 1: {
        const x_14 = [1, x_11];
        return block_12(x_14);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_15 = 1;
    switch (tag(x_15)) {
    case 0: {
      return block_5(x_3, x_15);
    }
    case 1: {
      return block_5(0, x_15);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_0"] = function() {
  const x_1 = code["Katazume.Puzzle.natTy"]();
  const x_2 = [1, x_1];
  return x_2;
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType"] = function(x_1, x_2, x_3, x_4) {
  function block_5(x_6) {
    switch (tag(x_6)) {
    case 0: {
      const x_7 = 0;
      return x_7;
    }
    case 1: {
      const x_8 = code["Katazume.Dependent.Term.index"](x_3);
      const x_9 = code["Katazume.Puzzle.equality"](x_4, x_8, x_8);
      const x_10 = [1, x_9];
      return x_10;
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_2)) {
  case 0: {
    const x_11 = code["Katazume.Puzzle.natTy"]();
    const x_12 = code["Katazume.Puzzle.same"](x_1, x_4, x_11);
    switch (tag(x_12)) {
    case 0: {
      const x_13 = 0;
      return x_13;
    }
    case 1: {
      const x_14 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_0"]();
      return x_14;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    switch (tag(x_4)) {
    case 2: {
      const x_15 = x_4[1];
      switch (tag(x_15)) {
      case 2: {
        const x_16 = x_15[1];
        switch (tag(x_16)) {
        case 0: {
          const x_17 = x_15[2];
          const x_18 = x_16[1];
          function block_19(x_20, x_21) {
            const x_22 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_1"]();
            const x_23 = code["String.decEq"](x_18, x_22);
            switch (tag(x_23)) {
            case 0: {
              const x_24 = 0;
              return x_24;
            }
            case 1: {
              function block_25(x_26) {
                return x_26;
              }
              switch (tag(x_21)) {
              case 0: {
                x_20[0] = 1;
                x_20[1] = x_17;
                return block_25(x_20);
              }
              case 1: {
                const x_27 = [1, x_17];
                return block_25(x_27);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_28 = 1;
          switch (tag(x_28)) {
          case 0: {
            return block_19(x_16, x_28);
          }
          case 1: {
            return block_19(0, x_28);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_29 = 0;
          return x_29;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_30 = 0;
        return x_30;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_31 = 0;
      return x_31;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    switch (tag(x_4)) {
    case 2: {
      const x_32 = x_4[1];
      switch (tag(x_32)) {
      case 2: {
        const x_33 = x_32[1];
        switch (tag(x_33)) {
        case 0: {
          const x_34 = x_4[2];
          const x_35 = x_33[1];
          function block_36(x_37, x_38) {
            const x_39 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_1"]();
            const x_40 = code["String.decEq"](x_35, x_39);
            switch (tag(x_40)) {
            case 0: {
              const x_41 = 0;
              return x_41;
            }
            case 1: {
              function block_42(x_43) {
                return x_43;
              }
              switch (tag(x_38)) {
              case 0: {
                x_37[0] = 1;
                x_37[1] = x_34;
                return block_42(x_37);
              }
              case 1: {
                const x_44 = [1, x_34];
                return block_42(x_44);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_45 = 1;
          switch (tag(x_45)) {
          case 0: {
            return block_36(x_33, x_45);
          }
          case 1: {
            return block_36(0, x_45);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_46 = 0;
          return x_46;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_47 = 0;
        return x_47;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_48 = 0;
      return x_48;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_49 = code["Katazume.Puzzle.natTy"]();
    const x_50 = code["Katazume.Puzzle.same"](x_1, x_4, x_49);
    switch (tag(x_50)) {
    case 0: {
      const x_51 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_3"]();
      const x_52 = code["Katazume.Puzzle.same"](x_1, x_4, x_51);
      return block_5(x_52);
    }
    case 1: {
      return block_5(x_50);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Dependent.Term.index"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = x_1[1];
    function block_3(x_4, x_5) {
      function block_6(x_7) {
        return x_7;
      }
      switch (tag(x_5)) {
      case 0: {
        x_4[0] = 4;
        return block_6(x_4);
      }
      case 1: {
        const x_8 = [4, x_2];
        return block_6(x_8);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_9 = 1;
    switch (tag(x_9)) {
    case 0: {
      return block_3(x_1, x_9);
    }
    case 1: {
      return block_3(0, x_9);
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_10 = x_1[1];
    function block_11(x_12, x_13) {
      function block_14(x_15) {
        return x_15;
      }
      switch (tag(x_13)) {
      case 0: {
        return block_14(x_12);
      }
      case 1: {
        const x_16 = [1, x_10];
        return block_14(x_16);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_17 = 1;
    switch (tag(x_17)) {
    case 0: {
      return block_11(x_1, x_17);
    }
    case 1: {
      return block_11(0, x_17);
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_18 = code["Katazume.Puzzle.zero"]();
    return x_18;
  }
  case 3: {
    const x_19 = x_1[2];
    switch (tag(x_19)) {
    case 0: {
      const x_20 = x_1[1];
      const x_21 = code["Katazume.Dependent.Term.index"](x_20);
      const x_22 = code["Katazume.Puzzle.succ"](x_21);
      return x_22;
    }
    case 1: {
      const x_23 = x_1[1];
      const x_24 = code["Katazume.Dependent.Term.index._closed_1"]();
      const x_25 = code["Katazume.Dependent.Term.index"](x_23);
      const x_26 = code["Katazume.Puzzle.indexApp"](x_24, x_25);
      return x_26;
    }
    case 2: {
      const x_27 = x_1[1];
      const x_28 = code["Katazume.Dependent.Term.index._closed_3"]();
      const x_29 = code["Katazume.Dependent.Term.index"](x_27);
      const x_30 = code["Katazume.Puzzle.indexApp"](x_28, x_29);
      return x_30;
    }
    case 3: {
      const x_31 = x_1[1];
      const x_32 = code["Katazume.Dependent.Term.index._closed_5"]();
      const x_33 = code["Katazume.Dependent.Term.index"](x_31);
      const x_34 = [2, x_32, x_33];
      return x_34;
    }
    }
    throw Error('Invalid constructor');
  }
  case 4: {
    const x_35 = x_1[3];
    switch (tag(x_35)) {
    case 0: {
      const x_36 = x_1[1];
      const x_37 = x_1[2];
      const x_38 = code["Katazume.Dependent.Term.index._closed_6"]();
      const x_39 = code["Katazume.Dependent.Term.index"](x_36);
      const x_40 = code["Katazume.Dependent.Term.index"](x_37);
      const x_41 = code["Katazume.Puzzle.binary"](x_38, x_39, x_40);
      return x_41;
    }
    case 1: {
      const x_42 = x_1[1];
      const x_43 = x_1[2];
      const x_44 = code["Katazume.Dependent.Term.index._closed_7"]();
      const x_45 = code["Katazume.Dependent.Term.index"](x_42);
      const x_46 = code["Katazume.Dependent.Term.index"](x_43);
      const x_47 = code["Katazume.Puzzle.binary"](x_44, x_45, x_46);
      return x_47;
    }
    case 2: {
      const x_48 = x_1[1];
      const x_49 = x_1[2];
      const x_50 = code["Katazume.Dependent.Term.index._closed_8"]();
      const x_51 = code["Katazume.Dependent.Term.index"](x_48);
      const x_52 = code["Katazume.Dependent.Term.index"](x_49);
      const x_53 = code["Katazume.Puzzle.binary"](x_50, x_51, x_52);
      return x_53;
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    const x_54 = x_1[2];
    const x_55 = x_1[3];
    const x_56 = code["Katazume.Dependent.Term.index._closed_10"]();
    const x_57 = code["Katazume.Dependent.Term.index"](x_54);
    const x_58 = [2, x_56, x_57];
    const x_59 = code["Katazume.Dependent.Term.index"](x_55);
    const x_60 = code["Katazume.Puzzle.indexApp"](x_58, x_59);
    return x_60;
  }
  case 6: {
    const x_61 = x_1[1];
    const x_62 = x_1[2];
    const x_63 = code["Katazume.Dependent.Term.index"](x_61);
    const x_64 = code["Katazume.Dependent.Term.index"](x_62);
    const x_65 = 0;
    const x_66 = code["Katazume.Puzzle.subst"](x_63, x_64, x_65);
    return x_66;
  }
  case 7: {
    const x_67 = code["Katazume.Dependent.Term.index._closed_12"]();
    return x_67;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Dependent.Term.index._closed_1"] = function() {
  const x_1 = code["Katazume.Dependent.Term.index._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.Term.index._closed_0"] = function() {
  const x_1 = "predicate:fst";
  return x_1;
};
code["Katazume.Dependent.Term.index._closed_3"] = function() {
  const x_1 = code["Katazume.Dependent.Term.index._closed_2"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.Term.index._closed_2"] = function() {
  const x_1 = "predicate:snd";
  return x_1;
};
code["Katazume.Dependent.Term.index._closed_5"] = function() {
  const x_1 = code["Katazume.Dependent.Term.index._closed_4"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.Term.index._closed_4"] = function() {
  const x_1 = "predicate:refl";
  return x_1;
};
code["Katazume.Dependent.Term.index._closed_6"] = function() {
  const x_1 = "predicate:apply";
  return x_1;
};
code["Katazume.Dependent.Term.index._closed_7"] = function() {
  const x_1 = "predicate:pair";
  return x_1;
};
code["Katazume.Dependent.Term.index._closed_8"] = function() {
  const x_1 = "add";
  return x_1;
};
code["Katazume.Dependent.Term.index._closed_10"] = function() {
  const x_1 = code["Katazume.Dependent.Term.index._closed_9"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.Term.index._closed_9"] = function() {
  const x_1 = "predicate:rewrite";
  return x_1;
};
code["Katazume.Dependent.Term.index._closed_12"] = function() {
  const x_1 = code["Katazume.Dependent.Term.index._closed_11"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.Term.index._closed_11"] = function() {
  const x_1 = "predicate:unit";
  return x_1;
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_1"] = function() {
  const x_1 = "prod";
  return x_1;
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_3"] = function() {
  const x_1 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_2"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_2"] = function() {
  const x_1 = "type:D";
  return x_1;
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.binaryType"] = function(x_1, x_2, x_3, x_4, x_5) {
  switch (tag(x_2)) {
  case 0: {
    switch (tag(x_4)) {
    case 2: {
      const x_6 = x_4[1];
      switch (tag(x_6)) {
      case 2: {
        const x_7 = x_6[1];
        switch (tag(x_7)) {
        case 0: {
          const x_8 = x_4[2];
          const x_9 = x_6[2];
          const x_10 = x_7[1];
          const x_11 = code["_private.Katazume.Dependent.0.Katazume.Dependent.binaryType._closed_0"]();
          const x_12 = code["String.decEq"](x_10, x_11);
          switch (tag(x_12)) {
          case 0: {
            const x_13 = 0;
            return x_13;
          }
          case 1: {
            switch (tag(x_8)) {
            case 3: {
              const x_14 = x_8[1];
              function block_15(x_16, x_17) {
                const x_18 = code["Katazume.Puzzle.same"](x_1, x_9, x_5);
                switch (tag(x_18)) {
                case 0: {
                  const x_19 = 0;
                  return x_19;
                }
                case 1: {
                  const x_20 = code["Katazume.Dependent.Term.index"](x_3);
                  const x_21 = 0;
                  const x_22 = code["Katazume.Puzzle.subst"](x_14, x_20, x_21);
                  function block_23(x_24) {
                    return x_24;
                  }
                  switch (tag(x_17)) {
                  case 0: {
                    x_16[0] = 1;
                    x_16[1] = x_22;
                    return block_23(x_16);
                  }
                  case 1: {
                    const x_25 = [1, x_22];
                    return block_23(x_25);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              const x_26 = 1;
              switch (tag(x_26)) {
              case 0: {
                return block_15(x_8, x_26);
              }
              case 1: {
                return block_15(0, x_26);
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              const x_27 = 0;
              return x_27;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_28 = 0;
          return x_28;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_29 = 0;
        return x_29;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_30 = 0;
      return x_30;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_31 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_1"]();
    const x_32 = code["Katazume.Puzzle.binary"](x_31, x_4, x_5);
    const x_33 = [1, x_32];
    return x_33;
  }
  case 2: {
    const x_34 = code["Katazume.Puzzle.natTy"]();
    function block_35(x_36) {
      switch (tag(x_36)) {
      case 0: {
        const x_37 = 0;
        return x_37;
      }
      case 1: {
        const x_38 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_0"]();
        return x_38;
      }
      }
      throw Error('Invalid constructor');
    }
    const x_39 = code["Katazume.Puzzle.same"](x_1, x_4, x_34);
    switch (tag(x_39)) {
    case 0: {
      return block_35(x_39);
    }
    case 1: {
      const x_40 = code["Katazume.Puzzle.same"](x_1, x_5, x_34);
      return block_35(x_40);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.binaryType._closed_0"] = function() {
  const x_1 = "pi";
  return x_1;
};
code["Katazume.Dependent.infer._closed_2"] = function() {
  const x_1 = code["Katazume.Dependent.infer._closed_1"]();
  const x_2 = [1, x_1];
  return x_2;
};
code["Katazume.Dependent.infer._closed_1"] = function() {
  const x_1 = code["Katazume.Dependent.infer._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.infer._closed_0"] = function() {
  const x_1 = "type:⊤";
  return x_1;
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.binaryType.match_1.splitter._redArg._closed_0"] = function() {
  const x_1 = "pi";
  return x_1;
};
code["Katazume.Dependent.checkIn._closed_0"] = function() {
  const x_1 = "sigma";
  return x_1;
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult.match_1.splitter._redArg._closed_0"] = function() {
  const x_1 = "sum";
  return x_1;
};
code["Katazume.Dependent.checkIn._closed_2"] = function() {
  const x_1 = code["Katazume.Dependent.checkIn._closed_1"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.checkIn._closed_1"] = function() {
  const x_1 = "type:⊥";
  return x_1;
};
code["Katazume.Dependent.Body.index"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = x_1[1];
    const x_3 = code["Katazume.Dependent.Term.index"](x_2);
    return x_3;
  }
  case 1: {
    const x_4 = x_1[1];
    function block_5(x_6, x_7) {
      const x_8 = code["Katazume.Dependent.Body.index"](x_4);
      function block_9(x_10) {
        return x_10;
      }
      switch (tag(x_7)) {
      case 0: {
        x_6[0] = 3;
        x_6[1] = x_8;
        return block_9(x_6);
      }
      case 1: {
        const x_11 = [3, x_8];
        return block_9(x_11);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_12 = 1;
    switch (tag(x_12)) {
    case 0: {
      return block_5(x_1, x_12);
    }
    case 1: {
      return block_5(0, x_12);
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_13 = x_1[1];
    const x_14 = x_1[2];
    const x_15 = code["Katazume.Dependent.Term.index._closed_7"]();
    const x_16 = code["Katazume.Dependent.Body.index"](x_13);
    const x_17 = code["Katazume.Dependent.Body.index"](x_14);
    const x_18 = code["Katazume.Puzzle.binary"](x_15, x_16, x_17);
    return x_18;
  }
  case 3: {
    const x_19 = x_1[1];
    const x_20 = x_1[2];
    const x_21 = code["Katazume.Dependent.Body.index._closed_0"]();
    const x_22 = code["Katazume.Dependent.Term.index"](x_19);
    const x_23 = code["Katazume.Dependent.Body.index"](x_20);
    const x_24 = code["Katazume.Puzzle.binary"](x_21, x_22, x_23);
    return x_24;
  }
  case 4: {
    const x_25 = x_1[1];
    const x_26 = x_1[2];
    const x_27 = code["Katazume.Dependent.Body.index._closed_1"]();
    const x_28 = code["Katazume.Dependent.Term.index"](x_25);
    const x_29 = code["Katazume.Dependent.Body.index"](x_26);
    const x_30 = code["Katazume.Puzzle.binary"](x_27, x_28, x_29);
    return x_30;
  }
  case 5: {
    const x_31 = x_1[1];
    const x_32 = x_1[2];
    const x_33 = code["Katazume.Dependent.Body.index._closed_2"]();
    const x_34 = code["Katazume.Dependent.Body.index"](x_31);
    const x_35 = code["Katazume.Dependent.Body.index"](x_32);
    const x_36 = code["Katazume.Puzzle.binary"](x_33, x_34, x_35);
    return x_36;
  }
  case 6: {
    const x_37 = x_1[1];
    const x_38 = x_1[2];
    const x_39 = x_1[3];
    const x_40 = code["Katazume.Dependent.Body.index._closed_3"]();
    const x_41 = code["Katazume.Dependent.Term.index"](x_37);
    const x_42 = code["Katazume.Dependent.Body.index"](x_38);
    const x_43 = code["Katazume.Puzzle.binary"](x_40, x_41, x_42);
    const x_44 = code["Katazume.Dependent.Body.index"](x_39);
    const x_45 = [2, x_43, x_44];
    return x_45;
  }
  case 7: {
    const x_46 = x_1[1];
    const x_47 = code["Katazume.Dependent.Body.index._closed_5"]();
    const x_48 = code["Katazume.Dependent.Body.index"](x_46);
    const x_49 = [2, x_47, x_48];
    return x_49;
  }
  case 8: {
    const x_50 = x_1[1];
    const x_51 = code["Katazume.Dependent.Body.index._closed_7"]();
    const x_52 = code["Katazume.Dependent.Body.index"](x_50);
    const x_53 = [2, x_51, x_52];
    return x_53;
  }
  case 9: {
    const x_54 = x_1[1];
    const x_55 = code["Katazume.Dependent.Body.index._closed_9"]();
    const x_56 = code["Katazume.Dependent.Body.index"](x_54);
    const x_57 = [2, x_55, x_56];
    return x_57;
  }
  case 10: {
    const x_58 = x_1[1];
    const x_59 = x_1[2];
    const x_60 = code["Katazume.Dependent.Term.index._closed_6"]();
    const x_61 = code["Katazume.Dependent.Term.index"](x_58);
    const x_62 = code["Katazume.Dependent.Body.index"](x_59);
    const x_63 = code["Katazume.Puzzle.binary"](x_60, x_61, x_62);
    return x_63;
  }
  case 11: {
    const x_64 = x_1[1];
    const x_65 = code["Katazume.Dependent.Body.index"](x_64);
    return x_65;
  }
  case 12: {
    const x_66 = x_1[1];
    const x_67 = x_1[2];
    const x_68 = code["Katazume.Dependent.Body.index"](x_66);
    const x_69 = code["Katazume.Dependent.Term.index"](x_67);
    const x_70 = 0;
    const x_71 = code["Katazume.Puzzle.subst"](x_68, x_69, x_70);
    return x_71;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Dependent.Body.index._closed_0"] = function() {
  const x_1 = "predicate:witness";
  return x_1;
};
code["Katazume.Dependent.Body.index._closed_1"] = function() {
  const x_1 = "predicate:openWitness";
  return x_1;
};
code["Katazume.Dependent.Body.index._closed_2"] = function() {
  const x_1 = "predicate:induction";
  return x_1;
};
code["Katazume.Dependent.Body.index._closed_3"] = function() {
  const x_1 = "predicate:cases";
  return x_1;
};
code["Katazume.Dependent.Body.index._closed_5"] = function() {
  const x_1 = code["Katazume.Dependent.Body.index._closed_4"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.Body.index._closed_4"] = function() {
  const x_1 = "predicate:inl";
  return x_1;
};
code["Katazume.Dependent.Body.index._closed_7"] = function() {
  const x_1 = code["Katazume.Dependent.Body.index._closed_6"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.Body.index._closed_6"] = function() {
  const x_1 = "predicate:inr";
  return x_1;
};
code["Katazume.Dependent.Body.index._closed_9"] = function() {
  const x_1 = code["Katazume.Dependent.Body.index._closed_8"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["Katazume.Dependent.Body.index._closed_8"] = function() {
  const x_1 = "predicate:absurd";
  return x_1;
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult"] = function(x_1, x_2, x_3, x_4, x_5, x_6) {
  switch (tag(x_5)) {
  case 0: {
    const x_7 = x_5[1];
    const x_8 = code["Katazume.Dependent.infer"](x_1, x_2, x_3, x_7);
    switch (tag(x_8)) {
    case 0: {
      const x_9 = 0;
      return x_9;
    }
    case 1: {
      const x_10 = x_8[1];
      const x_11 = 0;
      const x_12 = code["Katazume.Puzzle.subst"](x_10, x_4, x_11);
      const x_13 = code["Katazume.Puzzle.same"](x_1, x_6, x_12);
      return x_13;
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    switch (tag(x_6)) {
    case 2: {
      const x_14 = x_6[1];
      switch (tag(x_14)) {
      case 2: {
        const x_15 = x_14[1];
        switch (tag(x_15)) {
        case 0: {
          const x_16 = x_5[1];
          const x_17 = x_14[2];
          const x_18 = x_15[1];
          const x_19 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult._closed_0"]();
          const x_20 = code["String.decEq"](x_18, x_19);
          switch (tag(x_20)) {
          case 0: {
            return x_20;
          }
          case 1: {
            const x_21 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult"](x_1, x_2, x_3, x_4, x_16, x_17);
            return x_21;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_22 = 0;
          return x_22;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_23 = 0;
        return x_23;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_24 = 0;
      return x_24;
    }
    }
    throw Error('Invalid constructor');
  }
  case 8: {
    switch (tag(x_6)) {
    case 2: {
      const x_25 = x_6[1];
      switch (tag(x_25)) {
      case 2: {
        const x_26 = x_25[1];
        switch (tag(x_26)) {
        case 0: {
          const x_27 = x_5[1];
          const x_28 = x_6[2];
          const x_29 = x_26[1];
          const x_30 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult._closed_0"]();
          const x_31 = code["String.decEq"](x_29, x_30);
          switch (tag(x_31)) {
          case 0: {
            return x_31;
          }
          case 1: {
            const x_32 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult"](x_1, x_2, x_3, x_4, x_27, x_28);
            return x_32;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_33 = 0;
          return x_33;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_34 = 0;
        return x_34;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_35 = 0;
      return x_35;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    switch (tag(x_6)) {
    case 2: {
      const x_36 = x_6[1];
      switch (tag(x_36)) {
      case 2: {
        const x_37 = x_36[1];
        switch (tag(x_37)) {
        case 0: {
          const x_38 = x_5[1];
          const x_39 = x_5[2];
          const x_40 = x_6[2];
          const x_41 = x_36[2];
          const x_42 = x_37[1];
          const x_43 = code["_private.Katazume.Dependent.0.Katazume.Dependent.unaryType._closed_1"]();
          const x_44 = code["String.decEq"](x_42, x_43);
          switch (tag(x_44)) {
          case 0: {
            return x_44;
          }
          case 1: {
            const x_45 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult"](x_1, x_2, x_3, x_4, x_38, x_41);
            switch (tag(x_45)) {
            case 0: {
              return x_45;
            }
            case 1: {
              const x_46 = code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult"](x_1, x_2, x_3, x_4, x_39, x_40);
              return x_46;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_47 = 0;
          return x_47;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_48 = 0;
        return x_48;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_49 = 0;
      return x_49;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_50 = 0;
    return x_50;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Dependent.0.Katazume.Dependent.checkResult._closed_0"] = function() {
  const x_1 = "sum";
  return x_1;
};
code["Katazume.ConstraintPreview.observe"] = function(x_1, x_2, x_3, x_4, x_5, x_6) {
  const x_7 = code["Katazume.observe"](x_1, x_2, x_3, x_4, x_5, x_6);
  const x_8 = x_7[1];
  const x_9 = x_7[2];
  const x_10 = x_7[3];
  const x_11 = x_7[4];
  const x_12 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.allLabelsKnown"](x_9);
  switch (tag(x_12)) {
  case 0: {
    const x_13 = 0;
    const x_14 = code["List.mapTR.loop._at_.Katazume.ConstraintPreview.observe.spec_0._redArg"](x_2, x_13);
    const x_15 = 0;
    const x_16 = code["Katazume.ConstraintPreview.observe._closed_0"]();
    const x_17 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.collect"](x_1, x_14, x_3, x_16);
    switch (tag(x_17)) {
    case 1: {
      const x_18 = x_17[1];
      const x_19 = x_18[1];
      const x_20 = x_18[2];
      function block_21(x_22, x_23) {
        function block_24(x_25, x_26) {
          const x_27 = 256;
          const x_28 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich"](x_1, x_25, x_27, x_19, x_9);
          const x_29 = [0, x_26, x_28, x_10, x_11];
          return x_29;
        }
        const x_30 = x_20[1];
        const x_31 = x_20[2];
        function block_32(x_33, x_34) {
          function block_35(x_36) {
            const x_37 = code["Nat.decEq"](x_30, x_15);
            switch (tag(x_37)) {
            case 0: {
              const x_38 = code["List.isEmpty._redArg"](x_36);
              switch (tag(x_38)) {
              case 0: {
                const x_39 = 2048;
                const x_40 = code["Katazume.Constraints.solve"](x_1, x_39, x_13, x_36);
                switch (tag(x_40)) {
                case 1: {
                  switch (tag(x_8)) {
                  case 0: {
                    const x_41 = x_19[5];
                    switch (tag(x_41)) {
                    case 0: {
                      const x_42 = x_40[1];
                      return block_24(x_42, x_8);
                    }
                    case 1: {
                      const x_43 = x_40[1];
                      const x_44 = x_19[1];
                      const x_45 = 256;
                      const x_46 = code["Katazume.Constraints.resolved"](x_1, x_43, x_44, x_45);
                      return block_24(x_43, x_46);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  case 1: {
                    const x_47 = x_40[1];
                    return block_24(x_47, x_8);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                default: {
                  return x_7;
                }
                }
                throw Error('Invalid constructor');
              }
              case 1: {
                return x_7;
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              return x_7;
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_4)) {
          case 1: {
            const x_48 = x_4[1];
            const x_49 = x_19[1];
            const x_50 = code["Katazume.Constraints.ground._redArg"](x_48);
            function block_51(x_52) {
              function block_53(x_54) {
                return block_35(x_54);
              }
              switch (tag(x_34)) {
              case 0: {
                x_33[0] = 1;
                x_33[1] = x_52;
                return block_53(x_33);
              }
              case 1: {
                const x_55 = [1, x_52, x_31];
                return block_53(x_55);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_23)) {
            case 0: {
              x_22[2] = x_50;
              x_22[1] = x_49;
              return block_51(x_22);
            }
            case 1: {
              const x_56 = [0, x_49, x_50];
              return block_51(x_56);
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            switch (tag(x_3)) {
            case 1: {
              const x_57 = x_19[1];
              switch (tag(x_57)) {
              case 2: {
                const x_58 = x_57[3];
                const x_59 = x_57[1];
                const x_60 = x_57[2];
                function block_61(x_62) {
                  switch (tag(x_6)) {
                  case 1: {
                    const x_63 = x_6[1];
                    const x_64 = code["Katazume.Constraints.ground._redArg"](x_63);
                    function block_65(x_66) {
                      function block_67(x_68) {
                        return block_35(x_68);
                      }
                      switch (tag(x_34)) {
                      case 0: {
                        x_33[0] = 1;
                        x_33[2] = x_62;
                        x_33[1] = x_66;
                        return block_67(x_33);
                      }
                      case 1: {
                        const x_69 = [1, x_66, x_62];
                        return block_67(x_69);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    switch (tag(x_23)) {
                    case 0: {
                      x_22[2] = x_64;
                      x_22[1] = x_60;
                      return block_65(x_22);
                    }
                    case 1: {
                      const x_70 = [0, x_60, x_64];
                      return block_65(x_70);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  default: {
                    return block_35(x_62);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_58)) {
                case 0: {
                  switch (tag(x_5)) {
                  case 1: {
                    const x_71 = x_5[1];
                    const x_72 = code["Katazume.Constraints.ground._redArg"](x_71);
                    const x_73 = [0, x_59, x_72];
                    const x_74 = [1, x_73, x_31];
                    return block_61(x_74);
                  }
                  default: {
                    return block_61(x_31);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                default: {
                  return block_35(x_31);
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                return block_35(x_31);
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              return block_35(x_31);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        const x_75 = 1;
        switch (tag(x_75)) {
        case 0: {
          return block_32(x_20, x_75);
        }
        case 1: {
          return block_32(0, x_75);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_76 = 1;
      switch (tag(x_76)) {
      case 0: {
        return block_21(x_18, x_76);
      }
      case 1: {
        return block_21(0, x_76);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      return x_7;
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    return x_7;
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.observe"] = function(x_1, x_2, x_3, x_4, x_5, x_6) {
  const x_7 = 1;
  const x_8 = 0;
  const x_9 = 0;
  const x_10 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_7, x_8, x_2, x_3, x_4, x_5, x_6, x_9, x_8);
  return x_10;
};
code["_private.Katazume.Preview.0.Katazume.observeTracking"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9, x_10) {
  function block_11(x_12, x_13, x_14, x_15, x_16) {
    const x_17 = 0;
    const x_18 = [1, x_12, x_17];
    const x_19 = 0;
    switch (tag(x_13)) {
    case 0: {
      const x_20 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_16, x_18, x_15, x_14, x_19, x_13, x_14, x_14);
      return x_20;
    }
    case 1: {
      const x_21 = x_13[1];
      const x_22 = code["Katazume.Ty.unweaken?"](x_1, x_21);
      const x_23 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_16, x_18, x_15, x_14, x_19, x_22, x_14, x_14);
      return x_23;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_24(x_25, x_26, x_27) {
    const x_28 = x_25[1];
    switch (tag(x_28)) {
    case 0: {
      const x_29 = x_25[2];
      const x_30 = x_25[3];
      return block_11(x_29, x_30, x_26, x_27, x_28);
    }
    case 1: {
      const x_31 = x_25[2];
      const x_32 = x_25[3];
      const x_33 = x_28[1];
      function block_34(x_35, x_36) {
        const x_37 = [6, x_1, x_33];
        function block_38(x_39) {
          return block_11(x_31, x_32, x_26, x_27, x_39);
        }
        switch (tag(x_36)) {
        case 0: {
          x_35[1] = x_37;
          return block_38(x_35);
        }
        case 1: {
          const x_40 = [1, x_37];
          return block_38(x_40);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_41 = 1;
      switch (tag(x_41)) {
      case 0: {
        return block_34(x_28, x_41);
      }
      case 1: {
        return block_34(0, x_41);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_42(x_43, x_44, x_45, x_46, x_47) {
    const x_48 = 0;
    const x_49 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_46, x_45, x_47, x_43, x_48, x_44, x_43, x_43);
    return x_49;
  }
  function block_50(x_51, x_52, x_53) {
    const x_54 = x_52[2];
    const x_55 = x_52[3];
    const x_56 = 0;
    const x_57 = [1, x_54, x_56];
    switch (tag(x_6)) {
    case 0: {
      const x_58 = 0;
      return block_42(x_51, x_55, x_57, x_53, x_58);
    }
    case 1: {
      const x_59 = x_6[1];
      const x_60 = code["_private.Katazume.Preview.0.Katazume.sumIssue"](x_1, x_59);
      return block_42(x_51, x_55, x_57, x_53, x_60);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_61(x_62, x_63, x_64) {
    const x_65 = 0;
    const x_66 = 0;
    const x_67 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_62, x_64, x_65, x_65, x_66, x_65);
    switch (tag(x_63)) {
    case 0: {
      return block_50(x_65, x_67, x_65);
    }
    case 1: {
      const x_68 = x_63[1];
      const x_69 = x_67[1];
      switch (tag(x_69)) {
      case 0: {
        return block_50(x_65, x_67, x_69);
      }
      case 1: {
        switch (tag(x_5)) {
        case 9: {
          const x_70 = x_68[2];
          const x_71 = x_69[1];
          function block_72(x_73, x_74) {
            const x_75 = [5, x_1, x_71, x_70];
            function block_76(x_77) {
              return block_50(x_65, x_67, x_77);
            }
            switch (tag(x_74)) {
            case 0: {
              x_73[1] = x_75;
              return block_76(x_73);
            }
            case 1: {
              const x_78 = [1, x_75];
              return block_76(x_78);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_79 = 1;
          switch (tag(x_79)) {
          case 0: {
            return block_72(x_69, x_79);
          }
          case 1: {
            return block_72(0, x_79);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_80 = x_68[1];
          const x_81 = x_69[1];
          function block_82(x_83, x_84) {
            const x_85 = [5, x_1, x_80, x_81];
            function block_86(x_87) {
              return block_50(x_65, x_67, x_87);
            }
            switch (tag(x_84)) {
            case 0: {
              x_83[1] = x_85;
              return block_86(x_83);
            }
            case 1: {
              const x_88 = [1, x_85];
              return block_86(x_88);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_89 = 1;
          switch (tag(x_89)) {
          case 0: {
            return block_82(x_69, x_89);
          }
          case 1: {
            return block_82(0, x_89);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_90(x_91, x_92) {
    const x_93 = 0;
    return block_61(x_91, x_92, x_93);
  }
  function block_94(x_95, x_96, x_97) {
    const x_98 = [1, x_97];
    return block_61(x_95, x_96, x_98);
  }
  function block_99(x_100) {
    switch (tag(x_6)) {
    case 0: {
      const x_101 = 0;
      return block_90(x_100, x_101);
    }
    case 1: {
      const x_102 = x_6[1];
      const x_103 = code["_private.Katazume.Preview.0.Katazume.sumParts._redArg"](x_102);
      switch (tag(x_103)) {
      case 0: {
        return block_90(x_100, x_103);
      }
      case 1: {
        switch (tag(x_5)) {
        case 9: {
          const x_104 = x_103[1];
          const x_105 = x_104[1];
          return block_94(x_100, x_103, x_105);
        }
        default: {
          const x_106 = x_103[1];
          const x_107 = x_106[2];
          return block_94(x_100, x_103, x_107);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_108(x_109, x_110, x_111, x_112, x_113) {
    const x_114 = 0;
    const x_115 = [1, x_109, x_114];
    const x_116 = 1;
    const x_117 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_110, x_115, x_113, x_111, x_116, x_112, x_111, x_111);
    return x_117;
  }
  function block_118(x_119, x_120, x_121, x_122, x_123) {
    const x_124 = code["Katazume.leftType._redArg"](x_120);
    switch (tag(x_124)) {
    case 0: {
      const x_125 = 0;
      const x_126 = [3, x_1, x_120];
      const x_127 = [5, x_125, x_126];
      const x_128 = [1, x_127];
      return block_108(x_119, x_123, x_121, x_122, x_128);
    }
    case 1: {
      const x_129 = 0;
      return block_108(x_119, x_123, x_121, x_122, x_129);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_130(x_131) {
    const x_132 = 0;
    const x_133 = 0;
    const x_134 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_131, x_132, x_132, x_132, x_133, x_132);
    const x_135 = x_134[1];
    switch (tag(x_135)) {
    case 0: {
      const x_136 = x_134[2];
      const x_137 = x_134[3];
      return block_108(x_136, x_135, x_132, x_137, x_132);
    }
    case 1: {
      switch (tag(x_5)) {
      case 4: {
        const x_138 = x_134[2];
        const x_139 = x_134[3];
        const x_140 = x_135[1];
        const x_141 = code["Katazume.leftType._redArg"](x_140);
        return block_118(x_138, x_140, x_132, x_139, x_141);
      }
      default: {
        const x_142 = x_134[2];
        const x_143 = x_134[3];
        const x_144 = x_135[1];
        const x_145 = code["Katazume.rightType._redArg"](x_144);
        return block_118(x_142, x_144, x_132, x_143, x_145);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_146(x_147, x_148, x_149, x_150, x_151) {
    const x_152 = x_148[2];
    const x_153 = x_148[3];
    const x_154 = 0;
    const x_155 = [1, x_152, x_154];
    const x_156 = 0;
    const x_157 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_149, x_155, x_151, x_150, x_156, x_153, x_147, x_147);
    return x_157;
  }
  function block_158(x_159, x_160, x_161, x_162) {
    switch (tag(x_6)) {
    case 0: {
      const x_163 = 0;
      return block_146(x_159, x_160, x_162, x_161, x_163);
    }
    case 1: {
      const x_164 = x_6[1];
      const x_165 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_164);
      switch (tag(x_165)) {
      case 0: {
        const x_166 = [2, x_1, x_164];
        const x_167 = [1, x_166];
        return block_146(x_159, x_160, x_162, x_161, x_167);
      }
      case 1: {
        const x_168 = 0;
        return block_146(x_159, x_160, x_162, x_161, x_168);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_169(x_170, x_171, x_172, x_173, x_174) {
    const x_175 = x_171[2];
    const x_176 = x_171[3];
    const x_177 = x_170[2];
    const x_178 = x_170[3];
    const x_179 = 0;
    const x_180 = [1, x_177, x_179];
    const x_181 = [1, x_175, x_180];
    const x_182 = 0;
    switch (tag(x_176)) {
    case 0: {
      const x_183 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_172, x_181, x_174, x_173, x_182, x_178, x_173, x_173);
      return x_183;
    }
    case 1: {
      const x_184 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_172, x_181, x_174, x_173, x_182, x_176, x_173, x_173);
      return x_184;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_185(x_186, x_187, x_188, x_189) {
    switch (tag(x_6)) {
    case 0: {
      const x_190 = 0;
      return block_169(x_186, x_187, x_189, x_188, x_190);
    }
    case 1: {
      const x_191 = x_6[1];
      const x_192 = code["Katazume.leftType._redArg"](x_191);
      switch (tag(x_192)) {
      case 0: {
        const x_193 = [3, x_1, x_191];
        const x_194 = [1, x_193];
        return block_169(x_186, x_187, x_189, x_188, x_194);
      }
      case 1: {
        const x_195 = 0;
        return block_169(x_186, x_187, x_189, x_188, x_195);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_5)) {
  case 0: {
    const x_196 = x_5[1];
    function block_197(x_198, x_199) {
      function block_200(x_201) {
        const x_202 = 0;
        const x_203 = 0;
        const x_204 = 1;
        const x_205 = partial(code["instDecidableEqNat._boxed"], []);
        function block_206(x_207) {
          const x_208 = code["Option.instDecidableEq._redArg"](x_205, x_3, x_207);
          switch (tag(x_208)) {
          case 0: {
            const x_209 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_201, x_202, x_203, x_203, x_204, x_203, x_203, x_203);
            return x_209;
          }
          case 1: {
            const x_210 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_201, x_202, x_203, x_203, x_204, x_6, x_203, x_203);
            return x_210;
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_199)) {
        case 0: {
          x_198[0] = 1;
          return block_206(x_198);
        }
        case 1: {
          const x_211 = [1, x_196];
          return block_206(x_211);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_212 = code["List.get?Internal._redArg"](x_4, x_196);
      switch (tag(x_212)) {
      case 0: {
        const x_213 = 0;
        return block_200(x_213);
      }
      case 1: {
        const x_214 = x_212[1];
        return block_200(x_214);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_215 = 1;
    switch (tag(x_215)) {
    case 0: {
      return block_197(x_5, x_215);
    }
    case 1: {
      return block_197(0, x_215);
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_216 = x_5[1];
    function block_217(x_218, x_219, x_220) {
      const x_221 = [1, x_219, x_4];
      const x_222 = 0;
      const x_223 = 0;
      const x_224 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_220, x_221, x_216, x_218, x_222, x_222, x_223, x_222);
      switch (tag(x_219)) {
      case 0: {
        return block_158(x_222, x_224, x_219, x_219);
      }
      case 1: {
        const x_225 = x_224[1];
        switch (tag(x_225)) {
        case 0: {
          return block_158(x_222, x_224, x_219, x_225);
        }
        case 1: {
          const x_226 = x_219[1];
          const x_227 = x_225[1];
          function block_228(x_229, x_230) {
            const x_231 = [2, x_1, x_226, x_227];
            function block_232(x_233) {
              return block_158(x_222, x_224, x_219, x_233);
            }
            switch (tag(x_230)) {
            case 0: {
              x_229[1] = x_231;
              return block_232(x_229);
            }
            case 1: {
              const x_234 = [1, x_231];
              return block_232(x_234);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_235 = 1;
          switch (tag(x_235)) {
          case 0: {
            return block_228(x_225, x_235);
          }
          case 1: {
            return block_228(0, x_235);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    function block_236(x_237, x_238) {
      switch (tag(x_3)) {
      case 0: {
        return block_217(x_237, x_238, x_3);
      }
      case 1: {
        const x_239 = x_3[1];
        function block_240(x_241, x_242) {
          const x_243 = 1;
          const x_244 = code["Nat.add"](x_239, x_243);
          function block_245(x_246) {
            return block_217(x_237, x_238, x_246);
          }
          switch (tag(x_242)) {
          case 0: {
            x_241[1] = x_244;
            return block_245(x_241);
          }
          case 1: {
            const x_247 = [1, x_244];
            return block_245(x_247);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_248 = 1;
        switch (tag(x_248)) {
        case 0: {
          return block_240(x_3, x_248);
        }
        case 1: {
          return block_240(0, x_248);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    function block_249(x_250) {
      switch (tag(x_7)) {
      case 0: {
        switch (tag(x_3)) {
        case 0: {
          const x_251 = code["_private.Katazume.Preview.0.Katazume.observeTracking._closed_0"]();
          const x_252 = [1, x_7, x_4];
          const x_253 = 0;
          const x_254 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_251, x_252, x_216, x_250, x_7, x_7, x_253, x_7);
          const x_255 = x_254[3];
          return block_236(x_250, x_255);
        }
        case 1: {
          return block_236(x_250, x_7);
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        return block_236(x_250, x_7);
      }
      }
      throw Error('Invalid constructor');
    }
    function block_256(x_257) {
      switch (tag(x_6)) {
      case 0: {
        return block_249(x_257);
      }
      case 1: {
        const x_258 = x_6[1];
        const x_259 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_258);
        switch (tag(x_259)) {
        case 0: {
          return block_249(x_257);
        }
        case 1: {
          return block_236(x_257, x_259);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    switch (tag(x_6)) {
    case 0: {
      return block_256(x_8);
    }
    case 1: {
      const x_260 = x_6[1];
      const x_261 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_260);
      switch (tag(x_261)) {
      case 0: {
        return block_256(x_8);
      }
      case 1: {
        return block_256(x_261);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_262 = x_5[1];
    switch (tag(x_262)) {
    case 1: {
      const x_263 = x_5[2];
      function block_264(x_265, x_266) {
        const x_267 = 0;
        const x_268 = 0;
        const x_269 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_263, x_267, x_267, x_267, x_268, x_267);
        const x_270 = x_269[1];
        const x_271 = x_269[2];
        const x_272 = x_269[3];
        function block_273(x_274, x_275) {
          const x_276 = x_274[2];
          const x_277 = x_274[3];
          function block_278(x_279) {
            const x_280 = [1, x_276, x_279];
            const x_281 = 0;
            switch (tag(x_277)) {
            case 0: {
              const x_282 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_275, x_280, x_267, x_267, x_281, x_272, x_267, x_267);
              return x_282;
            }
            case 1: {
              const x_283 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_275, x_280, x_267, x_267, x_281, x_277, x_267, x_267);
              return x_283;
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_266)) {
          case 0: {
            x_265[0] = 1;
            x_265[2] = x_268;
            x_265[1] = x_271;
            return block_278(x_265);
          }
          case 1: {
            const x_284 = [1, x_271, x_268];
            return block_278(x_284);
          }
          }
          throw Error('Invalid constructor');
        }
        function block_285(x_286) {
          const x_287 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_262, x_286, x_270, x_6, x_268, x_267);
          const x_288 = x_287[1];
          switch (tag(x_288)) {
          case 0: {
            return block_273(x_287, x_288);
          }
          case 1: {
            const x_289 = x_288[1];
            const x_290 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_289);
            return block_273(x_287, x_290);
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_270)) {
        case 0: {
          return block_285(x_270);
        }
        case 1: {
          switch (tag(x_6)) {
          case 0: {
            return block_285(x_6);
          }
          case 1: {
            const x_291 = x_270[1];
            const x_292 = x_6[1];
            const x_293 = [2, x_1, x_291, x_292];
            const x_294 = [1, x_293];
            return block_285(x_294);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_295 = 1;
      switch (tag(x_295)) {
      case 0: {
        const x_296 = x_5[1];
        return block_264(x_5, x_295);
      }
      case 1: {
        return block_264(0, x_295);
      }
      }
      throw Error('Invalid constructor');
    }
    case 8: {
      const x_297 = x_5[2];
      function block_298(x_299, x_300) {
        const x_301 = 0;
        const x_302 = 0;
        const x_303 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_297, x_301, x_301, x_301, x_302, x_301);
        function block_304(x_305) {
          const x_306 = 1;
          const x_307 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_305, x_301, x_302, x_301, x_301, x_306, x_301, x_301, x_301);
          const x_308 = x_307[2];
          const x_309 = x_303[2];
          const x_310 = x_303[3];
          function block_311(x_312) {
            const x_313 = [1, x_308, x_312];
            const x_314 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_301, x_313, x_301, x_301, x_306, x_310, x_301, x_301);
            return x_314;
          }
          switch (tag(x_300)) {
          case 0: {
            x_299[0] = 1;
            x_299[2] = x_302;
            x_299[1] = x_309;
            return block_311(x_299);
          }
          case 1: {
            const x_315 = [1, x_309, x_302];
            return block_311(x_315);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_316 = x_303[1];
        switch (tag(x_316)) {
        case 0: {
          return block_304(x_316);
        }
        case 1: {
          switch (tag(x_6)) {
          case 0: {
            return block_304(x_6);
          }
          case 1: {
            const x_317 = x_316[1];
            function block_318(x_319, x_320) {
              const x_321 = x_6[1];
              const x_322 = [2, x_1, x_317, x_321];
              function block_323(x_324) {
                return block_304(x_324);
              }
              switch (tag(x_320)) {
              case 0: {
                x_319[1] = x_322;
                return block_323(x_319);
              }
              case 1: {
                const x_325 = [1, x_322];
                return block_323(x_325);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_326 = 1;
            switch (tag(x_326)) {
            case 0: {
              return block_318(x_316, x_326);
            }
            case 1: {
              return block_318(0, x_326);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_327 = 1;
      switch (tag(x_327)) {
      case 0: {
        const x_328 = x_5[1];
        return block_298(x_5, x_327);
      }
      case 1: {
        return block_298(0, x_327);
      }
      }
      throw Error('Invalid constructor');
    }
    case 15: {
      const x_329 = x_5[2];
      const x_330 = x_262[1];
      const x_331 = 0;
      const x_332 = 0;
      const x_333 = x_2;
      const x_334 = partial(code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_0._boxed"], [x_1, x_333, x_3, x_4, x_329, x_332, x_331]);
      const x_335 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_330, x_331, x_331, x_331, x_332, x_331);
      const x_336 = code["List.isEmpty._redArg"](x_9);
      switch (tag(x_336)) {
      case 0: {
        const x_337 = x_335[1];
        switch (tag(x_337)) {
        case 0: {
          const x_338 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall"](x_1, x_335, x_337, x_334);
          return x_338;
        }
        case 1: {
          const x_339 = x_337[1];
          function block_340(x_341, x_342) {
            switch (tag(x_339)) {
            case 6: {
              const x_343 = x_339[2];
              function block_344(x_345, x_346) {
                const x_347 = x_336;
                const x_348 = partial(code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_1._boxed"], [x_1, x_347, x_4, x_329, x_332, x_331]);
                function block_349(x_350) {
                  function block_351(x_352) {
                    const x_353 = code["_private.Katazume.Preview.0.Katazume.probeInputs"](x_1, x_350, x_352);
                    const x_354 = code["Katazume.Ty.callWitness"](x_1, x_343, x_353, x_10);
                    switch (tag(x_354)) {
                    case 0: {
                      const x_355 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall"](x_1, x_335, x_354, x_334);
                      return x_355;
                    }
                    case 1: {
                      const x_356 = x_354[1];
                      const x_357 = code["Katazume.Ty.instantiate"](x_1, x_343, x_356);
                      const x_358 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_357);
                      const x_359 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall"](x_1, x_335, x_358, x_334);
                      return x_359;
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_346)) {
                  case 0: {
                    x_345[0] = 1;
                    x_345[2] = x_9;
                    x_345[1] = x_348;
                    return block_351(x_345);
                  }
                  case 1: {
                    const x_360 = [1, x_348, x_9];
                    return block_351(x_360);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_342)) {
                case 0: {
                  x_341[1] = x_343;
                  return block_349(x_341);
                }
                case 1: {
                  const x_361 = [1, x_343];
                  return block_349(x_361);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_362 = 1;
              switch (tag(x_362)) {
              case 0: {
                const x_363 = x_339[1];
                return block_344(x_339, x_362);
              }
              case 1: {
                return block_344(0, x_362);
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              const x_364 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall"](x_1, x_335, x_331, x_334);
              return x_364;
            }
            }
            throw Error('Invalid constructor');
          }
          const x_365 = 1;
          switch (tag(x_365)) {
          case 0: {
            return block_340(x_337, x_365);
          }
          case 1: {
            return block_340(0, x_365);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        const x_366 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall"](x_1, x_335, x_6, x_334);
        return x_366;
      }
      }
      throw Error('Invalid constructor');
    }
    case 2: {
      const x_367 = x_5[2];
      function block_368(x_369, x_370) {
        const x_371 = x_262[1];
        const x_372 = x_2;
        const x_373 = partial(code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_2._boxed"], [x_1, x_372, x_3, x_4, x_367]);
        function block_374() {
          const x_375 = 0;
          const x_376 = 0;
          const x_377 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_262, x_375, x_375, x_375, x_376, x_375);
          const x_378 = code["_private.Katazume.Preview.0.Katazume.applyObserved"](x_1, x_377, x_6, x_373);
          return x_378;
        }
        function block_379(x_380, x_381, x_382, x_383) {
          const x_384 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_381, x_3, x_4, x_262, x_380, x_380, x_380, x_382, x_383);
          const x_385 = code["_private.Katazume.Preview.0.Katazume.applyObserved"](x_1, x_384, x_6, x_373);
          return x_385;
        }
        switch (tag(x_2)) {
        case 0: {
          return block_374();
        }
        case 1: {
          const x_386 = partial(code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_3"], [x_1, x_4, x_367]);
          function block_387() {
            const x_388 = 0;
            function block_389(x_390) {
              const x_391 = code["List.isEmpty._redArg"](x_9);
              switch (tag(x_391)) {
              case 0: {
                return block_379(x_388, x_2, x_390, x_10);
              }
              case 1: {
                return block_379(x_388, x_2, x_390, x_6);
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_370)) {
            case 0: {
              x_369[0] = 1;
              x_369[2] = x_9;
              x_369[1] = x_386;
              return block_389(x_369);
            }
            case 1: {
              const x_392 = [1, x_386, x_9];
              return block_389(x_392);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_393 = code["List.isEmpty._redArg"](x_9);
          switch (tag(x_393)) {
          case 0: {
            return block_387();
          }
          case 1: {
            const x_394 = code["_private.Katazume.Preview.0.Katazume.Draft.hasInstanceHead"](x_371);
            switch (tag(x_394)) {
            case 0: {
              return block_374();
            }
            case 1: {
              return block_387();
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_395 = 1;
      switch (tag(x_395)) {
      case 0: {
        const x_396 = x_5[1];
        return block_368(x_5, x_395);
      }
      case 1: {
        return block_368(0, x_395);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_397 = x_5[2];
      const x_398 = 0;
      const x_399 = 0;
      const x_400 = x_2;
      const x_401 = partial(code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_0._boxed"], [x_1, x_400, x_3, x_4, x_397, x_399, x_398]);
      const x_402 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_262, x_398, x_398, x_398, x_399, x_398);
      const x_403 = code["_private.Katazume.Preview.0.Katazume.applyObserved"](x_1, x_402, x_6, x_401);
      return x_403;
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_404 = x_5[1];
    const x_405 = x_5[2];
    function block_406(x_407, x_408, x_409, x_410) {
      const x_411 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_405, x_410, x_409, x_409, x_407, x_409);
      const x_412 = x_408[1];
      switch (tag(x_412)) {
      case 0: {
        return block_185(x_411, x_408, x_409, x_412);
      }
      case 1: {
        const x_413 = x_411[1];
        switch (tag(x_413)) {
        case 0: {
          return block_185(x_411, x_408, x_409, x_413);
        }
        case 1: {
          const x_414 = x_412[1];
          const x_415 = x_413[1];
          function block_416(x_417, x_418) {
            const x_419 = [3, x_1, x_414, x_415];
            function block_420(x_421) {
              return block_185(x_411, x_408, x_409, x_421);
            }
            switch (tag(x_418)) {
            case 0: {
              x_417[1] = x_419;
              return block_420(x_417);
            }
            case 1: {
              const x_422 = [1, x_419];
              return block_420(x_422);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_423 = 1;
          switch (tag(x_423)) {
          case 0: {
            return block_416(x_413, x_423);
          }
          case 1: {
            return block_416(0, x_423);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    function block_424(x_425) {
      const x_426 = 0;
      const x_427 = 0;
      const x_428 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_404, x_425, x_426, x_426, x_427, x_426);
      switch (tag(x_6)) {
      case 0: {
        return block_406(x_427, x_428, x_426, x_6);
      }
      case 1: {
        const x_429 = x_6[1];
        const x_430 = code["Katazume.rightType._redArg"](x_429);
        return block_406(x_427, x_428, x_426, x_430);
      }
      }
      throw Error('Invalid constructor');
    }
    switch (tag(x_6)) {
    case 0: {
      return block_424(x_6);
    }
    case 1: {
      const x_431 = x_6[1];
      const x_432 = code["Katazume.leftType._redArg"](x_431);
      return block_424(x_432);
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    const x_433 = x_5[1];
    function block_434(x_435, x_436) {
      const x_437 = 0;
      const x_438 = 0;
      const x_439 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_433, x_437, x_437, x_437, x_438, x_437);
      function block_440(x_441) {
        const x_442 = x_439[2];
        const x_443 = x_439[3];
        const x_444 = [1, x_442, x_438];
        const x_445 = 1;
        const x_446 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_437, x_444, x_441, x_437, x_445, x_443, x_437, x_437);
        return x_446;
      }
      switch (tag(x_6)) {
      case 0: {
        return block_440(x_437);
      }
      case 1: {
        const x_447 = x_6[1];
        switch (tag(x_447)) {
        case 4: {
          return block_440(x_437);
        }
        default: {
          const x_448 = [4, x_1, x_447];
          function block_449(x_450) {
            return block_440(x_450);
          }
          switch (tag(x_436)) {
          case 0: {
            x_435[0] = 1;
            x_435[1] = x_448;
            return block_449(x_435);
          }
          case 1: {
            const x_451 = [1, x_448];
            return block_449(x_451);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_452 = 1;
    switch (tag(x_452)) {
    case 0: {
      return block_434(x_5, x_452);
    }
    case 1: {
      return block_434(0, x_452);
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    const x_453 = x_5[1];
    const x_454 = x_5[2];
    function block_455(x_456, x_457) {
      const x_458 = 0;
      const x_459 = 0;
      const x_460 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_453, x_458, x_458, x_458, x_459, x_458);
      const x_461 = x_460[1];
      const x_462 = x_460[2];
      const x_463 = x_460[3];
      function block_464(x_465, x_466) {
        const x_467 = x_465[2];
        const x_468 = x_465[3];
        function block_469(x_470) {
          const x_471 = [1, x_462, x_470];
          const x_472 = 1;
          switch (tag(x_463)) {
          case 0: {
            switch (tag(x_468)) {
            case 0: {
              const x_473 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_458, x_471, x_466, x_458, x_472, x_468, x_458, x_458);
              return x_473;
            }
            case 1: {
              const x_474 = x_468[1];
              const x_475 = code["Katazume.Ty.unweaken?"](x_1, x_474);
              const x_476 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_458, x_471, x_466, x_458, x_472, x_475, x_458, x_458);
              return x_476;
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            const x_477 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_458, x_471, x_466, x_458, x_472, x_463, x_458, x_458);
            return x_477;
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_457)) {
        case 0: {
          x_456[0] = 1;
          x_456[2] = x_459;
          x_456[1] = x_467;
          return block_469(x_456);
        }
        case 1: {
          const x_478 = [1, x_467, x_459];
          return block_469(x_478);
        }
        }
        throw Error('Invalid constructor');
      }
      function block_479(x_480, x_481, x_482, x_483, x_484) {
        const x_485 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_482, x_2, x_3, x_481, x_454, x_483, x_480, x_484, x_459, x_458);
        switch (tag(x_461)) {
        case 0: {
          return block_464(x_485, x_458);
        }
        case 1: {
          switch (tag(x_480)) {
          case 0: {
            const x_486 = x_461[1];
            function block_487(x_488, x_489) {
              const x_490 = 0;
              const x_491 = [4, x_1, x_486];
              const x_492 = [5, x_490, x_491];
              function block_493(x_494) {
                return block_464(x_485, x_494);
              }
              switch (tag(x_489)) {
              case 0: {
                x_488[1] = x_492;
                return block_493(x_488);
              }
              case 1: {
                const x_495 = [1, x_492];
                return block_493(x_495);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_496 = 1;
            switch (tag(x_496)) {
            case 0: {
              return block_487(x_461, x_496);
            }
            case 1: {
              return block_487(0, x_496);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            return block_464(x_485, x_458);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      function block_497(x_498, x_499, x_500) {
        const x_501 = 1;
        const x_502 = code["Nat.add"](x_1, x_501);
        switch (tag(x_6)) {
        case 0: {
          return block_479(x_498, x_499, x_502, x_500, x_6);
        }
        case 1: {
          const x_503 = x_6[1];
          const x_504 = code["Katazume.Ty.weaken"](x_1, x_503);
          const x_505 = [1, x_504];
          return block_479(x_498, x_499, x_502, x_500, x_505);
        }
        }
        throw Error('Invalid constructor');
      }
      function block_506(x_507) {
        const x_508 = code["List.mapTR.loop._at_._private.Katazume.Preview.0.Katazume.observeTracking.spec_0"](x_1, x_4, x_459);
        switch (tag(x_507)) {
        case 0: {
          return block_497(x_507, x_508, x_507);
        }
        case 1: {
          switch (tag(x_6)) {
          case 0: {
            return block_497(x_507, x_508, x_6);
          }
          case 1: {
            const x_509 = x_507[1];
            const x_510 = x_6[1];
            const x_511 = code["Katazume.Ty.weaken"](x_1, x_510);
            const x_512 = 1;
            const x_513 = code["Nat.add"](x_1, x_512);
            const x_514 = [2, x_513, x_509, x_511];
            const x_515 = [1, x_514];
            return block_497(x_507, x_508, x_515);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_461)) {
      case 0: {
        return block_506(x_461);
      }
      case 1: {
        const x_516 = x_461[1];
        switch (tag(x_516)) {
        case 4: {
          const x_517 = x_516[2];
          const x_518 = [1, x_517];
          return block_506(x_518);
        }
        default: {
          return block_506(x_458);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_519 = 1;
    switch (tag(x_519)) {
    case 0: {
      return block_455(x_5, x_519);
    }
    case 1: {
      return block_455(0, x_519);
    }
    }
    throw Error('Invalid constructor');
  }
  case 8: {
    const x_520 = 0;
    const x_521 = 0;
    const x_522 = 1;
    const x_523 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_520, x_521, x_520, x_520, x_522, x_520, x_520, x_520);
    return x_523;
  }
  case 9: {
    const x_524 = x_5[1];
    return block_99(x_524);
  }
  case 10: {
    const x_525 = x_5[1];
    return block_99(x_525);
  }
  case 11: {
    const x_526 = x_5[1];
    const x_527 = x_5[2];
    const x_528 = x_5[3];
    function block_529(x_530, x_531) {
      const x_532 = 0;
      function block_533(x_534, x_535, x_536, x_537, x_538, x_539) {
        const x_540 = code["Katazume.ExpectedType.ofSum"](x_1, x_535, x_539);
        const x_541 = 0;
        const x_542 = [0, x_1, x_532, x_540, x_532, x_532, x_541, x_532];
        const x_543 = code["_private.Katazume.Preview.0.Katazume.branchForHole"](x_1, x_536, x_6);
        const x_544 = code["_private.Katazume.Preview.0.Katazume.branchForHole"](x_1, x_534, x_6);
        const x_545 = [1, x_544, x_541];
        const x_546 = [1, x_543, x_545];
        const x_547 = [1, x_542, x_546];
        const x_548 = 0;
        const x_549 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_532, x_547, x_537, x_532, x_548, x_538, x_532, x_532);
        return x_549;
      }
      function block_550(x_551, x_552, x_553, x_554, x_555, x_556) {
        switch (tag(x_552)) {
        case 0: {
          return block_533(x_551, x_556, x_553, x_554, x_555, x_552);
        }
        case 1: {
          const x_557 = x_552[1];
          const x_558 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_557);
          return block_533(x_551, x_556, x_553, x_554, x_555, x_558);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_559 = 0;
      const x_560 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_526, x_532, x_532, x_532, x_559, x_532);
      const x_561 = x_560[1];
      const x_562 = x_560[2];
      const x_563 = x_560[3];
      function block_564(x_565, x_566, x_567, x_568, x_569, x_570) {
        const x_571 = x_567[2];
        const x_572 = x_565[2];
        const x_573 = [1, x_572, x_559];
        const x_574 = [1, x_571, x_573];
        const x_575 = [1, x_562, x_574];
        const x_576 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_568, x_575, x_570, x_532, x_566, x_569, x_532, x_532);
        return x_576;
      }
      function block_577(x_578, x_579, x_580, x_581, x_582) {
        switch (tag(x_561)) {
        case 0: {
          return block_564(x_578, x_582, x_579, x_580, x_581, x_532);
        }
        case 1: {
          const x_583 = x_561[1];
          const x_584 = code["_private.Katazume.Preview.0.Katazume.sumIssue"](x_1, x_583);
          switch (tag(x_584)) {
          case 0: {
            return block_564(x_578, x_582, x_579, x_580, x_581, x_584);
          }
          case 1: {
            const x_585 = x_584[1];
            function block_586(x_587, x_588) {
              const x_589 = 0;
              const x_590 = [5, x_589, x_585];
              function block_591(x_592) {
                return block_564(x_578, x_582, x_579, x_580, x_581, x_592);
              }
              switch (tag(x_588)) {
              case 0: {
                x_587[1] = x_590;
                return block_591(x_587);
              }
              case 1: {
                const x_593 = [1, x_590];
                return block_591(x_593);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_594 = 1;
            switch (tag(x_594)) {
            case 0: {
              return block_586(x_584, x_594);
            }
            case 1: {
              return block_586(0, x_594);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      function block_595(x_596, x_597, x_598, x_599) {
        switch (tag(x_561)) {
        case 0: {
          const x_600 = code["_private.Katazume.Preview.0.Katazume.Draft.isHole"](x_526);
          switch (tag(x_600)) {
          case 0: {
            return block_577(x_596, x_597, x_598, x_599, x_600);
          }
          case 1: {
            const x_601 = x_597[1];
            const x_602 = x_596[1];
            const x_603 = code["_private.Katazume.Preview.0.Katazume.branchConflict"](x_1, x_6, x_601, x_602);
            switch (tag(x_601)) {
            case 0: {
              return block_550(x_596, x_602, x_597, x_603, x_599, x_601);
            }
            case 1: {
              const x_604 = x_601[1];
              const x_605 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_604);
              return block_550(x_596, x_602, x_597, x_603, x_599, x_605);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          const x_606 = 0;
          return block_577(x_596, x_597, x_598, x_599, x_606);
        }
        }
        throw Error('Invalid constructor');
      }
      function block_607(x_608, x_609, x_610) {
        switch (tag(x_563)) {
        case 0: {
          const x_611 = x_609[3];
          switch (tag(x_611)) {
          case 0: {
            const x_612 = x_608[3];
            return block_595(x_608, x_609, x_610, x_612);
          }
          case 1: {
            return block_595(x_608, x_609, x_610, x_611);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          return block_595(x_608, x_609, x_610, x_563);
        }
        }
        throw Error('Invalid constructor');
      }
      function block_613(x_614, x_615, x_616, x_617, x_618) {
        switch (tag(x_618)) {
        case 0: {
          return block_607(x_615, x_617, x_532);
        }
        case 1: {
          switch (tag(x_614)) {
          case 0: {
            return block_607(x_615, x_617, x_532);
          }
          case 1: {
            const x_619 = [1, x_616];
            return block_607(x_615, x_617, x_619);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      function block_620(x_621, x_622, x_623, x_624) {
        const x_625 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_528, x_624, x_621, x_6, x_559, x_532);
        switch (tag(x_623)) {
        case 0: {
          return block_607(x_625, x_622, x_532);
        }
        case 1: {
          const x_626 = x_623[1];
          const x_627 = x_622[1];
          switch (tag(x_627)) {
          case 0: {
            return block_607(x_625, x_622, x_627);
          }
          case 1: {
            const x_628 = x_627[1];
            switch (tag(x_628)) {
            case 2: {
              const x_629 = x_625[1];
              switch (tag(x_629)) {
              case 0: {
                return block_607(x_625, x_622, x_629);
              }
              case 1: {
                const x_630 = x_629[1];
                switch (tag(x_630)) {
                case 2: {
                  const x_631 = x_626[1];
                  const x_632 = x_626[2];
                  const x_633 = x_628[2];
                  const x_634 = x_628[3];
                  const x_635 = x_630[2];
                  const x_636 = x_630[3];
                  const x_637 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_631, x_633);
                  const x_638 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_634, x_636);
                  switch (tag(x_637)) {
                  case 0: {
                    return block_613(x_638, x_625, x_634, x_622, x_637);
                  }
                  case 1: {
                    const x_639 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_632, x_635);
                    return block_613(x_638, x_625, x_634, x_622, x_639);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                default: {
                  return block_607(x_625, x_622, x_532);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              return block_607(x_625, x_622, x_532);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      function block_640(x_641, x_642, x_643, x_644) {
        const x_645 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_527, x_644, x_641, x_6, x_559, x_532);
        return block_620(x_642, x_645, x_643, x_642);
      }
      function block_646(x_647, x_648, x_649, x_650, x_651) {
        const x_652 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_527, x_651, x_647, x_6, x_559, x_532);
        switch (tag(x_6)) {
        case 0: {
          return block_620(x_648, x_652, x_650, x_6);
        }
        case 1: {
          const x_653 = x_6[1];
          function block_654(x_655) {
            const x_656 = [1, x_655];
            return block_620(x_648, x_652, x_650, x_656);
          }
          switch (tag(x_531)) {
          case 0: {
            x_530[0] = 2;
            x_530[3] = x_653;
            x_530[2] = x_649;
            x_530[1] = x_1;
            return block_654(x_530);
          }
          case 1: {
            const x_657 = [2, x_1, x_649, x_653];
            return block_654(x_657);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_561)) {
      case 0: {
        return block_640(x_532, x_532, x_532, x_532);
      }
      case 1: {
        const x_658 = x_561[1];
        const x_659 = code["_private.Katazume.Preview.0.Katazume.sumParts._redArg"](x_658);
        switch (tag(x_659)) {
        case 0: {
          return block_640(x_532, x_532, x_659, x_532);
        }
        case 1: {
          const x_660 = x_659[1];
          const x_661 = x_660[1];
          const x_662 = x_660[2];
          const x_663 = [1, x_661];
          const x_664 = [1, x_662];
          switch (tag(x_6)) {
          case 0: {
            return block_646(x_663, x_664, x_662, x_659, x_6);
          }
          case 1: {
            const x_665 = x_6[1];
            const x_666 = [2, x_1, x_661, x_665];
            const x_667 = [1, x_666];
            return block_646(x_663, x_664, x_662, x_659, x_667);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_668 = 1;
    switch (tag(x_668)) {
    case 0: {
      return block_529(x_5, x_668);
    }
    case 1: {
      return block_529(0, x_668);
    }
    }
    throw Error('Invalid constructor');
  }
  case 12: {
    const x_669 = code["_private.Katazume.Preview.0.Katazume.observeTracking._closed_1"]();
    const x_670 = [0, x_1, x_669];
    const x_671 = [1, x_670];
    const x_672 = 0;
    const x_673 = 0;
    const x_674 = 1;
    const x_675 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_671, x_672, x_673, x_673, x_674, x_673, x_673, x_673);
    return x_675;
  }
  case 13: {
    const x_676 = x_5[1];
    function block_677(x_678, x_679) {
      const x_680 = code["_private.Katazume.Preview.0.Katazume.observeTracking._closed_2"]();
      const x_681 = [0, x_1, x_680];
      function block_682(x_683) {
        const x_684 = 0;
        const x_685 = 0;
        const x_686 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_676, x_683, x_684, x_684, x_685, x_684);
        function block_687(x_688) {
          const x_689 = x_686[2];
          const x_690 = x_686[3];
          const x_691 = [1, x_689, x_685];
          const x_692 = 1;
          const x_693 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_6, x_688, x_691, x_684, x_684, x_692, x_690, x_684, x_684);
          return x_693;
        }
        const x_694 = x_686[1];
        const x_695 = partial(code["Katazume.instDecidableEqTy._boxed"], [x_1]);
        const x_696 = code["Option.instDecidableEq._redArg"](x_695, x_694, x_683);
        switch (tag(x_696)) {
        case 0: {
          return block_687(x_684);
        }
        case 1: {
          return block_687(x_6);
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_679)) {
      case 0: {
        x_678[0] = 1;
        x_678[1] = x_681;
        return block_682(x_678);
      }
      case 1: {
        const x_697 = [1, x_681];
        return block_682(x_697);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_698 = 1;
    switch (tag(x_698)) {
    case 0: {
      return block_677(x_5, x_698);
    }
    case 1: {
      return block_677(0, x_698);
    }
    }
    throw Error('Invalid constructor');
  }
  case 14: {
    const x_699 = x_5[1];
    function block_700(x_701, x_702) {
      function block_703(x_704) {
        const x_705 = 1;
        const x_706 = code["Nat.add"](x_1, x_705);
        const x_707 = 0;
        const x_708 = code["List.mapTR.loop._at_._private.Katazume.Preview.0.Katazume.observeTracking.spec_0"](x_1, x_4, x_707);
        const x_709 = 0;
        const x_710 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_706, x_2, x_3, x_708, x_699, x_704, x_709, x_709, x_707, x_709);
        switch (tag(x_6)) {
        case 0: {
          return block_24(x_710, x_709, x_709);
        }
        case 1: {
          switch (tag(x_704)) {
          case 0: {
            const x_711 = x_6[1];
            const x_712 = [10, x_1, x_711];
            function block_713(x_714) {
              return block_24(x_710, x_709, x_714);
            }
            switch (tag(x_702)) {
            case 0: {
              x_701[0] = 1;
              x_701[1] = x_712;
              return block_713(x_701);
            }
            case 1: {
              const x_715 = [1, x_712];
              return block_713(x_715);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            return block_24(x_710, x_709, x_709);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_6)) {
      case 0: {
        return block_703(x_6);
      }
      case 1: {
        const x_716 = x_6[1];
        switch (tag(x_716)) {
        case 6: {
          const x_717 = x_716[2];
          const x_718 = [1, x_717];
          return block_703(x_718);
        }
        default: {
          const x_719 = 0;
          return block_703(x_719);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_720 = 1;
    switch (tag(x_720)) {
    case 0: {
      return block_700(x_5, x_720);
    }
    case 1: {
      return block_700(0, x_720);
    }
    }
    throw Error('Invalid constructor');
  }
  case 15: {
    const x_721 = x_5[1];
    const x_722 = 0;
    const x_723 = 0;
    const x_724 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_721, x_722, x_722, x_722, x_723, x_722);
    const x_725 = code["_private.Katazume.Preview.0.Katazume.observeInstance"](x_1, x_724, x_6);
    return x_725;
  }
  default: {
    const x_726 = x_5[1];
    return block_130(x_726);
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observed"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9, x_10) {
  function block_11(x_12, x_13) {
    const x_14 = [0, x_1, x_3, x_12, x_6, x_13, x_4, x_9];
    const x_15 = [0, x_3, x_14, x_8, x_10];
    return x_15;
  }
  function block_16(x_17) {
    const x_18 = code["Katazume.ExpectedType.ofOption._redArg"](x_2);
    switch (tag(x_5)) {
    case 0: {
      switch (tag(x_7)) {
      case 0: {
        return block_11(x_18, x_5);
      }
      case 1: {
        return block_11(x_18, x_17);
      }
      }
      throw Error('Invalid constructor');
    }
    case 1: {
      return block_11(x_18, x_5);
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_2)) {
  case 0: {
    const x_19 = 0;
    return block_16(x_19);
  }
  case 1: {
    switch (tag(x_3)) {
    case 0: {
      const x_20 = 0;
      return block_16(x_20);
    }
    case 1: {
      const x_21 = x_2[1];
      const x_22 = x_3[1];
      const x_23 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_21, x_22);
      switch (tag(x_23)) {
      case 0: {
        const x_24 = [7, x_1, x_21, x_22];
        const x_25 = [1, x_24];
        return block_16(x_25);
      }
      case 1: {
        const x_26 = 0;
        return block_16(x_26);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.ExpectedType.ofOption._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = 0;
    return x_2;
  }
  case 1: {
    const x_3 = x_1[1];
    function block_4(x_5, x_6) {
      function block_7(x_8) {
        return x_8;
      }
      switch (tag(x_6)) {
      case 0: {
        return block_7(x_5);
      }
      case 1: {
        const x_9 = [1, x_3];
        return block_7(x_9);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_10 = 1;
    switch (tag(x_10)) {
    case 0: {
      return block_4(x_1, x_10);
    }
    case 1: {
      return block_4(0, x_10);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.sumIssue"] = function(x_1, x_2) {
  const x_3 = code["_private.Katazume.Preview.0.Katazume.sumParts._redArg"](x_2);
  switch (tag(x_3)) {
  case 0: {
    const x_4 = [8, x_1, x_2];
    const x_5 = [1, x_4];
    return x_5;
  }
  case 1: {
    const x_6 = 0;
    return x_6;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.sumParts._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 5: {
    const x_2 = x_1[2];
    const x_3 = x_1[3];
    const x_4 = [0, x_2, x_3];
    const x_5 = [1, x_4];
    return x_5;
  }
  default: {
    const x_6 = 0;
    return x_6;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 2: {
    const x_2 = x_1[2];
    const x_3 = [1, x_2];
    return x_3;
  }
  default: {
    const x_4 = 0;
    return x_4;
  }
  }
  throw Error('Invalid constructor');
};
code["instDecidableEqNat._boxed"] = function(x_1, x_2) {
  const x_3 = code["instDecidableEqNat"](x_1, x_2);
  const x_4 = x_3;
  return x_4;
};
code["instDecidableEqNat"] = function(x_1, x_2) {
  const x_3 = code["Nat.decEq"](x_1, x_2);
  return x_3;
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._closed_0"] = function() {
  const x_1 = 0;
  const x_2 = [1, x_1];
  return x_2;
};
code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 2: {
    const x_2 = x_1[3];
    const x_3 = [1, x_2];
    return x_3;
  }
  default: {
    const x_4 = 0;
    return x_4;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_0._boxed"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9, x_10) {
  const x_11 = x_2;
  const x_12 = code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_0"](x_1, x_11, x_3, x_4, x_5, x_6, x_7, x_8, x_9, x_10);
  return x_12;
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_0"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9, x_10) {
  const x_11 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_5, x_8, x_9, x_10, x_6, x_7);
  return x_11;
};
code["List.isEmpty._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = 1;
    return x_2;
  }
  case 1: {
    const x_3 = 0;
    return x_3;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observeInstanceCall"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = x_2[1];
  const x_6 = x_2[2];
  const x_7 = x_2[3];
  function block_8(x_9, x_10, x_11, x_12, x_13, x_14) {
    const x_15 = x_13[2];
    const x_16 = x_12[2];
    const x_17 = x_12[3];
    const x_18 = 0;
    const x_19 = [1, x_16, x_18];
    const x_20 = [1, x_15, x_19];
    switch (tag(x_7)) {
    case 0: {
      const x_21 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_14, x_20, x_11, x_9, x_10, x_17, x_9, x_9);
      return x_21;
    }
    case 1: {
      const x_22 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_14, x_20, x_11, x_9, x_10, x_7, x_9, x_9);
      return x_22;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_23(x_24, x_25, x_26, x_27, x_28) {
    const x_29 = code["_private.Katazume.Preview.0.Katazume.observeInstance"](x_1, x_2, x_28);
    const x_30 = x_29[1];
    switch (tag(x_30)) {
    case 0: {
      return block_8(x_24, x_25, x_26, x_27, x_29, x_30);
    }
    case 1: {
      const x_31 = x_30[1];
      const x_32 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_31);
      return block_8(x_24, x_25, x_26, x_27, x_29, x_32);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_33(x_34, x_35, x_36) {
    const x_37 = x_36[1];
    const x_38 = 1;
    switch (tag(x_37)) {
    case 0: {
      return block_23(x_34, x_38, x_35, x_36, x_37);
    }
    case 1: {
      switch (tag(x_3)) {
      case 0: {
        return block_23(x_34, x_38, x_35, x_36, x_3);
      }
      case 1: {
        const x_39 = x_37[1];
        function block_40(x_41, x_42) {
          const x_43 = x_3[1];
          const x_44 = [2, x_1, x_39, x_43];
          function block_45(x_46) {
            return block_23(x_34, x_38, x_35, x_36, x_46);
          }
          switch (tag(x_42)) {
          case 0: {
            x_41[1] = x_44;
            return block_45(x_41);
          }
          case 1: {
            const x_47 = [1, x_44];
            return block_45(x_47);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_48 = 1;
        switch (tag(x_48)) {
        case 0: {
          return block_40(x_37, x_48);
        }
        case 1: {
          return block_40(0, x_48);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_49() {
    const x_50 = 0;
    const x_51 = x_4(x_50, x_50, x_50);
    switch (tag(x_5)) {
    case 0: {
      return block_33(x_50, x_50, x_51);
    }
    case 1: {
      const x_52 = x_5[1];
      function block_53(x_54, x_55) {
        switch (tag(x_52)) {
        case 6: {
          const x_56 = x_52[2];
          const x_57 = code["Katazume.Ty.admitsArrow"](x_1, x_56);
          switch (tag(x_57)) {
          case 0: {
            const x_58 = 0;
            const x_59 = [12, x_1, x_52];
            const x_60 = [5, x_58, x_59];
            function block_61(x_62) {
              const x_63 = 1;
              return block_23(x_50, x_63, x_62, x_51, x_50);
            }
            switch (tag(x_55)) {
            case 0: {
              x_54[1] = x_60;
              return block_61(x_54);
            }
            case 1: {
              const x_64 = [1, x_60];
              return block_61(x_64);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            return block_33(x_50, x_50, x_51);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          return block_33(x_50, x_50, x_51);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_65 = 1;
      switch (tag(x_65)) {
      case 0: {
        return block_53(x_5, x_65);
      }
      case 1: {
        return block_53(0, x_65);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_5)) {
  case 1: {
    const x_66 = x_5[1];
    switch (tag(x_66)) {
    case 6: {
      const x_67 = x_66[2];
      function block_68(x_69, x_70) {
        switch (tag(x_67)) {
        case 2: {
          function block_71(x_72, x_73) {
            const x_74 = x_67[2];
            const x_75 = x_67[3];
            function block_76(x_77, x_78) {
              function block_79(x_80, x_81, x_82, x_83, x_84, x_85, x_86) {
                switch (tag(x_83)) {
                case 0: {
                  function block_87(x_88) {
                    const x_89 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_82, x_84, x_81, x_85, x_80, x_86, x_85, x_88);
                    return x_89;
                  }
                  switch (tag(x_73)) {
                  case 0: {
                    x_72[1] = x_75;
                    return block_87(x_72);
                  }
                  case 1: {
                    const x_90 = [1, x_75];
                    return block_87(x_90);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                case 1: {
                  const x_91 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_82, x_84, x_81, x_85, x_80, x_86, x_85, x_85);
                  return x_91;
                }
                }
                throw Error('Invalid constructor');
              }
              function block_92(x_93, x_94, x_95, x_96, x_97, x_98, x_99, x_100) {
                const x_101 = x_95[2];
                const x_102 = [1, x_94, x_93];
                const x_103 = [1, x_101, x_102];
                const x_104 = 1;
                switch (tag(x_7)) {
                case 0: {
                  return block_79(x_104, x_100, x_97, x_96, x_103, x_99, x_98);
                }
                case 1: {
                  return block_79(x_104, x_100, x_97, x_96, x_103, x_99, x_7);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_105(x_106, x_107, x_108, x_109, x_110, x_111, x_112, x_113, x_114, x_115, x_116, x_117) {
                const x_118 = 0;
                const x_119 = [1, x_6, x_118];
                const x_120 = 0;
                const x_121 = 0;
                const x_122 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_117, x_116, x_119, x_120, x_120, x_121, x_120, x_113, x_120);
                switch (tag(x_111)) {
                case 1: {
                  const x_123 = x_111[1];
                  switch (tag(x_123)) {
                  case 2: {
                    switch (tag(x_114)) {
                    case 0: {
                      switch (tag(x_109)) {
                      case 1: {
                        const x_124 = x_109[1];
                        function block_125(x_126, x_127) {
                          function block_128(x_129) {
                            const x_130 = [11, x_1, x_129, x_124];
                            const x_131 = [5, x_108, x_130];
                            function block_132(x_133) {
                              return block_92(x_118, x_110, x_122, x_113, x_112, x_115, x_120, x_133);
                            }
                            switch (tag(x_127)) {
                            case 0: {
                              x_126[1] = x_131;
                              return block_132(x_126);
                            }
                            case 1: {
                              const x_134 = [1, x_131];
                              return block_132(x_134);
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          switch (tag(x_70)) {
                          case 0: {
                            x_69[2] = x_74;
                            x_69[1] = x_1;
                            return block_128(x_69);
                          }
                          case 1: {
                            const x_135 = [6, x_1, x_74];
                            return block_128(x_135);
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        const x_136 = 1;
                        switch (tag(x_136)) {
                        case 0: {
                          return block_125(x_109, x_136);
                        }
                        case 1: {
                          return block_125(0, x_136);
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      default: {
                        const x_137 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall._closed_0"]();
                        const x_138 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall._lam_0"](x_106, x_107, x_3, x_1, x_75, x_120, x_137, x_120, x_109);
                        return block_92(x_118, x_110, x_122, x_113, x_112, x_115, x_120, x_138);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    default: {
                      const x_139 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall._closed_0"]();
                      const x_140 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall._lam_0"](x_106, x_107, x_3, x_1, x_75, x_120, x_139, x_114, x_109);
                      return block_92(x_118, x_110, x_122, x_113, x_112, x_115, x_120, x_140);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  default: {
                    const x_141 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall._lam_0"](x_106, x_107, x_3, x_1, x_75, x_120, x_111, x_114, x_109);
                    return block_92(x_118, x_110, x_122, x_113, x_112, x_115, x_120, x_141);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                default: {
                  const x_142 = code["_private.Katazume.Preview.0.Katazume.observeInstanceCall._lam_0"](x_106, x_107, x_3, x_1, x_75, x_120, x_111, x_114, x_109);
                  return block_92(x_118, x_110, x_122, x_113, x_112, x_115, x_120, x_142);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_143(x_144, x_145, x_146, x_147, x_148, x_149, x_150, x_151, x_152, x_153, x_154) {
                switch (tag(x_3)) {
                case 0: {
                  return block_105(x_146, x_153, x_144, x_149, x_148, x_151, x_153, x_152, x_147, x_150, x_145, x_145);
                }
                case 1: {
                  const x_155 = x_3[1];
                  function block_156(x_157) {
                    const x_158 = [1, x_157];
                    return block_105(x_146, x_153, x_144, x_149, x_148, x_151, x_153, x_152, x_147, x_150, x_145, x_158);
                  }
                  switch (tag(x_78)) {
                  case 0: {
                    x_77[3] = x_155;
                    x_77[2] = x_154;
                    x_77[1] = x_1;
                    return block_156(x_77);
                  }
                  case 1: {
                    const x_159 = [2, x_1, x_154, x_155];
                    return block_156(x_159);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              function block_160(x_161, x_162, x_163, x_164, x_165, x_166, x_167, x_168, x_169, x_170) {
                switch (tag(x_169)) {
                case 0: {
                  switch (tag(x_164)) {
                  case 0: {
                    return block_105(x_161, x_170, x_162, x_164, x_163, x_165, x_170, x_166, x_169, x_168, x_167, x_167);
                  }
                  case 1: {
                    const x_171 = x_164[1];
                    return block_143(x_162, x_167, x_161, x_169, x_163, x_164, x_168, x_165, x_166, x_170, x_171);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                case 1: {
                  const x_172 = x_169[1];
                  return block_143(x_162, x_167, x_161, x_169, x_163, x_164, x_168, x_165, x_166, x_170, x_172);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_173(x_174, x_175, x_176, x_177, x_178, x_179, x_180, x_181, x_182) {
                const x_183 = code["Katazume.Ty.unweaken?"](x_1, x_75);
                return block_160(x_174, x_175, x_177, x_176, x_178, x_179, x_182, x_181, x_180, x_183);
              }
              function block_184(x_185, x_186, x_187, x_188, x_189, x_190, x_191, x_192, x_193, x_194) {
                const x_195 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_194);
                switch (tag(x_195)) {
                case 0: {
                  return block_173(x_185, x_186, x_187, x_188, x_189, x_190, x_191, x_192, x_193);
                }
                case 1: {
                  return block_160(x_185, x_186, x_188, x_187, x_189, x_190, x_193, x_192, x_191, x_195);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_196(x_197, x_198, x_199, x_200, x_201, x_202, x_203, x_204, x_205, x_206) {
                const x_207 = [2, x_198, x_74, x_75];
                const x_208 = code["Katazume.Ty.instantiate"](x_1, x_207, x_206);
                const x_209 = [1, x_208];
                return block_184(x_197, x_199, x_201, x_200, x_202, x_205, x_204, x_203, x_209, x_208);
              }
              function block_210(x_211, x_212, x_213, x_214, x_215, x_216, x_217, x_218, x_219) {
                const x_220 = [2, x_212, x_74, x_75];
                const x_221 = code["Katazume.Ty.unweaken?"](x_1, x_220);
                switch (tag(x_221)) {
                case 0: {
                  return block_173(x_211, x_213, x_215, x_214, x_216, x_219, x_218, x_217, x_221);
                }
                case 1: {
                  const x_222 = x_221[1];
                  return block_184(x_211, x_213, x_215, x_214, x_216, x_219, x_218, x_217, x_221, x_222);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_223(x_224, x_225, x_226, x_227, x_228, x_229, x_230, x_231, x_232) {
                switch (tag(x_227)) {
                case 0: {
                  switch (tag(x_232)) {
                  case 0: {
                    return block_210(x_224, x_225, x_226, x_229, x_228, x_232, x_231, x_230, x_227);
                  }
                  case 1: {
                    const x_233 = x_232[1];
                    const x_234 = code["_private.Katazume.Preview.0.Katazume.fixedWitness._redArg"](x_233);
                    switch (tag(x_234)) {
                    case 0: {
                      return block_210(x_224, x_225, x_226, x_229, x_228, x_232, x_231, x_230, x_234);
                    }
                    case 1: {
                      const x_235 = x_234[1];
                      return block_196(x_224, x_225, x_226, x_229, x_228, x_232, x_231, x_230, x_234, x_235);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                case 1: {
                  const x_236 = x_227[1];
                  return block_196(x_224, x_225, x_226, x_229, x_228, x_232, x_231, x_230, x_227, x_236);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_237(x_238, x_239, x_240, x_241, x_242, x_243, x_244) {
                const x_245 = x_4(x_243, x_242, x_244);
                const x_246 = x_245[1];
                switch (tag(x_246)) {
                case 0: {
                  const x_247 = x_245[2];
                  const x_248 = x_245[3];
                  const x_249 = 0;
                  return block_223(x_238, x_239, x_240, x_241, x_246, x_247, x_243, x_248, x_249);
                }
                case 1: {
                  const x_250 = x_245[2];
                  const x_251 = x_245[3];
                  const x_252 = x_246[1];
                  const x_253 = code["Katazume.Ty.matchInstance"](x_1, x_74, x_252);
                  const x_254 = [1, x_253];
                  return block_223(x_238, x_239, x_240, x_241, x_246, x_250, x_243, x_251, x_254);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_255(x_256, x_257, x_258, x_259, x_260, x_261) {
                const x_262 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_74);
                switch (tag(x_262)) {
                case 0: {
                  return block_237(x_256, x_257, x_258, x_259, x_261, x_260, x_262);
                }
                case 1: {
                  const x_263 = x_262[1];
                  const x_264 = code["Katazume.Ty.unweaken?"](x_1, x_263);
                  return block_237(x_256, x_257, x_258, x_259, x_261, x_260, x_264);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_265(x_266, x_267, x_268) {
                const x_269 = 1;
                const x_270 = code["Nat.add"](x_1, x_269);
                const x_271 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_74);
                switch (tag(x_271)) {
                case 0: {
                  return block_255(x_266, x_270, x_269, x_267, x_268, x_271);
                }
                case 1: {
                  const x_272 = x_271[1];
                  const x_273 = code["Katazume.Ty.unweaken?"](x_1, x_272);
                  return block_255(x_266, x_270, x_269, x_267, x_268, x_273);
                }
                }
                throw Error('Invalid constructor');
              }
              function block_274(x_275, x_276) {
                const x_277 = code["Katazume.Ty.unweaken?"](x_1, x_74);
                return block_265(x_275, x_276, x_277);
              }
              switch (tag(x_3)) {
              case 0: {
                const x_278 = 0;
                return block_274(x_278, x_278);
              }
              case 1: {
                const x_279 = x_3[1];
                const x_280 = code["Katazume.Ty.matchInstance"](x_1, x_75, x_279);
                const x_281 = [1, x_280];
                const x_282 = code["_private.Katazume.Preview.0.Katazume.fixedWitness._redArg"](x_280);
                switch (tag(x_282)) {
                case 0: {
                  return block_274(x_281, x_282);
                }
                case 1: {
                  const x_283 = x_282[1];
                  const x_284 = code["Katazume.Ty.instantiate"](x_1, x_74, x_283);
                  const x_285 = [1, x_284];
                  return block_265(x_281, x_282, x_285);
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            const x_286 = 1;
            switch (tag(x_286)) {
            case 0: {
              const x_287 = x_67[1];
              return block_76(x_67, x_286);
            }
            case 1: {
              return block_76(0, x_286);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_288 = 1;
          switch (tag(x_288)) {
          case 0: {
            const x_289 = x_5[1];
            return block_71(x_5, x_288);
          }
          case 1: {
            return block_71(0, x_288);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          return block_49();
        }
        }
        throw Error('Invalid constructor');
      }
      const x_290 = 1;
      switch (tag(x_290)) {
      case 0: {
        const x_291 = x_66[1];
        return block_68(x_66, x_290);
      }
      case 1: {
        return block_68(0, x_290);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      return block_49();
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    return block_49();
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observeInstance"] = function(x_1, x_2, x_3) {
  const x_4 = x_2[1];
  switch (tag(x_4)) {
  case 0: {
    const x_5 = x_2[2];
    const x_6 = x_2[3];
    const x_7 = 0;
    const x_8 = [1, x_5, x_7];
    const x_9 = 0;
    const x_10 = 1;
    const x_11 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_4, x_8, x_9, x_4, x_10, x_6, x_4, x_4);
    return x_11;
  }
  case 1: {
    const x_12 = x_4[1];
    function block_13(x_14, x_15) {
      switch (tag(x_12)) {
      case 6: {
        switch (tag(x_3)) {
        case 0: {
          const x_16 = x_2[2];
          const x_17 = x_2[3];
          const x_18 = x_12[2];
          const x_19 = code["Katazume.Ty.unweaken?"](x_1, x_18);
          const x_20 = 0;
          const x_21 = [1, x_16, x_20];
          const x_22 = 0;
          const x_23 = 1;
          const x_24 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_19, x_21, x_22, x_3, x_23, x_17, x_3, x_3);
          return x_24;
        }
        case 1: {
          const x_25 = x_2[2];
          const x_26 = x_2[3];
          const x_27 = x_12[2];
          function block_28(x_29, x_30) {
            const x_31 = x_3[1];
            const x_32 = code["Katazume.Ty.matchInstance"](x_1, x_27, x_31);
            switch (tag(x_32)) {
            case 0: {
              const x_33 = x_32[1];
              const x_34 = 0;
              const x_35 = [1, x_25, x_34];
              const x_36 = 0;
              const x_37 = 1;
              function block_38(x_39) {
                const x_40 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_3, x_35, x_36, x_36, x_37, x_26, x_39, x_36);
                return x_40;
              }
              switch (tag(x_15)) {
              case 0: {
                x_14[1] = x_33;
                return block_38(x_14);
              }
              case 1: {
                const x_41 = [1, x_33];
                return block_38(x_41);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              const x_42 = 0;
              const x_43 = [1, x_25, x_42];
              const x_44 = 0;
              const x_45 = 1;
              const x_46 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_3, x_43, x_44, x_44, x_45, x_26, x_44, x_44);
              return x_46;
            }
            case 2: {
              const x_47 = 0;
              const x_48 = 0;
              const x_49 = [1, x_25, x_48];
              function block_50(x_51) {
                const x_52 = [11, x_1, x_51, x_31];
                function block_53(x_54) {
                  const x_55 = 1;
                  const x_56 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_47, x_49, x_54, x_47, x_55, x_26, x_47, x_47);
                  return x_56;
                }
                switch (tag(x_15)) {
                case 0: {
                  x_14[1] = x_52;
                  return block_53(x_14);
                }
                case 1: {
                  const x_57 = [1, x_52];
                  return block_53(x_57);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_30)) {
              case 0: {
                x_29[1] = x_1;
                return block_50(x_29);
              }
              case 1: {
                const x_58 = [6, x_1, x_27];
                return block_50(x_58);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_59 = 1;
          switch (tag(x_59)) {
          case 0: {
            const x_60 = x_12[1];
            return block_28(x_12, x_59);
          }
          case 1: {
            return block_28(0, x_59);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_61 = x_2[2];
        const x_62 = x_2[3];
        const x_63 = 0;
        const x_64 = 0;
        const x_65 = [1, x_61, x_64];
        const x_66 = [10, x_1, x_12];
        function block_67(x_68) {
          const x_69 = 1;
          const x_70 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_63, x_65, x_68, x_63, x_69, x_62, x_63, x_63);
          return x_70;
        }
        switch (tag(x_15)) {
        case 0: {
          x_14[1] = x_66;
          return block_67(x_14);
        }
        case 1: {
          const x_71 = [1, x_66];
          return block_67(x_71);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_72 = 1;
    switch (tag(x_72)) {
    case 0: {
      return block_13(x_4, x_72);
    }
    case 1: {
      return block_13(0, x_72);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.matchInstance"] = function(x_1, x_2, x_3) {
  const x_4 = 1;
  const x_5 = code["Nat.add"](x_1, x_4);
  const x_6 = 0;
  const x_7 = code["Nat.mod"](x_6, x_5);
  const x_8 = code["Katazume.Ty.witnessCandidate"](x_5, x_1, x_7, x_2, x_3);
  const x_9 = code["Katazume.Ty.instanceArgument"](x_1, x_2, x_3);
  const x_10 = code["Katazume.Ty.instantiate"](x_1, x_2, x_9);
  const x_11 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_10, x_3);
  switch (tag(x_11)) {
  case 0: {
    const x_12 = 2;
    return x_12;
  }
  case 1: {
    switch (tag(x_8)) {
    case 0: {
      const x_13 = 1;
      return x_13;
    }
    case 1: {
      const x_14 = x_8[1];
      function block_15(x_16, x_17) {
        function block_18(x_19) {
          return x_19;
        }
        switch (tag(x_17)) {
        case 0: {
          x_16[0] = 0;
          return block_18(x_16);
        }
        case 1: {
          const x_20 = [0, x_14];
          return block_18(x_20);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_21 = 1;
      switch (tag(x_21)) {
      case 0: {
        return block_15(x_8, x_21);
      }
      case 1: {
        return block_15(0, x_21);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.admitsArrow"] = function(x_1, x_2) {
  switch (tag(x_2)) {
  case 2: {
    const x_3 = 1;
    return x_3;
  }
  case 1: {
    const x_4 = x_2[2];
    const x_5 = 1;
    const x_6 = code["Nat.add"](x_1, x_5);
    const x_7 = 0;
    const x_8 = code["Nat.mod"](x_7, x_6);
    const x_9 = code["Nat.decEq"](x_4, x_8);
    return x_9;
  }
  default: {
    const x_10 = 0;
    return x_10;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observeInstanceCall._closed_0"] = function() {
  const x_1 = 2;
  const x_2 = [1, x_1];
  return x_2;
};
code["_private.Katazume.Preview.0.Katazume.observeInstanceCall._lam_0"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9) {
  switch (tag(x_1)) {
  case 1: {
    const x_10 = x_1[1];
    switch (tag(x_10)) {
    case 2: {
      switch (tag(x_2)) {
      case 0: {
        switch (tag(x_3)) {
        case 1: {
          const x_11 = x_3[1];
          function block_12(x_13, x_14) {
            const x_15 = [6, x_4, x_5];
            const x_16 = [11, x_4, x_15, x_11];
            function block_17(x_18) {
              return x_18;
            }
            switch (tag(x_14)) {
            case 0: {
              x_13[1] = x_16;
              return block_17(x_13);
            }
            case 1: {
              const x_19 = [1, x_16];
              return block_17(x_19);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_20 = 1;
          switch (tag(x_20)) {
          case 0: {
            return block_12(x_3, x_20);
          }
          case 1: {
            return block_12(0, x_20);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          return x_6;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        return x_6;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      return x_6;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    return x_6;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.fixedWitness._redArg"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = x_1[1];
    function block_3(x_4, x_5) {
      function block_6(x_7) {
        return x_7;
      }
      switch (tag(x_5)) {
      case 0: {
        x_4[0] = 1;
        return block_6(x_4);
      }
      case 1: {
        const x_8 = [1, x_2];
        return block_6(x_8);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_9 = 1;
    switch (tag(x_9)) {
    case 0: {
      return block_3(x_1, x_9);
    }
    case 1: {
      return block_3(0, x_9);
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_10 = 0;
    return x_10;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_1._boxed"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9) {
  const x_10 = x_2;
  const x_11 = code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_1"](x_1, x_10, x_3, x_4, x_5, x_6, x_7, x_8, x_9);
  return x_11;
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_1"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9) {
  const x_10 = 0;
  const x_11 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_10, x_3, x_4, x_7, x_8, x_9, x_5, x_6);
  const x_12 = x_11[1];
  return x_12;
};
code["_private.Katazume.Preview.0.Katazume.probeInputs"] = function(x_1, x_2, x_3) {
  switch (tag(x_3)) {
  case 0: {
    const x_4 = 0;
    return x_4;
  }
  case 1: {
    const x_5 = x_3[1];
    const x_6 = x_3[2];
    function block_7(x_8, x_9) {
      function block_10(x_11, x_12) {
        const x_13 = code["_private.Katazume.Preview.0.Katazume.probeInputs"](x_1, x_12, x_6);
        function block_14(x_15) {
          return x_15;
        }
        switch (tag(x_9)) {
        case 0: {
          x_8[2] = x_13;
          x_8[1] = x_11;
          return block_14(x_8);
        }
        case 1: {
          const x_16 = [1, x_11, x_13];
          return block_14(x_16);
        }
        }
        throw Error('Invalid constructor');
      }
      function block_17(x_18, x_19, x_20) {
        const x_21 = x_5(x_18, x_19, x_20);
        switch (tag(x_2)) {
        case 0: {
          return block_10(x_21, x_2);
        }
        case 1: {
          const x_22 = x_2[1];
          const x_23 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_22);
          return block_10(x_21, x_23);
        }
        }
        throw Error('Invalid constructor');
      }
      function block_24(x_25, x_26, x_27) {
        const x_28 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_25);
        switch (tag(x_28)) {
        case 0: {
          return block_17(x_26, x_27, x_28);
        }
        case 1: {
          const x_29 = x_28[1];
          const x_30 = code["Katazume.Ty.unweaken?"](x_1, x_29);
          return block_17(x_26, x_27, x_30);
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_2)) {
      case 0: {
        return block_17(x_2, x_2, x_2);
      }
      case 1: {
        const x_31 = x_2[1];
        const x_32 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_31);
        switch (tag(x_32)) {
        case 0: {
          return block_17(x_32, x_32, x_32);
        }
        case 1: {
          const x_33 = x_32[1];
          const x_34 = code["Katazume.Ty.unweaken?"](x_1, x_33);
          const x_35 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_33);
          switch (tag(x_35)) {
          case 0: {
            return block_24(x_33, x_34, x_35);
          }
          case 1: {
            const x_36 = x_35[1];
            const x_37 = code["Katazume.Ty.unweaken?"](x_1, x_36);
            return block_24(x_33, x_34, x_37);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_38 = 1;
    switch (tag(x_38)) {
    case 0: {
      return block_7(x_3, x_38);
    }
    case 1: {
      return block_7(0, x_38);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.callWitness"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = code["_private.Katazume.Instantiation.0.Katazume.Ty.callEvidence"](x_1, x_2, x_3, x_4);
  const x_6 = x_5[1];
  switch (tag(x_6)) {
  case 0: {
    const x_7 = x_5[2];
    return x_7;
  }
  case 1: {
    return x_6;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Instantiation.0.Katazume.Ty.callEvidence"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_3)) {
  case 0: {
    const x_5 = code["_private.Katazume.Instantiation.0.Katazume.Ty.slotWitness"](x_1, x_2, x_4);
    const x_6 = 0;
    const x_7 = [0, x_5, x_6];
    return x_7;
  }
  case 1: {
    switch (tag(x_2)) {
    case 2: {
      const x_8 = x_3[1];
      const x_9 = x_3[2];
      const x_10 = x_2[2];
      const x_11 = x_2[3];
      const x_12 = code["_private.Katazume.Instantiation.0.Katazume.Ty.callEvidence"](x_1, x_11, x_9, x_4);
      const x_13 = x_12[1];
      const x_14 = code["_private.Katazume.Instantiation.0.Katazume.Ty.slotWitness"](x_1, x_10, x_8);
      switch (tag(x_14)) {
      case 0: {
        return x_12;
      }
      case 1: {
        function block_15(x_16, x_17) {
          function block_18(x_19) {
            return x_19;
          }
          switch (tag(x_17)) {
          case 0: {
            x_16[2] = x_14;
            return block_18(x_16);
          }
          case 1: {
            const x_20 = [0, x_13, x_14];
            return block_18(x_20);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_21 = 1;
        switch (tag(x_21)) {
        case 0: {
          const x_22 = x_12[2];
          const x_23 = x_12[1];
          return block_15(x_12, x_21);
        }
        case 1: {
          return block_15(0, x_21);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_24 = code["_private.Katazume.Instantiation.0.Katazume.Ty.arrowHint"](x_1, x_4, x_3);
      function block_25(x_26, x_27) {
        const x_28 = code["_private.Katazume.Instantiation.0.Katazume.Ty.slotWitness"](x_1, x_2, x_24);
        const x_29 = 0;
        function block_30(x_31) {
          return x_31;
        }
        switch (tag(x_27)) {
        case 0: {
          x_26[0] = 0;
          x_26[2] = x_29;
          x_26[1] = x_28;
          return block_30(x_26);
        }
        case 1: {
          const x_32 = [0, x_28, x_29];
          return block_30(x_32);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_33 = 1;
      switch (tag(x_33)) {
      case 0: {
        const x_34 = x_3[2];
        const x_35 = x_3[1];
        return block_25(x_3, x_33);
      }
      case 1: {
        return block_25(0, x_33);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Instantiation.0.Katazume.Ty.slotWitness"] = function(x_1, x_2, x_3) {
  switch (tag(x_3)) {
  case 0: {
    return x_3;
  }
  case 1: {
    const x_4 = x_3[1];
    function block_5(x_6, x_7) {
      const x_8 = code["Katazume.Ty.matchInstance"](x_1, x_2, x_4);
      switch (tag(x_8)) {
      case 0: {
        const x_9 = x_8[1];
        function block_10(x_11) {
          return x_11;
        }
        switch (tag(x_7)) {
        case 0: {
          x_6[1] = x_9;
          return block_10(x_6);
        }
        case 1: {
          const x_12 = [1, x_9];
          return block_10(x_12);
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_13 = 0;
        return x_13;
      }
      }
      throw Error('Invalid constructor');
    }
    const x_14 = 1;
    switch (tag(x_14)) {
    case 0: {
      return block_5(x_3, x_14);
    }
    case 1: {
      return block_5(0, x_14);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Instantiation.0.Katazume.Ty.arrowHint"] = function(x_1, x_2, x_3) {
  switch (tag(x_3)) {
  case 0: {
    return x_2;
  }
  case 1: {
    const x_4 = x_3[1];
    switch (tag(x_4)) {
    case 0: {
      return x_4;
    }
    case 1: {
      const x_5 = x_3[2];
      const x_6 = x_4[1];
      const x_7 = code["_private.Katazume.Instantiation.0.Katazume.Ty.arrowHint"](x_1, x_2, x_5);
      switch (tag(x_7)) {
      case 0: {
        return x_7;
      }
      case 1: {
        const x_8 = x_7[1];
        function block_9(x_10, x_11) {
          const x_12 = [2, x_1, x_6, x_8];
          function block_13(x_14) {
            return x_14;
          }
          switch (tag(x_11)) {
          case 0: {
            x_10[1] = x_12;
            return block_13(x_10);
          }
          case 1: {
            const x_15 = [1, x_12];
            return block_13(x_15);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_16 = 1;
        switch (tag(x_16)) {
        case 0: {
          return block_9(x_7, x_16);
        }
        case 1: {
          return block_9(0, x_16);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_2._boxed"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8) {
  const x_9 = x_2;
  const x_10 = code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_2"](x_1, x_9, x_3, x_4, x_5, x_6, x_7, x_8);
  return x_10;
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_2"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8) {
  const x_9 = 0;
  const x_10 = 0;
  const x_11 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9, x_10);
  return x_11;
};
code["_private.Katazume.Preview.0.Katazume.applyObserved"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = x_2[1];
  const x_6 = x_2[2];
  const x_7 = x_2[3];
  const x_8 = x_2[4];
  function block_9(x_10, x_11, x_12, x_13, x_14) {
    const x_15 = 0;
    const x_16 = [1, x_11, x_15];
    const x_17 = [1, x_6, x_16];
    const x_18 = 0;
    const x_19 = 1;
    switch (tag(x_7)) {
    case 0: {
      const x_20 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_10, x_17, x_14, x_18, x_19, x_12, x_18, x_13);
      return x_20;
    }
    case 1: {
      const x_21 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_3, x_10, x_17, x_14, x_18, x_19, x_7, x_18, x_13);
      return x_21;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_22(x_23, x_24, x_25, x_26) {
    const x_27 = x_24[2];
    const x_28 = x_24[3];
    return block_9(x_23, x_27, x_28, x_25, x_26);
  }
  function block_29(x_30, x_31, x_32, x_33) {
    switch (tag(x_32)) {
    case 0: {
      return block_22(x_30, x_31, x_32, x_33);
    }
    case 1: {
      switch (tag(x_3)) {
      case 0: {
        return block_22(x_30, x_31, x_32, x_33);
      }
      case 1: {
        switch (tag(x_30)) {
        case 0: {
          const x_34 = x_32[1];
          const x_35 = x_3[1];
          const x_36 = code["Katazume.Ty.matchInstance"](x_1, x_34, x_35);
          switch (tag(x_36)) {
          case 2: {
            const x_37 = [6, x_1, x_34];
            const x_38 = [11, x_1, x_37, x_35];
            const x_39 = [1, x_38];
            return block_22(x_30, x_31, x_32, x_39);
          }
          default: {
            return block_22(x_30, x_31, x_32, x_33);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          return block_22(x_30, x_31, x_32, x_33);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  const x_40 = 1;
  function block_41(x_42, x_43, x_44, x_45, x_46, x_47) {
    switch (tag(x_45)) {
    case 0: {
      return block_29(x_43, x_44, x_46, x_47);
    }
    case 1: {
      const x_48 = x_44[1];
      switch (tag(x_48)) {
      case 0: {
        return block_29(x_43, x_44, x_46, x_47);
      }
      case 1: {
        switch (tag(x_42)) {
        case 0: {
          const x_49 = x_45[1];
          const x_50 = x_44[2];
          const x_51 = x_44[3];
          const x_52 = x_48[1];
          function block_53(x_54, x_55) {
            const x_56 = code["Katazume.Ty.matchInstance"](x_1, x_49, x_52);
            switch (tag(x_56)) {
            case 2: {
              const x_57 = [6, x_1, x_49];
              const x_58 = [11, x_1, x_57, x_52];
              const x_59 = [5, x_40, x_58];
              function block_60(x_61) {
                return block_9(x_43, x_50, x_51, x_46, x_61);
              }
              switch (tag(x_55)) {
              case 0: {
                x_54[1] = x_59;
                return block_60(x_54);
              }
              case 1: {
                const x_62 = [1, x_59];
                return block_60(x_62);
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              return block_29(x_43, x_44, x_46, x_47);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_63 = 1;
          switch (tag(x_63)) {
          case 0: {
            return block_53(x_48, x_63);
          }
          case 1: {
            return block_53(0, x_63);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          return block_29(x_43, x_44, x_46, x_47);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_64(x_65, x_66, x_67, x_68, x_69, x_70) {
    switch (tag(x_8)) {
    case 0: {
      return block_41(x_66, x_65, x_67, x_68, x_69, x_70);
    }
    case 1: {
      const x_71 = x_8[1];
      function block_72(x_73, x_74) {
        const x_75 = code["Katazume.Ty.admitsArrow"](x_1, x_71);
        switch (tag(x_75)) {
        case 0: {
          const x_76 = 0;
          const x_77 = [6, x_1, x_71];
          const x_78 = [12, x_1, x_77];
          const x_79 = [5, x_76, x_78];
          function block_80(x_81) {
            return block_22(x_65, x_67, x_69, x_81);
          }
          switch (tag(x_74)) {
          case 0: {
            x_73[1] = x_79;
            return block_80(x_73);
          }
          case 1: {
            const x_82 = [1, x_79];
            return block_80(x_82);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          return block_41(x_66, x_65, x_67, x_68, x_69, x_70);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_83 = 1;
      switch (tag(x_83)) {
      case 0: {
        return block_72(x_8, x_83);
      }
      case 1: {
        return block_72(0, x_83);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_84(x_85, x_86, x_87, x_88, x_89) {
    switch (tag(x_5)) {
    case 0: {
      const x_90 = 0;
      return block_64(x_89, x_85, x_86, x_87, x_88, x_90);
    }
    case 1: {
      const x_91 = x_5[1];
      function block_92(x_93, x_94) {
        const x_95 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_91);
        switch (tag(x_95)) {
        case 0: {
          const x_96 = 0;
          const x_97 = [2, x_1, x_91];
          const x_98 = [5, x_96, x_97];
          function block_99(x_100) {
            return block_22(x_89, x_86, x_88, x_100);
          }
          switch (tag(x_94)) {
          case 0: {
            x_93[1] = x_98;
            return block_99(x_93);
          }
          case 1: {
            const x_101 = [1, x_98];
            return block_99(x_101);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          const x_102 = 0;
          return block_64(x_89, x_85, x_86, x_87, x_88, x_102);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_103 = 1;
      switch (tag(x_103)) {
      case 0: {
        return block_92(x_5, x_103);
      }
      case 1: {
        return block_92(0, x_103);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_104(x_105, x_106, x_107, x_108) {
    switch (tag(x_108)) {
    case 0: {
      return block_84(x_105, x_106, x_107, x_108, x_108);
    }
    case 1: {
      const x_109 = x_108[1];
      const x_110 = code["Katazume.Ty.unweaken?"](x_1, x_109);
      return block_84(x_105, x_106, x_107, x_108, x_110);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_111(x_112, x_113, x_114, x_115) {
    switch (tag(x_5)) {
    case 0: {
      return block_104(x_112, x_113, x_114, x_115);
    }
    case 1: {
      const x_116 = x_5[1];
      const x_117 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_116);
      switch (tag(x_117)) {
      case 0: {
        return block_104(x_112, x_113, x_114, x_115);
      }
      case 1: {
        return block_84(x_112, x_113, x_114, x_115, x_117);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_118(x_119, x_120, x_121, x_122) {
    const x_123 = x_4(x_119, x_121, x_122);
    switch (tag(x_8)) {
    case 0: {
      return block_111(x_119, x_123, x_120, x_8);
    }
    case 1: {
      const x_124 = x_8[1];
      const x_125 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_124);
      return block_111(x_119, x_123, x_120, x_125);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_126(x_127, x_128, x_129, x_130) {
    const x_131 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_129);
    switch (tag(x_131)) {
    case 0: {
      return block_118(x_127, x_128, x_130, x_131);
    }
    case 1: {
      const x_132 = x_131[1];
      const x_133 = code["Katazume.Ty.unweaken?"](x_1, x_132);
      return block_118(x_127, x_128, x_130, x_133);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_134(x_135, x_136, x_137) {
    const x_138 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_136);
    switch (tag(x_138)) {
    case 0: {
      return block_126(x_137, x_135, x_136, x_138);
    }
    case 1: {
      const x_139 = x_138[1];
      const x_140 = code["Katazume.Ty.unweaken?"](x_1, x_139);
      return block_126(x_137, x_135, x_136, x_140);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_141(x_142) {
    switch (tag(x_142)) {
    case 0: {
      return block_118(x_142, x_142, x_142, x_142);
    }
    case 1: {
      const x_143 = x_142[1];
      const x_144 = code["Katazume.Ty.unweaken?"](x_1, x_143);
      return block_134(x_142, x_143, x_144);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_145(x_146) {
    switch (tag(x_5)) {
    case 0: {
      return block_141(x_146);
    }
    case 1: {
      const x_147 = x_5[1];
      const x_148 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_147);
      switch (tag(x_148)) {
      case 0: {
        return block_141(x_146);
      }
      case 1: {
        switch (tag(x_146)) {
        case 0: {
          return block_118(x_148, x_146, x_146, x_146);
        }
        case 1: {
          const x_149 = x_146[1];
          return block_134(x_146, x_149, x_148);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_8)) {
  case 0: {
    return block_145(x_8);
  }
  case 1: {
    const x_150 = x_8[1];
    const x_151 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_150);
    return block_145(x_151);
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._lam_3"] = function(x_1, x_2, x_3, x_4, x_5, x_6) {
  const x_7 = 0;
  const x_8 = 0;
  const x_9 = 0;
  const x_10 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_7, x_8, x_2, x_3, x_4, x_5, x_6, x_9, x_8);
  const x_11 = x_10[1];
  return x_11;
};
code["_private.Katazume.Preview.0.Katazume.Draft.hasInstanceHead"] = function(x_1) {
  switch (tag(x_1)) {
  case 15: {
    const x_2 = 1;
    return x_2;
  }
  case 2: {
    const x_3 = x_1[1];
    const x_4 = code["_private.Katazume.Preview.0.Katazume.Draft.hasInstanceHead"](x_3);
    return x_4;
  }
  default: {
    const x_5 = 0;
    return x_5;
  }
  }
  throw Error('Invalid constructor');
};
code["List.mapTR.loop._at_._private.Katazume.Preview.0.Katazume.observeTracking.spec_0"] = function(x_1, x_2, x_3) {
  switch (tag(x_2)) {
  case 0: {
    const x_4 = code["List.reverse._redArg"](x_3);
    return x_4;
  }
  case 1: {
    const x_5 = x_2[1];
    const x_6 = x_2[2];
    function block_7(x_8, x_9) {
      function block_10(x_11) {
        function block_12(x_13) {
          const x_14 = code["List.mapTR.loop._at_._private.Katazume.Preview.0.Katazume.observeTracking.spec_0"](x_1, x_6, x_13);
          return x_14;
        }
        switch (tag(x_9)) {
        case 0: {
          x_8[2] = x_3;
          x_8[1] = x_11;
          return block_12(x_8);
        }
        case 1: {
          const x_15 = [1, x_11, x_3];
          return block_12(x_15);
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_5)) {
      case 0: {
        return block_10(x_5);
      }
      case 1: {
        const x_16 = x_5[1];
        function block_17(x_18, x_19) {
          const x_20 = code["Katazume.Ty.weaken"](x_1, x_16);
          function block_21(x_22) {
            return block_10(x_22);
          }
          switch (tag(x_19)) {
          case 0: {
            x_18[1] = x_20;
            return block_21(x_18);
          }
          case 1: {
            const x_23 = [1, x_20];
            return block_21(x_23);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_24 = 1;
        switch (tag(x_24)) {
        case 0: {
          return block_17(x_5, x_24);
        }
        case 1: {
          return block_17(0, x_24);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_25 = 1;
    switch (tag(x_25)) {
    case 0: {
      return block_7(x_2, x_25);
    }
    case 1: {
      return block_7(0, x_25);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.ExpectedType.ofSum"] = function(x_1, x_2, x_3) {
  switch (tag(x_2)) {
  case 1: {
    switch (tag(x_3)) {
    case 1: {
      const x_4 = x_2[1];
      const x_5 = x_3[1];
      function block_6(x_7, x_8) {
        const x_9 = [5, x_1, x_4, x_5];
        function block_10(x_11) {
          return x_11;
        }
        switch (tag(x_8)) {
        case 0: {
          x_7[1] = x_9;
          return block_10(x_7);
        }
        case 1: {
          const x_12 = [1, x_9];
          return block_10(x_12);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_13 = 1;
      switch (tag(x_13)) {
      case 0: {
        return block_6(x_3, x_13);
      }
      case 1: {
        return block_6(0, x_13);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_14 = [2, x_2, x_3];
      return x_14;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_15 = [2, x_2, x_3];
    return x_15;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.branchForHole"] = function(x_1, x_2, x_3) {
  const x_4 = x_2[1];
  switch (tag(x_4)) {
  case 0: {
    const x_5 = x_2[2];
    return x_5;
  }
  case 1: {
    const x_6 = x_4[1];
    switch (tag(x_6)) {
    case 2: {
      switch (tag(x_3)) {
      case 0: {
        const x_7 = x_2[2];
        return x_7;
      }
      case 1: {
        const x_8 = x_2[2];
        const x_9 = x_6[2];
        const x_10 = x_6[3];
        function block_11(x_12, x_13) {
          const x_14 = x_3[1];
          const x_15 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_10, x_14);
          switch (tag(x_15)) {
          case 0: {
            function block_16(x_17) {
              const x_18 = [2, x_1, x_9, x_10];
              const x_19 = [7, x_1, x_17, x_18];
              const x_20 = code["_private.Katazume.Preview.0.Katazume.DisplayTree.withIssue"](x_8, x_19);
              return x_20;
            }
            switch (tag(x_13)) {
            case 0: {
              x_12[3] = x_14;
              x_12[1] = x_1;
              return block_16(x_12);
            }
            case 1: {
              const x_21 = [2, x_1, x_9, x_14];
              return block_16(x_21);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            return x_8;
          }
          }
          throw Error('Invalid constructor');
        }
        const x_22 = 1;
        switch (tag(x_22)) {
        case 0: {
          const x_23 = x_6[1];
          return block_11(x_6, x_22);
        }
        case 1: {
          return block_11(0, x_22);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_24 = x_2[2];
      const x_25 = [2, x_1, x_6];
      const x_26 = code["_private.Katazume.Preview.0.Katazume.DisplayTree.withIssue"](x_24, x_25);
      return x_26;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.DisplayTree.withIssue"] = function(x_1, x_2) {
  const x_3 = x_1[5];
  switch (tag(x_3)) {
  case 0: {
    const x_4 = x_1[1];
    const x_5 = x_1[2];
    const x_6 = x_1[3];
    const x_7 = x_1[4];
    const x_8 = x_1[6];
    const x_9 = x_1[7];
    function block_10(x_11, x_12) {
      const x_13 = [1, x_2];
      function block_14(x_15) {
        return x_15;
      }
      switch (tag(x_12)) {
      case 0: {
        x_11[5] = x_13;
        return block_14(x_11);
      }
      case 1: {
        const x_16 = [0, x_4, x_5, x_6, x_7, x_13, x_8, x_9];
        return block_14(x_16);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_17 = 1;
    switch (tag(x_17)) {
    case 0: {
      const x_18 = x_1[5];
      return block_10(x_1, x_17);
    }
    case 1: {
      return block_10(0, x_17);
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    return x_1;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.Draft.isHole"] = function(x_1) {
  switch (tag(x_1)) {
  case 8: {
    const x_2 = 1;
    return x_2;
  }
  default: {
    const x_3 = 0;
    return x_3;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.branchConflict"] = function(x_1, x_2, x_3, x_4) {
  switch (tag(x_2)) {
  case 0: {
    switch (tag(x_3)) {
    case 0: {
      const x_5 = 0;
      return x_5;
    }
    case 1: {
      const x_6 = x_3[1];
      const x_7 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_6);
      switch (tag(x_7)) {
      case 0: {
        const x_8 = 0;
        return x_8;
      }
      case 1: {
        switch (tag(x_4)) {
        case 0: {
          const x_9 = 0;
          return x_9;
        }
        case 1: {
          const x_10 = x_7[1];
          const x_11 = x_4[1];
          const x_12 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_11);
          switch (tag(x_12)) {
          case 0: {
            const x_13 = 0;
            return x_13;
          }
          case 1: {
            const x_14 = x_12[1];
            function block_15(x_16, x_17) {
              const x_18 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_10, x_14);
              switch (tag(x_18)) {
              case 0: {
                const x_19 = 2;
                const x_20 = [9, x_1, x_10, x_14];
                const x_21 = [5, x_19, x_20];
                function block_22(x_23) {
                  return x_23;
                }
                switch (tag(x_17)) {
                case 0: {
                  x_16[1] = x_21;
                  return block_22(x_16);
                }
                case 1: {
                  const x_24 = [1, x_21];
                  return block_22(x_24);
                }
                }
                throw Error('Invalid constructor');
              }
              case 1: {
                const x_25 = 0;
                return x_25;
              }
              }
              throw Error('Invalid constructor');
            }
            const x_26 = 1;
            switch (tag(x_26)) {
            case 0: {
              return block_15(x_12, x_26);
            }
            case 1: {
              return block_15(0, x_26);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_27 = 0;
    return x_27;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._closed_1"] = function() {
  const x_1 = "⊤";
  return x_1;
};
code["_private.Katazume.Preview.0.Katazume.observeTracking._closed_2"] = function() {
  const x_1 = "⊥";
  return x_1;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.allLabelsKnown"] = function(x_1) {
  const x_2 = x_1[2];
  switch (tag(x_2)) {
  case 0: {
    const x_3 = 0;
    return x_3;
  }
  case 1: {
    const x_4 = x_1[6];
    const x_5 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.childLabelsKnown"](x_4);
    return x_5;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.childLabelsKnown"] = function(x_1) {
  switch (tag(x_1)) {
  case 0: {
    const x_2 = 1;
    return x_2;
  }
  case 1: {
    const x_3 = x_1[1];
    const x_4 = x_1[2];
    const x_5 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.allLabelsKnown"](x_3);
    switch (tag(x_5)) {
    case 0: {
      return x_5;
    }
    case 1: {
      const x_6 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.childLabelsKnown"](x_4);
      return x_6;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["List.mapTR.loop._at_.Katazume.ConstraintPreview.observe.spec_0._redArg"] = function(x_1, x_2) {
  switch (tag(x_1)) {
  case 0: {
    const x_3 = code["List.reverse._redArg"](x_2);
    return x_3;
  }
  case 1: {
    const x_4 = x_1[1];
    const x_5 = x_1[2];
    function block_6(x_7, x_8) {
      function block_9(x_10) {
        function block_11(x_12) {
          const x_13 = code["List.mapTR.loop._at_.Katazume.ConstraintPreview.observe.spec_0._redArg"](x_5, x_12);
          return x_13;
        }
        switch (tag(x_8)) {
        case 0: {
          x_7[2] = x_2;
          x_7[1] = x_10;
          return block_11(x_7);
        }
        case 1: {
          const x_14 = [1, x_10, x_2];
          return block_11(x_14);
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_4)) {
      case 0: {
        const x_15 = 0;
        return block_9(x_15);
      }
      case 1: {
        const x_16 = x_4[1];
        function block_17(x_18, x_19) {
          const x_20 = code["Katazume.Constraints.ground._redArg"](x_16);
          function block_21(x_22) {
            return block_9(x_22);
          }
          switch (tag(x_19)) {
          case 0: {
            x_18[1] = x_20;
            return block_21(x_18);
          }
          case 1: {
            const x_23 = [1, x_20];
            return block_21(x_23);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_24 = 1;
        switch (tag(x_24)) {
        case 0: {
          return block_17(x_4, x_24);
        }
        case 1: {
          return block_17(0, x_24);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_25 = 1;
    switch (tag(x_25)) {
    case 0: {
      return block_6(x_1, x_25);
    }
    case 1: {
      return block_6(0, x_25);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.ConstraintPreview.observe._closed_0"] = function() {
  const x_1 = 0;
  const x_2 = 0;
  const x_3 = [0, x_2, x_1];
  return x_3;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich"] = function(x_1, x_2, x_3, x_4, x_5) {
  const x_6 = 0;
  const x_7 = code["Nat.decEq"](x_3, x_6);
  switch (tag(x_7)) {
  case 1: {
    return x_5;
  }
  case 0: {
    const x_8 = x_4[1];
    const x_9 = x_4[5];
    const x_10 = x_4[2];
    const x_11 = x_4[3];
    const x_12 = x_4[4];
    const x_13 = x_5[1];
    const x_14 = x_5[2];
    const x_15 = x_5[3];
    const x_16 = x_5[4];
    const x_17 = x_5[5];
    const x_18 = x_5[6];
    const x_19 = x_5[7];
    const x_20 = code["Nat.decEq"](x_1, x_13);
    switch (tag(x_20)) {
    case 0: {
      return x_5;
    }
    case 1: {
      function block_21(x_22, x_23) {
        const x_24 = 1;
        const x_25 = code["Nat.sub"](x_3, x_24);
        function block_26(x_27, x_28, x_29) {
          const x_30 = partial(code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich._boxed"], [x_1, x_2, x_25]);
          const x_31 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrichChildren._redArg"](x_30, x_12, x_18);
          switch (tag(x_19)) {
          case 0: {
            switch (tag(x_11)) {
            case 0: {
              function block_32(x_33) {
                return x_33;
              }
              switch (tag(x_23)) {
              case 0: {
                x_22[6] = x_31;
                x_22[4] = x_29;
                x_22[3] = x_28;
                x_22[2] = x_27;
                return block_32(x_22);
              }
              case 1: {
                const x_34 = [0, x_13, x_27, x_28, x_29, x_17, x_31, x_19];
                return block_32(x_34);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              const x_35 = x_11[1];
              const x_36 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich._lam_0"](x_1, x_2, x_35);
              function block_37(x_38) {
                return x_38;
              }
              switch (tag(x_23)) {
              case 0: {
                x_22[7] = x_36;
                x_22[6] = x_31;
                x_22[4] = x_29;
                x_22[3] = x_28;
                x_22[2] = x_27;
                return block_37(x_22);
              }
              case 1: {
                const x_39 = [0, x_13, x_27, x_28, x_29, x_17, x_31, x_36];
                return block_37(x_39);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            function block_40(x_41) {
              return x_41;
            }
            switch (tag(x_23)) {
            case 0: {
              x_22[6] = x_31;
              x_22[4] = x_29;
              x_22[3] = x_28;
              x_22[2] = x_27;
              return block_40(x_22);
            }
            case 1: {
              const x_42 = [0, x_13, x_27, x_28, x_29, x_17, x_31, x_19];
              return block_40(x_42);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        function block_43(x_44, x_45) {
          switch (tag(x_16)) {
          case 0: {
            switch (tag(x_10)) {
            case 0: {
              return block_26(x_44, x_45, x_16);
            }
            case 1: {
              const x_46 = x_10[1];
              const x_47 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich._lam_0"](x_1, x_2, x_46);
              return block_26(x_44, x_45, x_47);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            return block_26(x_44, x_45, x_16);
          }
          }
          throw Error('Invalid constructor');
        }
        function block_48(x_49) {
          switch (tag(x_15)) {
          case 0: {
            switch (tag(x_9)) {
            case 0: {
              const x_50 = code["List.isEmpty._redArg"](x_12);
              switch (tag(x_50)) {
              case 0: {
                return block_43(x_49, x_15);
              }
              case 1: {
                const x_51 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich._lam_0"](x_1, x_2, x_8);
                const x_52 = code["Katazume.ExpectedType.ofOption._redArg"](x_51);
                return block_43(x_49, x_52);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              return block_43(x_49, x_15);
            }
            }
            throw Error('Invalid constructor');
          }
          case 2: {
            const x_53 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich._lam_0"](x_1, x_2, x_8);
            switch (tag(x_53)) {
            case 0: {
              return block_43(x_49, x_15);
            }
            case 1: {
              const x_54 = x_53[1];
              function block_55(x_56, x_57) {
                function block_58(x_59) {
                  return block_43(x_49, x_59);
                }
                switch (tag(x_57)) {
                case 0: {
                  return block_58(x_56);
                }
                case 1: {
                  const x_60 = [1, x_54];
                  return block_58(x_60);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_61 = 1;
              switch (tag(x_61)) {
              case 0: {
                return block_55(x_53, x_61);
              }
              case 1: {
                return block_55(0, x_61);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            return block_43(x_49, x_15);
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_14)) {
        case 0: {
          switch (tag(x_9)) {
          case 0: {
            return block_48(x_14);
          }
          case 1: {
            const x_62 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich._lam_0"](x_1, x_2, x_8);
            return block_48(x_62);
          }
          }
          throw Error('Invalid constructor');
        }
        case 1: {
          return block_48(x_14);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_63 = 1;
      switch (tag(x_63)) {
      case 0: {
        const x_64 = x_5[7];
        const x_65 = x_5[6];
        const x_66 = x_5[5];
        const x_67 = x_5[4];
        const x_68 = x_5[3];
        const x_69 = x_5[2];
        const x_70 = x_5[1];
        return block_21(x_5, x_63);
      }
      case 1: {
        return block_21(0, x_63);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich._boxed"] = function(x_1, x_2, x_3, x_4, x_5) {
  const x_6 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich"](x_1, x_2, x_3, x_4, x_5);
  return x_6;
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrichChildren._redArg"] = function(x_1, x_2, x_3) {
  switch (tag(x_2)) {
  case 1: {
    switch (tag(x_3)) {
    case 1: {
      const x_4 = x_2[1];
      const x_5 = x_2[2];
      const x_6 = x_3[1];
      const x_7 = x_3[2];
      function block_8(x_9, x_10) {
        const x_11 = x_1(x_4, x_6);
        const x_12 = code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrichChildren._redArg"](x_1, x_5, x_7);
        function block_13(x_14) {
          return x_14;
        }
        switch (tag(x_10)) {
        case 0: {
          x_9[2] = x_12;
          x_9[1] = x_11;
          return block_13(x_9);
        }
        case 1: {
          const x_15 = [1, x_11, x_12];
          return block_13(x_15);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_16 = 1;
      switch (tag(x_16)) {
      case 0: {
        return block_8(x_3, x_16);
      }
      case 1: {
        return block_8(0, x_16);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      return x_3;
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    return x_3;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.ConstraintPreview.0.Katazume.ConstraintPreview.enrich._lam_0"] = function(x_1, x_2, x_3) {
  const x_4 = 256;
  const x_5 = code["Katazume.Constraints.resolved"](x_1, x_2, x_3, x_4);
  return x_5;
};
code["Katazume.Constraints.resolved"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = 0;
  const x_6 = code["_private.Katazume.Constraints.0.Katazume.Constraints.readType"](x_1, x_2, x_5, x_4, x_4, x_3);
  switch (tag(x_6)) {
  case 0: {
    return x_5;
  }
  case 1: {
    const x_7 = x_6[1];
    function block_8(x_9, x_10) {
      const x_11 = x_7[1];
      function block_12(x_13) {
        return x_13;
      }
      switch (tag(x_10)) {
      case 0: {
        x_9[1] = x_11;
        return block_12(x_9);
      }
      case 1: {
        const x_14 = [1, x_11];
        return block_12(x_14);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_15 = 1;
    switch (tag(x_15)) {
    case 0: {
      return block_8(x_6, x_15);
    }
    case 1: {
      return block_8(0, x_15);
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
globalThis.KataLean = Object.freeze({ops: Object.freeze(["given","variable","unit","zero","lambda","apply","pair","fst","snd","inl","inr","cases","absurd","pack","unpack","poly","inst","witness","openWitness","refl","rewrite","succ","add","induction"]), reference: code['Katazume.Reference.verdict'], observe: code['Katazume.ConstraintPreview.observe'], elaborate: code['Katazume.elaborate'], checkCandidate: code['Katazume.checkCandidate'], checkDependent: code['Katazume.Dependent.check'], checkPuzzle: code['Katazume.Puzzle.accepts']});
})();
