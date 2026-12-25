---
type: method
interface: IFeatureManager
member: InsertDeleteBody2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
---

# IFeatureManager.InsertDeleteBody2

Inserts a Body-Delete/Keep feature.

## Signature

```csharp
Feature InsertDeleteBody2(System.Boolean KeepBodies)
```

## Parameters

- `KeepBodies` (System.Boolean): True to keep bodies, false to delete bodies

## Return Value

IFeature

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Insert Body-Delete/Keep Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Delete_Body_Feature_Example_VB.htm)
- [Insert Body-Delete/Keep Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Delete_Body_Feature_Example_VBNET.htm)
- [Insert Body-Delete/Keep Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Delete_Body_Feature_Example_CSharp.htm)

## See Also

- `IDeleteBodyFeatureData`
