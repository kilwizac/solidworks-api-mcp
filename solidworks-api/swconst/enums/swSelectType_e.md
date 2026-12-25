---
type: enum
name: swSelectType_e
docset: swconst
member_count: 149
categories: [constants]
---

# swSelectType_e

Values for types of returned IDs.

## Values

| Member | Value | Description |
|---|---|---|
| `swSelADVSTRUCTMEMBER` | 295 | IModelDocExtension::SelectByID2 string: "ADVSTRUCTMEMBER" |
| `swSelANNOTATIONTABLES` | 98 | IModelDocExtension::SelectByID2 string: "ANNOTATIONTABLES"; ISelectionMgr::GetSelectedObject6 return value: ITableAnnotation; ITitleBlockTableAnnotation |
| `swSelANNOTATIONVIEW` | 139 | IModelDocExtension::SelectByID2 string: "ANNVIEW" |
| `swSelARROWS` | 49 | IModelDocExtension::SelectByID2 string: "VIEWARROW"; ISelectionMgr::GetSelectedObject6 return value: IProjectionArrow |
| `swSelATTRIBUTES` | 8 | IModelDocExtension::SelectByID2 string: "ATTRIBUTE"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: IAttribute |
| `swSelBELTCHAINFEATS` | 149 | IModelDocExtension::SelectByID2 string: "SKETCHBELT" |
| `swSelBLOCKDEF` | 99 | IModelDocExtension::SelectByID2 string: "BLOCKDEF" |
| `swSelBLOCKINST` | 93 | IModelDocExtension::SelectByID2 string: "BLOCKINST"; ISelectionMgr::GetSelectedObject6 return value: IBlockInstance |
| `swSelBODYFEATURES` | 22 | IModelDocExtension::SelectByID2 string: "BODYFEATURE"^3; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: No specific interface |
| `swSelBODYFOLDER` | 118 | IModelDocExtension::SelectByID2 string: "BDYFOLDER"; IFeature::GetSpecificFeature2 return value: IBodyFolder |
| `swSelBOMFEATURES` | 97 | IModelDocExtension::SelectByID2 string: "BOMFEATURE" |
| `swSelBOMS` | 54 | IModelDocExtension::SelectByID2 string: "BOM" |
| `swSelBOMTEMPS` | 64 | IModelDocExtension::SelectByID2 string: "BOMTEMP" |
| `swSelBorder` | 254 | See Remarks |
| `swSelBREAKLINES` | 31 | IModelDocExtension::SelectByID2 string: "BREAKLINE"; ISelectionMgr::GetSelectedObject6 return value: IBreakLine |
| `swSelBROWSERITEM` | 69 | IModelDocExtension::SelectByID2 string: "BROWSERITEM" |
| `swSelCAMERAS` | 136 | IModelDocExtension::SelectByID2 string: "CAMERAS"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: ICamera |
| `swSelCENTERLINES` | 103 | IModelDocExtension::SelectByID2 string: "CENTERLINE" |
| `swSelCENTERMARKS` | 28 | IModelDocExtension::SelectByID2 string: "CENTERMARKS"; ISelectionMgr::GetSelectedObject6 return value: Not supported |
| `swSelCENTERMARKSYMS` | 100 | IModelDocExtension::SelectByID2 string: "CENTERMARKSYMS" |
| `swSelCOMMENT` | 127 | IModelDocExtension::SelectByID2 string: "COMMENT"; ISelectionMgr::GetSelectedObject6 return value: IComment |
| `swSelCOMMENTSFOLDER` | 126 | IModelDocExtension::SelectByID2 string: "COMMENTSFOLDER"; IFeature::GetSpecificFeature2 return value: ICommentFolder |
| `swSelCOMPONENTS` | 20 | IModelDocExtension::SelectByID2 string: "COMPONENT"; ISelectionMgr::GetSelectedObject6 return value: IComponent2 |
| `swSelCOMPPATTERN` | 37 | IModelDocExtension::SelectByID2 string: "COMPPATTERN" |
| `swSelCOMPSDONTOVERRIDE` | 72 | See Remarks |
| `swSelCONFIGURATIONS` | 47 | IModelDocExtension::SelectByID2 string: "CONFIGURATIONS"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: IConfiguration |
| `swSelCONNECTIONPOINTS` | 66 | IModelDocExtension::SelectByID2 string: "CONNECTIONPOINT" |
| `swSelCOORDSYS` | 61 | IModelDocExtension::SelectByID2 string: "COORDSYS" |
| `swSelCOSMETICWELDS` | 220 | IModelDocExtension::SelectByID2 string: "COSMETICWELDS" |
| `swSelCTHREADS` | 39 | IModelDocExtension::SelectByID2 string: "CTHREAD"; ISelectionMgr::GetSelectedObject6 return value: Feature or ICThread4; IFeature::GetSpecificFeature2 return value: ICosmeticThreadFeatureData |
| `swSelCUSTOMSYMBOLS` | 60 | IModelDocExtension::SelectByID2 string: "CUSTOMSYMBOL"; ISelectionMgr::GetSelectedObject6 return value: ICustomSymbol |
| `swSelDATUMAXES` | 5 | IModelDocExtension::SelectByID2 string: "AXIS"; ISelectionMgr::GetSelectedObject6 return value: Feature^2; IFeature::GetSpecificFeature2 return value: IRefAxis |
| `swSelDATUMLINES` | 62 | IModelDocExtension::SelectByID2 string: "REFLINE" |
| `swSelDATUMPLANES` | 4 | IModelDocExtension::SelectByID2 string: "PLANE"; ISelectionMgr::GetSelectedObject6 return value: Feature^2; IFeature::GetSpecificFeature2 return value: IRefPlane |
| `swSelDATUMPOINTS` | 6 | IModelDocExtension::SelectByID2 string: "DATUMPOINT"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: No specific interface |
| `swSelDATUMTAGS` | 36 | IModelDocExtension::SelectByID2 string: "DATUMTAG"; ISelectionMgr::GetSelectedObject6 return value: IDatumTag |
| `swSelDCABINETS` | 42 | IModelDocExtension::SelectByID2 string: "DCABINET" |
| `swSelDETAILCIRCLES` | 17 | IModelDocExtension::SelectByID2 string: "DETAILCIRCLE"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: IDetailCircle |
| `swSelDIMENSIONS` | 14 | IModelDocExtension::SelectByID2 string: "DIMENSION"; ISelectionMgr::GetSelectedObject6 return value: IDisplayDimension |
| `swSelDISPLAYSTATE` | 148 | IModelDocExtension::SelectByID2 string: "VISUALSTATES" |
| `swSelDOCSFOLDER` | 125 | IModelDocExtension::SelectByID2 string: "DOCSFOLDER" |
| `swSelDOWELSYMS` | 86 | IModelDocExtension::SelectByID2 string: "DOWELSYM"; ISelectionMgr::GetSelectedObject6 return value: IDowelSymbol |
| `swSelDRAWINGVIEWS` | 12 | IModelDocExtension::SelectByID2 string: "DRAWINGVIEW"; ISelectionMgr::GetSelectedObject6 return value: IView |
| `swSelDTMTARGS` | 40 | IModelDocExtension::SelectByID2 string: "DTMTARG"; ISelectionMgr::GetSelectedObject6 return value: IDatumTargetSym |
| `swSelEDGES` | 1 | IModelDocExtension::SelectByID2 string: "EDGE"; ISelectionMgr::GetSelectedObject6 return value: IEdge |
| `swSelEMBEDLINKDOC` | 123 | IModelDocExtension::SelectByID2 string: "EMBEDLINKDOC" |
| `swSelEMPTYSPACE` | 72 | See Remarks |
| `swSelEQNFOLDER` | 55 | IModelDocExtension::SelectByID2 string: "EQNFOLDER" |
| `swSelEVERYTHING` | -3 | IModelDocExtension::SelectByID2 string: "EVERYTHING" |
| `swSelEXCLUDEMANIPULATORS` | 111 | See Remarks |
| `swSelEXPLLINES` | 45 | IModelDocExtension::SelectByID2 string: "EXPLODELINES" |
| `swSelEXPLSTEPS` | 44 | IModelDocExtension::SelectByID2 string: "EXPLODESTEPS" |
| `swSelEXPLVIEWS` | 43 | IModelDocExtension::SelectByID2 string: "EXPLODEDVIEWS" |
| `swSelEXTSKETCHPOINTS` | 25 | IModelDocExtension::SelectByID2 string: "EXTSKETCHPOINT"; ISelectionMgr::GetSelectedObject6 return value: ISketchPoint or origin point |
| `swSelEXTSKETCHSEGS` | 24 | IModelDocExtension::SelectByID2 string: "EXTSKETCHSEGMENT"; ISelectionMgr::GetSelectedObject6 return value: ISketchSegment |
| `swSelEXTSKETCHTEXT` | 88 | IModelDocExtension::SelectByID2 string: "EXTSKETCHTEXT" |
| `swSelFABRICATEDROUTE` | 70 | IModelDocExtension::SelectByID2 string: "ROUTEFABRICATED" |
| `swSelFACES` | 2 | IModelDocExtension::SelectByID2 string: "FACE"; ISelectionMgr::GetSelectedObject6 return value: IFace2 |
| `swSelFACETS` | 268 | IModelDocExtension::SelectByID2 string: "MESHFACETREF" |
| `swSelFAMILYTABLE` | 317 | IModelDocExtension::SelectByID2 string: "FamilyTable" |
| `swSelFAMILYTABLEFEAT` | 316 | IModelDocExtension::SelectByID2 string: "FamilyTableFeat" |
| `swSelFRAMEPOINT` | 77 | IModelDocExtension::SelectByID2 string: "FRAMEPOINT" |
| `swSelFTRFOLDER` | 94 | IModelDocExtension::SelectByID2 string: "FTRFOLDER" |
| `swSelGENERALTABLEFEAT` | 142 | IModelDocExtension::SelectByID2 string: "GENERALTABLEFEAT" |
| `swSelGRAPHICSBODY` | 262 | IModelDocExtension::SelectByID2 string: "MESH BODY FEATURE" |
| `swSelGTOLS` | 13 | IModelDocExtension::SelectByID2 string: "GTOL"; ISelectionMgr::GetSelectedObject6 return value: IGtol |
| `swSelHELIX` | 26 | IModelDocExtension::SelectByID2 string: "HELIX" |
| `swSelHOLESERIES` | 83 | IModelDocExtension::SelectByID2 string: "HOLESERIES" |
| `swSelHOLETABLEAXES` | 105 | IModelDocExtension::SelectByID2 string: "HOLETABLEAXIS" |
| `swSelHOLETABLEFEATS` | 104 | IModelDocExtension::SelectByID2 string: "HOLETABLE"; IFeature::GetSpecificFeature2 return value: IHoleTable |
| `swSelIMPORTFOLDER` | 57 | IModelDocExtension::SelectByID2 string: "IMPORTFOLDER" |
| `swSelINCONTEXTFEAT` | 29 | IModelDocExtension::SelectByID2 string: "INCONTEXTFEAT" |
| `swSelINCONTEXTFEATS` | 32 | IModelDocExtension::SelectByID2 string: "INCONTEXTFEATS" |
| `swSelJOURNAL` | 124 | IModelDocExtension::SelectByID2 string: "JOURNAL" |
| `swSelLEADERS` | 84 | IModelDocExtension::SelectByID2 string: "LEADER" |
| `swSelLIGHTS` | 73 | IModelDocExtension::SelectByID2 string: "LIGHTS" |
| `swSelLOCATIONS` | -2 | IModelDocExtension::SelectByID2 string: "LOCATIONS" |
| `SwSelMAGNETICLINES` | 225 | IModelDocExtension::SelectByID2 string: "MAGNETICLINE" |
| `swSelMANIPULATORS` | 79 | IModelDocExtension::SelectByID2 string: "MANIPULATOR" |
| `swSelMATEGROUP` | 30 | IModelDocExtension::SelectByID2 string: "MATEGROUP" |
| `swSelMATEGROUPS` | 33 | IModelDocExtension::SelectByID2 string: "MATEGROUPS" |
| `swSelMATES` | 21 | IModelDocExtension::SelectByID2 string: "MATE"; ISelectionMgr::GetSelectedObject6 return value: Feature^2; IFeature::GetSpecificFeature2 return value: IMate |
| `swSelMATESUPPLEMENT` | 138 | IModelDocExtension::SelectByID2 string: "MATESUPPLEMENT"; ISelectionMgr::GetSelectedObject6 return value: IMateLoadReference |
| `swSelMESHFACETEDGES` | 269 | IModelDocExtension::SelectByID2 string: "MESHFINREF" |
| `swSelMESHFACETVERTICES` | 270 | IModelDocExtension::SelectByID2 string: "MESHVERTEXREF" |
| `swSelMESHSOLIDBODIES` | 274 | IModelDocExtension::SelectByID2 string: "MSOLIDBODY" |
| `swSelMIDPOINTS` | 59 | See Remarks |
| `swSelNOTES` | 15 | IModelDocExtension::SelectByID2 string: "NOTE"; ISelectionMgr::GetSelectedObject6 return value: INote |
| `swSelNOTHING` | 0 | See Remarks |
| `swSelOBJGROUP` | 207 | IModelDocExtension::SelectByID2 string: "OBJGROUP" |
| `swSelOBJHANDLES` | 48 | See Remarks |
| `swSelOLEITEMS` | 7 | IModelDocExtension::SelectByID2 string: "OLEITEM"; ISelectionMgr::GetSelectedObject6 return value: Not Supported |
| `swSelPICTUREBODIES` | 80 | IModelDocExtension::SelectByID2 string: "PICTURE BODY" |
| `swSelPLANESECTIONS` | 219 | see Remarks |
| `swSelPOINTREFS` | 41 | IModelDocExtension::SelectByID2 string: "POINTREF" |
| `swSelPOSGROUP` | 68 | IModelDocExtension::SelectByID2 string: "POSGROUP" |
| `swSelPUNCHTABLEFEATS` | 234 | IModelDocExtension::SelectByID2 string: "PUNCHTABLE"; IFeature::GetSpecificFeature2 return value: IPunchTable |
| `swSelREFCURVES` | 23 | IModelDocExtension::SelectByID2 string: "REFCURVE"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: IReferenceCurve |
| `swSelREFEDGES` | 51 | IModelDocExtension::SelectByID2 string: "REFERENCE-EDGE"; ISelectionMgr::GetSelectedObject6 return value: IEdge |
| `swSelREFERENCECURVES` | 26 | IModelDocExtension::SelectByID2 string: "REFERENCECURVES"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: IReferenceCurve |
| `swSelREFFACES` | 52 | See Remarks |
| `swSelREFSILHOUETTE` | 53 | ISelectionMgr::GetSelectedObject6 return value: Feature^1 |
| `swSelREFSURFACES` | 27 | IModelDocExtension::SelectByID2 string: "REFSURFACE" |
| `swSelREVISIONCLOUDS` | 240 | See Remarks |
| `swSelREVISIONTABLE` | 113 | IModelDocExtension::SelectByID2 string: "REVISIONTABLE" |
| `swSelREVISIONTABLEFEAT` | 119 | IModelDocExtension::SelectByID2 string: "REVISIONTABLEFEAT" |
| `swSelROUTECURVES` | 63 | See Remarks |
| `swSelROUTEPOINTS` | 65 | IModelDocExtension::SelectByID2 string: "ROUTEPOINT" |
| `swSelROUTESWEEPS` | 67 | See Remarks |
| `swSelSECTIONLINES` | 16 | IModelDocExtension::SelectByID2 string: "SECTIONLINE"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: IDrSection |
| `swSelSECTIONTEXT` | 18 | IModelDocExtension::SelectByID2 string: "SECTIONTEXT" |
| `swSelSELECTIONSETFOLDER` | 258 | IModelDocExtension::SelectByID2 string: "SELECTIONSETFOLDER"; IFeature::GetSpecificFeature2 return value: ISelectionSetFolder |
| `swSelSELECTIONSETNODE` | 259 | IModelDocExtension::SelectByID2 string: "SUBSELECTIONSETNODE" |
| `swSelSFSYMBOLS` | 35 | IModelDocExtension::SelectByID2 string: "SFSYMBOL"; ISelectionMgr::GetSelectedObject6 return value: ISFSymbol |
| `swSelSHEETS` | 19 | IModelDocExtension::SelectByID2 string: "SHEET"; ISelectionMgr::GetSelectedObject6 return value: ISheet |
| `swSelSILHOUETTES` | 46 | IModelDocExtension::SelectByID2 string: "SILHOUETTE"; ISelectionMgr::GetSelectedObject6 return value: ISilhouetteEdge |
| `swSelSIMELEMENT` | 102 | IModelDocExtension::SelectByID2 string: "SIMULATION_ELEMENT" |
| `swSelSIMULATION` | 101 | IModelDocExtension::SelectByID2 string: "SIMULATION" |
| `swSelSKETCHBITMAP` | 85 | IModelDocExtension::SelectByID2 string: "SKETCHBITMAP" |
| `swSelSKETCHCONTOUR` | 96 | IModelDocExtension::SelectByID2 string: "SKETCHCONTOUR" |
| `swSelSKETCHES` | 9 | IModelDocExtension::SelectByID2 string: "SKETCH"; ISelectionMgr::GetSelectedObject6 return value: Feature^2; IFeature::GetSpecificFeature2 return value: ISketch |
| `swSelSKETCHHATCH` | 56 | IModelDocExtension::SelectByID2 string: "SKETCHHATCH" |
| `swSelSKETCHPOINTFEAT` | 71 | IModelDocExtension::SelectByID2 string: "SKETCHPOINTFEAT" |
| `swSelSKETCHPOINTS` | 11 | IModelDocExtension::SelectByID2 string: "SKETCHPOINT"; ISelectionMgr::GetSelectedObject6 return value: ISketchPoint |
| `swSelSKETCHREGION` | 95 | IModelDocExtension::SelectByID2 string: "SKETCHREGION" |
| `swSelSKETCHSEGS` | 10 | IModelDocExtension::SelectByID2 string: "SKETCHSEGMENT"; ISelectionMgr::GetSelectedObject6 return value: ISketchSegment |
| `swSelSKETCHTEXT` | 34 | IModelDocExtension::SelectByID2 string: "SKETCHTEXT" |
| `swSelSOLIDBODIES` | 76 | IModelDocExtension::SelectByID2 string: "SOLIDBODY" |
| `swSelSOLIDBODIESFIRST` | 81 | See Remarks |
| `swSelSUBATOMFOLDER` | 121 | See Remarks |
| `swSelSUBSKETCHDEF` | 154 | IModelDocExtension::SelectByID2 string: "SUBSKETCHDEF"; IFeature::GetSpecificFeature2 return value: ISketchBlockDefinition |
| `swSelSUBSKETCHINST` | 114 | IModelDocExtension::SelectByID2 string: "SUBSKETCHINST"; ISelectionMgr::GetSelectedObject6 return value: ISketchBlockInstance |
| `swSelSUBWELDFOLDER` | 107 | IModelDocExtension::SelectByID2 string: "SUBWELDMENT" |
| `swSelSURFACEBODIES` | 75 | IModelDocExtension::SelectByID2 string: "SURFACEBODY" |
| `swSelSURFBODIESFIRST` | 78 | See Remarks |
| `swSelSWIFTANNOTATIONS` | 130 | IModelDocExtension::SelectByID2 string: "SWIFTANN"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: IDimXpertAnnotation |
| `swSelSWIFTFEATURES` | 132 | IModelDocExtension::SelectByID2 string: "SWIFTFEATURE"; ISelectionMgr::GetSelectedObject6 return value: Feature^1; IFeature::GetSpecificFeature2 return value: IDimXpertFeature |
| `swSelSWIFTSCHEMA` | 159 | IModelDocExtension::SelectByID2 string: "SWIFTSCHEMA"; ISelectionMgr::GetSelectedObject6 return value: IDimXpertManager |
| `swSelTITLEBLOCK` | 192 | IModelDocExtension::SelectByID2 string: "TITLEBLOCK"; ISelectionMgr::GetSelectedObject6 return value: ITitleBlock |
| `swSelTITLEBLOCKTABLEFEAT` | 206 | IModelDocExtension::SelectByID2 string: "TITLEBLOCKTABLEFEAT"; ISelectionMgr::GetSelectedObject6 return value: ITitleBlockTableFeature |
| `swSelUNSUPPORTED` | -1 | IModelDocExtension::SelectByID2 string: "UNSUPPORTED" |
| `swSelVERTICES` | 3 | IModelDocExtension::SelectByID2 string: "VERTEX"; ISelectionMgr::GetSelectedObject6 return value: IVertex |
| `swSelVIEWERHYPERLINK` | 58 | IModelDocExtension::SelectByID2 string: "HYPERLINK" |
| `swSelWELDBEADS` | 122 | IModelDocExtension::SelectByID2 string: "WELDBEADS" |
| `swSelWELDMENT` | 106 | IModelDocExtension::SelectByID2 string: "WELDMENT" |
| `swSelWELDMENTTABLEFEATS` | 116 | IModelDocExtension::SelectByID2 string: "WELDMENTTABLE"; ISelectionMgr::GetSelectedObject6 return value: IWeldmentCutListFeature |
| `swSelWELDS` | 38 | IModelDocExtension::SelectByID2 string: "WELD"; ISelectionMgr::GetSelectedObject6 return value: IWeldSymbol |
| `swSelWIREBODIES` | 74 | See Remarks |
| `swSelZONES` | 50 | IModelDocExtension::SelectByID2 string: "ZONES" |

