---
type: enum
name: swFileSaveError_e
docset: swconst
member_count: 17
categories: [constants]
---

# swFileSaveError_e

File save errors. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swFileLockError` | 16 |  |
| `swFileNameContainsAtSign` | 8 | File name cannot contain the at symbol (@) |
| `swFileNameEmpty` | 4 | File name cannot be empty |
| `swFileSaveAsBadEDrawingsVersion` | 1024 |  |
| `swFileSaveAsDetachedDrawingsNotSupported` | 16384 | Detached drawing save as options is not supported |
| `swFileSaveAsDoNotOverwrite` | 128 | Do not overwrite an existing file |
| `swFileSaveAsInvalidFileExtension` | 256 | File name extension does not match the SOLIDWORKS document type |
| `swFileSaveAsNameExceedsMaxPathLength` | 2048 | File name cannot exceed 255 characters |
| `swFileSaveAsNoSelection` | 512 | Save the selected bodies in a part document. Valid option for IPartDoc::SaveToFile2; however, not a valid option for IModelDocExtension::SaveAs |
| `swFileSaveAsNotSupported` | 4096 | Save As operation: - is not supported - was executed is such a way that the resulting file might not be complete, possibly because SOLIDWORKS is hidden; if the error persists after setting SOLIDWORKS to visible and re-attempting the Save As operation, contact SOLIDWORKS API support. |
| `swFileSaveDoNotUpgradeError` | 32768 | Attempt to save a file too many versions behind with "Do Not Upgrade" enabled. |
| `swFileSaveFormatNotAvailable` | 32 | Save As file type is not valid |
| `swFileSaveIncompatibleItemsError` | 65536 | Cannot save to previous version due to incompatible features. |
| `swFileSaveRequiresSavingReferences` | 8192 | Saving an assembly with renamed components requires saving the references |
| `swFileSaveWithRebuildError` |  | Obsolete = See swFileSaveWarning_e |
| `swGenericSaveError` | 1 |  |
| `swReadOnlySaveError` | 2 |  |

## Remarks

Not all of these return codes are fatal errors. The return code is a bitmask of different conditions that can occur during the operation, some of which are fatal and some are informational or warnings.
