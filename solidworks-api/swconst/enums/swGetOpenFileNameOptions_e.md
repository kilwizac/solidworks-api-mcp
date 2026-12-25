---
type: enum
name: swGetOpenFileNameOptions_e
description: Options for opening a file returned by ISldWorks::GetOpenFileName2. Bitmask.
member_count: 16
docset: swconst
categories:
  - constants
used_by: []
---

# swGetOpenFileNameOptions_e

Options for opening a file returned by ISldWorks::GetOpenFileName2. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swGetOpenFileNameOptions_AdvancedConfig` | 8192 | "<Advanced>" selected in configuration dropdown |
| `swGetOpenFileNameOptions_AutoMissingConfig` | 32 | Reserved for internal use |
| `swGetOpenFileNameOptions_DontLoadHiddenComponents` | 256 | Does not load hidden components (assemblies only) |
| `swGetOpenFileNameOptions_LDR_EditAssembly` | 2048 | Reserved for internal use |
| `swGetOpenFileNameOptions_LoadExternalReferencesInMemory` | 512 | Reserved for internal use |
| `swGetOpenFileNameOptions_LoadLightweight` | 128 | Opens the document in lightweight mode |
| `swGetOpenFileNameOptions_LoadModel` | 16 | Reserved for internal use |
| `swGetOpenFileNameOptions_OpenDetailingMode` | 1024 | Opens the document in detailing mode without part and assembly data (drawings only) |
| `swGetOpenFileNameOptions_OverrideDefaultLoadLightweight` | 64 | Reserved for internal use |
| `swGetOpenFileNameOptions_RapidDraft` | 8 | Reserved for internal use |
| `swGetOpenFileNameOptions_ReadOnly` | 2 | Opens the document read only |
| `swGetOpenFileNameOptions_SelectedSheets` | 32768 | "Selected" is checked in Select Sheet to load dialog |
| `swGetOpenFileNameOptions_Silent` | 1 | Reserved for internal use |
| `swGetOpenFileNameOptions_SpeedPak` | 4096 | Uses Speedpak (assemblies only) |
| `swGetOpenFileNameOptions_UseLargeAssemblySettings` | 16384 | Uses large assembly settings (assemblies only) |
| `swGetOpenFileNameOptions_ViewOnly` | 4 | Opens the document view only; returned if "None" is selected in Select Sheet to load dialog |