## Remarks

| swSelectType_e | IModelDocExtension::SelectByID2; string | ISelectionMgr::GetSelectedObject6; return value | IFeature::GetSpecificFeature2; return value |
|---|---|---|---|
| swSelNOTHING |  |  |  |
| swSelEDGES | "EDGE" | IEdge |  |
| swSelFACES | "FACE" | IFace2 |  |
| swSelVERTICES | "VERTEX" | IVertex |  |
| swSelDATUMPLANES | "PLANE" | Feature^2 | IRefPlane |
| swSelDATUMAXES | "AXIS" | Feature^2 | IRefAxis |
| swSelDATUMPOINTS | "DATUMPOINT" | Feature^1 | No specific interface |
| swSelOLEITEMS | "OLEITEM" | Not Supported |  |
| swSelATTRIBUTES | "ATTRIBUTE" | Feature^1 | IAttribute |
| swSelSKETCHES | "SKETCH" | Feature^2 | ISketch |
| swSelSKETCHSEGS | "SKETCHSEGMENT" | ISketchSegment |  |
| swSelSKETCHPOINTS | "SKETCHPOINT" | ISketchPoint |  |
| swSelDRAWINGVIEWS | "DRAWINGVIEW" | IView |  |
| swSelGTOLS | "GTOL" | IGtol |  |
| swSelDIMENSIONS | "DIMENSION" | IDisplayDimension |  |
| swSelNOTES | "NOTE" | INote |  |
| swSelSECTIONLINES | "SECTIONLINE" | Feature^1 | IDrSection |
| swSelDETAILCIRCLES | "DETAILCIRCLE" | Feature^1 | IDetailCircle |
| swSelSECTIONTEXT | "SECTIONTEXT" |  |  |
| swSelSHEETS | "SHEET" | ISheet |  |
| swSelCOMPONENTS | "COMPONENT" | IComponent2 |  |
| swSelMATES | "MATE" | Feature^2 | IMate |
| swSelBODYFEATURES | "BODYFEATURE"^3 | Feature^1 | No specific interface |
| swSelREFCURVES | "REFCURVE" | Feature^1 | IReferenceCurve |
| swSelEXTSKETCHSEGS | "EXTSKETCHSEGMENT" | ISketchSegment |  |
| swSelEXTSKETCHPOINTS | "EXTSKETCHPOINT" | ISketchPoint or origin point |  |
| swSelHELIX | "HELIX" |  |  |
| swSelREFERENCECURVES | "REFERENCECURVES" | Feature^1 | IReferenceCurve |
| swSelREFSURFACES | "REFSURFACE" |  |  |
| swSelCENTERMARKS | "CENTERMARKS" | Not supported |  |
| swSelINCONTEXTFEAT | "INCONTEXTFEAT" |  |  |
| swSelMATEGROUP | "MATEGROUP" |  |  |
| swSelBREAKLINES | "BREAKLINE" | IBreakLine |  |
| swSelINCONTEXTFEATS | "INCONTEXTFEATS" |  |  |
| swSelMATEGROUPS | "MATEGROUPS" |  |  |
| swSelSKETCHTEXT | "SKETCHTEXT" |  |  |
| swSelSFSYMBOLS | "SFSYMBOL" | ISFSymbol |  |
| swSelDATUMTAGS | "DATUMTAG" | IDatumTag |  |
| swSelCOMPPATTERN | "COMPPATTERN" |  |  |
| swSelWELDS | "WELD" | IWeldSymbol |  |
| swSelCTHREADS | "CTHREAD" | Feature or ICThread4 | ICosmeticThreadFeatureData |
| swSelDTMTARGS | "DTMTARG" | IDatumTargetSym |  |
| swSelPOINTREFS | "POINTREF" |  |  |
| swSelDCABINETS | "DCABINET" |  |  |
| swSelEXPLVIEWS | "EXPLODEDVIEWS" |  |  |
| swSelEXPLSTEPS | "EXPLODESTEPS" |  |  |
| swSelEXPLLINES | "EXPLODELINES" |  |  |
| swSelSILHOUETTES | "SILHOUETTE" | ISilhouetteEdge |  |
| swSelCONFIGURATIONS | "CONFIGURATIONS" | Feature^1 | IConfiguration |
| swSelOBJHANDLES |  |  |  |
| swSelARROWS | "VIEWARROW" | IProjectionArrow |  |
| swSelZONES | "ZONES" |  |  |
| swSelREFEDGES | "REFERENCE-EDGE" | IEdge |  |
| swSelREFFACES |  |  |  |
| swSelREFSILHOUETTE |  | Feature^1 |  |
| swSelBOMS | "BOM" |  |  |
| swSelEQNFOLDER | "EQNFOLDER" |  |  |
| swSelSKETCHHATCH | "SKETCHHATCH" |  |  |
| swSelIMPORTFOLDER | "IMPORTFOLDER" |  |  |
| swSelVIEWERHYPERLINK | "HYPERLINK" |  |  |
| swSelMIDPOINTS |  |  |  |
| swSelCUSTOMSYMBOLS - Obsolete | "CUSTOMSYMBOL" | ICustomSymbol |  |
| swSelCOORDSYS | "COORDSYS" |  |  |
| swSelDATUMLINES | "REFLINE" |  |  |
| swSelROUTECURVES |  |  |  |
| swSelBOMTEMPS | "BOMTEMP" |  |  |
| swSelROUTEPOINTS | "ROUTEPOINT" |  |  |
| swSelCONNECTIONPOINTS | "CONNECTIONPOINT" |  |  |
| swSelROUTESWEEPS |  |  |  |
| swSelPOSGROUP | "POSGROUP" |  |  |
| swSelBROWSERITEM | "BROWSERITEM" |  |  |
| swSelFABRICATEDROUTE | "ROUTEFABRICATED" |  |  |
| swSelSKETCHPOINTFEAT | "SKETCHPOINTFEAT" |  |  |
| swSelCOMPSDONTOVERRIDE |  |  |  |
| swSelLIGHTS | "LIGHTS" |  |  |
| swSelWIREBODIES |  |  |  |
| swSelSURFACEBODIES | "SURFACEBODY" |  |  |
| swSelSOLIDBODIES | "SOLIDBODY" |  |  |
| swSelFRAMEPOINT | "FRAMEPOINT" |  |  |
| swSelSURFBODIESFIRST |  |  |  |
| swSelMANIPULATORS | "MANIPULATOR" |  |  |
| swSelPICTUREBODIES | "PICTURE BODY" |  |  |
| swSelSOLIDBODIESFIRST |  |  |  |
| swSelLEADERS | "LEADER" |  |  |
| swSelSKETCHBITMAP | "SKETCHBITMAP" |  |  |
| swSelDOWELSYMS | "DOWELSYM" | IDowelSymbol |  |
| swSelEXTSKETCHTEXT | "EXTSKETCHTEXT" |  |  |
| swSelBLOCKINST - Obsolete | "BLOCKINST" | IBlockInstance |  |
| swSelFTRFOLDER | "FTRFOLDER" |  |  |
| swSelSKETCHREGION | "SKETCHREGION" |  |  |
| swSelSKETCHCONTOUR | "SKETCHCONTOUR" |  |  |
| swSelBOMFEATURES | "BOMFEATURE" |  |  |
| swSelANNOTATIONTABLES | "ANNOTATIONTABLES" | ITableAnnotation; ITitleBlockTableAnnotation |  |
| swSelBLOCKDEF - Obsolete | "BLOCKDEF" |  |  |
| swSelCENTERMARKSYMS | "CENTERMARKSYMS" |  |  |
| swSelSIMULATION | "SIMULATION" |  |  |
| swSelSIMELEMENT | "SIMULATION_ELEMENT" |  |  |
| swSelCENTERLINES | "CENTERLINE" |  |  |
| swSelHOLETABLEFEATS | "HOLETABLE" |  | IHoleTable |
| swSelHOLETABLEAXES | "HOLETABLEAXIS" |  |  |
| swSelWELDMENT | "WELDMENT" |  |  |
| swSelSUBWELDFOLDER | "SUBWELDMENT" |  |  |
| swSelEXCLUDEMANIPULATORS |  |  |  |
| swSelREVISIONTABLE | "REVISIONTABLE" |  |  |
| swSelSUBSKETCHINST | "SUBSKETCHINST" | ISketchBlockInstance |  |
| swSelWELDMENTTABLEFEATS | "WELDMENTTABLE" | IWeldmentCutListFeature |  |
| swSelBODYFOLDER | "BDYFOLDER" |  | IBodyFolder |
| swSelREVISIONTABLEFEAT | "REVISIONTABLEFEAT" |  |  |
| swSelSUBATOMFOLDER |  |  |  |
| swSelWELDBEADS^3 | "WELDBEADS" |  |  |
| swSelEMBEDLINKDOC | "EMBEDLINKDOC" |  |  |
| swSelJOURNAL | "JOURNAL" |  |  |
| swSelDOCSFOLDER | "DOCSFOLDER" |  |  |
| swSelCOMMENTSFOLDER | "COMMENTSFOLDER" |  | ICommentFolder |
| swSelCOMMENT | "COMMENT" | IComment |  |
| swSelCAMERAS | "CAMERAS" | Feature^1 | ICamera |
| swSelMATESUPPLEMENT | "MATESUPPLEMENT" | IMateLoadReference |  |
| swSelANNOTATIONVIEW | "ANNVIEW" |  |  |
| swSelGENERALTABLEFEAT | "GENERALTABLEFEAT" |  |  |
| swSelSUBSKETCHDEF | "SUBSKETCHDEF" |  | ISketchBlockDefinition |
| swSelDISPLAYSTATE | "VISUALSTATES" |  |  |
| swSelTITLEBLOCK | "TITLEBLOCK" | ITitleBlock |  |
| swSelEVERYTHING | "EVERYTHING" |  |  |
| swSelLOCATIONS | "LOCATIONS" |  |  |
| swSelUNSUPPORTED | "UNSUPPORTED" |  |  |
| swSelSWIFTANNOTATIONS | "SWIFTANN" | Feature^1 | IDimXpertAnnotation |
| swSelSWIFTFEATURES | "SWIFTFEATURE" | Feature^1 | IDimXpertFeature |
| swSelSWIFTSCHEMA | "SWIFTSCHEMA" | IDimXpertManager |  |
| swSelTITLEBLOCKTABLEFEAT | "TITLEBLOCKTABLEFEAT" | ITitleBlockTableFeature |  |
| swSelOBJGROUP | "OBJGROUP" |  |  |
| swSelCOSMETICWELDS | "COSMETICWELDS" |  |  |
| swSelMAGNETICLINES | "MAGNETICLINE" |  |  |
| swSelSELECTIONSETFOLDER | "SELECTIONSETFOLDER" |  | ISelectionSetFolder |
| swSelSELECTIONSETNODE | "SUBSELECTIONSETNODE" |  |  |
| swSelPUNCHTABLEFEATS | "PUNCHTABLE" |  | IPunchTable |
| swSelHOLESERIES | "HOLESERIES" |  |  |
| swSelGRAPHICSBODY | "MESH BODY FEATURE" |  |  |
| swSelFACETS | "MESHFACETREF" |  |  |
| swSelMESHFACETEDGES | "MESHFINREF" |  |  |
| swSelMESHFACETVERTICES | "MESHVERTEXREF" |  |  |
| swSelMESHSOLIDBODIES | "MSOLIDBODY" |  |  |
| swSelBELTCHAINFEATS | "SKETCHBELT" |  |  |
| swSelADVSTRUCTMEMBER | "ADVSTRUCTMEMBER" |  |  |
| swSelFAMILYTABLEFEAT | "FamilyTableFeat" |  |  |
| swSelFAMILYTABLE | "FamilyTable" |  |  |

