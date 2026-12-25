---
type: enum
name: swSaveAsOptions_e
docset: swconst
member_count: 13
categories: [constants]
---

# swSaveAsOptions_e

Save As options. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swSaveAsOptions_AvoidRebuildOnSave` | 8 |  |
| `swSaveAsOptions_Copy` | 2 | Save the document as a copy and continue editing |
| `swSaveAsOptions_CopyAndOpen` | 512 | Save the document as a copy and open it |
| `swSaveAsOptions_DetachedDrawing` |  | Obsolete. |
| `swSaveAsOptions_ExportTo2DPdfFromInspection` | 2048 | Export drawing sheets from Inspection to 2DPdf |
| `swSaveAsOptions_IgnoreBiography` | 256 | Prune a SOLIDWORKS file's revision history to just the current file name |
| `swSaveAsOptions_IncludeVirtualSubAsmComps` | 1024 | Save regular components in virtual subassemblies |
| `swSaveAsOptions_OverrideSaveEmodel` | 32 | Saves eDrawings-related information into a section of the file being saved; specifying this setting overrides the Tools, Options, System Options, General, Save eDrawings data in SOLIDWORKS document setting; not a valid option for IPartDoc::SaveToFile2 |
| `swSaveAsOptions_PropagateVisualProperties` | 4096 | Export drawing sheets from Inspection to 2DPdf |
| `swSaveAsOptions_SaveEmodelData` |  | Obsolete. |
| `swSaveAsOptions_SaveReferenced` | 4 | Supports parts, assemblies, and drawings; this setting indicates to save all components (sub-assemblies and parts) in both assemblies and drawings; if a part has an external reference, then this setting indicates to save the external reference |
| `swSaveAsOptions_Silent` | 1 |  |
| `swSaveAsOptions_UpdateInactiveViews` | 16 | Not a valid option for IPartDoc::SaveToFile2; this setting is only applicable for a drawing that has one or more sheets; this setting updates the views on inactive sheets |

## Remarks

These options only apply to saving to native SOLIDWORKS file formats. For example, to export a SOLIDWORKS file to a VRML file format, use ISldWorks::GetUserPreferenceToggle and ISldWorks::SetUserPreferenceToggle with swExportVrmlAllComponentsInSingleFile.
