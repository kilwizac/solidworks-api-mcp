---
type: method
interface: IModelDocExtension
member: SaveTo3DExperience
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP3.1
categories: [core, file-io, ui]
---

# IModelDocExtension.SaveTo3DExperience

Saves this document in SOLIDWORKS Design connected to the 3DEXPERIENCE platform using the specified save options.

## Signature

```csharp
System.Boolean SaveTo3DExperience(System.Object Options, ref System.Int32 Errors, ref System.Int32 Warnings)
```

The help page gives `Errors` and `Warnings` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Options` (System.Object): ISaveTo3DExperienceOptions (see Remarks)
- `Errors` (System.Int32): Error codes
- `Warnings` (System.Int32): Warning codes

## Return Value

True if the document saved successfully, false if not

## Remarks

If the file is:
- new and the file name is specified in Options, then this method acts like File > Save. If any other options are specified, then this method acts like File > Save With Options.
- already saved to the platform and a new file name is specified in Options, then this method acts like File > Save As New.

## Availability

SOLIDWORKS 2020 SP3.1, Revision Number 28.3.1