^1 Use Feature::GetSpecificFeature2 to get the interface shown in the fourth column.

2 Use QueryInterface to get the interface shown in the fourth column.

3 Use swSelWELDBEADS to select caterpillar or end-treatment weld beads in drawings. To select fillet bead features, use "BODYFEATURE" with IModelDocExtension::SelectByID2.

4 Feature or CThread depending on whether you select the cosmetic thread feature in a part or assembly or you select the cosmetic thread annotation in a drawing.

IDs returned for members in this enumeration:

swSelNOTHING = 0,

swSelEDGES = 1, // "EDGE"
swSelFACES = 2, // "FACE"
swSelVERTICES = 3, // "VERTEX"
swSelDATUMPLANES = 4, // "PLANE"
swSelDATUMAXES = 5, // "AXIS"

swSelDATUMPOINTS = 6, // "DATUMPOINT"
swSelOLEITEMS = 7, // "OLEITEM"
swSelATTRIBUTES = 8, // "ATTRIBUTE"
swSelSKETCHES = 9, // "SKETCH"
swSelSKETCHSEGS = 10, // "SKETCHSEGMENT"

swSelSKETCHPOINTS = 11, // "SKETCHPOINT"
swSelDRAWINGVIEWS = 12, // "DRAWINGVIEW"
swSelGTOLS = 13, // "GTOL"
swSelDIMENSIONS = 14, // "DIMENSION"
swSelNOTES = 15, // "NOTE"

