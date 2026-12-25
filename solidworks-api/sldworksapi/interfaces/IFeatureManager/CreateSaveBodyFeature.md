---
type: method
interface: IFeatureManager
member: CreateSaveBodyFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, file-io, geometry]
---

# IFeatureManager.CreateSaveBodyFeature

Creates a Save Bodies feature and creates part and assembly documents of the save bodies.

## Signature

```csharp
System.Object CreateSaveBodyFeature(System.Object Bodies, System.Object FilePaths, System.String AssemName, System.Boolean ConsumeBody, System.Boolean CopyCustomProperty)
```

## Parameters

- `Bodies` (System.Object): Array of solid bodies to save as parts (See Remarks)
- `FilePaths` (System.Object): Array of paths and filenames of the part documents to which to save Bodies
- `AssemName` (System.String): Path and filename of the assembly document to which to save Bodies
- `ConsumeBody` (System.Boolean): See Remarks
- `CopyCustomProperty` (System.Boolean): See Remarks

## Return Value

Feature

## Remarks

If any solid bodies in Bodies are invalid, they are skipped/ignored.

| For parameter... | Specify... |
|---|---|
| ConsumeBody | VARIANT_TRUE (-1) to consume all bodies in the original part, VARIANT_FALSE (0) to not |
| CopyCustomProperty | VARIANT_TRUE (-1) to copy custom properties to the new parts, VARIANT_FALSE (0) to not |

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Save Bodies Feature and Create an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Save_Bodies_Feature_and_Create_Assembly_Example_VB.htm)

## See Also

- `ISaveBodyFeatureData`
