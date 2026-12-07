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
code["Nat.decEq"] = (a, b) => Number(a === b);
code["Nat.add"] = (a, b) => a + b;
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
code["Nat.sub"] = (a, b) => Math.max(0, a - b);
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
code["Katazume.elaborate._lam_1"] = function(x_1, x_2, x_3) {
  const x_4 = [2, x_1, x_2, x_3];
  return x_4;
};
code["Katazume.elaborate._lam_2"] = function(x_1, x_2, x_3) {
  const x_4 = [3, x_1, x_2, x_3];
  return x_4;
};
code["Nat.mod"] = (a, b) => b === 0 ? a : a % b;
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
code["Fin.succ._redArg"] = function(x_1) {
  const x_2 = 1;
  const x_3 = code["Nat.add"](x_1, x_2);
  return x_3;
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
  }
  throw Error('Invalid constructor');
};
code["Katazume.instDecidableEqDraft.decEq"] = function(x_1, x_2) {
  switch (tag(x_1)) {
  case 0: {
    switch (tag(x_2)) {
    case 0: {
      const x_3 = x_1[1];
      const x_4 = x_2[1];
      const x_5 = code["Nat.decEq"](x_3, x_4);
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
      const x_9 = code["Katazume.instDecidableEqDraft.decEq"](x_7, x_8);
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
      const x_15 = code["Katazume.instDecidableEqDraft.decEq"](x_11, x_13);
      switch (tag(x_15)) {
      case 0: {
        return x_15;
      }
      case 1: {
        const x_16 = code["Katazume.instDecidableEqDraft.decEq"](x_12, x_14);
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
      const x_19 = x_1[2];
      const x_20 = x_2[1];
      const x_21 = x_2[2];
      const x_22 = code["Katazume.instDecidableEqDraft.decEq"](x_18, x_20);
      switch (tag(x_22)) {
      case 0: {
        return x_22;
      }
      case 1: {
        const x_23 = code["Katazume.instDecidableEqDraft.decEq"](x_19, x_21);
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
  case 4: {
    switch (tag(x_2)) {
    case 4: {
      const x_25 = x_1[1];
      const x_26 = x_2[1];
      const x_27 = code["Katazume.instDecidableEqDraft.decEq"](x_25, x_26);
      return x_27;
    }
    default: {
      const x_28 = 0;
      return x_28;
    }
    }
    throw Error('Invalid constructor');
  }
  case 5: {
    switch (tag(x_2)) {
    case 5: {
      const x_29 = x_1[1];
      const x_30 = x_2[1];
      const x_31 = code["Katazume.instDecidableEqDraft.decEq"](x_29, x_30);
      return x_31;
    }
    default: {
      const x_32 = 0;
      return x_32;
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    switch (tag(x_2)) {
    case 6: {
      const x_33 = x_1[1];
      const x_34 = x_2[1];
      const x_35 = code["Katazume.instDecidableEqDraft.decEq"](x_33, x_34);
      return x_35;
    }
    default: {
      const x_36 = 0;
      return x_36;
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    switch (tag(x_2)) {
    case 7: {
      const x_37 = x_1[1];
      const x_38 = x_1[2];
      const x_39 = x_2[1];
      const x_40 = x_2[2];
      const x_41 = code["Katazume.instDecidableEqDraft.decEq"](x_37, x_39);
      switch (tag(x_41)) {
      case 0: {
        return x_41;
      }
      case 1: {
        const x_42 = code["Katazume.instDecidableEqDraft.decEq"](x_38, x_40);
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
  case 8: {
    switch (tag(x_2)) {
    case 8: {
      const x_44 = x_1[1];
      const x_45 = x_2[1];
      const x_46 = code["Nat.decEq"](x_44, x_45);
      return x_46;
    }
    default: {
      const x_47 = 0;
      return x_47;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.checkCandidate._closed_0"] = function() {
  const x_1 = 0;
  const x_2 = partial(code["Katazume.instDecidableEqTy._boxed"], [x_1]);
  return x_2;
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
code["Katazume.Puzzle.accepts"] = function(x_1, x_2, x_3, x_4) {
  function block_5(x_6) {
    const x_7 = x_6[1];
    const x_8 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_3, x_7);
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
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"] = function(x_1, x_2, x_3) {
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
    function block_5(x_6, x_7) {
      function block_8() {
        const x_9 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_3);
        const x_10 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_4);
        function block_11(x_12) {
          return x_12;
        }
        switch (tag(x_7)) {
        case 0: {
          x_6[2] = x_10;
          x_6[1] = x_9;
          return block_11(x_6);
        }
        case 1: {
          const x_13 = [2, x_9, x_10];
          return block_11(x_13);
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_3)) {
      case 2: {
        const x_14 = x_3[1];
        switch (tag(x_14)) {
        case 0: {
          const x_15 = x_3[2];
          const x_16 = x_14[1];
          const x_17 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal._closed_0"]();
          const x_18 = code["String.decEq"](x_16, x_17);
          switch (tag(x_18)) {
          case 0: {
            return block_8();
          }
          case 1: {
            const x_19 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_15);
            const x_20 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_4);
            switch (tag(x_1)) {
            case 0: {
              const x_21 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binary"](x_17, x_19, x_20);
              return x_21;
            }
            case 1: {
              const x_22 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal"](x_19, x_20);
              return x_22;
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          return block_8();
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        return block_8();
      }
      }
      throw Error('Invalid constructor');
    }
    const x_23 = 1;
    switch (tag(x_23)) {
    case 0: {
      return block_5(x_2, x_23);
    }
    case 1: {
      return block_5(0, x_23);
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_24 = x_2[1];
    function block_25(x_26, x_27) {
      const x_28 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.normal"](x_1, x_24);
      function block_29(x_30) {
        return x_30;
      }
      switch (tag(x_27)) {
      case 0: {
        x_26[1] = x_28;
        return block_29(x_26);
      }
      case 1: {
        const x_31 = [3, x_28];
        return block_29(x_31);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_32 = 1;
    switch (tag(x_32)) {
    case 0: {
      return block_25(x_2, x_32);
    }
    case 1: {
      return block_25(0, x_32);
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
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal._closed_0"] = function() {
  const x_1 = "add";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binary"] = function(x_1, x_2, x_3) {
  const x_4 = [0, x_1];
  const x_5 = [2, x_4, x_2];
  const x_6 = [2, x_5, x_3];
  return x_6;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal"] = function(x_1, x_2) {
  function block_3(x_4) {
    const x_5 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal._closed_0"]();
    const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binary"](x_5, x_1, x_4);
    return x_6;
  }
  switch (tag(x_2)) {
  case 0: {
    const x_7 = x_2[1];
    const x_8 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.zero._closed_0"]();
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
      const x_13 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ._closed_0"]();
      const x_14 = code["String.decEq"](x_12, x_13);
      switch (tag(x_14)) {
      case 0: {
        return block_3(x_2);
      }
      case 1: {
        const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal"](x_1, x_11);
        const x_16 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ"](x_15);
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
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.zero._closed_0"] = function() {
  const x_1 = "zero";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ._closed_0"] = function() {
  const x_1 = "succ";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ"] = function(x_1) {
  const x_2 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ._closed_1"]();
  const x_3 = [2, x_2, x_1];
  return x_3;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ._closed_1"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ._closed_0"]();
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
      const x_11 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_6, x_10);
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
        const x_22 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_18, x_19, x_21);
        const x_23 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_12, x_22);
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
    const x_26 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_24, x_25);
    return x_26;
  }
  case 3: {
    const x_27 = x_4[1];
    const x_28 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy"]();
    const x_29 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_27, x_28);
    return x_29;
  }
  default: {
    const x_30 = 0;
    return x_30;
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"] = function(x_1, x_2, x_3) {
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
      const x_20 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_15, x_2, x_3);
      const x_21 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_16, x_2, x_3);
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
      const x_32 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_26, x_31, x_3);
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
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy._closed_1"]();
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy._closed_1"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy._closed_0"] = function() {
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
        const x_13 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.equality"](x_5, x_11, x_11);
        const x_14 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_12, x_13);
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
            const x_24 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy._closed_0"]();
            const x_25 = code["String.decEq"](x_23, x_24);
            switch (tag(x_25)) {
            case 0: {
              return x_25;
            }
            case 1: {
              switch (tag(x_22)) {
              case 3: {
                const x_26 = x_22[1];
                const x_27 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_21, x_26);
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
              const x_40 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_34, x_39);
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
              const x_54 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_52, x_47, x_53);
              const x_55 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_46, x_54);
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
              const x_69 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_67, x_62, x_68);
              const x_70 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_61, x_69);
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
              const x_82 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_77, x_78);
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
              const x_94 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_89, x_90);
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
              const x_106 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_101, x_102);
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
              const x_118 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_113, x_114);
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
      const x_124 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_122, x_123);
      return x_124;
    }
    case 21: {
      const x_125 = x_16[1];
      const x_126 = x_2[1];
      const x_127 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy"]();
      const x_128 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_125, x_127);
      switch (tag(x_128)) {
      case 0: {
        return x_128;
      }
      case 1: {
        const x_129 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_126, x_127);
        return x_129;
      }
      }
      throw Error('Invalid constructor');
    }
    case 19: {
      const x_130 = x_16[1];
      const x_131 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy"]();
      const x_132 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_130, x_131);
      switch (tag(x_132)) {
      case 0: {
        const x_133 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_7"]();
        const x_134 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_130, x_133);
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
        const x_30 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_27, x_28, x_29);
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
      const x_60 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_51, x_58, x_59);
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
    const x_3 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.zero._closed_1"]();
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
    const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_7"]();
    return x_6;
  }
  case 7: {
    const x_7 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_9"]();
    return x_7;
  }
  case 8: {
    const x_8 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_11"]();
    return x_8;
  }
  case 9: {
    const x_9 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_13"]();
    return x_9;
  }
  case 10: {
    const x_10 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_15"]();
    return x_10;
  }
  case 11: {
    const x_11 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_17"]();
    return x_11;
  }
  case 12: {
    const x_12 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_19"]();
    return x_12;
  }
  case 13: {
    const x_13 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_21"]();
    return x_13;
  }
  case 14: {
    const x_14 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_23"]();
    return x_14;
  }
  case 15: {
    const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_25"]();
    return x_15;
  }
  case 16: {
    const x_16 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_27"]();
    return x_16;
  }
  case 17: {
    const x_17 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_29"]();
    return x_17;
  }
  case 18: {
    const x_18 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_31"]();
    return x_18;
  }
  case 19: {
    const x_19 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_33"]();
    return x_19;
  }
  case 20: {
    const x_20 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_35"]();
    return x_20;
  }
  case 21: {
    const x_21 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ._closed_1"]();
    return x_21;
  }
  case 22: {
    const x_22 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_36"]();
    return x_22;
  }
  case 23: {
    const x_23 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_38"]();
    return x_23;
  }
  default: {
    const x_24 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_40"]();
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
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.zero._closed_1"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.zero._closed_0"]();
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
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_7"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_6"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_6"] = function() {
  const x_1 = "predicate:pair";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_9"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_8"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_8"] = function() {
  const x_1 = "predicate:fst";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_11"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_10"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_10"] = function() {
  const x_1 = "predicate:snd";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_13"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_12"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_12"] = function() {
  const x_1 = "predicate:inl";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_15"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_14"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_14"] = function() {
  const x_1 = "predicate:inr";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_17"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_16"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_16"] = function() {
  const x_1 = "predicate:cases";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_19"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_18"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_18"] = function() {
  const x_1 = "predicate:absurd";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_21"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_20"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_20"] = function() {
  const x_1 = "predicate:pack";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_23"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_22"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_22"] = function() {
  const x_1 = "predicate:unpack";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_25"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_24"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_24"] = function() {
  const x_1 = "predicate:poly";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_27"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_26"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_26"] = function() {
  const x_1 = "predicate:inst";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_29"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_28"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_28"] = function() {
  const x_1 = "predicate:witness";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_31"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_30"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_30"] = function() {
  const x_1 = "predicate:openWitness";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_33"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_32"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_32"] = function() {
  const x_1 = "predicate:refl";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_35"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_34"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_34"] = function() {
  const x_1 = "predicate:rewrite";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_36"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.addNormal._closed_0"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_38"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_37"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_37"] = function() {
  const x_1 = "predicate:induction";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_40"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_39"]();
  const x_2 = [0, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_39"] = function() {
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
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"] = function(x_1, x_2, x_3) {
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
      const x_18 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_2, x_17, x_3);
      return x_18;
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_19 = x_1[1];
    const x_20 = x_1[2];
    function block_21(x_22, x_23) {
      const x_24 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_19, x_2, x_3);
      const x_25 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_20, x_2, x_3);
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
      const x_36 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_30, x_2, x_35);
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
      function block_27(x_28, x_29) {
        const x_30 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_25);
        switch (tag(x_30)) {
        case 0: {
          return x_30;
        }
        case 1: {
          const x_31 = x_30[1];
          function block_32(x_33, x_34) {
            const x_35 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_26);
            switch (tag(x_35)) {
            case 0: {
              return x_35;
            }
            case 1: {
              const x_36 = x_35[1];
              function block_37() {
                function block_38(x_39) {
                  function block_40(x_41) {
                    return x_41;
                  }
                  switch (tag(x_34)) {
                  case 0: {
                    x_33[1] = x_39;
                    return block_40(x_33);
                  }
                  case 1: {
                    const x_42 = [1, x_39];
                    return block_40(x_42);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                switch (tag(x_29)) {
                case 0: {
                  x_28[2] = x_36;
                  x_28[1] = x_31;
                  return block_38(x_28);
                }
                case 1: {
                  const x_43 = [2, x_31, x_36];
                  return block_38(x_43);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_31)) {
              case 2: {
                const x_44 = x_31[1];
                switch (tag(x_44)) {
                case 0: {
                  const x_45 = x_31[2];
                  const x_46 = x_44[1];
                  const x_47 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_4"]();
                  const x_48 = code["String.decEq"](x_46, x_47);
                  switch (tag(x_48)) {
                  case 0: {
                    const x_49 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_34"]();
                    const x_50 = code["String.decEq"](x_46, x_49);
                    switch (tag(x_50)) {
                    case 0: {
                      return block_37();
                    }
                    case 1: {
                      switch (tag(x_45)) {
                      case 2: {
                        const x_51 = x_45[1];
                        switch (tag(x_51)) {
                        case 0: {
                          const x_52 = x_51[1];
                          const x_53 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_32"]();
                          const x_54 = code["String.decEq"](x_52, x_53);
                          switch (tag(x_54)) {
                          case 0: {
                            return block_37();
                          }
                          case 1: {
                            return x_35;
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        default: {
                          return block_37();
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      default: {
                        return block_37();
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  case 1: {
                    switch (tag(x_45)) {
                    case 3: {
                      const x_55 = x_45[1];
                      const x_56 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_55, x_36, x_3);
                      const x_57 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_56);
                      return x_57;
                    }
                    default: {
                      return block_37();
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                case 2: {
                  const x_58 = x_44[1];
                  switch (tag(x_58)) {
                  case 0: {
                    const x_59 = x_31[2];
                    const x_60 = x_44[2];
                    const x_61 = x_58[1];
                    const x_62 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_16"]();
                    const x_63 = code["String.decEq"](x_61, x_62);
                    switch (tag(x_63)) {
                    case 0: {
                      return block_37();
                    }
                    case 1: {
                      switch (tag(x_60)) {
                      case 2: {
                        const x_64 = x_60[1];
                        switch (tag(x_64)) {
                        case 0: {
                          const x_65 = x_60[2];
                          const x_66 = x_64[1];
                          const x_67 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_12"]();
                          const x_68 = code["String.decEq"](x_66, x_67);
                          switch (tag(x_68)) {
                          case 0: {
                            const x_69 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_14"]();
                            const x_70 = code["String.decEq"](x_66, x_69);
                            switch (tag(x_70)) {
                            case 0: {
                              return block_37();
                            }
                            case 1: {
                              const x_71 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_4"]();
                              const x_72 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binary"](x_71, x_36, x_65);
                              const x_73 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_72);
                              return x_73;
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          case 1: {
                            const x_74 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_4"]();
                            const x_75 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binary"](x_74, x_59, x_65);
                            const x_76 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.indexNormal"](x_7, x_75);
                            return x_76;
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        default: {
                          return block_37();
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      default: {
                        return block_37();
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  default: {
                    return block_37();
                  }
                  }
                  throw Error('Invalid constructor');
                }
                default: {
                  return block_37();
                }
                }
                throw Error('Invalid constructor');
              }
              case 0: {
                function block_77(x_78, x_79) {
                  const x_80 = x_31[1];
                  const x_81 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_8"]();
                  const x_82 = code["String.decEq"](x_80, x_81);
                  switch (tag(x_82)) {
                  case 0: {
                    const x_83 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_10"]();
                    const x_84 = code["String.decEq"](x_80, x_83);
                    switch (tag(x_84)) {
                    case 0: {
                      return block_37();
                    }
                    case 1: {
                      switch (tag(x_36)) {
                      case 2: {
                        const x_85 = x_36[1];
                        switch (tag(x_85)) {
                        case 2: {
                          const x_86 = x_85[1];
                          switch (tag(x_86)) {
                          case 0: {
                            const x_87 = x_36[2];
                            const x_88 = x_86[1];
                            const x_89 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_6"]();
                            const x_90 = code["String.decEq"](x_88, x_89);
                            switch (tag(x_90)) {
                            case 0: {
                              return block_37();
                            }
                            case 1: {
                              function block_91(x_92) {
                                return x_92;
                              }
                              switch (tag(x_79)) {
                              case 0: {
                                x_78[1] = x_87;
                                return block_91(x_78);
                              }
                              case 1: {
                                const x_93 = [1, x_87];
                                return block_91(x_93);
                              }
                              }
                              throw Error('Invalid constructor');
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          default: {
                            return block_37();
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        default: {
                          return block_37();
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      default: {
                        return block_37();
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  case 1: {
                    switch (tag(x_36)) {
                    case 2: {
                      const x_94 = x_36[1];
                      switch (tag(x_94)) {
                      case 2: {
                        const x_95 = x_94[1];
                        switch (tag(x_95)) {
                        case 0: {
                          const x_96 = x_94[2];
                          const x_97 = x_95[1];
                          const x_98 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.Op.symbol._closed_6"]();
                          const x_99 = code["String.decEq"](x_97, x_98);
                          switch (tag(x_99)) {
                          case 0: {
                            return block_37();
                          }
                          case 1: {
                            function block_100(x_101) {
                              return x_101;
                            }
                            switch (tag(x_79)) {
                            case 0: {
                              x_78[1] = x_96;
                              return block_100(x_78);
                            }
                            case 1: {
                              const x_102 = [1, x_96];
                              return block_100(x_102);
                            }
                            }
                            throw Error('Invalid constructor');
                          }
                          }
                          throw Error('Invalid constructor');
                        }
                        default: {
                          return block_37();
                        }
                        }
                        throw Error('Invalid constructor');
                      }
                      default: {
                        return block_37();
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    default: {
                      return block_37();
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  }
                  throw Error('Invalid constructor');
                }
                const x_103 = 1;
                switch (tag(x_103)) {
                case 0: {
                  const x_104 = x_35[1];
                  return block_77(x_35, x_103);
                }
                case 1: {
                  return block_77(0, x_103);
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                return block_37();
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          const x_105 = 1;
          switch (tag(x_105)) {
          case 0: {
            return block_32(x_30, x_105);
          }
          case 1: {
            return block_32(0, x_105);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_106 = 1;
      switch (tag(x_106)) {
      case 0: {
        return block_27(x_2, x_106);
      }
      case 1: {
        return block_27(0, x_106);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_107 = [1, x_2];
      return x_107;
    }
    }
    throw Error('Invalid constructor');
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.equality"] = function(x_1, x_2, x_3) {
  const x_4 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.equality._closed_0"]();
  const x_5 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binary"](x_4, x_1, x_2);
  const x_6 = [2, x_5, x_3];
  return x_6;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.equality._closed_0"] = function() {
  const x_1 = "eq";
  return x_1;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy._closed_0"] = function() {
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
            const x_17 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy._closed_0"]();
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
      const x_8 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy"]();
      const x_9 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_7, x_8);
      return x_9;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_10(x_11, x_12, x_13, x_14) {
    switch (tag(x_14)) {
    case 0: {
      return x_14;
    }
    case 1: {
      const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy"]();
      const x_16 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.arrow"](x_11, x_13);
      const x_17 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy"](x_15, x_16);
      const x_18 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_12, x_17);
      return x_18;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_19(x_20, x_21) {
    const x_22 = x_2[4];
    switch (tag(x_22)) {
    case 5: {
      switch (tag(x_20)) {
      case 2: {
        const x_23 = x_20[1];
        switch (tag(x_23)) {
        case 2: {
          const x_24 = x_23[1];
          switch (tag(x_24)) {
          case 0: {
            const x_25 = x_21[1];
            const x_26 = x_2[1];
            const x_27 = x_20[2];
            const x_28 = x_23[2];
            const x_29 = x_24[1];
            const x_30 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy._closed_0"]();
            const x_31 = code["String.decEq"](x_29, x_30);
            switch (tag(x_31)) {
            case 0: {
              return x_31;
            }
            case 1: {
              switch (tag(x_27)) {
              case 3: {
                const x_32 = x_27[1];
                const x_33 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_28, x_25);
                switch (tag(x_33)) {
                case 0: {
                  return x_33;
                }
                case 1: {
                  const x_34 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.instanceMatches"](x_1, x_32, x_4, x_26);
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
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_36 = 0;
            return x_36;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_37 = 0;
          return x_37;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_38 = 0;
        return x_38;
      }
      }
      throw Error('Invalid constructor');
    }
    case 6: {
      const x_39 = x_21[1];
      const x_40 = x_2[1];
      const x_41 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_2"]();
      const x_42 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binary"](x_41, x_20, x_39);
      const x_43 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_40, x_42);
      return x_43;
    }
    case 14: {
      switch (tag(x_20)) {
      case 2: {
        const x_44 = x_20[1];
        switch (tag(x_44)) {
        case 0: {
          const x_45 = x_21[1];
          const x_46 = x_2[1];
          const x_47 = x_20[2];
          const x_48 = x_44[1];
          const x_49 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.unaryRule._closed_1"]();
          const x_50 = code["String.decEq"](x_48, x_49);
          switch (tag(x_50)) {
          case 0: {
            return x_50;
          }
          case 1: {
            switch (tag(x_47)) {
            case 3: {
              const x_51 = x_47[1];
              const x_52 = 0;
              const x_53 = 1;
              const x_54 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_46, x_52, x_53);
              const x_55 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.arrow"](x_51, x_54);
              const x_56 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_45, x_55);
              return x_56;
            }
            default: {
              const x_57 = 0;
              return x_57;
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
    case 17: {
      const x_60 = x_2[1];
      switch (tag(x_60)) {
      case 2: {
        const x_61 = x_60[1];
        switch (tag(x_61)) {
        case 2: {
          const x_62 = x_61[1];
          switch (tag(x_62)) {
          case 0: {
            const x_63 = x_21[1];
            const x_64 = x_60[2];
            const x_65 = x_61[2];
            const x_66 = x_62[1];
            const x_67 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_0"]();
            const x_68 = code["String.decEq"](x_66, x_67);
            switch (tag(x_68)) {
            case 0: {
              return x_68;
            }
            case 1: {
              switch (tag(x_64)) {
              case 3: {
                const x_69 = x_64[1];
                const x_70 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_20, x_65);
                switch (tag(x_70)) {
                case 0: {
                  return x_70;
                }
                case 1: {
                  const x_71 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.instanceMatches"](x_1, x_69, x_3, x_63);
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
        default: {
          const x_74 = 0;
          return x_74;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_75 = 0;
        return x_75;
      }
      }
      throw Error('Invalid constructor');
    }
    case 18: {
      switch (tag(x_20)) {
      case 2: {
        const x_76 = x_20[1];
        switch (tag(x_76)) {
        case 2: {
          const x_77 = x_76[1];
          switch (tag(x_77)) {
          case 0: {
            const x_78 = x_21[1];
            const x_79 = x_2[1];
            const x_80 = x_20[2];
            const x_81 = x_76[2];
            const x_82 = x_77[1];
            const x_83 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_0"]();
            const x_84 = code["String.decEq"](x_82, x_83);
            switch (tag(x_84)) {
            case 0: {
              return x_84;
            }
            case 1: {
              switch (tag(x_80)) {
              case 3: {
                const x_85 = x_80[1];
                const x_86 = 0;
                const x_87 = 1;
                const x_88 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_79, x_86, x_87);
                const x_89 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.arrow"](x_85, x_88);
                const x_90 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy"](x_81, x_89);
                const x_91 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_78, x_90);
                return x_91;
              }
              default: {
                const x_92 = 0;
                return x_92;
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
        default: {
          const x_94 = 0;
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
    case 20: {
      switch (tag(x_20)) {
      case 2: {
        const x_96 = x_20[1];
        switch (tag(x_96)) {
        case 2: {
          const x_97 = x_96[1];
          switch (tag(x_97)) {
          case 2: {
            const x_98 = x_97[1];
            switch (tag(x_98)) {
            case 0: {
              const x_99 = x_21[1];
              const x_100 = x_2[1];
              const x_101 = x_2[2];
              const x_102 = x_20[2];
              const x_103 = x_96[2];
              const x_104 = x_98[1];
              const x_105 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.equality._closed_0"]();
              const x_106 = code["String.decEq"](x_104, x_105);
              switch (tag(x_106)) {
              case 0: {
                return x_106;
              }
              case 1: {
                const x_107 = 0;
                const x_108 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.replaceAt"](x_1, x_103, x_102, x_101, x_99, x_107);
                const x_109 = x_108[1];
                const x_110 = x_108[2];
                const x_111 = code["Nat.decLe"](x_101, x_110);
                switch (tag(x_111)) {
                case 0: {
                  return x_111;
                }
                case 1: {
                  const x_112 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_100, x_109);
                  return x_112;
                }
                }
                throw Error('Invalid constructor');
              }
              }
              throw Error('Invalid constructor');
            }
            default: {
              const x_113 = 0;
              return x_113;
            }
            }
            throw Error('Invalid constructor');
          }
          default: {
            const x_114 = 0;
            return x_114;
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_115 = 0;
          return x_115;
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
    case 22: {
      const x_117 = x_21[1];
      const x_118 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy"]();
      const x_119 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_20, x_118);
      switch (tag(x_119)) {
      case 0: {
        return block_5(x_119);
      }
      case 1: {
        const x_120 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_117, x_118);
        return block_5(x_120);
      }
      }
      throw Error('Invalid constructor');
    }
    case 23: {
      const x_121 = x_2[1];
      switch (tag(x_121)) {
      case 2: {
        const x_122 = x_121[1];
        switch (tag(x_122)) {
        case 2: {
          const x_123 = x_122[1];
          switch (tag(x_123)) {
          case 0: {
            const x_124 = x_21[1];
            const x_125 = x_121[2];
            const x_126 = x_122[2];
            const x_127 = x_123[1];
            const x_128 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy._closed_0"]();
            const x_129 = code["String.decEq"](x_127, x_128);
            switch (tag(x_129)) {
            case 0: {
              return x_129;
            }
            case 1: {
              switch (tag(x_125)) {
              case 3: {
                const x_130 = x_125[1];
                const x_131 = 1;
                const x_132 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_130, x_131, x_131);
                const x_133 = 0;
                const x_134 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_2"]();
                const x_135 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_132, x_134, x_133);
                const x_136 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.natTy"]();
                const x_137 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_126, x_136);
                switch (tag(x_137)) {
                case 0: {
                  return block_10(x_130, x_124, x_135, x_137);
                }
                case 1: {
                  const x_138 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.zero"]();
                  const x_139 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_130, x_138, x_133);
                  const x_140 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_20, x_139);
                  return block_10(x_130, x_124, x_135, x_140);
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
        default: {
          const x_143 = 0;
          return x_143;
        }
        }
        throw Error('Invalid constructor');
      }
      default: {
        const x_144 = 0;
        return x_144;
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_145 = 0;
      return x_145;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_146(x_147) {
    const x_148 = x_147[1];
    const x_149 = x_4[1];
    return block_19(x_148, x_149);
  }
  const x_150 = x_3[1];
  return block_146(x_150);
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.arrow"] = function(x_1, x_2) {
  const x_3 = 0;
  const x_4 = 1;
  const x_5 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_2, x_3, x_4);
  const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy"](x_1, x_5);
  return x_6;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy"] = function(x_1, x_2) {
  const x_3 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.piTy._closed_0"]();
  const x_4 = [3, x_2];
  const x_5 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binary"](x_3, x_1, x_4);
  return x_5;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.instanceMatches"] = function(x_1, x_2, x_3, x_4) {
  const x_5 = 0;
  const x_6 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.uses"](x_5, x_2);
  switch (tag(x_6)) {
  case 0: {
    const x_7 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.quoteTree._closed_1"]();
    const x_8 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_2, x_7, x_5);
    const x_9 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_4, x_8);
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
      const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.subst"](x_2, x_14, x_5);
      const x_16 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_4, x_15);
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
  const x_14 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_5, x_2);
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
        const x_43 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_2, x_41, x_42);
        const x_44 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.shift"](x_3, x_41, x_42);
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
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_2"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_1"]();
  const x_2 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.succ"](x_1);
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.binaryRule._closed_1"] = function() {
  const x_1 = 0;
  const x_2 = [1, x_1];
  return x_2;
};
code["_private.Katazume.Puzzle.0.Katazume.Puzzle.zero"] = function() {
  const x_1 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.zero._closed_1"]();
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
            const x_15 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.arrow"](x_11, x_9);
            const x_16 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_4, x_15);
            switch (tag(x_16)) {
            case 0: {
              return x_16;
            }
            case 1: {
              const x_17 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.arrow"](x_10, x_9);
              const x_18 = code["_private.Katazume.Puzzle.0.Katazume.Puzzle.same"](x_1, x_5, x_17);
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
code["Katazume.observe"] = function(x_1, x_2, x_3, x_4, x_5, x_6) {
  const x_7 = 0;
  const x_8 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_7, x_2, x_3, x_4, x_5, x_6);
  return x_8;
};
code["_private.Katazume.Preview.0.Katazume.observeTracking"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7) {
  function block_8(x_9, x_10, x_11, x_12, x_13) {
    const x_14 = 0;
    const x_15 = [1, x_11, x_14];
    const x_16 = 0;
    switch (tag(x_12)) {
    case 0: {
      const x_17 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_13, x_15, x_10, x_9, x_16, x_12, x_9);
      return x_17;
    }
    case 1: {
      const x_18 = x_12[1];
      const x_19 = code["Katazume.Ty.unweaken?"](x_1, x_18);
      const x_20 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_13, x_15, x_10, x_9, x_16, x_19, x_9);
      return x_20;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_21(x_22, x_23, x_24) {
    const x_25 = x_23[1];
    switch (tag(x_25)) {
    case 0: {
      const x_26 = x_23[2];
      const x_27 = x_23[3];
      return block_8(x_22, x_24, x_26, x_27, x_25);
    }
    case 1: {
      const x_28 = x_23[2];
      const x_29 = x_23[3];
      const x_30 = x_25[1];
      function block_31(x_32, x_33) {
        const x_34 = [6, x_1, x_30];
        function block_35(x_36) {
          return block_8(x_22, x_24, x_28, x_29, x_36);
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
        return block_31(x_25, x_38);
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
  function block_39(x_40, x_41, x_42, x_43, x_44) {
    const x_45 = x_41[2];
    const x_46 = x_41[3];
    const x_47 = x_42[2];
    const x_48 = x_42[3];
    const x_49 = 0;
    const x_50 = [1, x_47, x_49];
    const x_51 = [1, x_45, x_50];
    const x_52 = 0;
    switch (tag(x_46)) {
    case 0: {
      const x_53 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_40, x_51, x_44, x_43, x_52, x_48, x_43);
      return x_53;
    }
    case 1: {
      const x_54 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_40, x_51, x_44, x_43, x_52, x_46, x_43);
      return x_54;
    }
    }
    throw Error('Invalid constructor');
  }
  function block_55(x_56, x_57, x_58, x_59) {
    switch (tag(x_5)) {
    case 0: {
      const x_60 = 0;
      return block_39(x_59, x_56, x_57, x_58, x_60);
    }
    case 1: {
      const x_61 = x_5[1];
      const x_62 = code["Katazume.leftType._redArg"](x_61);
      switch (tag(x_62)) {
      case 0: {
        const x_63 = [3, x_1, x_61];
        const x_64 = [1, x_63];
        return block_39(x_59, x_56, x_57, x_58, x_64);
      }
      case 1: {
        const x_65 = 0;
        return block_39(x_59, x_56, x_57, x_58, x_65);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_66(x_67, x_68, x_69, x_70, x_71) {
    const x_72 = x_70[2];
    const x_73 = x_70[3];
    const x_74 = 0;
    const x_75 = [1, x_72, x_74];
    const x_76 = 0;
    const x_77 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_69, x_75, x_71, x_68, x_76, x_73, x_67);
    return x_77;
  }
  function block_78(x_79, x_80, x_81, x_82) {
    switch (tag(x_5)) {
    case 0: {
      const x_83 = 0;
      return block_66(x_79, x_80, x_82, x_81, x_83);
    }
    case 1: {
      const x_84 = x_5[1];
      const x_85 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_84);
      switch (tag(x_85)) {
      case 0: {
        const x_86 = [2, x_1, x_84];
        const x_87 = [1, x_86];
        return block_66(x_79, x_80, x_82, x_81, x_87);
      }
      case 1: {
        const x_88 = 0;
        return block_66(x_79, x_80, x_82, x_81, x_88);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_89(x_90, x_91, x_92, x_93, x_94) {
    const x_95 = 0;
    const x_96 = [1, x_92, x_95];
    const x_97 = 1;
    const x_98 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_91, x_96, x_94, x_93, x_97, x_90, x_93);
    return x_98;
  }
  function block_99(x_100, x_101, x_102, x_103, x_104) {
    const x_105 = code["Katazume.leftType._redArg"](x_101);
    switch (tag(x_105)) {
    case 0: {
      const x_106 = 0;
      const x_107 = [3, x_1, x_101];
      const x_108 = [5, x_106, x_107];
      const x_109 = [1, x_108];
      return block_89(x_100, x_104, x_102, x_103, x_109);
    }
    case 1: {
      const x_110 = 0;
      return block_89(x_100, x_104, x_102, x_103, x_110);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_111(x_112) {
    const x_113 = 0;
    const x_114 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_112, x_113, x_113, x_113);
    const x_115 = x_114[1];
    switch (tag(x_115)) {
    case 0: {
      const x_116 = x_114[2];
      const x_117 = x_114[3];
      return block_89(x_117, x_115, x_116, x_113, x_113);
    }
    case 1: {
      switch (tag(x_4)) {
      case 4: {
        const x_118 = x_114[2];
        const x_119 = x_114[3];
        const x_120 = x_115[1];
        const x_121 = code["Katazume.leftType._redArg"](x_120);
        return block_99(x_119, x_120, x_118, x_113, x_121);
      }
      default: {
        const x_122 = x_114[2];
        const x_123 = x_114[3];
        const x_124 = x_115[1];
        const x_125 = code["Katazume.rightType._redArg"](x_124);
        return block_99(x_123, x_124, x_122, x_113, x_125);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  function block_126(x_127, x_128, x_129, x_130, x_131) {
    const x_132 = 0;
    const x_133 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_130, x_129, x_131, x_128, x_132, x_127, x_128);
    return x_133;
  }
  function block_134(x_135, x_136, x_137) {
    const x_138 = x_136[2];
    const x_139 = x_136[3];
    const x_140 = 0;
    const x_141 = [1, x_138, x_140];
    switch (tag(x_5)) {
    case 0: {
      const x_142 = 0;
      return block_126(x_139, x_135, x_141, x_137, x_142);
    }
    case 1: {
      const x_143 = x_5[1];
      const x_144 = code["_private.Katazume.Preview.0.Katazume.sumIssue"](x_1, x_143);
      return block_126(x_139, x_135, x_141, x_137, x_144);
    }
    }
    throw Error('Invalid constructor');
  }
  function block_145(x_146, x_147, x_148) {
    const x_149 = 0;
    const x_150 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_147, x_148, x_149, x_149);
    switch (tag(x_146)) {
    case 0: {
      return block_134(x_149, x_150, x_149);
    }
    case 1: {
      const x_151 = x_146[1];
      const x_152 = x_150[1];
      switch (tag(x_152)) {
      case 0: {
        return block_134(x_149, x_150, x_152);
      }
      case 1: {
        switch (tag(x_4)) {
        case 9: {
          const x_153 = x_151[2];
          const x_154 = x_152[1];
          function block_155(x_156, x_157) {
            const x_158 = [5, x_1, x_154, x_153];
            function block_159(x_160) {
              return block_134(x_149, x_150, x_160);
            }
            switch (tag(x_157)) {
            case 0: {
              x_156[1] = x_158;
              return block_159(x_156);
            }
            case 1: {
              const x_161 = [1, x_158];
              return block_159(x_161);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_162 = 1;
          switch (tag(x_162)) {
          case 0: {
            return block_155(x_152, x_162);
          }
          case 1: {
            return block_155(0, x_162);
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_163 = x_151[1];
          const x_164 = x_152[1];
          function block_165(x_166, x_167) {
            const x_168 = [5, x_1, x_163, x_164];
            function block_169(x_170) {
              return block_134(x_149, x_150, x_170);
            }
            switch (tag(x_167)) {
            case 0: {
              x_166[1] = x_168;
              return block_169(x_166);
            }
            case 1: {
              const x_171 = [1, x_168];
              return block_169(x_171);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_172 = 1;
          switch (tag(x_172)) {
          case 0: {
            return block_165(x_152, x_172);
          }
          case 1: {
            return block_165(0, x_172);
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
  function block_173(x_174, x_175, x_176) {
    const x_177 = [1, x_176];
    return block_145(x_174, x_175, x_177);
  }
  function block_178(x_179, x_180) {
    const x_181 = 0;
    return block_145(x_180, x_179, x_181);
  }
  function block_182(x_183) {
    switch (tag(x_5)) {
    case 0: {
      const x_184 = 0;
      return block_178(x_183, x_184);
    }
    case 1: {
      const x_185 = x_5[1];
      const x_186 = code["_private.Katazume.Preview.0.Katazume.sumParts._redArg"](x_185);
      switch (tag(x_186)) {
      case 0: {
        return block_178(x_183, x_186);
      }
      case 1: {
        switch (tag(x_4)) {
        case 9: {
          const x_187 = x_186[1];
          const x_188 = x_187[1];
          return block_173(x_186, x_183, x_188);
        }
        default: {
          const x_189 = x_186[1];
          const x_190 = x_189[2];
          return block_173(x_186, x_183, x_190);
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
    const x_191 = x_4[1];
    function block_192(x_193, x_194) {
      function block_195(x_196) {
        const x_197 = 0;
        const x_198 = 0;
        const x_199 = 1;
        const x_200 = partial(code["instDecidableEqNat._boxed"], []);
        function block_201(x_202) {
          const x_203 = code["Option.instDecidableEq._redArg"](x_200, x_2, x_202);
          switch (tag(x_203)) {
          case 0: {
            const x_204 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_196, x_197, x_198, x_198, x_199, x_198, x_198);
            return x_204;
          }
          case 1: {
            const x_205 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_196, x_197, x_198, x_198, x_199, x_5, x_198);
            return x_205;
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_194)) {
        case 0: {
          x_193[0] = 1;
          return block_201(x_193);
        }
        case 1: {
          const x_206 = [1, x_191];
          return block_201(x_206);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_207 = code["List.get?Internal._redArg"](x_3, x_191);
      switch (tag(x_207)) {
      case 0: {
        const x_208 = 0;
        return block_195(x_208);
      }
      case 1: {
        const x_209 = x_207[1];
        return block_195(x_209);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_210 = 1;
    switch (tag(x_210)) {
    case 0: {
      return block_192(x_4, x_210);
    }
    case 1: {
      return block_192(0, x_210);
    }
    }
    throw Error('Invalid constructor');
  }
  case 1: {
    const x_211 = x_4[1];
    function block_212(x_213, x_214, x_215) {
      const x_216 = [1, x_213, x_3];
      const x_217 = 0;
      const x_218 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_215, x_216, x_211, x_214, x_217, x_217);
      switch (tag(x_213)) {
      case 0: {
        return block_78(x_217, x_213, x_218, x_213);
      }
      case 1: {
        const x_219 = x_218[1];
        switch (tag(x_219)) {
        case 0: {
          return block_78(x_217, x_213, x_218, x_219);
        }
        case 1: {
          const x_220 = x_213[1];
          const x_221 = x_219[1];
          function block_222(x_223, x_224) {
            const x_225 = [2, x_1, x_220, x_221];
            function block_226(x_227) {
              return block_78(x_217, x_213, x_218, x_227);
            }
            switch (tag(x_224)) {
            case 0: {
              x_223[1] = x_225;
              return block_226(x_223);
            }
            case 1: {
              const x_228 = [1, x_225];
              return block_226(x_228);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_229 = 1;
          switch (tag(x_229)) {
          case 0: {
            return block_222(x_219, x_229);
          }
          case 1: {
            return block_222(0, x_229);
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
    function block_230(x_231, x_232) {
      switch (tag(x_2)) {
      case 0: {
        return block_212(x_232, x_231, x_2);
      }
      case 1: {
        const x_233 = x_2[1];
        function block_234(x_235, x_236) {
          const x_237 = 1;
          const x_238 = code["Nat.add"](x_233, x_237);
          function block_239(x_240) {
            return block_212(x_232, x_231, x_240);
          }
          switch (tag(x_236)) {
          case 0: {
            x_235[1] = x_238;
            return block_239(x_235);
          }
          case 1: {
            const x_241 = [1, x_238];
            return block_239(x_241);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_242 = 1;
        switch (tag(x_242)) {
        case 0: {
          return block_234(x_2, x_242);
        }
        case 1: {
          return block_234(0, x_242);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    function block_243(x_244) {
      switch (tag(x_6)) {
      case 0: {
        switch (tag(x_2)) {
        case 0: {
          const x_245 = code["_private.Katazume.Preview.0.Katazume.observeTracking._closed_0"]();
          const x_246 = [1, x_6, x_3];
          const x_247 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_245, x_246, x_211, x_244, x_6, x_6);
          const x_248 = x_247[3];
          return block_230(x_244, x_248);
        }
        case 1: {
          return block_230(x_244, x_6);
        }
        }
        throw Error('Invalid constructor');
      }
      case 1: {
        return block_230(x_244, x_6);
      }
      }
      throw Error('Invalid constructor');
    }
    function block_249(x_250) {
      switch (tag(x_5)) {
      case 0: {
        return block_243(x_250);
      }
      case 1: {
        const x_251 = x_5[1];
        const x_252 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_251);
        switch (tag(x_252)) {
        case 0: {
          return block_243(x_250);
        }
        case 1: {
          return block_230(x_250, x_252);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    switch (tag(x_5)) {
    case 0: {
      return block_249(x_7);
    }
    case 1: {
      const x_253 = x_5[1];
      const x_254 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_253);
      switch (tag(x_254)) {
      case 0: {
        return block_249(x_7);
      }
      case 1: {
        return block_249(x_254);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 2: {
    const x_255 = x_4[1];
    switch (tag(x_255)) {
    case 1: {
      const x_256 = x_4[2];
      function block_257(x_258, x_259) {
        const x_260 = 0;
        const x_261 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_256, x_260, x_260, x_260);
        const x_262 = x_261[1];
        const x_263 = x_261[2];
        const x_264 = x_261[3];
        function block_265(x_266, x_267) {
          function block_268(x_269, x_270) {
            const x_271 = x_269[2];
            const x_272 = x_269[3];
            const x_273 = 0;
            function block_274(x_275) {
              const x_276 = [1, x_271, x_275];
              const x_277 = 0;
              switch (tag(x_272)) {
              case 0: {
                const x_278 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_270, x_276, x_260, x_260, x_277, x_264, x_260);
                return x_278;
              }
              case 1: {
                const x_279 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_270, x_276, x_260, x_260, x_277, x_272, x_260);
                return x_279;
              }
              }
              throw Error('Invalid constructor');
            }
            switch (tag(x_259)) {
            case 0: {
              x_258[0] = 1;
              x_258[2] = x_273;
              x_258[1] = x_263;
              return block_274(x_258);
            }
            case 1: {
              const x_280 = [1, x_263, x_273];
              return block_274(x_280);
            }
            }
            throw Error('Invalid constructor');
          }
          function block_281(x_282) {
            const x_283 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_255, x_282, x_262, x_5);
            const x_284 = x_283[1];
            switch (tag(x_284)) {
            case 0: {
              return block_268(x_283, x_284);
            }
            case 1: {
              const x_285 = x_284[1];
              const x_286 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_285);
              return block_268(x_283, x_286);
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_262)) {
          case 0: {
            return block_281(x_262);
          }
          case 1: {
            switch (tag(x_5)) {
            case 0: {
              return block_281(x_5);
            }
            case 1: {
              const x_287 = x_262[1];
              const x_288 = x_5[1];
              function block_289(x_290) {
                const x_291 = [1, x_290];
                return block_281(x_291);
              }
              switch (tag(x_267)) {
              case 0: {
                x_266[0] = 2;
                x_266[3] = x_288;
                x_266[2] = x_287;
                x_266[1] = x_1;
                return block_289(x_266);
              }
              case 1: {
                const x_292 = [2, x_1, x_287, x_288];
                return block_289(x_292);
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
        const x_293 = 1;
        switch (tag(x_293)) {
        case 0: {
          return block_265(x_261, x_293);
        }
        case 1: {
          return block_265(0, x_293);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_294 = 1;
      switch (tag(x_294)) {
      case 0: {
        const x_295 = x_4[1];
        return block_257(x_4, x_294);
      }
      case 1: {
        return block_257(0, x_294);
      }
      }
      throw Error('Invalid constructor');
    }
    case 8: {
      const x_296 = x_4[2];
      function block_297(x_298, x_299) {
        const x_300 = 0;
        const x_301 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_296, x_300, x_300, x_300);
        function block_302(x_303) {
          const x_304 = 0;
          const x_305 = 1;
          const x_306 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_303, x_300, x_304, x_300, x_300, x_305, x_300, x_300);
          const x_307 = x_306[2];
          const x_308 = x_301[2];
          const x_309 = x_301[3];
          function block_310(x_311) {
            const x_312 = [1, x_307, x_311];
            const x_313 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_300, x_312, x_300, x_300, x_305, x_309, x_300);
            return x_313;
          }
          switch (tag(x_299)) {
          case 0: {
            x_298[0] = 1;
            x_298[2] = x_304;
            x_298[1] = x_308;
            return block_310(x_298);
          }
          case 1: {
            const x_314 = [1, x_308, x_304];
            return block_310(x_314);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_315 = x_301[1];
        switch (tag(x_315)) {
        case 0: {
          return block_302(x_315);
        }
        case 1: {
          switch (tag(x_5)) {
          case 0: {
            return block_302(x_5);
          }
          case 1: {
            const x_316 = x_315[1];
            function block_317(x_318, x_319) {
              const x_320 = x_5[1];
              const x_321 = [2, x_1, x_316, x_320];
              function block_322(x_323) {
                return block_302(x_323);
              }
              switch (tag(x_319)) {
              case 0: {
                x_318[1] = x_321;
                return block_322(x_318);
              }
              case 1: {
                const x_324 = [1, x_321];
                return block_322(x_324);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_325 = 1;
            switch (tag(x_325)) {
            case 0: {
              return block_317(x_315, x_325);
            }
            case 1: {
              return block_317(0, x_325);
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
      const x_326 = 1;
      switch (tag(x_326)) {
      case 0: {
        const x_327 = x_4[1];
        return block_297(x_4, x_326);
      }
      case 1: {
        return block_297(0, x_326);
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_328 = x_4[2];
      function block_329(x_330, x_331) {
        const x_332 = 0;
        const x_333 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_255, x_332, x_332, x_332);
        const x_334 = x_333[1];
        const x_335 = x_333[2];
        const x_336 = x_333[3];
        function block_337(x_338, x_339, x_340) {
          const x_341 = x_338[2];
          const x_342 = x_338[3];
          const x_343 = 0;
          function block_344(x_345) {
            const x_346 = [1, x_335, x_345];
            const x_347 = 1;
            switch (tag(x_336)) {
            case 0: {
              const x_348 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_340, x_346, x_339, x_332, x_347, x_342, x_332);
              return x_348;
            }
            case 1: {
              const x_349 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_340, x_346, x_339, x_332, x_347, x_336, x_332);
              return x_349;
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_331)) {
          case 0: {
            x_330[0] = 1;
            x_330[2] = x_343;
            x_330[1] = x_341;
            return block_344(x_330);
          }
          case 1: {
            const x_350 = [1, x_341, x_343];
            return block_344(x_350);
          }
          }
          throw Error('Invalid constructor');
        }
        function block_351(x_352, x_353) {
          switch (tag(x_334)) {
          case 0: {
            return block_337(x_352, x_353, x_334);
          }
          case 1: {
            const x_354 = x_334[1];
            const x_355 = code["_private.Katazume.Preview.0.Katazume.arrowResult._redArg"](x_354);
            return block_337(x_352, x_353, x_355);
          }
          }
          throw Error('Invalid constructor');
        }
        function block_356(x_357) {
          const x_358 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_328, x_357, x_332, x_332);
          switch (tag(x_334)) {
          case 0: {
            return block_351(x_358, x_332);
          }
          case 1: {
            const x_359 = x_334[1];
            const x_360 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_359);
            switch (tag(x_360)) {
            case 0: {
              const x_361 = 0;
              const x_362 = [2, x_1, x_359];
              const x_363 = [5, x_361, x_362];
              const x_364 = [1, x_363];
              return block_351(x_358, x_364);
            }
            case 1: {
              return block_351(x_358, x_332);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_334)) {
        case 0: {
          return block_356(x_334);
        }
        case 1: {
          const x_365 = x_334[1];
          const x_366 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_365);
          return block_356(x_366);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_367 = 1;
      switch (tag(x_367)) {
      case 0: {
        const x_368 = x_4[1];
        return block_329(x_4, x_367);
      }
      case 1: {
        return block_329(0, x_367);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  case 3: {
    const x_369 = x_4[1];
    const x_370 = x_4[2];
    function block_371(x_372, x_373, x_374) {
      const x_375 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_370, x_374, x_373, x_373);
      const x_376 = x_372[1];
      switch (tag(x_376)) {
      case 0: {
        return block_55(x_372, x_375, x_373, x_376);
      }
      case 1: {
        const x_377 = x_375[1];
        switch (tag(x_377)) {
        case 0: {
          return block_55(x_372, x_375, x_373, x_377);
        }
        case 1: {
          const x_378 = x_376[1];
          const x_379 = x_377[1];
          function block_380(x_381, x_382) {
            const x_383 = [3, x_1, x_378, x_379];
            function block_384(x_385) {
              return block_55(x_372, x_375, x_373, x_385);
            }
            switch (tag(x_382)) {
            case 0: {
              x_381[1] = x_383;
              return block_384(x_381);
            }
            case 1: {
              const x_386 = [1, x_383];
              return block_384(x_386);
            }
            }
            throw Error('Invalid constructor');
          }
          const x_387 = 1;
          switch (tag(x_387)) {
          case 0: {
            return block_380(x_377, x_387);
          }
          case 1: {
            return block_380(0, x_387);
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
    function block_388(x_389) {
      const x_390 = 0;
      const x_391 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_369, x_389, x_390, x_390);
      switch (tag(x_5)) {
      case 0: {
        return block_371(x_391, x_390, x_5);
      }
      case 1: {
        const x_392 = x_5[1];
        const x_393 = code["Katazume.rightType._redArg"](x_392);
        return block_371(x_391, x_390, x_393);
      }
      }
      throw Error('Invalid constructor');
    }
    switch (tag(x_5)) {
    case 0: {
      return block_388(x_5);
    }
    case 1: {
      const x_394 = x_5[1];
      const x_395 = code["Katazume.leftType._redArg"](x_394);
      return block_388(x_395);
    }
    }
    throw Error('Invalid constructor');
  }
  case 6: {
    const x_396 = x_4[1];
    function block_397(x_398, x_399) {
      const x_400 = 0;
      const x_401 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_396, x_400, x_400, x_400);
      function block_402(x_403) {
        const x_404 = x_401[2];
        const x_405 = x_401[3];
        const x_406 = 0;
        const x_407 = [1, x_404, x_406];
        const x_408 = 1;
        const x_409 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_400, x_407, x_403, x_400, x_408, x_405, x_400);
        return x_409;
      }
      switch (tag(x_5)) {
      case 0: {
        return block_402(x_400);
      }
      case 1: {
        const x_410 = x_5[1];
        switch (tag(x_410)) {
        case 4: {
          return block_402(x_400);
        }
        default: {
          const x_411 = [4, x_1, x_410];
          function block_412(x_413) {
            return block_402(x_413);
          }
          switch (tag(x_399)) {
          case 0: {
            x_398[0] = 1;
            x_398[1] = x_411;
            return block_412(x_398);
          }
          case 1: {
            const x_414 = [1, x_411];
            return block_412(x_414);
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
    const x_415 = 1;
    switch (tag(x_415)) {
    case 0: {
      return block_397(x_4, x_415);
    }
    case 1: {
      return block_397(0, x_415);
    }
    }
    throw Error('Invalid constructor');
  }
  case 7: {
    const x_416 = x_4[1];
    const x_417 = x_4[2];
    function block_418(x_419, x_420) {
      const x_421 = 0;
      const x_422 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_416, x_421, x_421, x_421);
      const x_423 = x_422[1];
      const x_424 = x_422[2];
      const x_425 = x_422[3];
      function block_426(x_427, x_428) {
        function block_429(x_430, x_431) {
          const x_432 = x_430[2];
          const x_433 = x_430[3];
          const x_434 = 0;
          function block_435(x_436) {
            const x_437 = [1, x_424, x_436];
            const x_438 = 1;
            switch (tag(x_425)) {
            case 0: {
              switch (tag(x_433)) {
              case 0: {
                const x_439 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_421, x_437, x_431, x_421, x_438, x_433, x_421);
                return x_439;
              }
              case 1: {
                const x_440 = x_433[1];
                const x_441 = code["Katazume.Ty.unweaken?"](x_1, x_440);
                const x_442 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_421, x_437, x_431, x_421, x_438, x_441, x_421);
                return x_442;
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              const x_443 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_421, x_437, x_431, x_421, x_438, x_425, x_421);
              return x_443;
            }
            }
            throw Error('Invalid constructor');
          }
          switch (tag(x_420)) {
          case 0: {
            x_419[0] = 1;
            x_419[2] = x_434;
            x_419[1] = x_432;
            return block_435(x_419);
          }
          case 1: {
            const x_444 = [1, x_432, x_434];
            return block_435(x_444);
          }
          }
          throw Error('Invalid constructor');
        }
        function block_445(x_446, x_447, x_448, x_449, x_450) {
          const x_451 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_448, x_2, x_446, x_417, x_447, x_449, x_450);
          switch (tag(x_423)) {
          case 0: {
            return block_429(x_451, x_421);
          }
          case 1: {
            switch (tag(x_449)) {
            case 0: {
              const x_452 = x_423[1];
              function block_453(x_454, x_455) {
                const x_456 = 0;
                const x_457 = [4, x_1, x_452];
                const x_458 = [5, x_456, x_457];
                function block_459(x_460) {
                  return block_429(x_451, x_460);
                }
                switch (tag(x_455)) {
                case 0: {
                  x_454[1] = x_458;
                  return block_459(x_454);
                }
                case 1: {
                  const x_461 = [1, x_458];
                  return block_459(x_461);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_462 = 1;
              switch (tag(x_462)) {
              case 0: {
                return block_453(x_423, x_462);
              }
              case 1: {
                return block_453(0, x_462);
              }
              }
              throw Error('Invalid constructor');
            }
            case 1: {
              return block_429(x_451, x_421);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        function block_463(x_464, x_465, x_466) {
          const x_467 = 1;
          const x_468 = code["Nat.add"](x_1, x_467);
          switch (tag(x_5)) {
          case 0: {
            return block_445(x_464, x_466, x_468, x_465, x_5);
          }
          case 1: {
            const x_469 = x_5[1];
            const x_470 = code["Katazume.Ty.weaken"](x_1, x_469);
            const x_471 = [1, x_470];
            return block_445(x_464, x_466, x_468, x_465, x_471);
          }
          }
          throw Error('Invalid constructor');
        }
        function block_472(x_473) {
          const x_474 = 0;
          const x_475 = code["List.mapTR.loop._at_._private.Katazume.Preview.0.Katazume.observeTracking.spec_0"](x_1, x_3, x_474);
          switch (tag(x_473)) {
          case 0: {
            return block_463(x_475, x_473, x_473);
          }
          case 1: {
            switch (tag(x_5)) {
            case 0: {
              return block_463(x_475, x_473, x_5);
            }
            case 1: {
              const x_476 = x_473[1];
              const x_477 = x_5[1];
              const x_478 = code["Katazume.Ty.weaken"](x_1, x_477);
              const x_479 = 1;
              const x_480 = code["Nat.add"](x_1, x_479);
              function block_481(x_482) {
                const x_483 = [1, x_482];
                return block_463(x_475, x_473, x_483);
              }
              switch (tag(x_428)) {
              case 0: {
                x_427[0] = 2;
                x_427[3] = x_478;
                x_427[2] = x_476;
                x_427[1] = x_480;
                return block_481(x_427);
              }
              case 1: {
                const x_484 = [2, x_480, x_476, x_478];
                return block_481(x_484);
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
        switch (tag(x_423)) {
        case 0: {
          return block_472(x_423);
        }
        case 1: {
          const x_485 = x_423[1];
          switch (tag(x_485)) {
          case 4: {
            const x_486 = x_485[2];
            const x_487 = [1, x_486];
            return block_472(x_487);
          }
          default: {
            return block_472(x_421);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      const x_488 = 1;
      switch (tag(x_488)) {
      case 0: {
        return block_426(x_422, x_488);
      }
      case 1: {
        return block_426(0, x_488);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_489 = 1;
    switch (tag(x_489)) {
    case 0: {
      return block_418(x_4, x_489);
    }
    case 1: {
      return block_418(0, x_489);
    }
    }
    throw Error('Invalid constructor');
  }
  case 8: {
    const x_490 = 0;
    const x_491 = 0;
    const x_492 = 1;
    const x_493 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_490, x_491, x_490, x_490, x_492, x_490, x_490);
    return x_493;
  }
  case 9: {
    const x_494 = x_4[1];
    return block_182(x_494);
  }
  case 10: {
    const x_495 = x_4[1];
    return block_182(x_495);
  }
  case 11: {
    const x_496 = x_4[1];
    const x_497 = x_4[2];
    const x_498 = x_4[3];
    function block_499(x_500, x_501) {
      const x_502 = 0;
      function block_503(x_504, x_505, x_506, x_507, x_508, x_509) {
        const x_510 = code["Katazume.ExpectedType.ofSum"](x_1, x_506, x_509);
        const x_511 = 0;
        const x_512 = [0, x_1, x_502, x_510, x_502, x_502, x_511, x_502];
        const x_513 = code["_private.Katazume.Preview.0.Katazume.branchForHole"](x_1, x_508, x_5);
        const x_514 = code["_private.Katazume.Preview.0.Katazume.branchForHole"](x_1, x_504, x_5);
        const x_515 = [1, x_514, x_511];
        const x_516 = [1, x_513, x_515];
        const x_517 = [1, x_512, x_516];
        const x_518 = 0;
        const x_519 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_502, x_517, x_507, x_502, x_518, x_505, x_502);
        return x_519;
      }
      function block_520(x_521, x_522, x_523, x_524, x_525, x_526) {
        switch (tag(x_523)) {
        case 0: {
          return block_503(x_521, x_522, x_526, x_524, x_525, x_523);
        }
        case 1: {
          const x_527 = x_523[1];
          const x_528 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_527);
          return block_503(x_521, x_522, x_526, x_524, x_525, x_528);
        }
        }
        throw Error('Invalid constructor');
      }
      const x_529 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_496, x_502, x_502, x_502);
      const x_530 = x_529[1];
      const x_531 = x_529[2];
      const x_532 = x_529[3];
      function block_533(x_534, x_535) {
        function block_536(x_537, x_538, x_539, x_540, x_541, x_542) {
          const x_543 = x_541[2];
          const x_544 = x_537[2];
          const x_545 = 0;
          const x_546 = [1, x_544, x_545];
          const x_547 = [1, x_543, x_546];
          const x_548 = [1, x_531, x_547];
          const x_549 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_540, x_548, x_542, x_502, x_538, x_539, x_502);
          return x_549;
        }
        function block_550(x_551, x_552, x_553, x_554, x_555) {
          switch (tag(x_530)) {
          case 0: {
            return block_536(x_551, x_555, x_552, x_554, x_553, x_502);
          }
          case 1: {
            const x_556 = x_530[1];
            const x_557 = code["_private.Katazume.Preview.0.Katazume.sumIssue"](x_1, x_556);
            switch (tag(x_557)) {
            case 0: {
              return block_536(x_551, x_555, x_552, x_554, x_553, x_557);
            }
            case 1: {
              const x_558 = x_557[1];
              function block_559(x_560, x_561) {
                const x_562 = 0;
                const x_563 = [5, x_562, x_558];
                function block_564(x_565) {
                  return block_536(x_551, x_555, x_552, x_554, x_553, x_565);
                }
                switch (tag(x_561)) {
                case 0: {
                  x_560[1] = x_563;
                  return block_564(x_560);
                }
                case 1: {
                  const x_566 = [1, x_563];
                  return block_564(x_566);
                }
                }
                throw Error('Invalid constructor');
              }
              const x_567 = 1;
              switch (tag(x_567)) {
              case 0: {
                return block_559(x_557, x_567);
              }
              case 1: {
                return block_559(0, x_567);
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
        function block_568(x_569, x_570, x_571, x_572) {
          switch (tag(x_530)) {
          case 0: {
            const x_573 = code["_private.Katazume.Preview.0.Katazume.EditingTerm.isHole"](x_496);
            switch (tag(x_573)) {
            case 0: {
              return block_550(x_569, x_572, x_571, x_570, x_573);
            }
            case 1: {
              const x_574 = x_571[1];
              const x_575 = x_569[1];
              const x_576 = code["_private.Katazume.Preview.0.Katazume.branchConflict"](x_1, x_5, x_574, x_575);
              switch (tag(x_574)) {
              case 0: {
                return block_520(x_569, x_572, x_575, x_576, x_571, x_574);
              }
              case 1: {
                const x_577 = x_574[1];
                const x_578 = code["_private.Katazume.Preview.0.Katazume.arrowDomain._redArg"](x_577);
                return block_520(x_569, x_572, x_575, x_576, x_571, x_578);
              }
              }
              throw Error('Invalid constructor');
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            const x_579 = 0;
            return block_550(x_569, x_572, x_571, x_570, x_579);
          }
          }
          throw Error('Invalid constructor');
        }
        function block_580(x_581, x_582, x_583) {
          switch (tag(x_532)) {
          case 0: {
            const x_584 = x_582[3];
            switch (tag(x_584)) {
            case 0: {
              const x_585 = x_581[3];
              return block_568(x_581, x_583, x_582, x_585);
            }
            case 1: {
              return block_568(x_581, x_583, x_582, x_584);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            return block_568(x_581, x_583, x_582, x_532);
          }
          }
          throw Error('Invalid constructor');
        }
        function block_586(x_587, x_588, x_589, x_590, x_591) {
          switch (tag(x_591)) {
          case 0: {
            return block_580(x_588, x_590, x_502);
          }
          case 1: {
            switch (tag(x_587)) {
            case 0: {
              return block_580(x_588, x_590, x_502);
            }
            case 1: {
              const x_592 = [1, x_589];
              return block_580(x_588, x_590, x_592);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        function block_593(x_594, x_595, x_596, x_597) {
          const x_598 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_498, x_597, x_594, x_5);
          switch (tag(x_595)) {
          case 0: {
            return block_580(x_598, x_596, x_502);
          }
          case 1: {
            const x_599 = x_595[1];
            const x_600 = x_596[1];
            switch (tag(x_600)) {
            case 0: {
              return block_580(x_598, x_596, x_600);
            }
            case 1: {
              const x_601 = x_600[1];
              switch (tag(x_601)) {
              case 2: {
                const x_602 = x_598[1];
                switch (tag(x_602)) {
                case 0: {
                  return block_580(x_598, x_596, x_602);
                }
                case 1: {
                  const x_603 = x_602[1];
                  switch (tag(x_603)) {
                  case 2: {
                    const x_604 = x_599[1];
                    const x_605 = x_599[2];
                    const x_606 = x_601[2];
                    const x_607 = x_601[3];
                    const x_608 = x_603[2];
                    const x_609 = x_603[3];
                    const x_610 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_604, x_606);
                    const x_611 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_607, x_609);
                    switch (tag(x_610)) {
                    case 0: {
                      return block_586(x_611, x_598, x_607, x_596, x_610);
                    }
                    case 1: {
                      const x_612 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_605, x_608);
                      return block_586(x_611, x_598, x_607, x_596, x_612);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  default: {
                    return block_580(x_598, x_596, x_502);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              default: {
                return block_580(x_598, x_596, x_502);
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
        function block_613(x_614, x_615, x_616, x_617) {
          const x_618 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_497, x_617, x_616, x_5);
          return block_593(x_614, x_615, x_618, x_614);
        }
        function block_619(x_620, x_621, x_622, x_623, x_624) {
          const x_625 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_497, x_624, x_623, x_5);
          switch (tag(x_5)) {
          case 0: {
            return block_593(x_620, x_622, x_625, x_5);
          }
          case 1: {
            const x_626 = x_5[1];
            function block_627(x_628) {
              const x_629 = [1, x_628];
              return block_593(x_620, x_622, x_625, x_629);
            }
            switch (tag(x_535)) {
            case 0: {
              x_534[0] = 2;
              x_534[3] = x_626;
              x_534[2] = x_621;
              x_534[1] = x_1;
              return block_627(x_534);
            }
            case 1: {
              const x_630 = [2, x_1, x_621, x_626];
              return block_627(x_630);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        switch (tag(x_530)) {
        case 0: {
          return block_613(x_502, x_502, x_502, x_502);
        }
        case 1: {
          const x_631 = x_530[1];
          const x_632 = code["_private.Katazume.Preview.0.Katazume.sumParts._redArg"](x_631);
          switch (tag(x_632)) {
          case 0: {
            return block_613(x_502, x_632, x_502, x_502);
          }
          case 1: {
            const x_633 = x_632[1];
            const x_634 = x_633[1];
            const x_635 = x_633[2];
            const x_636 = [1, x_634];
            const x_637 = [1, x_635];
            switch (tag(x_5)) {
            case 0: {
              return block_619(x_637, x_635, x_632, x_636, x_5);
            }
            case 1: {
              const x_638 = x_5[1];
              function block_639(x_640) {
                const x_641 = [1, x_640];
                return block_619(x_637, x_635, x_632, x_636, x_641);
              }
              switch (tag(x_501)) {
              case 0: {
                x_500[0] = 2;
                x_500[3] = x_638;
                x_500[2] = x_634;
                x_500[1] = x_1;
                return block_639(x_500);
              }
              case 1: {
                const x_642 = [2, x_1, x_634, x_638];
                return block_639(x_642);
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
      const x_643 = 1;
      switch (tag(x_643)) {
      case 0: {
        return block_533(x_529, x_643);
      }
      case 1: {
        return block_533(0, x_643);
      }
      }
      throw Error('Invalid constructor');
    }
    const x_644 = 1;
    switch (tag(x_644)) {
    case 0: {
      return block_499(x_4, x_644);
    }
    case 1: {
      return block_499(0, x_644);
    }
    }
    throw Error('Invalid constructor');
  }
  case 12: {
    const x_645 = x_4[1];
    function block_646(x_647, x_648) {
      function block_649(x_650) {
        const x_651 = 1;
        const x_652 = code["Nat.add"](x_1, x_651);
        const x_653 = 0;
        const x_654 = code["List.mapTR.loop._at_._private.Katazume.Preview.0.Katazume.observeTracking.spec_0"](x_1, x_3, x_653);
        const x_655 = 0;
        const x_656 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_652, x_2, x_654, x_645, x_650, x_655, x_655);
        switch (tag(x_5)) {
        case 0: {
          return block_21(x_655, x_656, x_655);
        }
        case 1: {
          switch (tag(x_650)) {
          case 0: {
            const x_657 = x_5[1];
            const x_658 = [10, x_1, x_657];
            function block_659(x_660) {
              return block_21(x_655, x_656, x_660);
            }
            switch (tag(x_648)) {
            case 0: {
              x_647[0] = 1;
              x_647[1] = x_658;
              return block_659(x_647);
            }
            case 1: {
              const x_661 = [1, x_658];
              return block_659(x_661);
            }
            }
            throw Error('Invalid constructor');
          }
          case 1: {
            return block_21(x_655, x_656, x_655);
          }
          }
          throw Error('Invalid constructor');
        }
        }
        throw Error('Invalid constructor');
      }
      switch (tag(x_5)) {
      case 0: {
        return block_649(x_5);
      }
      case 1: {
        const x_662 = x_5[1];
        switch (tag(x_662)) {
        case 6: {
          const x_663 = x_662[2];
          const x_664 = [1, x_663];
          return block_649(x_664);
        }
        default: {
          const x_665 = 0;
          return block_649(x_665);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    const x_666 = 1;
    switch (tag(x_666)) {
    case 0: {
      return block_646(x_4, x_666);
    }
    case 1: {
      return block_646(0, x_666);
    }
    }
    throw Error('Invalid constructor');
  }
  case 13: {
    const x_667 = x_4[1];
    const x_668 = 0;
    const x_669 = code["_private.Katazume.Preview.0.Katazume.observeTracking"](x_1, x_2, x_3, x_667, x_668, x_668, x_668);
    const x_670 = x_669[1];
    switch (tag(x_670)) {
    case 0: {
      const x_671 = x_669[2];
      const x_672 = x_669[3];
      const x_673 = 0;
      const x_674 = [1, x_671, x_673];
      const x_675 = 1;
      const x_676 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_668, x_674, x_668, x_668, x_675, x_672, x_668);
      return x_676;
    }
    case 1: {
      const x_677 = x_670[1];
      function block_678(x_679, x_680) {
        switch (tag(x_677)) {
        case 6: {
          switch (tag(x_5)) {
          case 0: {
            const x_681 = x_669[2];
            const x_682 = x_669[3];
            const x_683 = x_677[2];
            const x_684 = code["Katazume.Ty.unweaken?"](x_1, x_683);
            const x_685 = 0;
            const x_686 = [1, x_681, x_685];
            const x_687 = 1;
            const x_688 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_668, x_684, x_686, x_668, x_668, x_687, x_682, x_668);
            return x_688;
          }
          case 1: {
            const x_689 = x_669[2];
            const x_690 = x_669[3];
            function block_691(x_692, x_693) {
              const x_694 = x_677[2];
              function block_695(x_696, x_697) {
                const x_698 = x_5[1];
                const x_699 = code["Katazume.Ty.matchInstance"](x_1, x_694, x_698);
                switch (tag(x_699)) {
                case 0: {
                  const x_700 = x_699[1];
                  const x_701 = 0;
                  const x_702 = [1, x_689, x_701];
                  const x_703 = 1;
                  function block_704(x_705) {
                    const x_706 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_5, x_702, x_668, x_668, x_703, x_690, x_705);
                    return x_706;
                  }
                  switch (tag(x_680)) {
                  case 0: {
                    x_679[1] = x_700;
                    return block_704(x_679);
                  }
                  case 1: {
                    const x_707 = [1, x_700];
                    return block_704(x_707);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                case 1: {
                  const x_708 = 0;
                  const x_709 = [1, x_689, x_708];
                  const x_710 = 1;
                  const x_711 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_5, x_709, x_668, x_668, x_710, x_690, x_668);
                  return x_711;
                }
                case 2: {
                  const x_712 = 0;
                  const x_713 = [1, x_689, x_712];
                  function block_714(x_715) {
                    function block_716(x_717) {
                      function block_718(x_719) {
                        const x_720 = 1;
                        const x_721 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_668, x_713, x_719, x_668, x_720, x_690, x_668);
                        return x_721;
                      }
                      switch (tag(x_680)) {
                      case 0: {
                        x_679[1] = x_717;
                        return block_718(x_679);
                      }
                      case 1: {
                        const x_722 = [1, x_717];
                        return block_718(x_722);
                      }
                      }
                      throw Error('Invalid constructor');
                    }
                    switch (tag(x_693)) {
                    case 0: {
                      x_692[0] = 11;
                      x_692[3] = x_698;
                      x_692[2] = x_715;
                      x_692[1] = x_1;
                      return block_716(x_692);
                    }
                    case 1: {
                      const x_723 = [11, x_1, x_715, x_698];
                      return block_716(x_723);
                    }
                    }
                    throw Error('Invalid constructor');
                  }
                  switch (tag(x_697)) {
                  case 0: {
                    x_696[1] = x_1;
                    return block_714(x_696);
                  }
                  case 1: {
                    const x_724 = [6, x_1, x_694];
                    return block_714(x_724);
                  }
                  }
                  throw Error('Invalid constructor');
                }
                }
                throw Error('Invalid constructor');
              }
              const x_725 = 1;
              switch (tag(x_725)) {
              case 0: {
                const x_726 = x_677[1];
                return block_695(x_677, x_725);
              }
              case 1: {
                return block_695(0, x_725);
              }
              }
              throw Error('Invalid constructor');
            }
            const x_727 = 1;
            switch (tag(x_727)) {
            case 0: {
              const x_728 = x_669[1];
              return block_691(x_669, x_727);
            }
            case 1: {
              return block_691(0, x_727);
            }
            }
            throw Error('Invalid constructor');
          }
          }
          throw Error('Invalid constructor');
        }
        default: {
          const x_729 = x_669[2];
          const x_730 = x_669[3];
          const x_731 = 0;
          const x_732 = [1, x_729, x_731];
          const x_733 = [10, x_1, x_677];
          function block_734(x_735) {
            const x_736 = 1;
            const x_737 = code["_private.Katazume.Preview.0.Katazume.observed"](x_1, x_5, x_668, x_732, x_735, x_668, x_736, x_730, x_668);
            return x_737;
          }
          switch (tag(x_680)) {
          case 0: {
            x_679[1] = x_733;
            return block_734(x_679);
          }
          case 1: {
            const x_738 = [1, x_733];
            return block_734(x_738);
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
        return block_678(x_670, x_739);
      }
      case 1: {
        return block_678(0, x_739);
      }
      }
      throw Error('Invalid constructor');
    }
    }
    throw Error('Invalid constructor');
  }
  default: {
    const x_740 = x_4[1];
    return block_111(x_740);
  }
  }
  throw Error('Invalid constructor');
};
code["_private.Katazume.Preview.0.Katazume.observed"] = function(x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8, x_9) {
  function block_10(x_11, x_12) {
    const x_13 = [0, x_1, x_3, x_11, x_6, x_12, x_4, x_9];
    const x_14 = [0, x_3, x_13, x_8];
    return x_14;
  }
  function block_15(x_16) {
    const x_17 = code["Katazume.ExpectedType.ofOption._redArg"](x_2);
    switch (tag(x_5)) {
    case 0: {
      switch (tag(x_7)) {
      case 0: {
        return block_10(x_17, x_5);
      }
      case 1: {
        return block_10(x_17, x_16);
      }
      }
      throw Error('Invalid constructor');
    }
    case 1: {
      return block_10(x_17, x_5);
    }
    }
    throw Error('Invalid constructor');
  }
  switch (tag(x_2)) {
  case 0: {
    const x_18 = 0;
    return block_15(x_18);
  }
  case 1: {
    switch (tag(x_3)) {
    case 0: {
      const x_19 = 0;
      return block_15(x_19);
    }
    case 1: {
      const x_20 = x_2[1];
      const x_21 = x_3[1];
      const x_22 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_20, x_21);
      switch (tag(x_22)) {
      case 0: {
        const x_23 = [7, x_1, x_20, x_21];
        const x_24 = [1, x_23];
        return block_15(x_24);
      }
      case 1: {
        const x_25 = 0;
        return block_15(x_25);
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
        function block_9(x_10, x_11) {
          const x_12 = x_6[2];
          const x_13 = x_6[3];
          function block_14(x_15, x_16) {
            const x_17 = x_3[1];
            const x_18 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_13, x_17);
            switch (tag(x_18)) {
            case 0: {
              function block_19(x_20) {
                function block_21(x_22) {
                  const x_23 = [7, x_1, x_20, x_22];
                  const x_24 = code["_private.Katazume.Preview.0.Katazume.DisplayTree.withIssue"](x_8, x_23);
                  return x_24;
                }
                switch (tag(x_11)) {
                case 0: {
                  x_10[0] = 2;
                  x_10[3] = x_13;
                  x_10[2] = x_12;
                  x_10[1] = x_1;
                  return block_21(x_10);
                }
                case 1: {
                  const x_25 = [2, x_1, x_12, x_13];
                  return block_21(x_25);
                }
                }
                throw Error('Invalid constructor');
              }
              switch (tag(x_16)) {
              case 0: {
                x_15[3] = x_17;
                x_15[1] = x_1;
                return block_19(x_15);
              }
              case 1: {
                const x_26 = [2, x_1, x_12, x_17];
                return block_19(x_26);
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
          const x_27 = 1;
          switch (tag(x_27)) {
          case 0: {
            const x_28 = x_6[1];
            return block_14(x_6, x_27);
          }
          case 1: {
            return block_14(0, x_27);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_29 = 1;
        switch (tag(x_29)) {
        case 0: {
          const x_30 = x_2[3];
          const x_31 = x_2[1];
          return block_9(x_2, x_29);
        }
        case 1: {
          return block_9(0, x_29);
        }
        }
        throw Error('Invalid constructor');
      }
      }
      throw Error('Invalid constructor');
    }
    default: {
      const x_32 = x_2[2];
      const x_33 = [2, x_1, x_6];
      const x_34 = code["_private.Katazume.Preview.0.Katazume.DisplayTree.withIssue"](x_32, x_33);
      return x_34;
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
code["_private.Katazume.Preview.0.Katazume.EditingTerm.isHole"] = function(x_1) {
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
code["Katazume.Ty.matchInstance"] = function(x_1, x_2, x_3) {
  const x_4 = 1;
  const x_5 = code["Nat.add"](x_1, x_4);
  const x_6 = 0;
  const x_7 = code["Nat.mod"](x_6, x_5);
  const x_8 = code["Katazume.Ty.witnessCandidate"](x_5, x_1, x_7, x_2, x_3);
  function block_9(x_10) {
    const x_11 = code["Katazume.Ty.instantiate"](x_1, x_2, x_10);
    const x_12 = code["Katazume.instDecidableEqTy.decEq"](x_1, x_11, x_3);
    switch (tag(x_12)) {
    case 0: {
      const x_13 = 2;
      return x_13;
    }
    case 1: {
      switch (tag(x_8)) {
      case 0: {
        const x_14 = 1;
        return x_14;
      }
      case 1: {
        const x_15 = x_8[1];
        function block_16(x_17, x_18) {
          function block_19(x_20) {
            return x_20;
          }
          switch (tag(x_18)) {
          case 0: {
            x_17[0] = 0;
            return block_19(x_17);
          }
          case 1: {
            const x_21 = [0, x_15];
            return block_19(x_21);
          }
          }
          throw Error('Invalid constructor');
        }
        const x_22 = 1;
        switch (tag(x_22)) {
        case 0: {
          return block_16(x_8, x_22);
        }
        case 1: {
          return block_16(0, x_22);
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
    const x_23 = code["Katazume.Ty.matchInstance._closed_0"]();
    const x_24 = [0, x_1, x_23];
    return block_9(x_24);
  }
  case 1: {
    const x_25 = x_8[1];
    return block_9(x_25);
  }
  }
  throw Error('Invalid constructor');
};
code["Katazume.Ty.matchInstance._closed_0"] = function() {
  const x_1 = "";
  return x_1;
};
globalThis.KataLean = Object.freeze({ops: Object.freeze(["given","variable","unit","zero","lambda","apply","pair","fst","snd","inl","inr","cases","absurd","pack","unpack","poly","inst","witness","openWitness","refl","rewrite","succ","add","induction"]), observe: code['Katazume.observe'], elaborate: code['Katazume.elaborate'], checkCandidate: code['Katazume.checkCandidate'], checkPuzzle: code['Katazume.Puzzle.accepts']});
})();