swSelSECTIONLINES = 16, // "SECTIONLINE"
swSelDETAILCIRCLES = 17, // "DETAILCIRCLE"
swSelSECTIONTEXT = 18, // "SECTIONTEXT"
swSelSHEETS = 19, // "SHEET"
swSelCOMPONENTS = 20, // "COMPONENT"

swSelMATES = 21, // "MATE"
swSelBODYFEATURES = 22, // "BODYFEATURE"
swSelREFCURVES = 23, // "REFCURVE"
swSelEXTSKETCHSEGS = 24, // "EXTSKETCHSEGMENT"
swSelEXTSKETCHPOINTS= 25, // "EXTSKETCHPOINT"

swSelHELIX = 26, // "HELIX"
swSelREFERENCECURVES = 26, // "REFERENCECURVES"
swSelREFSURFACES = 27, // "REFSURFACE"
swSelCENTERMARKS = 28, // "CENTERMARKS"
swSelINCONTEXTFEAT = 29, // "INCONTEXTFEAT"
swSelMATEGROUP = 30, // "MATEGROUP"

swSelBREAKLINES = 31, // "BREAKLINE"
swSelINCONTEXTFEATS = 32, // "INCONTEXTFEATS"
swSelMATEGROUPS = 33, // "MATEGROUPS"
swSelSKETCHTEXT = 34, // "SKETCHTEXT"
swSelSFSYMBOLS = 35, // "SFSYMBOL"

