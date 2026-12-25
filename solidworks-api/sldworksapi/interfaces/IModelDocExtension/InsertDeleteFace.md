---
type: method
interface: IModelDocExtension
member: InsertDeleteFace
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, geometry, ui]
---

# IModelDocExtension.InsertDeleteFace

Inserts a DeleteFace feature.

## Signature

```csharp
System.Boolean InsertDeleteFace(System.Int32 Option)
```

## Parameters

- `Option` (System.Int32): Option as defined in swFaceDeleteOption_e

## Return Value

True if a DeleteFace feature is inserted, false if not

## Remarks

This is a part-level operation and only works when the model is a part document.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert and Change DeleteFace Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_CSharp.htm)
- [Insert and Change DeleteFace Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_VBNET.htm)
- [Insert and Change DeleteFace Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_VB.htm)

## See Also

- `IDeleteFaceFeatureData`
- `IFeatureManager.EditDeleteFace`
