---
type: method
interface: IModelDocExtension
member: CheckVersionCompatibility
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2026 SP3
categories: [core, ui]
---

# IModelDocExtension.CheckVersionCompatibility

Checks whether a document can be saved in the file format for an earlier version of SOLIDWORKS.

## Signature

```csharp
System.Int32 CheckVersionCompatibility(System.Int32 Version, System.Int32 showDialog, out System.Object Incompatibilities, out System.Object Warnings)
```

## Parameters

- `Version` (System.Int32): The previous file format to check for compatibility. (See swSaveToVersion_e)
- `showDialog` (System.Int32): Display the compatibility results dialog. (See swCompatibilityDialogOptions_e)
- `Incompatibilities` (System.Object): Array of IVersionCompatibilityItem objects preventing the document from saving to the specified version.
- `Warnings` (System.Object): Array of IVersionCompatibilityItem objects warning about saving the document to the specified version.

## Return Value

The outcome of the compatibility check (See swVersionCompatibilityResult_e).

## Availability

SOLIDWORKS 2026 SP03, Revision Number 34.3