swSelDATUMTAGS = 36, // "DATUMTAG"
swSelCOMPPATTERN = 37, // "COMPPATTERN"
swSelWELDS = 38, // "WELD"
swSelCTHREADS = 39, // "CTHREAD"
swSelDTMTARGS = 40, // "DTMTARG"

swSelPOINTREFS = 41, // "POINTREF"
swSelDCABINETS = 42, // "DCABINET"
swSelEXPLVIEWS = 43, // "EXPLODEDVIEWS"
swSelEXPLSTEPS = 44, // "EXPLODESTEPS"
swSelEXPLLINES = 45, // "EXPLODELINES"

swSelSILHOUETTES = 46, // "SILHOUETTE"
swSelCONFIGURATIONS = 47, // "CONFIGURATIONS"
swSelOBJHANDLES = 48,
swSelARROWS = 49, // "VIEWARROW"
swSelZONES = 50, // "ZONES"

swSelREFEDGES = 51, // "REFERENCE-EDGE"
swSelREFFACES = 52,
swSelREFSILHOUETTE = 53,
swSelBOMS = 54, // "BOM"
swSelEQNFOLDER = 55, // "EQNFOLDER"

swSelSKETCHHATCH = 56, // "SKETCHHATCH"
swSelIMPORTFOLDER = 57, // "IMPORTFOLDER"
swSelVIEWERHYPERLINK = 58, // "HYPERLINK"
swSelMIDPOINTS = 59,
swSelCUSTOMSYMBOLS = 60, // "CUSTOMSYMBOL"

swSelCOORDSYS = 61, // "COORDSYS"
swSelDATUMLINES = 62, // "REFLINE"
swSelROUTECURVES = 63,
swSelBOMTEMPS = 64, // "BOMTEMP"
swSelROUTEPOINTS = 65, // "ROUTEPOINT"

swSelCONNECTIONPOINTS = 66, // "CONNECTIONPOINT"
swSelROUTESWEEPS = 67,
swSelPOSGROUP = 68, // "POSGROUP"
swSelBROWSERITEM = 69, // "BROWSERITEM"
swSelFABRICATEDROUTE = 70, // "ROUTEFABRICATED"

swSelSKETCHPOINTFEAT = 71, // "SKETCHPOINTFEAT"
swSelEMPTYSPACE = 72, // (is this wrong?)
swSelCOMPSDONTOVERRIDE = 72,
swSelLIGHTS = 73, // "LIGHTS"
swSelWIREBODIES = 74,
swSelSURFACEBODIES = 75, // "SURFACEBODY"

swSelSOLIDBODIES = 76, // "SOLIDBODY"
swSelFRAMEPOINT = 77, // "FRAMEPOINT"
swSelSURFBODIESFIRST = 78,
swSelMANIPULATORS = 79, // "MANIPULATOR"
swSelPICTUREBODIES = 80, // "PICTURE BODY"

swSelSOLIDBODIESFIRST = 81,
swSelHOLESERIES = 83, //"HOLESERIES"
swSelLEADERS = 84, // "LEADER"
swSelSKETCHBITMAP = 85, // "SKETCHBITMAP"

swSelDOWELSYMS = 86, // "DOWELSYM"
swSelEXTSKETCHTEXT = 88, // "EXTSKETCHTEXT"

swSelBLOCKINST = 93, // "BLOCKINST"
swSelFTRFOLDER = 94, // "FTRFOLDER"
swSelSKETCHREGION = 95, // "SKETCHREGION"

swSelSKETCHCONTOUR = 96, // "SKETCHCONTOUR"
swSelBOMFEATURES = 97, // "BOMFEATURE"
swSelANNOTATIONTABLES = 98, // "ANNOTATIONTABLES"
swSelBLOCKDEF = 99, // "BLOCKDEF"
swSelCENTERMARKSYMS = 100, // "CENTERMARKSYMS"

swSelSIMULATION = 101, // "SIMULATION"
swSelSIMELEMENT = 102, // "SIMULATION_ELEMENT"
swSelCENTERLINES = 103, // "CENTERLINE"
swSelHOLETABLEFEATS = 104, // "HOLETABLE"
swSelHOLETABLEAXES = 105, // "HOLETABLEAXIS"

swSelWELDMENT = 106, // "WELDMENT"
swSelSUBWELDFOLDER = 107, // "SUBWELDMENT"

swSelEXCLUDEMANIPULATORS = 111,
swSelREVISIONTABLE = 113, // "REVISIONTABLE"
swSelSUBSKETCHINST = 114, // "SUBSKETCHINST"

swSelWELDMENTTABLEFEATS = 116, // "WELDMENTTABLE"
swSelBODYFOLDER = 118, // "BDYFOLDER"
swSelREVISIONTABLEFEAT = 119, // "REVISIONTABLEFEAT"

swSelSUBATOMFOLDER = 121,
swSelWELDBEADS = 122, // "WELDBEADS"
swSelEMBEDLINKDOC = 123, // "EMBEDLINKDOC"
swSelJOURNAL = 124, // "JOURNAL"
swSelDOCSFOLDER = 125, // "DOCSFOLDER"

swSelCOMMENTSFOLDER = 126, // "COMMENTSFOLDER"
swSelCOMMENT = 127, // "COMMENT"
swSelSWIFTANNOTATIONS = 130, // "SWIFTANN"

swSelSWIFTFEATURES = 132, // "SWIFTFEATURE"

swSelCAMERAS = 136, // "CAMERAS"
swSelMATESUPPLEMENT = 138, // "MATESUPPLEMENT"
swSelANNOTATIONVIEW = 139, // "ANNVIEW"

swSelGENERALTABLEFEAT = 142, // "GENERALTABLEFEAT"

swSelDISPLAYSTATE = 148, // "VISUALSTATE"
swSelBELTCHAINFEATS = 149, // "SKETCHBELT"

swSelSUBSKETCHDEF = 154, // "SUBSKETCHDEF"

swSelSWIFTSCHEMA = 159, // "SWIFTSCHEMA"

swSelTITLEBLOCK = 192, // "TITLEBLOCK"

swSelTITLEBLOCKTABLEFEAT = 206, // "TITLEBLOCKTABLEFEAT"

swSelOBJGROUP = 207, // "OBJGROUPS"

swSelPLANESECTIONS = 219, // "PLANESECTIONS"

swSelCOSMETICWELDS = 220, // "PLANESECTIONS"

SwSelMAGNETICLINES = 225, // "MagneticLine"
swSelPUNCHTABLEFEATS = 234, //PUNCH TABLES
swSelREVISIONCLOUDS = 240, // "REVISIONCLOUD"
swSelBorder = 254,

swSelSELECTIONSETFOLDER = 258,
swSelSELECTIONSETNODE = 259,

swSelGRAPHICSBODY = 262, //"MESH BODY FEATURE"
swSelFACETS = 268, //"MESHFACETREF"
swSelMESHFACETEDGES = 269, //"MESHFINREF"
swSelMESHFACETVERTICES = 270, //"MESHVERTEXREF"

swSelMESHSOLIDBODIES = 274, //"MSOLIDBODY"

swSelADVSTRUCTMEMBER = 295, // "ADVSTRUCTMEMBER"

swSelFAMILYTABLEFEAT = 316, //FamilyTableFeat
swSelFAMILYTABLE = 317, //FamilyTable

swSelEVERYTHING = 4294967293,
swSelLOCATIONS = 4294967294,
swSelUNSUPPORTED = 4294967295
